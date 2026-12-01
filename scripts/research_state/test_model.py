import copy
from pathlib import Path
import tempfile
import unittest

from model import Invalid, cuts, load, preview, validate

ROOT = Path(__file__).resolve().parents[2]
PILOTS = ROOT / 'research' / 'state' / 'pilots'


class StateTests(unittest.TestCase):
    def setUp(self):
        self.doc = load(PILOTS / 'rel21.json')
        self.small = load(PILOTS / 'rel03.json')

    def test_real_fixtures(self):
        for doc in (self.doc, self.small):
            self.assertEqual(validate(doc, {'claims': [{'id': 'REL-21'}, {'id': 'REL-03'}]}), doc)

    def test_unknown_canonical_claim(self):
        with self.assertRaisesRegex(Invalid, 'unknown canonical claim'):
            validate(self.doc, {'claims': []})

    def test_all_canonical_claim_id_families(self):
        for ident in ("REL-O3-H1", "REL-EXT-O3PRIME", "DRAFT-70-X", "UPDATE-REGISTER"):
            with self.subTest(ident=ident):
                doc = copy.deepcopy(self.doc)
                doc["evidence"][0]["claim_id"] = ident
                validate(doc, {"claims": [{"id": "REL-21"}, {"id": ident}]})
                with self.assertRaisesRegex(Invalid, "unknown canonical claim"):
                    validate(doc, {"claims": [{"id": "REL-21"}]})
        doc = copy.deepcopy(self.doc)
        doc["evidence"][0]["claim_id"] = "external-unregistered"
        with self.assertRaisesRegex(Invalid, "invalid claim id"):
            validate(doc)

    def test_duplicate_id(self):
        self.doc['statements'].append(copy.deepcopy(self.doc['statements'][0]))
        with self.assertRaisesRegex(Invalid, 'duplicate'):
            validate(self.doc)

    def test_duplicate_json_key(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'bad.json'
            path.write_text('{"schema":1,"schema":2}')
            with self.assertRaisesRegex(Invalid, 'duplicate JSON key'):
                load(path)

    def test_dangling_reference(self):
        self.doc['reductions'][0]['premises'] = ['missing']
        with self.assertRaisesRegex(Invalid, 'unknown reference'):
            validate(self.doc)

    def test_no_fake_verified_state(self):
        self.doc['obligations'][0]['state'] = 'proved'
        with self.assertRaisesRegex(Invalid, 'unsupported obligation state'):
            validate(self.doc)

    def test_no_promotion_without_evidence(self):
        self.doc['reductions'][-1]['status'] = 'source-mapped'
        with self.assertRaisesRegex(Invalid, 'historical Lean assembly'):
            validate(self.doc)

    def test_no_unpinned_evidence(self):
        self.doc['evidence'][0]['source']['commit'] = 'main'
        with self.assertRaisesRegex(Invalid, 'immutable commit'):
            validate(self.doc)

    def test_no_path_escape(self):
        self.doc['evidence'][0]['source']['path'] = '../private'
        with self.assertRaisesRegex(Invalid, 'unsafe path'):
            validate(self.doc)

    def test_historical_requires_receipt(self):
        del self.doc['evidence'][0]['assurance']
        with self.assertRaisesRegex(Invalid, 'receipt'):
            validate(self.doc)

    def test_cycle(self):
        self.doc['reductions'][0]['conclusion'] = 'complement-capture'
        with self.assertRaisesRegex(Invalid, 'cycle'):
            validate(self.doc)

    def test_cuts_preserve_alternatives_and_unresolved_premises(self):
        result = cuts(self.doc, 'global-capture')
        self.assertEqual(len(result), 4)
        self.assertEqual({tuple(x['unresolved_statements']) for x in result}, {('global-capture',), ('b1-capture',), ('complement-capture',)})
        self.assertEqual(sum(x['unresolved_statements'] == ['complement-capture'] for x in result), 2)
        self.assertFalse(any('candidate-progress' in x['conditional_assemblies'] for x in result))
        self.assertTrue(all(x['unresolved_statements'] for x in result))

    def test_and_route(self):
        # Synthetic structure: no mathematical validity is implied.
        self.doc['reductions'][0]['premises'].append('complement-progress')
        result = cuts(self.doc, 'global-capture')
        self.assertIn(['b1-capture', 'complement-progress'], [x['unresolved_statements'] for x in result])

    def test_cap_is_fail_closed(self):
        with self.assertRaisesRegex(Invalid, 'limit exceeded'):
            cuts(self.doc, 'global-capture', 1)

    def test_adapters_do_not_publish_or_mutate(self):
        before = copy.deepcopy(self.small)
        for target in ('github', 'choir', 'opn'):
            result = preview(self.small, target)
            self.assertFalse(result['publication_enabled'])
            self.assertTrue(result['briefs'][0]['blocked_by'])
            self.assertEqual(result['briefs'][0]['obligation']['id'], 'formalize-prefix')
        self.assertEqual(self.small, before)
        self.assertIn('no compiled target signature', preview(self.small, 'choir')['briefs'][0]['blocked_by'])

    def test_preview_keeps_all_graph_nodes(self):
        result = preview(self.doc, "opn")
        self.assertEqual(result["statements"], self.doc["statements"])
        self.assertEqual(result["obligations"], self.doc["obligations"])
        self.assertEqual(result["reductions"], self.doc["reductions"])

    def test_obstruction_preserved(self):
        result = preview(self.doc, 'opn')
        self.assertEqual(result['attempts'][0]['outcome'], 'obstruction')
        self.assertIn('not capture', next(x['scope'] for x in result['source_records'] if x['id'] == 'guard-obstruction'))


if __name__ == '__main__':
    unittest.main()
