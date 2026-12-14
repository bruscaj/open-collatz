"""Fresh-checkout and manifest controls; temporary local Git repos, no network."""
import contextlib
import hashlib
import io
import json
from pathlib import Path, PureWindowsPath
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import refresh_manifest as manifest

SOURCE_ROOT = Path(__file__).resolve().parents[1]


class WindowsOrderedPath:
    """Use real files with the standard Windows Path comparison on any host."""
    def __init__(self, path):
        self.path = path

    def __lt__(self, other):
        return PureWindowsPath(self.path.as_posix()) < PureWindowsPath(other.path.as_posix())

    def __getattr__(self, name):
        return getattr(self.path, name)


class CheckoutIntegrityTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory(prefix="collatz-checkout-test-")
        self.addCleanup(temporary.cleanup)
        self.directory = Path(temporary.name)
        self.root = self.directory / "payload"
        self.root.mkdir()

    def write_files(self, files):
        for name, data in files.items():
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)

    def refresh(self, root=None):
        root = root or self.root
        with patch.object(manifest, "ROOT", root), contextlib.redirect_stdout(io.StringIO()):
            manifest.main()
        return (root / "MANIFEST.json").read_bytes()

    def git(self, *args, cwd=None):
        return subprocess.run(
            ["git", *args], cwd=cwd or self.root, check=True,
            stdout=subprocess.PIPE, stderr=subprocess.PIPE,
        ).stdout

    def test_autocrlf_checkout_preserves_lf_crlf_and_binary(self):
        files = {
            ".gitattributes": (SOURCE_ROOT / ".gitattributes").read_bytes(),
            "README.md": b"# LF source\nSecond line\n",
            "certificates/evidence.csv": b"name,value\r\naccepted,1\r\n",
            "figures/payload.bin": b"\x00\xff\r\n\x80binary\n",
        }
        self.write_files(files)
        original_manifest = self.refresh()
        self.git("init", "--quiet")
        self.git("config", "core.autocrlf", "false")
        self.git("add", ".")
        self.git("-c", "user.name=Checkout test", "-c", "user.email=checkout-test@example.invalid",
                 "-c", "commit.gpgsign=false", "commit", "--quiet", "-m", "Local byte fixture")
        clone = self.directory / "clone"
        self.git("clone", "--quiet", "--no-checkout", str(self.root), str(clone), cwd=self.directory)
        self.git("config", "core.autocrlf", "true", cwd=clone)
        self.git("checkout", "--quiet", "--detach", "HEAD", cwd=clone)
        for name, expected in files.items():
            with self.subTest(path=name):
                self.assertEqual((clone / name).read_bytes(), expected)
        self.assertEqual((clone / "MANIFEST.json").read_bytes(), original_manifest)
        self.assertEqual(self.refresh(clone), original_manifest)
        self.assertEqual(self.git("status", "--porcelain", cwd=clone), b"")

    def test_case_sensitive_order_under_windows_path_comparison(self):
        self.write_files({"docs/aardvark.md": b"a\n", "docs/Zebra.md": b"Z\n",
                          "docs/Alpha.md": b"A\n"})
        wrapped = [WindowsOrderedPath(path) for path in self.root.rglob("*")]
        windows_order = [path.relative_to(self.root).as_posix() for path in sorted(wrapped)
                         if path.is_file()]
        expected = ["docs/Alpha.md", "docs/Zebra.md", "docs/aardvark.md"]
        self.assertNotEqual(windows_order, expected)
        with patch.object(manifest, "ROOT", self.root), \
             patch.object(type(self.root), "rglob", return_value=wrapped):
            actual = [path.relative_to(self.root).as_posix() for path in manifest.payload_paths()]
        self.assertEqual(actual, expected)

    def test_refresh_is_repeatable_and_writes_utf8_lf(self):
        files = {"README.md": "# Unicode: ∀ n ∈ ℕ\n".encode("utf-8"),
                 "docs/café.md": "# Café\r\n".encode("utf-8")}
        self.write_files(files)
        first = self.refresh()
        self.assertEqual(self.refresh(), first)
        self.assertNotIn(b"\r\n", first)
        records = {entry["path"]: entry for entry in json.loads(first.decode("utf-8"))["files"]}
        self.assertEqual(set(records), set(files))
        for path, data in files.items():
            self.assertEqual(records[path]["bytes"], len(data))
            self.assertEqual(records[path]["sha256"], hashlib.sha256(data).hexdigest())

    def test_build_reports_are_excluded_and_attributes_are_included(self):
        self.write_files({".gitattributes": (SOURCE_ROOT / ".gitattributes").read_bytes(),
                          "README.md": b"# Source\n", "build/lean-verification.json": b"{}\n"})
        paths = {entry["path"] for entry in json.loads(self.refresh())["files"]}
        self.assertEqual(paths, {".gitattributes", "README.md"})

    def test_unknown_root_report_still_fails(self):
        self.write_files({"README.md": b"# Source\n", "lean-verification.json": b"{}\n"})
        with patch.object(manifest, "ROOT", self.root), \
             self.assertRaisesRegex(ValueError, "Unexpected public payload root"):
            list(manifest.payload_paths())

    def test_payload_symlink_still_fails(self):
        self.write_files({"README.md": b"# Source\n"})
        link = self.root / "docs" / "linked.md"
        link.parent.mkdir()
        try:
            link.symlink_to(self.root / "README.md")
        except (OSError, NotImplementedError) as error:
            self.skipTest(f"Host cannot create the symlink fixture: {error}")
        with patch.object(manifest, "ROOT", self.root), \
             self.assertRaisesRegex(ValueError, "Symlink in release payload"):
            list(manifest.payload_paths())


if __name__ == "__main__":
    unittest.main()
