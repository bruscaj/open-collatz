"""Exact bounded what-if portfolio allocation; no scheduler or proof acceptance."""
import argparse
from collections import defaultdict
import itertools
import json
import re

MAX_OPTIONS = 12


def require(ok, message):
    if not ok:
        raise ValueError(message)


def close_routes(routes, seed):
    """Least conditional closure and deterministic first-derivation witnesses."""
    known, fired, witness = set(seed), set(), {}
    changed = True
    while changed:
        changed = False
        for route in routes:
            if route['id'] not in fired and set(route['premises']) <= known:
                fired.add(route['id'])
                conclusion = route['conclusion']
                if conclusion not in known:
                    known.add(conclusion)
                    witness[conclusion] = route['id']
                    changed = True
    return known, fired, witness


def nonnegative_integer(value):
    return type(value) is int and value >= 0


def allocate(campaign, claims, scenario, validate_campaign):
    """Optimize conditional root value, not probability of proof or actual effort.

    Scenario costs and root weights are explicitly supplied, not inferred. Among
    maximum-value portfolios return nondominated resource vectors, with a stable
    representative and tie count per vector. Enumerate at most 2**MAX_OPTIONS.
    """
    validate_campaign(campaign, claims)
    require(isinstance(scenario, dict) and set(scenario) == {
        'schema', 'purpose', 'budget', 'units', 'root_weights', 'assumed', 'estimates'},
        'unexpected or missing scenario fields')
    require(type(scenario['schema']) is int and scenario['schema'] == 1, 'unsupported scenario schema')
    require(isinstance(scenario['purpose'], str) and scenario['purpose'].strip(), 'scenario purpose required')
    statements = {s['id'] for s in campaign['statements']}
    roots = set(campaign['campaign']['roots'])
    weights, budget, units = scenario['root_weights'], scenario['budget'], scenario['units']
    require(isinstance(weights, dict) and set(weights) == roots
            and all(nonnegative_integer(v) for v in weights.values()) and any(weights.values()),
            'provide a nonnegative integer weight for every root, at least one positive')
    require(isinstance(budget, dict) and 1 <= len(budget) <= 6 and all(
        isinstance(k, str) and re.fullmatch(r'[a-z][a-z0-9-]*', k) and nonnegative_integer(v)
        for k, v in budget.items()), 'invalid resource budget')
    resources = sorted(budget)
    require(isinstance(units, dict) and set(units) == set(budget) and all(
        isinstance(v, str) and v.strip() for v in units.values()), 'explicit units required for every resource')
    assumed = scenario['assumed']
    require(isinstance(assumed, list) and all(isinstance(s, str) and s in statements for s in assumed)
            and len(assumed) == len(set(assumed)), 'expected unique known hypothetical statements')
    estimates = scenario['estimates']
    require(isinstance(estimates, dict), 'expected explicit obligation estimates')
    eligible = {o['id']: o for o in campaign['obligations']
                if o['kind'] in ('research', 'formalization') and o['state'] != 'withdrawn'}
    require(set(estimates) <= set(eligible), 'estimate refers to unknown or ineligible obligation')
    routes = sorted((r for r in campaign['reductions'] if r['status'] == 'source-mapped'), key=lambda r: r['id'])
    baseline, baseline_routes, _ = close_routes(routes, assumed)
    options, excluded = [], []
    for ident, obligation in sorted(eligible.items()):
        estimate = estimates.get(ident)
        if ident in estimates:
            require(isinstance(estimate, dict) and set(estimate) == {'cost', 'basis'}, 'invalid estimate fields')
            cost = estimate['cost']
            require(isinstance(cost, dict) and set(cost) == set(budget) and all(
                nonnegative_integer(v) for v in cost.values()) and any(cost.values()), 'invalid or zero obligation cost')
            require(isinstance(estimate['basis'], str) and estimate['basis'].strip(), 'estimate basis required')
        if obligation['statement'] in baseline:
            excluded.append({'obligation': ident, 'reason': 'baseline-conditionally-reachable'})
        elif ident not in estimates:
            excluded.append({'obligation': ident, 'reason': 'unpriced-not-free'})
        else:
            options.append((ident, obligation['statement'], tuple(estimate['cost'][r] for r in resources)))
    require(len(options) <= MAX_OPTIONS, f'portfolio limit: at most {MAX_OPTIONS} priced alternatives')
    best_value = -1
    best = {}
    feasible = 0
    for size in range(len(options) + 1):
        for chosen in itertools.combinations(options, size):
            ids = tuple(o[0] for o in chosen)
            seed = {o[1] for o in chosen}
            if len(seed) != size:
                continue  # alternative ways to discharge one statement, not two independent gains
            cost = tuple(sum(o[2][i] for o in chosen) for i in range(len(resources)))
            if any(c > budget[r] for r, c in zip(resources, cost)):
                continue
            feasible += 1
            known, fired, witness = close_routes(routes, baseline | seed)
            new = known - baseline
            new_roots = new & roots
            value = sum(weights[r] for r in new_roots)
            if value < best_value:
                continue
            if value > best_value:
                best_value, best = value, {}
            representative = {'obligations': list(ids), 'hypothetical_statements': sorted(seed),
                              'direct_roots': sorted(seed & roots), 'derived_roots': sorted(new_roots - seed),
                              'newly_reachable_roots': sorted(new_roots), 'newly_derived': sorted(new - seed),
                              'activated_routes': sorted(fired - baseline_routes),
                              'witnesses': {s: witness[s] for s in sorted(new - seed)}}
            if cost not in best:
                best[cost] = {'representative': representative, 'equal_cost_value_portfolios': 1}
            else:
                best[cost]['equal_cost_value_portfolios'] += 1
                if ids < tuple(best[cost]['representative']['obligations']):
                    best[cost]['representative'] = representative
    frontier = []
    for cost, group in sorted(best.items()):
        if any(other != cost and all(a <= b for a, b in zip(other, cost)) for other in best):
            continue
        frontier.append(dict(group, cost=dict(zip(resources, cost))))
    return {'schema': 1, 'kind': 'hypothetical-budgeted-allocation', 'campaign': campaign['campaign']['id'],
            'scenario': scenario, 'baseline_reachable': sorted(baseline), 'baseline_roots': sorted(baseline & roots),
            'excluded_routes': sorted(r['id'] for r in campaign['reductions'] if r['status'] != 'source-mapped'),
            'excluded_obligations': excluded, 'priced_options': len(options), 'feasible_portfolios': feasible,
            'maximum_conditional_root_value': best_value, 'optimal_resource_frontier': frontier,
            'claimable': False, 'reservation_enabled': False, 'proof_verification_performed': False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('campaign')
    parser.add_argument('--claims', required=True)
    parser.add_argument('--scenario', required=True)
    args = parser.parse_args()
    try:
        from research_state.model import load, validate
        from catalogue_discovery import digest
        campaign, claims, scenario = load(args.campaign), load(args.claims), load(args.scenario)
        result = allocate(campaign, claims, scenario, validate)
        result.update(campaign_sha256=digest(campaign), claims_sha256=digest(claims), scenario_sha256=digest(scenario))
    except (ImportError, OSError, ValueError, KeyError, TypeError) as exc:
        parser.exit(2, f'allocation preview unavailable: {exc}\n')
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
