"""Small project policy layer over GitHub's atomic Contents API updates.

No task code, shell commands or model output is executed by this module.
"""
import copy
import hashlib
import json
import re

SCHEMA = 1
LEASE_SECONDS = 2 * 60 * 60
MAX_SESSION_SECONDS = 8 * 60 * 60


def validate_catalog(catalog):
    if catalog.get('schema') != SCHEMA or not isinstance(catalog.get('tasks'), list):
        raise ValueError('Unsupported task catalogue')
    ids = set()
    for task in catalog['tasks']:
        ident = task['id']
        if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,63}', ident) or ident in ids:
            raise ValueError('Invalid or duplicate task ID')
        ids.add(ident)
        if task['kind'] not in {'compute', 'lean', 'agent'}:
            raise ValueError('Unknown task kind')
        if not re.fullmatch('[a-f0-9]{40}', task['source']):
            raise ValueError('Task source must be pinned')
        if not (1 <= task['minutes'] <= 120 and 128 <= task['memory_mb'] <= 32768):
            raise ValueError('Invalid task resource estimate')
        if not isinstance(task['priority'], int) or task['status'] not in {'ready', 'blocked'}:
            raise ValueError('Invalid priority/readiness')
        if not task['acceptance'] or not task['brief']:
            raise ValueError('Missing acceptance or brief')
    graph = {t['id']: t.get('depends_on', []) for t in catalog['tasks']}
    for task in catalog['tasks']:
        if not set(task.get('independent_of', [])).issubset(task.get('depends_on', [])):
            raise ValueError('Independent replay must depend on its original task')
    def visit(node, path):
        if node not in ids or node in path:
            raise ValueError('Missing or cyclic dependency')
        for dep in graph[node]:
            visit(dep, path | {node})
    for ident in ids:
        visit(ident, set())
    return catalog


def task_digest(task):
    return hashlib.sha256(json.dumps(task, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def empty_state():
    return {'schema': SCHEMA, 'tasks': {}, 'requests': {}}


def active(record, now):
    return record.get('status') == 'leased' and record.get('expires', 0) > now


def dependencies_ready(task, tasks, records):
    def accepted(ident):
        record = records.get(ident, {})
        return (record.get('status') == 'accepted'
                and record.get('task_digest') == task_digest(tasks[ident])
                and tasks[ident]['status'] == 'ready'
                and all(accepted(dep) for dep in tasks[ident].get('depends_on', [])))
    return all(accepted(dep) for dep in task.get('depends_on', []))


def transition(state, catalog, *, actor, request_id, command, now, maintainer=False):
    """Return a new state and stable response. `now` is coordinator time, never client time."""
    validate_catalog(catalog)
    if state.get('schema') != SCHEMA:
        raise ValueError('Unsupported queue state')
    if not re.fullmatch(r'[A-Za-z0-9-]{1,39}', actor):
        raise ValueError('Invalid GitHub login')
    actor = actor.lower()
    if request_id in state['requests']:
        return copy.deepcopy(state), state['requests'][request_id]
    if len(state['requests']) >= 5000:
        raise ValueError('Pilot request limit reached; maintainer must archive before continuing')
    result = copy.deepcopy(state)
    records = result['tasks']
    tasks = {t['id']: t for t in catalog['tasks']}
    parts = command.strip().split()
    reply = {'ok': False, 'message': 'Invalid command. See docs/volunteer-compute.md.'}
    def finish(message, ok=False, **fields):
        response = dict(ok=ok, message=message, **fields)
        result['requests'][request_id] = response
        return result, response
    if not parts or parts[0] != '/oc':
        return finish(reply['message'])
    if len(parts) == 5 and parts[1] == 'claim':
        kind, minutes, memory = parts[2:]
        if kind not in {'compute', 'lean', 'agent'} or not minutes.isdigit() or not memory.isdigit():
            return finish('Use /oc claim compute|lean|agent MINUTES MEMORY_MB.')
        minutes, memory = int(minutes), int(memory)
        if not (1 <= minutes <= 120 and 128 <= memory <= 32768):
            return finish('Offer 1–120 minutes and 128–32768 MB.')
        held = [(key, value) for key, value in records.items() if active(value, now) and value['owner'] == actor]
        if held:
            ident, record = held[0]
            return finish('You already hold a task; finish or release it first.', True,
                          task=ident, lease=record['lease'], expires=record['expires'])
        eligible = []
        for task in tasks.values():
            record = records.get(task['id'], {})
            if task['status'] != 'ready' or task['kind'] != kind:
                continue
            if task['minutes'] > minutes or task['memory_mb'] > memory:
                continue
            if active(record, now) or record.get('status') in {'submitted', 'accepted'}:
                continue
            if not dependencies_ready(task, tasks, records):
                continue
            if any(records.get(dep, {}).get('owner') == actor for dep in task.get('independent_of', [])):
                continue
            eligible.append(task)
        if not eligible:
            return finish('No eligible task is available. Nothing has been reserved.')
        task = sorted(eligible, key=lambda t: (-t['priority'], t['id']))[0]
        # GitHub comment ID is unique and stable across workflow reruns.
        lease = str(request_id)
        records[task['id']] = dict(status='leased', owner=actor, lease=lease,
                                  started=now, expires=now + LEASE_SECONDS, source=task['source'],
                                  task_digest=task_digest(task))
        return finish('Reserved. Review the pinned task before executing it.', True,
                      task=task['id'], lease=lease, expires=now + LEASE_SECONDS)
    if len(parts) not in {4, 5}:
        return finish(reply['message'])
    action, ident, lease = parts[1:4]
    record = records.get(ident)
    if ident not in tasks or not record or record.get('lease') != lease:
        return finish('Unknown task or stale lease. No change made.')
    if action in {'accept', 'reopen'}:
        if not maintainer or len(parts) != 5 or record['status'] not in ({'submitted'} if action == 'accept' else {'submitted', 'accepted'}):
            return finish('Only a maintainer may accept or reopen a submitted result, with a review URL.')
        if action == 'accept' and (tasks[ident]['status'] != 'ready' or record.get('task_digest') != task_digest(tasks[ident]) or not dependencies_ready(tasks[ident], tasks, records)):
            return finish('Task changed or was withdrawn; reopen and review the new scope first.')
        url = parts[4]
        if not valid_artifact(url):
            return finish('Supply a public GitHub review link.')
        record.update(status='accepted' if action == 'accept' else 'ready', review=url)
        return finish('Review recorded; evidence scope remains defined by the task.', True, task=ident)
    if record['owner'] != actor or not active(record, now):
        return finish('Only the current unexpired lease owner may update this task.')
    if tasks[ident]['status'] != 'ready' or record.get('task_digest') != task_digest(tasks[ident]) or not dependencies_ready(tasks[ident], tasks, records):
        return finish('Task was withdrawn or changed. Stop and contact a maintainer.')
    if action == 'heartbeat' and len(parts) == 4:
        record['expires'] = min(now + LEASE_SECONDS, record['started'] + MAX_SESSION_SECONDS)
        return finish('Lease renewed within the eight-hour session limit.', True,
                      task=ident, lease=lease, expires=record['expires'])
    if action == 'release' and len(parts) == 4:
        record['status'] = 'ready'
        return finish('Released. Preserve your partial handoff in the linked task.', True, task=ident)
    if action == 'submit' and len(parts) == 5 and valid_artifact(parts[4]):
        record.update(status='submitted', artifact=parts[4], submitted=now)
        return finish('Result awaits review. Submission does not establish correctness.', True, task=ident)
    return finish(reply['message'])


def valid_artifact(url):
    # Store a link only; the privileged coordinator never fetches its contents.
    return bool(re.fullmatch(r'https://github\.com/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+/(?:pull/\d+|issues/\d+|commit/[a-f0-9]{40})(?:#[A-Za-z0-9_-]+)?', url))


def transact(store, catalog, request, attempts=32):
    """Compare-and-swap with a fresh selection after every conflicting write."""
    for _ in range(attempts):
        state, version = store.read()
        updated, reply = transition(state, catalog, **request)
        if updated == state or store.compare_and_swap(version, updated):
            return reply
    raise RuntimeError('Queue busy; no reservation confirmed. Retry with a new request.')
