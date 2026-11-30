"""Real Docker integration, opt-in via VOLUNTEER_TEST_IMAGE. No model/API credentials."""
import argparse
import json
import os
from pathlib import Path
import tempfile
import time
import unittest
from unittest.mock import patch

import client
from policy import task_digest

IMAGE = os.environ.get('VOLUNTEER_TEST_IMAGE')
CATALOG = json.loads(Path(__file__).with_name('tasks.json').read_text())
TASK = CATALOG['tasks'][0]


@unittest.skipUnless(IMAGE, 'Set VOLUNTEER_TEST_IMAGE to a reviewed, locally pulled digest')
class ContainerTests(unittest.TestCase):
    def run_worker(self, output, command=None, lease_seconds=300):
        args = argparse.Namespace(task=TASK['id'], repo=client.HERE.parents[1], output=output,
            minutes=30, cpus=1, memory_mb=512, image=IMAGE, execute=True, lease='integration-fixture')
        record = dict(status='leased', owner='fixture', lease=args.lease,
                      expires=time.time() + lease_seconds, task_digest=task_digest(TASK))
        with patch.object(client, 'read_state', return_value={'tasks': {TASK['id']: record}}), \
             patch.object(client, 'read_catalog', return_value=CATALOG), \
                 patch.object(client, 'gh', return_value={'login': 'fixture'}):
            if command:
                with patch.object(client, 'commands', return_value=command):
                    client.run_task(args, CATALOG)
            else:
                client.run_task(args, CATALOG)
        return json.loads((output / 'receipt.json').read_text())

    def test_pinned_arithmetic_replay_inside_container(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / 'attempt'
            receipt = self.run_worker(output)
            self.assertEqual(receipt['status'], 'check-passed-unreviewed', (output / 'output.log').read_text())
            self.assertEqual((output / 'output.log').read_text().strip(), '12166')
            self.assertFalse((output / 'source/.git').exists())
            self.assertEqual(receipt['source'], TASK['source'])

    def test_timeout_is_enforced_inside_container_and_container_removed(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / 'attempt'
            receipt = self.run_worker(output, ['python3', '-c', 'import time; time.sleep(60)'], lease_seconds=65)
            self.assertEqual(receipt['status'], 'timed-out', (output / 'output.log').read_text())
            self.assertLess(receipt['elapsed_seconds'], 25)
            self.assertIn('timeout', receipt['command'])
            name = receipt['command'][receipt['command'].index('--name') + 1]
            import subprocess
            self.assertNotEqual(subprocess.run(['docker', 'inspect', name], capture_output=True).returncode, 0)

    def test_readonly_source_and_host_receipt_separation(self):
        code = """from pathlib import Path
import os
assert not os.environ.get('GH_TOKEN')
assert not os.environ.get('GITHUB_TOKEN')
assert not Path('/var/run/docker.sock').exists()
try:
    Path('/work/unauthorized.txt').write_text('must fail')
except OSError:
    pass
else:
    raise AssertionError('source was writable')
# Untrusted task output must not redirect the host receipt writer.
Path('/output/receipt.json').symlink_to('/tmp/not-the-host-receipt')
print('containment fixture passed')
"""
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / 'attempt'
            receipt = self.run_worker(output, ['python3', '-c', code])
            self.assertEqual(receipt['status'], 'check-passed-unreviewed', (output / 'output.log').read_text())
            self.assertFalse((output / 'receipt.json').is_symlink())
            self.assertEqual((output / 'output.log').read_text().strip(), 'containment fixture passed')
            self.assertFalse((output / 'source/unauthorized.txt').exists())


if __name__ == '__main__':
    unittest.main()
