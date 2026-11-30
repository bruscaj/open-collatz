"""Safety checks for the public snapshot publisher; no network or GitHub writes."""
import base64
import importlib.util
import json
from pathlib import Path
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('refresh_site_snapshot', Path(__file__).with_name('refresh-site-snapshot.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class SnapshotTests(unittest.TestCase):
    def snapshot(self):
        return {'capturedAt': '2026-11-30T00:00:00Z', 'revision': 'a' * 40,
                'views': {'issues': [], 'pulls': [], 'releases': [], 'claims': {'claims': []}},
                'comments': [], 'contributors': []}

    def test_preview_never_writes(self):
        with patch.object(module, 'api', return_value={'sha': 'original'}) as api, \
             patch.object(module, 'build_snapshot', return_value=self.snapshot()):
            module.refresh()
        self.assertEqual(api.call_count, 1)

    def test_write_uses_original_blob_sha(self):
        with patch.object(module, 'api', side_effect=[{'sha': 'original'}, {}]) as api, \
             patch.object(module, 'build_snapshot', return_value=self.snapshot()):
            module.refresh(True)
        args = api.call_args.args
        self.assertEqual(args[1], 'PUT')
        self.assertEqual(args[2]['sha'], 'original')
        self.assertEqual(args[2]['branch'], 'site-data')
        self.assertEqual(json.loads(base64.b64decode(args[2]['content'])), self.snapshot())

    def test_conflicting_update_is_reported(self):
        with patch.object(module, 'api', side_effect=[{'sha': 'original'}, RuntimeError('conflict')]), \
             patch.object(module, 'build_snapshot', return_value=self.snapshot()):
            with self.assertRaises(RuntimeError):
                module.refresh(True)

    def test_failed_or_malformed_fetch_never_writes(self):
        bad = self.snapshot()
        bad['views']['issues'] = {'error': 'quota'}
        with patch.object(module, 'api', return_value={'sha': 'original'}) as api, \
             patch.object(module, 'build_snapshot', return_value=bad):
            with self.assertRaises(ValueError):
                module.refresh(True)
            self.assertEqual(api.call_count, 1)
        with patch.object(module, 'api', return_value={'sha': 'original'}) as api, \
             patch.object(module, 'build_snapshot', side_effect=RuntimeError('network')):
            with self.assertRaises(RuntimeError):
                module.refresh(True)
            self.assertEqual(api.call_count, 1)


if __name__ == '__main__':
    unittest.main()
