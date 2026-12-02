#!/usr/bin/env python3
"""Refresh the public site-data branch without modifying the Pages branch.

Uses the Contents API's blob SHA as an optimistic concurrency check. A failed
fetch or concurrent update leaves the existing public snapshot untouched.
"""
import argparse
import base64
import datetime
import json
import re
import subprocess

from formalization_frontier import project
from catalogue_discovery import validate_public_projection

REPO = 'repos/bruscaj/open-collatz'
BRANCH = 'site-data'
PATH = 'site-data.json'


def api(endpoint, method='GET', payload=None):
    cmd = ['gh', 'api', '--method', method, endpoint]
    if payload is not None:
        cmd += ['--input', '-']
    result = subprocess.run(cmd, input=None if payload is None else json.dumps(payload),
                            text=True, capture_output=True, check=True)
    return json.loads(result.stdout)


def build_snapshot():
    revision = api(REPO + '/commits/main')['sha']
    if not re.fullmatch(r'[0-9a-f]{40}', revision):
        raise ValueError('Invalid source revision; nothing published')
    claims = json.loads(base64.b64decode(
        api(REPO + '/contents/claims.json?ref=' + revision)['content']))
    catalogue = json.loads(base64.b64decode(
        api(REPO + '/contents/library/formalization-links.json?ref=' + revision)['content']))
    frontier = validate_public_projection(project(catalogue, claims), claims)
    return {
        'capturedAt': datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'revision': revision,
        'views': {
            'issues': api(REPO + '/issues?state=open&sort=updated&per_page=100'),
            'pulls': api(REPO + '/pulls?state=all&sort=updated&per_page=100'),
            'releases': api(REPO + '/releases?per_page=100'),
            'claims': claims,
            'formalization_frontier': frontier,
        },
        'comments': api(REPO + '/issues/comments?sort=created&direction=desc&per_page=100'),
        'contributors': api(REPO + '/contributors?per_page=100'),
    }


def refresh(execute=False):
    # Read before gathering data so a concurrent writer causes a conflict rather
    # than replacing a more recent snapshot. Never create or reset the branch.
    current = api(f'{REPO}/contents/{PATH}?ref={BRANCH}')
    snapshot = build_snapshot()
    if (not re.fullmatch(r'[0-9a-f]{40}', snapshot['revision'])
        or not all(isinstance(snapshot['views'][key], list) for key in ('issues', 'pulls', 'releases'))
        or not isinstance(snapshot['views']['claims'].get('claims'), list)
        or not isinstance(snapshot['comments'], list)
        or not isinstance(snapshot['contributors'], list)):
        raise ValueError('Unexpected snapshot data; nothing published')
    validate_public_projection(snapshot['views'].get('formalization_frontier'), snapshot['views']['claims'])
    if execute:
        content = (json.dumps(snapshot, ensure_ascii=False) + '\n').encode()
        api(f'{REPO}/contents/{PATH}', 'PUT', {
            'branch': BRANCH, 'sha': current['sha'],
            'message': 'Refresh public website data snapshot',
            'content': base64.b64encode(content).decode(),
        })
    return snapshot


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--execute', action='store_true', help='Publish to the data branch')
    args = parser.parse_args()
    result = refresh(args.execute)
    print(('Published' if args.execute else 'Previewed') + ' snapshot at ' + result['capturedAt'])


if __name__ == '__main__':
    main()
