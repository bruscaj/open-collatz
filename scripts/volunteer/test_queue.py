import concurrent.futures
import copy
import json
from pathlib import Path
import threading
import unittest

from policy import empty_state, transition, transact, task_digest, validate_catalog

CATALOG = json.loads(Path(__file__).with_name('tasks.json').read_text())


class Store:
    def __init__(self, barrier=None):
        self.state, self.version = empty_state(), 0
        self.lock = threading.Lock()
        self.barrier = barrier
        self.local = threading.local()
        self.conflicts = 0

    def read(self):
        with self.lock:
            snapshot = copy.deepcopy(self.state), self.version
        if self.barrier and not getattr(self.local, 'read', False):
            self.local.read = True
            self.barrier.wait(timeout=10)
        return snapshot

    def compare_and_swap(self, version, state):
        with self.lock:
            if version != self.version:
                self.conflicts += 1
                return False
            self.state, self.version = copy.deepcopy(state), version + 1
            return True


class QueueTests(unittest.TestCase):
    def setUp(self):
        self.state = empty_state()
        self.catalog = copy.deepcopy(CATALOG)
        self.serial = 0

    def command(self, command, actor='alice', now=100, maintainer=False, request_id=None):
        self.serial += 1
        self.state, reply = transition(self.state, self.catalog, actor=actor,
            request_id=request_id or str(self.serial), command=command, now=now, maintainer=maintainer)
        return reply

    def test_fifteen_simultaneous_workers_get_distinct_tasks(self):
        template = self.catalog['tasks'][0]
        self.catalog['tasks'] = [dict(template, id=f'compute-{i:02}') for i in range(15)]
        store = Store(threading.Barrier(15))
        def claim(i):
            return transact(store, self.catalog, dict(actor=f'worker-{i}', request_id=str(i),
                command='/oc claim compute 30 512', now=100))
        with concurrent.futures.ThreadPoolExecutor(max_workers=15) as pool:
            replies = list(pool.map(claim, range(15)))
        self.assertTrue(all(r['ok'] for r in replies))
        self.assertEqual(len({r['task'] for r in replies}), 15)
        self.assertGreater(store.conflicts, 0)

    def test_one_worker_one_lease_and_idempotent_replay(self):
        first = self.command('/oc claim compute 30 512', request_id='123')
        state = copy.deepcopy(self.state)
        self.assertEqual(first, self.command('/oc claim compute 30 512', request_id='123'))
        self.assertEqual(state, self.state)
        second = self.command('/oc claim agent 30 1024')
        self.assertEqual(first['lease'], second['lease'])

    def test_expired_work_is_reassigned_and_old_owner_cannot_submit(self):
        first = self.command('/oc claim compute 30 512')
        second = self.command('/oc claim compute 30 512', actor='bob', now=7400)
        self.assertNotEqual(first['lease'], second['lease'])
        reply = self.command(f'/oc submit {first["task"]} {first["lease"]} https://github.com/a/b/pull/1', now=7401)
        self.assertFalse(reply['ok'])

    def test_submission_requires_owner_and_review_unlocks_independent_worker(self):
        claim = self.command('/oc claim compute 30 512')
        command = f'/oc submit {claim["task"]} {claim["lease"]} https://github.com/a/b/pull/1'
        self.assertFalse(self.command(command, actor='bob')['ok'])
        self.assertTrue(self.command(command)['ok'])
        self.assertFalse(self.command('/oc claim compute 30 512', actor='bob')['ok'])
        review = f'/oc accept {claim["task"]} {claim["lease"]} https://github.com/a/b/pull/1#issuecomment-123'
        self.assertFalse(self.command(review)['ok'])
        self.assertTrue(self.command(review, actor='maintainer', maintainer=True)['ok'])
        self.assertFalse(self.command('/oc claim compute 30 512')['ok'])
        self.assertEqual(self.command('/oc claim compute 30 512', actor='bob')['task'], 'pair-transition-independent-replay')

    def test_budget_filters_and_no_shell_protocol(self):
        for command in ['/oc claim compute 1 512', '/oc claim lean 120 512',
                        '/oc claim compute 30 512;curl', '/oc claim compute -1 512']:
            self.assertFalse(self.command(command)['ok'])
        self.assertFalse(self.state['tasks'])

    def test_withdrawn_or_changed_task_stops_updates(self):
        claim = self.command('/oc claim compute 30 512')
        self.catalog['tasks'][0]['brief'] += ' Changed scope.'
        self.assertFalse(self.command(f'/oc heartbeat {claim["task"]} {claim["lease"]}')['ok'])

    def test_heartbeat_has_session_limit_and_release_reopens(self):
        claim = self.command('/oc claim compute 30 512')
        command = f'/oc heartbeat {claim["task"]} {claim["lease"]}'
        for now in [7000, 14000, 21000, 28000]:
            reply = self.command(command, now=now)
            self.assertTrue(reply['ok'])
        self.assertEqual(reply['expires'], 100 + 8 * 3600)
        self.assertTrue(self.command(f'/oc release {claim["task"]} {claim["lease"]}', now=28001)['ok'])
        self.assertTrue(self.command('/oc claim compute 30 512', actor='bob', now=28002)['ok'])

    def test_invalid_catalog_dependencies(self):
        self.catalog['tasks'][0]['depends_on'] = ['missing']
        with self.assertRaises(ValueError):
            validate_catalog(self.catalog)

    def test_reopened_ancestor_blocks_transitive_dependencies(self):
        from policy import dependencies_ready
        first = dict(self.catalog['tasks'][0], id='a')
        second = dict(first, id='b', depends_on=['a'])
        third = dict(first, id='c', depends_on=['b'])
        tasks = {t['id']: t for t in [first, second, third]}
        records = {t['id']: dict(status='accepted', task_digest=task_digest(t)) for t in [first, second]}
        self.assertTrue(dependencies_ready(third, tasks, records))
        records['a']['status'] = 'ready'
        self.assertFalse(dependencies_ready(third, tasks, records))

    def test_untrusted_artifact_links_rejected(self):
        claim = self.command('/oc claim compute 30 512')
        for url in ['javascript:alert(1)', 'https://evil.test/a', 'https://github.com@evil.test/a/b/pull/1']:
            self.assertFalse(self.command(f'/oc submit {claim["task"]} {claim["lease"]} {url}')['ok'])


if __name__ == '__main__':
    unittest.main()
