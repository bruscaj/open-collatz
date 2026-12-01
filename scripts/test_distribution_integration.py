"""Check the optional joint research-state interface against real pilot files."""
import importlib.util
import os
from pathlib import Path
import unittest

from dependency_discovery import conditional_impact
from formalization_frontier import associate, project
from formalization_links import load
from research_allocation import allocate

ROOT = Path(__file__).resolve().parents[1]


class DistributionIntegration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        pilot = ROOT if (ROOT / 'scripts/research_state/model.py').is_file() else ROOT / '.integration/research-state'
        model_path = pilot / 'scripts/research_state/model.py'
        if not model_path.is_file():
            if os.environ.get('RESEARCH_STATE_REQUIRED') == 'true':
                raise RuntimeError('required research-state integration checkout missing')
            raise unittest.SkipTest('research-state pilot not installed; standalone discovery remains available')
        spec = importlib.util.spec_from_file_location('integration_research_state_model', model_path)
        cls.model = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cls.model)
        cls.claims = load(ROOT / 'claims.json')
        cls.catalogue = load(ROOT / 'library/formalization-links.json')
        cls.preview = project(cls.catalogue, cls.claims)
        cls.rel03 = cls.model.load(pilot / 'research/state/pilots/rel03.json')
        cls.rel21 = cls.model.load(pilot / 'research/state/pilots/rel21.json')

    def test_association_preserves_exact_candidate(self):
        out = associate(self.preview, self.rel03, [('REL-03', 'formalize-prefix')], self.claims, self.model.validate)
        self.assertEqual(len(out['related_obligations']), 1)
        row = out['related_obligations'][0]
        self.assertEqual(row['obligation']['state'], 'candidate')
        self.assertEqual(row['statement']['id'], 'prefix-preservation')
        self.assertFalse(row['claimable'])
        self.assertEqual(self.preview['related_obligations'], [])

    def test_impact_and_budgeted_allocation_agree_on_actual_graph(self):
        impact = conditional_impact(self.rel21, self.claims, [], self.model.validate)
        by_statement = {c['statement']: c for c in impact['candidates']}
        self.assertEqual(by_statement['complement-capture']['newly_derived_roots'], ['global-capture'])
        self.assertEqual(by_statement['complement-progress']['newly_derived_roots'], [])
        scenario = {'schema': 1, 'purpose': 'synthetic token regression, not real research costs',
                    'budget': {'tokens': 1}, 'units': {'tokens': 'arbitrary test tokens'},
                    'root_weights': {'global-capture': 1}, 'assumed': [],
                    'estimates': {ident: {'cost': {'tokens': 1}, 'basis': 'synthetic test token'}
                                  for ident in ('capture-complement', 'investigate-descent')}}
        out = allocate(self.rel21, self.claims, scenario, self.model.validate)
        self.assertEqual(out['maximum_conditional_root_value'], 1)
        representative = out['optimal_resource_frontier'][0]['representative']
        self.assertEqual(representative['obligations'], ['capture-complement'])
        self.assertEqual(representative['derived_roots'], ['global-capture'])
        self.assertIn('candidate-progress', out['excluded_routes'])
        self.assertFalse(out['reservation_enabled'])


if __name__ == '__main__':
    unittest.main()
