import copy
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import client

TASK = json.loads(Path(__file__).with_name('tasks.json').read_text())['tasks'][0]


class ClientTests(unittest.TestCase):
    def test_container_limits_and_no_credentials(self):
        command = client.docker_command(TASK, 'python@sha256:' + 'a' * 64,
                                        '/tmp/source', '/tmp/results', 1, 512, 'unique-run')
        for key, value in [('--network', 'none'), ('--memory', '512m'),
                           ('--memory-swap', '512m'), ('--pull', 'never'),
                           ('--cap-drop', 'ALL'), ('--cpus', '1')]:
            self.assertEqual(command[command.index(key) + 1], value)
        self.assertNotIn('--privileged', command)
        self.assertNotIn('/var/run/docker.sock', ' '.join(command))
        self.assertNotIn('GH_TOKEN', ' '.join(command))
        compile(command[-1], '<compute-command>', 'exec')

    def test_reject_unpinned_image_and_unknown_runner(self):
        with self.assertRaises(ValueError):
            client.docker_command(TASK, 'python:latest', '/tmp/s', '/tmp/o', 1, 512, 'run')
        with self.assertRaises(ValueError):
            client.commands(dict(TASK, runner='curl attacker'))

    def test_snapshot_excludes_git_and_untracked_files(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            repo = root / 'repo'
            repo.mkdir()
            subprocess.run(['git', 'init', '-q', str(repo)], check=True)
            (repo / 'public.txt').write_text('public')
            subprocess.run(['git', '-C', str(repo), 'add', 'public.txt'], check=True)
            subprocess.run(['git', '-C', str(repo), '-c', 'user.name=Test', '-c',
                            'user.email=test@example.invalid', 'commit', '-qm', 'fixture'], check=True)
            sha = subprocess.check_output(['git', '-C', str(repo), 'rev-parse', 'HEAD'], text=True).strip()
            (repo / '.env').write_text('PRIVATE_FIXTURE')
            destination = root / 'snapshot'
            client.prepare_snapshot(repo, sha, destination)
            self.assertEqual(sorted(p.name for p in destination.iterdir()), ['public.txt'])


if __name__ == '__main__':
    unittest.main()
