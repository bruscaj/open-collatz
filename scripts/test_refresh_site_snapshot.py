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
        claims = {'claims': []}
        catalogue = {'schema': 1, 'results': [], 'artifacts': [], 'links': []}
        return {'capturedAt': '2026-11-30T00:00:00Z', 'revision': 'a' * 40,
                'views': {'issues': [], 'pulls': [], 'releases': [], 'claims': claims,
                          'formalization_frontier': module.project(catalogue, claims)},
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


    def test_claims_and_formalization_catalogue_share_one_revision(self):
        revision = 'a' * 40
        claims = {'claims': [{'id': 'REL-1', 'lean_declarations': ['A.t']},
                             {'id': 'UPDATE-REGISTER'}]}
        catalogue = {'schema': 1, 'results': [], 'artifacts': [], 'links': []}
        def encoded(data):
            return {'content': base64.b64encode(json.dumps(data).encode()).decode()}
        def api(endpoint):
            if endpoint.endswith('/commits/main'):
                return {'sha': revision}
            if endpoint.endswith('/contents/claims.json?ref=' + revision):
                return encoded(claims)
            if endpoint.endswith('/contents/library/formalization-links.json?ref=' + revision):
                return encoded(catalogue)
            if '/contents/' in endpoint:
                raise AssertionError('unpinned source request: ' + endpoint)
            return []
        with patch.object(module, 'api', side_effect=api):
            snapshot = module.build_snapshot()
        self.assertEqual(snapshot['revision'], revision)
        self.assertEqual(snapshot['views']['claims'], claims)
        view = snapshot['views']['formalization_frontier']
        self.assertEqual(view, module.project(catalogue, claims))
        self.assertEqual([r['index_category'] for r in view['claim_frontier']],
                         ['named-only', 'record-only'])

    def test_stale_projection_never_published(self):
        snapshot = self.snapshot()
        snapshot['views']['claims']['claims'].append({'id': 'REL-1'})
        with patch.object(module, 'api', return_value={'sha': 'original'}) as api, \
             patch.object(module, 'build_snapshot', return_value=snapshot):
            with self.assertRaises(ValueError):
                module.refresh(True)
            self.assertEqual(api.call_count, 1)


if __name__ == '__main__':
    unittest.main()
