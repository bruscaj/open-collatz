"""Opt-in full pinned legacy Lean reproduction inside the volunteer container."""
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

IMAGE = os.environ.get('VOLUNTEER_LEAN_TEST_IMAGE')
CATALOG = json.loads(Path(__file__).with_name('tasks.json').read_text())
TASK = next(t for t in CATALOG['tasks'] if t['kind'] == 'lean')


@unittest.skipUnless(IMAGE, 'Set VOLUNTEER_LEAN_TEST_IMAGE to a prepared immutable image')
class LeanContainerTests(unittest.TestCase):
    def test_all_four_pinned_projects_and_axiom_audits(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / 'attempt'
            args = argparse.Namespace(task=TASK['id'], repo=client.HERE.parents[1], output=output,
                minutes=120, cpus=2, memory_mb=4096, image=IMAGE, execute=True, lease='lean-fixture')
            record = dict(status='leased', owner='fixture', lease=args.lease,
                          expires=time.time() + 1100, task_digest=task_digest(TASK))
            with patch.object(client, 'read_state', return_value={'tasks': {TASK['id']: record}}), \
                 patch.object(client, 'read_catalog', return_value=CATALOG), \
                 patch.object(client, 'gh', return_value={'login': 'fixture'}):
                client.run_task(args, CATALOG)
            receipt = json.loads((output / 'receipt.json').read_text())
            self.assertEqual(receipt['status'], 'check-passed-unreviewed',
                             (output / 'output.log').read_text()[-12000:])
            report = json.loads((output / 'results/lean-report.json').read_text())
            self.assertEqual(set(report['projects']), {'frontier', 'inverse', 'perturbed', 'sprint'})
            self.assertEqual(report['status'], 'passed')
            print('Four pinned Lean projects built; inventory and axiom audits passed.')


if __name__ == '__main__':
    unittest.main()
