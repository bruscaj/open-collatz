"""Read-only reuse and conditional impact; neither is a proof or task verdict."""
import argparse
from collections import defaultdict
import json


def reference_reuse(claims, rows):
    """Separate bare name overlaps from shared, version-pinned artifact references.

    Inputs are canonical claims and the validated structured result projection.
    No dependency, equivalence, or proof acceptance is inferred from co-reference.
    """
    names = defaultdict(set)
    for claim in claims['claims']:
        for name in claim.get('lean_declarations', []):
            names[name].add(claim['id'])
    pinned = {}
    for row in rows:
        result_id = row['result']['id']
        for pair in row['formalizations']:
            artifact, link = pair['artifact'], pair['link']
            source = artifact['source']
            key = tuple(source[k] for k in ('repository', 'commit', 'path', 'locator'))
            group = pinned.setdefault(key, {'source': source, 'artifact_id': artifact['id'], 'links': []})
            if group['artifact_id'] != artifact['id'] or link['result'] != result_id or link['artifact'] != artifact['id']:
                raise ValueError('inconsistent pinned artifact reference')
            group['links'].append({'result': result_id, 'link_id': link['id'],
                                   'coverage': link['coverage'], 'assessment': link['assessment']['status']})
    shared = []
    for key, group in sorted(pinned.items()):
        if len({l['result'] for l in group['links']}) > 1:
            shared.append(dict(group, links=sorted(group['links'], key=lambda l: (l['result'], l['link_id']))))
    return {'schema': 1, 'kind': 'reference-reuse-preview',
            'name_overlaps': [{'declaration': name, 'claims': sorted(ids)}
                              for name, ids in sorted(names.items()) if len(ids) > 1],
            'shared_pinned_artifacts': shared,
            'logical_dependency_inferred': False, 'claimable': False}


def conditional_impact(campaign, claims, assumed, validate_campaign):
    """Forward-chain explicit AND-premises/OR-routes under hypothetical facts.

    Uses source-mapped edges only, not actual proof acceptance. Directly assumed
    roots are reported separately from roots derived via an assembly. No ranking
    by effort, probability, or truth; only marginal conditional reachability.
    """
    validate_campaign(campaign, claims)
    statements = {s['id'] for s in campaign['statements']}
    roots = set(campaign['campaign']['roots'])
    if not isinstance(assumed, list) or any(not isinstance(s, str) or s not in statements for s in assumed) or len(set(assumed)) != len(assumed):
        raise ValueError('expected unique, known hypothetical statement IDs')
    routes = sorted((r for r in campaign['reductions'] if r['status'] == 'source-mapped'), key=lambda r: r['id'])
    excluded = sorted(r['id'] for r in campaign['reductions'] if r['status'] != 'source-mapped')

    def close(seed):
        known = set(seed)
        fired = set()
        witness = {}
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

    baseline, active, _ = close(assumed)
    obligations = defaultdict(list)
    for o in campaign['obligations']:
        if o['kind'] in ('research', 'formalization') and o['state'] != 'withdrawn':
            obligations[o['statement']].append(o['id'])
    candidates = []
    for statement, ids in sorted(obligations.items()):
        if statement in baseline:
            continue
        known, fired, witness = close(baseline | {statement})
        derived = known - baseline - {statement}
        candidates.append({'statement': statement, 'obligations': sorted(ids),
                           'newly_derived': sorted(derived), 'newly_derived_roots': sorted(derived & roots),
                           'directly_assumed_root': statement in roots,
                           'activated_routes': sorted(fired - active),
                           'witnesses': {s: witness[s] for s in sorted(derived)},
                           'claimable': False})
    return {'schema': 1, 'kind': 'hypothetical-conditional-impact', 'campaign': campaign['campaign']['id'],
            'assumed': sorted(assumed), 'baseline_reachable': sorted(baseline),
            'baseline_roots': sorted(baseline & roots), 'excluded_routes': excluded,
            'candidates': candidates, 'proof_verification_performed': False,
            'reservation_enabled': False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('campaign')
    parser.add_argument('--claims', required=True)
    parser.add_argument('--assume', action='append', default=[], metavar='STATEMENT')
    args = parser.parse_args()
    try:
        from research_state.model import load, validate
        from catalogue_discovery import digest
        campaign, claims = load(args.campaign), load(args.claims)
        result = conditional_impact(campaign, claims, args.assume, validate)
        result.update(campaign_sha256=digest(campaign), claims_sha256=digest(claims))
    except (ImportError, OSError, ValueError, KeyError, TypeError) as exc:
        parser.exit(2, f'conditional impact unavailable: {exc}\n')
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
