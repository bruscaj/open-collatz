"""No credentials, network, Docker or SDK installation required."""
import pathlib
import subprocess
import sys
import tempfile
import unittest

RUNNER = pathlib.Path(__file__).with_name('run.py')
REPO = RUNNER.resolve().parents[2]


class PreviewTests(unittest.TestCase):
    def invoke(self, output, *extra):
        return subprocess.run([sys.executable, str(RUNNER), '--repo', str(REPO),
            '--brief', str(REPO / 'docs/agent-handoff.md'), '--output', str(output),
            '--model', 'preview/no-call', '--image',
            'ghcr.io/openhands/agent-server@sha256:' + 'a' * 64, *extra],
            capture_output=True, text=True)

    def test_preview_has_no_output_side_effect(self):
        with tempfile.TemporaryDirectory() as folder:
            output = pathlib.Path(folder) / 'new'
            result = self.invoke(output)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn('Preview only', result.stdout)
            self.assertFalse(output.exists())

    def test_rejects_unsafe_configuration(self):
        with tempfile.TemporaryDirectory() as folder:
            for extra in [('--minutes', '0'), ('--iterations', '101'),
                          ('--dollars', 'nan'), ('--image', 'latest')]:
                with self.subTest(extra=extra):
                    self.assertNotEqual(self.invoke(pathlib.Path(folder) / 'new', *extra).returncode, 0)
            self.assertNotEqual(self.invoke(pathlib.Path(folder)).returncode, 0)
            self.assertNotEqual(self.invoke(REPO / 'new-pilot-output').returncode, 0)


if __name__ == '__main__':
    unittest.main()
