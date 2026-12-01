import copy
import unittest

from catalogue_discovery import claim_frontier, digest, validate_public_projection
from dependency_discovery import reference_reuse


class CatalogueDiscovery(unittest.TestCase):
    def setUp(self):
        self.claims = {'claims': [
            {'id': 'REL-1', 'lean_declarations': ['A.t'], 'lean_coverage': 'supporting lemma only'},
            {'id': 'REL-O3-H1', 'lean_declarations': ['B.t']},
            {'id': 'DRAFT-70-X', 'lean_declarations': [], 'lean_coverage': 'historical proof reported'},
            {'id': 'UPDATE-REGISTER'},
        ]}
        self.rows = [{'result': {'id': 'REL-1', 'authors': {'names': ['A']}},
                      'formalizations': [{'artifact': {'id': 'a', 'source': {'repository': 'a/b', 'commit': 'a' * 40,
                                         'path': 'P.lean', 'locator': 'A.t'}},
                                          'link': {'id': 'l', 'result': 'REL-1', 'artifact': 'a',
                                                   'coverage': 'supporting', 'assessment': {'status': 'source-inspected'}}}]},
                     {'result': {'id': 'UPDATE-REGISTER'}, 'formalizations': []},
                     {'result': {'id': 'external-theorem'}, 'formalizations': []}]

    def view(self):
        return {'schema': 1, 'kind': 'formalization-discovery-preview',
                'publication_enabled': False, 'reservation_enabled': False,
                'proof_verification_performed': False, 'related_obligations': [],
                'catalogue_sha256': 'a' * 64, 'claims_sha256': digest(self.claims),
                'results': self.rows, 'claim_frontier': claim_frontier(self.claims, self.rows),
                'reference_reuse': reference_reuse(self.claims, self.rows)}

    def test_complete_ordered_navigation(self):
        before = copy.deepcopy((self.claims, self.rows))
        rows = claim_frontier(self.claims, self.rows)
        self.assertEqual([r['claim_id'] for r in rows], [c['id'] for c in self.claims['claims']])
        self.assertEqual([r['index_category'] for r in rows], ['linked', 'named-only', 'record-only', 'record-only'])
        self.assertEqual([r['formalization_link_count'] for r in rows], [1, 0, 0, 0])
        self.assertEqual([r['named_declaration_count'] for r in rows], [1, 1, 0, 0])
        self.assertTrue(rows[-1]['has_result_reference'])
        self.assertFalse(any(r['claimable'] for r in rows))
        self.assertEqual(rows[2]['suggested_action'], 'inspect-recorded-coverage')
        self.assertEqual((self.claims, self.rows), before)

    def test_empty_and_external_only(self):
        self.assertEqual(claim_frontier({'claims': []}, self.rows), [])
        self.assertEqual(len(claim_frontier(self.claims, [])), 4)

    def test_invalid_canonical_metadata(self):
        for edit in [lambda c: c['claims'].append(c['claims'][0]),
                     lambda c: c['claims'][0].update(id='../../bad'),
                     lambda c: c['claims'][0].update(lean_declarations='A.t'),
                     lambda c: c['claims'][0].update(lean_declarations=['A.t', 'A.t']),
                     lambda c: c['claims'][0].update(lean_declarations=[None])]:
            c = copy.deepcopy(self.claims)
            edit(c)
            with self.subTest(c=c), self.assertRaises(ValueError):
                claim_frontier(c, self.rows)
        with self.assertRaises(ValueError):
            claim_frontier(self.claims, self.rows + self.rows[:1])

    def test_validate_projection(self):
        view = self.view()
        self.assertIs(validate_public_projection(view, self.claims), view)
        for edit in [lambda v: v.update(claims_sha256='0' * 64),
                     lambda v: v.update(reservation_enabled=True),
                     lambda v: v.update(proof_verification_performed=True),
                     lambda v: v.update(schema=True),
                     lambda v: v['claim_frontier'].pop(),
                     lambda v: v['claim_frontier'][0].update(claimable=True),
                     lambda v: v['claim_frontier'][1].update(index_category='linked'),
                     lambda v: v.update(related_obligations=[{}]),
                     lambda v: v['reference_reuse'].update(logical_dependency_inferred=True)]:
            candidate = copy.deepcopy(view)
            edit(candidate)
            with self.subTest(candidate=candidate), self.assertRaises(ValueError):
                validate_public_projection(candidate, self.claims)
        changed = copy.deepcopy(self.claims)
        changed['claims'][0]['lean_coverage'] = 'different scope'
        with self.assertRaises(ValueError):
            validate_public_projection(view, changed)


if __name__ == '__main__':
    unittest.main()
