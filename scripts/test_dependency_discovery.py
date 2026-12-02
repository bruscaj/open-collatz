import copy
import unittest

from dependency_discovery import conditional_impact, reference_reuse


class Reuse(unittest.TestCase):
    def test_distinct_name_and_pinned_reference_axes(self):
        claims = {'claims': [{'id': 'A', 'lean_declarations': ['N.t']},
                             {'id': 'B', 'lean_declarations': ['N.t', 'N.u']}]}
        src = {'repository': 'a/b', 'commit': 'a' * 40, 'path': 'P.lean', 'locator': 'N.t'}
        artifact = {'id': 'p', 'source': src}
        def row(ident, coverage):
            return {'result': {'id': ident}, 'formalizations': [{'artifact': artifact,
                     'link': {'id': ident + '-p', 'result': ident, 'artifact': 'p', 'coverage': coverage,
                              'assessment': {'status': 'source-inspected'}}}]}
        rows = [row('A', 'supporting'), row('B', 'partial')]
        before = copy.deepcopy((claims, rows))
        result = reference_reuse(claims, rows)
        self.assertEqual(result['name_overlaps'], [{'declaration': 'N.t', 'claims': ['A', 'B']}])
        self.assertEqual(len(result['shared_pinned_artifacts']), 1)
        self.assertEqual([l['coverage'] for l in result['shared_pinned_artifacts'][0]['links']], ['supporting', 'partial'])
        self.assertFalse(result['logical_dependency_inferred'])
        self.assertEqual((claims, rows), before)
        other = copy.deepcopy(rows)
        other[1]['formalizations'][0]['artifact'] = {'id': 'q', 'source': dict(src, commit='b' * 40)}
        other[1]['formalizations'][0]['link']['artifact'] = 'q'
        self.assertEqual(reference_reuse(claims, other)['shared_pinned_artifacts'], [])
        self.assertEqual(reference_reuse(claims, [])['name_overlaps'], result['name_overlaps'])
        other[1]['formalizations'][0]['artifact']['source']['commit'] = src['commit']
        with self.assertRaises(ValueError):
            reference_reuse(claims, other)


class Impact(unittest.TestCase):
    def setUp(self):
        def route(ident, conclusion, premises, status='source-mapped'):
            return dict(id=ident, conclusion=conclusion, premises=premises, status=status)
        def obligation(ident, statement, kind='research', state='open'):
            return dict(id=ident, statement=statement, kind=kind, state=state)
        self.campaign = {'campaign': {'id': 'test', 'roots': ['root-a', 'root-b']},
                         'statements': [{'id': s} for s in ['root-a', 'root-b', 'x', 'y', 'z', 'w']],
                         'reductions': [route('and', 'root-a', ['x', 'y']), route('alternative', 'root-a', ['z']),
                                        route('shared', 'root-b', ['x']), route('candidate', 'root-b', ['w'], 'candidate'),
                                        route('rejected', 'root-a', ['w'], 'rejected')],
                         'obligations': [obligation('x1', 'x'), obligation('x2', 'x', 'formalization'),
                                         obligation('y1', 'y'), obligation('z1', 'z'), obligation('w1', 'w'),
                                         obligation('direct', 'root-a'), obligation('review', 'root-b', 'review'),
                                         obligation('withdrawn', 'root-b', state='withdrawn')]}
        self.calls = []

    def impact(self, assumed):
        result = conditional_impact(self.campaign, {}, assumed, lambda *args: self.calls.append(args))
        self.assertEqual(self.calls[-1], (self.campaign, {}))
        return result, {c['statement']: c for c in result['candidates']}

    def test_and_or_and_excluded_routes(self):
        before = copy.deepcopy(self.campaign)
        result, candidates = self.impact([])
        self.assertEqual(candidates['x']['newly_derived_roots'], ['root-b'])
        self.assertEqual(candidates['x']['obligations'], ['x1', 'x2'])
        self.assertEqual(candidates['y']['newly_derived_roots'], [])
        self.assertEqual(candidates['z']['newly_derived_roots'], ['root-a'])
        self.assertEqual(candidates['w']['newly_derived'], [])
        self.assertTrue(candidates['root-a']['directly_assumed_root'])
        self.assertEqual(candidates['root-a']['newly_derived_roots'], [])
        self.assertNotIn('root-b', candidates)
        self.assertEqual(result['excluded_routes'], ['candidate', 'rejected'])
        self.assertEqual(before, self.campaign)
        self.assertFalse(result['proof_verification_performed'])

    def test_marginal_given_hypothesis(self):
        result, candidates = self.impact(['y'])
        self.assertNotIn('y', candidates)
        self.assertEqual(candidates['x']['newly_derived_roots'], ['root-a', 'root-b'])
        self.assertEqual(candidates['x']['witnesses'], {'root-a': 'and', 'root-b': 'shared'})
        self.assertEqual(result['baseline_roots'], [])
        result, candidates = self.impact(['z'])
        self.assertEqual(result['baseline_roots'], ['root-a'])
        self.assertNotIn('root-a', candidates)
        self.assertEqual(candidates['x']['newly_derived_roots'], ['root-b'])

    def test_validation_and_hypothesis_errors(self):
        for bad in [['x', 'x'], ['missing'], [None], 'x']:
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                self.impact(bad)
        with self.assertRaisesRegex(ValueError, 'bad graph'):
            conditional_impact(self.campaign, {}, [], lambda *_: (_ for _ in ()).throw(ValueError('bad graph')))


if __name__ == '__main__':
    unittest.main()
