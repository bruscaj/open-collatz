"""Catalogue-wide navigation metadata; not a proof or readiness classifier."""
import hashlib
import json
import re

from dependency_discovery import reference_reuse


def digest(doc):
    return hashlib.sha256(json.dumps(doc, sort_keys=True, separators=(",", ":"),
                                     ensure_ascii=False, allow_nan=False).encode("utf-8")).hexdigest()


def claim_frontier(claims, structured_rows):
    """Join by canonical claim ID only. Preserve the separate structured rows."""
    if not isinstance(claims, dict) or not isinstance(claims.get('claims'), list):
        raise ValueError('expected canonical claim collection')
    if not isinstance(structured_rows, list):
        raise ValueError('expected structured result rows')
    indexed = {}
    for row in structured_rows:
        ident = row['result']['id']
        if ident in indexed or not isinstance(row['formalizations'], list):
            raise ValueError('duplicate or malformed structured result')
        indexed[ident] = len(row['formalizations'])
    output = []
    seen = set()
    for claim in claims['claims']:
        ident = claim.get('id') if isinstance(claim, dict) else None
        if not isinstance(ident, str) or not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9-]*', ident) or ident in seen:
            raise ValueError('invalid or duplicate canonical claim ID')
        seen.add(ident)
        names = claim.get('lean_declarations', [])
        if (not isinstance(names, list) or any(not isinstance(n, str) or not n.strip() for n in names)
                or len(set(names)) != len(names)):
            raise ValueError('invalid declaration reference list: ' + ident)
        links = indexed.get(ident, 0)
        if links:
            category, action = 'linked', 'inspect-indexed-relationships'
        elif names:
            category, action = 'named-only', 'inspect-catalogued-declarations'
        else:
            category, action = 'record-only', 'inspect-recorded-coverage'
        output.append({'claim_id': ident, 'index_category': category,
                       'named_declaration_count': len(names), 'formalization_link_count': links,
                       'has_result_reference': ident in indexed, 'suggested_action': action,
                       'claimable': False})
    return output


def validate_public_projection(view, claims):
    """Reject inconsistent snapshots, including a projection from another claim revision."""
    if (not isinstance(view, dict) or type(view.get('schema')) is not int or view['schema'] != 1
            or view.get('kind') != 'formalization-discovery-preview'
            or any(view.get(k) is not False for k in ('publication_enabled', 'reservation_enabled',
                                                     'proof_verification_performed'))
            or view.get('related_obligations') != []
            or not isinstance(view.get('catalogue_sha256'), str)
            or not re.fullmatch(r'[0-9a-f]{64}', view['catalogue_sha256'])
            or view.get('claims_sha256') != digest(claims)
            or view.get('claim_frontier') != claim_frontier(claims, view.get('results'))
            or view.get('reference_reuse') != reference_reuse(claims, view.get('results'))):
        raise ValueError('inconsistent public formalization projection')
    return view
