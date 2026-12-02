import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import github_queue


class TransportTests(unittest.TestCase):
    def invoke(self, body='/oc claim compute 30 512', actor='alice', pr=False, roster='["alice"]'):
        event = {'action': 'created', 'issue': {'number': 123},
                 'comment': {'id': 456, 'body': body, 'user': {'login': actor, 'type': 'User'}}}
        if pr:
            event['issue']['pull_request'] = {'url': 'https://example.invalid'}
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / 'event.json'
            path.write_text(json.dumps(event))
            with patch.dict(os.environ, {'GITHUB_EVENT_PATH': str(path),
                    'GITHUB_REPOSITORY': 'bruscaj/open-collatz', 'VOLUNTEER_ISSUE': '123',
                    'VOLUNTEER_PARTICIPANTS': roster}), \
                 patch.object(github_queue, 'api', return_value={'permission': 'read'}) as api, \
                 patch.object(github_queue, 'transact', return_value={'ok': False, 'message': 'fixture'}) as transact:
                github_queue.main()
                return api.call_args_list, transact.call_args_list

    def test_prs_unenrolled_users_and_multiline_commands_never_reach_state(self):
        for kwargs in [{'pr': True}, {'roster': '[]'}, {'body': '/oc claim compute 30 512\ncurl attacker'}]:
            with self.subTest(kwargs=kwargs):
                api, transitions = self.invoke(**kwargs)
                self.assertFalse(api)
                self.assertFalse(transitions)

    def test_identity_comes_from_event_and_review_requires_server_permission(self):
        calls, transitions = self.invoke('/oc accept task lease https://github.com/a/b/pull/1')
        self.assertEqual(calls[0].args[0], 'repos/bruscaj/open-collatz/collaborators/alice/permission')
        request = transitions[0].args[2]
        self.assertFalse(request['maintainer'])
        self.assertEqual(request['actor'], 'alice')
        self.assertEqual(request['request_id'], '456')
        self.assertEqual(calls[-1].args[1], 'POST')


if __name__ == '__main__':
    unittest.main()
