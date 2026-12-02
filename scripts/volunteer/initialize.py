#!/usr/bin/env python3
"""Maintainer-only, explicit initialization. Never enables the queue automatically."""
import argparse
import base64
import json

from github_queue import api, BRANCH, PATH
from policy import empty_state


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--execute', action='store_true')
    args = parser.parse_args()
    repo = 'bruscaj/open-collatz'
    if not args.execute:
        print(f'Preview: create {repo}:{BRANCH}/{PATH} only if absent. Queue remains disabled.')
        return
    # Read first. An existing branch is never reset or emptied by this command.
    branches = api(f'repos/{repo}/git/matching-refs/heads/{BRANCH}')
    if any(b['ref'] == f'refs/heads/{BRANCH}' for b in branches):
        raise SystemExit('State branch already exists. Inspect it; do not reset active leases.')
    head = api(f'repos/{repo}/git/ref/heads/main')['object']['sha']
    api(f'repos/{repo}/git/refs', 'POST', {'ref': f'refs/heads/{BRANCH}', 'sha': head})
    api(f'repos/{repo}/contents/{PATH}', 'PUT', dict(branch=BRANCH,
        message='Initialize opt-in volunteer coordination state',
        content=base64.b64encode((json.dumps(empty_state(), indent=2) + '\n').encode()).decode()))
    print('State initialized. Review docs/volunteer-compute.md before enabling Actions variables.')


if __name__ == '__main__':
    main()
