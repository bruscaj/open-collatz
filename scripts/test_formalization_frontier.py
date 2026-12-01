import copy
import unittest

from formalization_frontier import Invalid, action, associate, digest, project


class Frontier(unittest.TestCase):
    def setUp(self):
        src = {'kind': 'git', 'repository': 'example/math', 'commit': 'a' * 40,
               'path': 'Theorem.lean', 'locator': 'Example.theorem'}
        credit = {'status': 'documented', 'names': ['Author A'], 'basis': src}
        self.claims = {'claims': [{'id': 'REL-1'}, {'id': 'REL-2'}]}
        self.doc = {'schema': 1,
                    'results': [{'id': 'REL-1', 'source': src, 'authors': credit, 'citation': 'A, theorem'},
                                {'id': 'REL-2', 'source': src, 'authors': credit, 'citation': 'A, other theorem'}],
                    'artifacts': [{'id': 'proof-a', 'source': src, 'credit': credit, 'toolchain': 'Lean 4.24.0',
                                   'reuse': 'MIT', 'proof': {'status': 'reference-only'}}],
                    'links': [{'id': 'link-a', 'result': 'REL-1', 'artifact': 'proof-a', 'coverage': 'unassessed',
                               'scope': 'possible link', 'limits': 'not checked', 'assessment': {'status': 'unassessed'},
                               'mapping_credit': credit, 'ai_assistance': 'none'}]}
        self.campaign = {'campaign': {'id': 'sample'},
                         'statements': [{'id': 's', 'statement': 'A precise candidate', 'evidence': ['e']}],
                         'obligations': [{'id': 'o', 'statement': 's', 'kind': 'formalization',
                                          'state': 'candidate', 'evidence': ['e']}],
                         'evidence': [{'id': 'e', 'claim_id': 'REL-1'}]}

    def test_preserve_records_and_no_reservations(self):
        before = copy.deepcopy(self.doc)
        view = project(self.doc, self.claims)
        self.assertEqual(self.doc, before)
        self.assertFalse(view['reservation_enabled'])
        self.assertFalse(view['proof_verification_performed'])
        self.assertEqual(view['catalogue_sha256'], digest(self.doc))
        self.assertEqual(view['claims_sha256'], digest(self.claims))
        self.assertEqual(view['results'][0]['formalizations'][0]['suggested_action'], 'assess-correspondence')
        self.assertEqual(view['results'][1]['suggested_action'], 'search-existing-references')
        self.assertEqual(view['results'][0]['result']['authors']['names'], ['Author A'])
        self.assertEqual(view['results'][0]['formalizations'][0]['artifact']['credit']['names'], ['Author A'])

    def test_action_axes(self):
        for coverage, proof, expected in [
            ('equivalent', 'open-statement', 'inspect-open-statement'),
            ('equivalent', 'reference-only', 'inspect-existing-evidence'),
            ('partial', 'historical-inventory', 'inspect-documented-limit'),
            ('supporting', 'reproduced', 'inspect-documented-limit'),
            ('related', 'reproduced', 'inspect-relevance'),
            ('stronger', 'reproduced', 'review-exact-scope'),
        ]:
            with self.subTest(coverage=coverage, proof=proof):
                self.assertEqual(action({'coverage': coverage}, {'proof': {'status': proof}}), expected)

    def test_explicit_association(self):
        validated = []
        def validator(c, claims):
            validated.append((c, claims))
        original = project(self.doc, self.claims)
        out = associate(original, self.campaign, [('REL-1', 'o')], self.claims, validator)
        self.assertEqual(validated, [(self.campaign, self.claims)])
        self.assertEqual(original['related_obligations'], [])
        row = out['related_obligations'][0]
        self.assertEqual(row['relationship'], 'related-obligation-only')
        self.assertEqual(row['obligation']['state'], 'candidate')
        self.assertFalse(row['claimable'])
        self.assertEqual(out['campaign_sha256'], digest(self.campaign))

    def test_reject_unsupported_association(self):
        for bindings in [[('REL-2', 'o')], [('REL-1', 'missing')], [('REL-1', 'o'), ('REL-1', 'o')]]:
            with self.subTest(bindings=bindings), self.assertRaises(Invalid):
                associate(project(self.doc, self.claims), self.campaign, bindings, self.claims, lambda *_: None)
        self.campaign['obligations'][0]['state'] = 'withdrawn'
        with self.assertRaises(Invalid):
            associate(project(self.doc, self.claims), self.campaign, [('REL-1', 'o')], self.claims, lambda *_: None)

    def test_campaign_validation_failure_propagates(self):
        def reject(*_):
            raise Invalid('bad campaign')
        with self.assertRaisesRegex(Invalid, 'bad campaign'):
            associate(project(self.doc, self.claims), self.campaign, [('REL-1', 'o')], self.claims, reject)


if __name__ == '__main__':
    unittest.main()
