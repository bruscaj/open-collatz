import copy
import unittest

from research_allocation import MAX_OPTIONS, allocate


class Allocation(unittest.TestCase):
    def setUp(self):
        def route(ident, conclusion, premises, status='source-mapped'):
            return dict(id=ident, conclusion=conclusion, premises=premises, status=status)
        def obligation(ident, statement, kind='research', state='open'):
            return dict(id=ident, statement=statement, kind=kind, state=state)
        self.campaign = {'campaign': {'id': 'example', 'roots': ['r', 's']},
                         'statements': [{'id': s} for s in ['r', 's', 'x', 'y', 'z', 'w']],
                         'reductions': [route('both', 'r', ['x', 'y']), route('alt', 'r', ['z']),
                                        route('reuse', 's', ['x', 'y']), route('candidate', 's', ['w'], 'candidate'),
                                        route('rejected', 'r', ['w'], 'rejected')],
                         'obligations': [obligation('x1', 'x'), obligation('x2', 'x', 'formalization'),
                                         obligation('y1', 'y'), obligation('z1', 'z'), obligation('w1', 'w'),
                                         obligation('direct', 'r'), obligation('review', 's', 'review'),
                                         obligation('withdrawn', 's', state='withdrawn')]}
        self.scenario = {'schema': 1, 'purpose': 'synthetic test, no real effort estimates',
                         'budget': {'human': 2, 'compute': 2}, 'units': {'human': 'test units', 'compute': 'test units'},
                         'root_weights': {'r': 3, 's': 4}, 'assumed': [], 'estimates': {}}
        self.calls = []

    def costs(self, **options):
        self.scenario['estimates'] = {k: {'cost': {'human': h, 'compute': c}, 'basis': 'synthetic'}
                                      for k, (h, c) in options.items()}

    def solve(self):
        before = copy.deepcopy((self.campaign, self.scenario))
        output = allocate(self.campaign, {}, self.scenario, lambda *args: self.calls.append(args))
        self.assertEqual((self.campaign, self.scenario), before)
        self.assertEqual(self.calls[-1], (self.campaign, {}))
        self.assertFalse(output['claimable'])
        self.assertFalse(output['proof_verification_performed'])
        return output

    def test_complementarity_beats_individual_alternative(self):
        self.costs(x1=(1, 1), y1=(1, 1), z1=(1, 0), w1=(0, 1))
        out = self.solve()
        self.assertEqual(out['maximum_conditional_root_value'], 7)
        self.assertEqual(len(out['optimal_resource_frontier']), 1)
        plan = out['optimal_resource_frontier'][0]['representative']
        self.assertEqual(plan['obligations'], ['x1', 'y1'])
        self.assertEqual(plan['derived_roots'], ['r', 's'])
        self.assertEqual(plan['activated_routes'], ['both', 'reuse'])
        self.assertEqual(out['excluded_routes'], ['candidate', 'rejected'])

    def test_pareto_tradeoffs_and_duplicate_statement_alternatives(self):
        self.costs(x1=(2, 0), x2=(0, 2), y1=(0, 1))
        self.scenario['budget']['compute'] = 3
        out = self.solve()
        self.assertEqual(out['maximum_conditional_root_value'], 7)
        self.assertEqual([p['cost'] for p in out['optimal_resource_frontier']],
                         [{'compute': 1, 'human': 2}, {'compute': 3, 'human': 0}])
        self.assertEqual(out['feasible_portfolios'], 6)

    def test_ties_and_direct_roots(self):
        self.costs(z1=(1, 1), direct=(1, 1), w1=(1, 1))
        out = self.solve()
        self.assertEqual(out['maximum_conditional_root_value'], 3)
        group = out['optimal_resource_frontier'][0]
        self.assertEqual(group['equal_cost_value_portfolios'], 2)
        self.assertEqual(group['representative']['direct_roots'], ['r'])
        self.assertEqual(group['representative']['derived_roots'], [])

    def test_baseline_and_unpriced(self):
        self.costs(x1=(1, 1), y1=(1, 1), z1=(1, 0))
        self.scenario['assumed'] = ['z']
        out = self.solve()
        self.assertEqual(out['baseline_roots'], ['r'])
        self.assertEqual(out['maximum_conditional_root_value'], 4)
        self.assertIn({'obligation': 'z1', 'reason': 'baseline-conditionally-reachable'}, out['excluded_obligations'])
        self.assertIn({'obligation': 'w1', 'reason': 'unpriced-not-free'}, out['excluded_obligations'])
        self.costs(w1=(1, 0))
        out = self.solve()
        self.assertEqual(out['maximum_conditional_root_value'], 0)
        self.assertEqual(out['optimal_resource_frontier'][0]['representative']['obligations'], [])

    def test_invalid_scenarios(self):
        self.costs(x1=(1, 1))
        for edit in [lambda d: d.update(schema=True), lambda d: d.update(assumed=['missing']),
                     lambda d: d.update(root_weights={'r': 1}), lambda d: d['budget'].update(human=True),
                     lambda d: d['units'].pop('compute'), lambda d: d['estimates']['x1'].update(basis=''),
                     lambda d: d['estimates']['x1']['cost'].update(human=0, compute=0),
                     lambda d: d['estimates']['x1']['cost'].update(human=-1),
                     lambda d: d['estimates'].update(review=d['estimates']['x1']),
                     lambda d: d['estimates'].update(withdrawn=d['estimates']['x1'])]:
            d = copy.deepcopy(self.scenario)
            edit(d)
            with self.subTest(scenario=d), self.assertRaises(ValueError):
                allocate(self.campaign, {}, d, lambda *_: None)
        with self.assertRaisesRegex(ValueError, 'bad graph'):
            allocate(self.campaign, {}, self.scenario, lambda *_: (_ for _ in ()).throw(ValueError('bad graph')))

    def test_bounded_search_fails_not_truncates(self):
        for i in range(MAX_OPTIONS + 1):
            self.campaign['obligations'].append({'id': f'extra-{i}', 'statement': 'x', 'kind': 'research', 'state': 'open'})
        self.costs(**{f'extra-{i}': (1, 1) for i in range(MAX_OPTIONS + 1)})
        with self.assertRaisesRegex(ValueError, 'portfolio limit'):
            self.solve()


if __name__ == '__main__':
    unittest.main()
