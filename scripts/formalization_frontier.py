"""Read-only discovery projection; never decides proof coverage or task readiness."""
import argparse
import hashlib
import json
from pathlib import Path

from formalization_links import Invalid, load, validate


def digest(doc):
    """Hash canonical JSON, not a Git blob or proof receipt."""
    return hashlib.sha256(json.dumps(doc, sort_keys=True, separators=(",", ":"),
                                     ensure_ascii=False, allow_nan=False).encode("utf-8")).hexdigest()


def action(link, artifact):
    if link['coverage'] == 'unassessed':
        return 'assess-correspondence'
    if link['coverage'] == 'related':
        return 'inspect-relevance'
    if artifact['proof']['status'] == 'open-statement':
        return 'inspect-open-statement'
    if artifact['proof']['status'] == 'reference-only':
        return 'inspect-existing-evidence'
    if link['coverage'] in ('partial', 'supporting'):
        return 'inspect-documented-limit'
    return 'review-exact-scope'


def project(catalogue, claims):
    validate(catalogue, claims)
    artifacts = {a['id']: a for a in catalogue['artifacts']}
    rows = []
    for result in catalogue['results']:
        links = [dict(link=l, artifact=artifacts[l['artifact']],
                      suggested_action=action(l, artifacts[l['artifact']]))
                 for l in catalogue['links'] if l['result'] == result['id']]
        rows.append(dict(result=result, formalizations=links,
                         suggested_action=None if links else 'search-existing-references'))
    return {'schema': 1, 'kind': 'formalization-discovery-preview',
            'publication_enabled': False, 'reservation_enabled': False,
            'proof_verification_performed': False, 'catalogue_sha256': digest(catalogue),
            'claims_sha256': digest(claims), 'results': rows,
            'related_obligations': []}


def associate(preview, campaign, bindings, claims, validate_campaign):
    """Use the research-state validator, and require explicit related-result bindings.

    An evidence claim ID is a cross-reference, not theorem identity. No inference
    of coverage, closure, task readiness or mathematical equivalence is made.
    """
    validate_campaign(campaign, claims)
    results = {r['result']['id'] for r in preview['results']}
    obligations = {o['id']: o for o in campaign['obligations']}
    statements = {s['id']: s for s in campaign['statements']}
    evidence = {e['id']: e for e in campaign['evidence']}
    output = []
    seen = set()
    for result_id, obligation_id in bindings:
        pair = (result_id, obligation_id)
        if pair in seen or result_id not in results or obligation_id not in obligations:
            raise Invalid('duplicate or unknown explicit binding')
        seen.add(pair)
        obligation = obligations[obligation_id]
        if obligation['state'] == 'withdrawn':
            raise Invalid('withdrawn obligation cannot be offered for discovery')
        statement = statements[obligation['statement']]
        refs = set(obligation['evidence']) | set(statement['evidence'])
        if not any(evidence[e].get('claim_id') == result_id for e in refs):
            raise Invalid('binding lacks explicit matching claim evidence')
        output.append({'result': result_id, 'campaign': campaign['campaign']['id'],
                       'obligation': obligation, 'statement': statement,
                       'relationship': 'related-obligation-only', 'claimable': False,
                       'notice': 'Check current overlap and maintainer readiness; no task is reserved.'})
    return dict(preview, related_obligations=output, campaign_sha256=digest(campaign))


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('catalogue', type=Path)
    p.add_argument('--claims', type=Path, required=True)
    p.add_argument('--campaign', type=Path)
    p.add_argument('--bind', action='append', default=[], metavar='RESULT=OBLIGATION')
    args = p.parse_args()
    try:
        claims = load(args.claims)
        preview = project(load(args.catalogue), claims)
        if bool(args.campaign) != bool(args.bind):
            raise Invalid('supply a campaign and explicit bindings together')
        if args.campaign:
            # This module is provided by research-state PR #85, not vendored here.
            try:
                from research_state.model import validate as validate_campaign
            except ImportError as exc:
                raise Invalid('research-state module unavailable; integrate #85 first') from exc
            if any(b.count('=') != 1 for b in args.bind):
                raise Invalid('expected RESULT=OBLIGATION binding')
            preview = associate(preview, load(args.campaign),
                                [tuple(b.split('=')) for b in args.bind],
                                claims, validate_campaign)
    except (OSError, ValueError, KeyError, TypeError) as exc:
        p.exit(2, f'invalid discovery metadata: {exc}\n')
    print(json.dumps(preview, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
