"""GitHub transport; run only from trusted default-branch code in Actions."""
import base64
import json
import os
from pathlib import Path
import re
import subprocess
import time

from policy import transact

BRANCH = 'volunteer-state'
PATH = 'queue.json'


def api(endpoint, method='GET', payload=None):
    command = ['gh', 'api', '--method', method, endpoint]
    if payload is not None:
        command += ['--input', '-']
    result = subprocess.run(command, input=None if payload is None else json.dumps(payload),
                            capture_output=True, text=True)
    if result.returncode:
        if '(HTTP 409)' in result.stderr or '(HTTP 422)' in result.stderr:
            raise Conflict('Concurrent update or invalid state write')
        raise RuntimeError('GitHub request failed; inspect Actions permissions or API availability.')
    return json.loads(result.stdout) if result.stdout.strip() else None


class Conflict(Exception):
    pass


class GitHubStore:
    def __init__(self, repository):
        self.repository = repository

    def read(self):
        content = api(f'repos/{self.repository}/contents/{PATH}?ref={BRANCH}')
        state = json.loads(base64.b64decode(content['content']))
        return state, content['sha']

    def compare_and_swap(self, version, state):
        try:
            api(f'repos/{self.repository}/contents/{PATH}', 'PUT', dict(
                branch=BRANCH, sha=version, message='Record volunteer queue transition',
                content=base64.b64encode((json.dumps(state, sort_keys=True) + '\n').encode()).decode()))
            return True
        except Conflict:
            time.sleep(0.15)
            return False


def main():
    event = json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())
    repo = os.environ['GITHUB_REPOSITORY']
    issue = os.environ.get('VOLUNTEER_ISSUE', '')
    comment = event.get('comment', {})
    if (event.get('action') != 'created' or 'pull_request' in event.get('issue', {})
        or str(event.get('issue', {}).get('number')) != issue
        or comment.get('user', {}).get('type') != 'User'):
        return
    command = comment.get('body', '').strip()
    if not command.startswith('/oc ') or len(command) > 400 or '\n' in command:
        return
    actor = comment['user']['login']
    participants = json.loads(os.environ.get('VOLUNTEER_PARTICIPANTS', '[]'))
    if actor.lower() not in {name.lower() for name in participants}:
        return
    action = command.split()[1]
    maintainer = False
    if action in {'accept', 'reopen'}:
        permission = api(f'repos/{repo}/collaborators/{actor}/permission')['permission']
        maintainer = permission in {'admin', 'maintain', 'write'}
    catalog = json.loads(Path(__file__).with_name('tasks.json').read_text())
    reply = transact(GitHubStore(repo), catalog, dict(actor=actor, request_id=str(comment['id']),
                     command=command, now=int(time.time()), maintainer=maintainer))
    # Durable request result survives a crash between state commit and this reply.
    body = 'Volunteer queue response to #' + str(comment['id']) + '\n\n```json\n' + json.dumps(reply, indent=2) + '\n```'
    api(f'repos/{repo}/issues/{issue}/comments', 'POST', {'body': body})
    print(json.dumps(reply))


if __name__ == '__main__':
    main()
