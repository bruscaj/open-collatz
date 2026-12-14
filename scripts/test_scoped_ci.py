#!/usr/bin/env python3
"""Regression controls for conservative scope selection and required job results."""
import contextlib
import io
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import scoped_ci as ci

BASE = "a" * 40
HEAD = "b" * 40


def scope(*entries, event="pull_request", base=BASE, head=HEAD,
          checkout=HEAD, ancestor=True):
    diff = b"".join(status.encode() + b"\0" + path.encode() + b"\0"
                    for status, path in entries)
    ancestry = b"" if ancestor else subprocess.CalledProcessError(1, "git")
    with patch.object(ci, "git", side_effect=[checkout.encode(), ancestry, diff]):
        return ci.select_scope(event, base, head)


def gate_record(selected_scope):
    selected = {"plan"}
    if selected_scope == "full":
        selected |= ci.FULL_JOBS
    else:
        selected.add("documentation")
        if selected_scope == "manuscript":
            selected.add("manuscript")
    jobs = {name: {"result": "success" if name in selected else "skipped"}
            for name in {"plan", "documentation", "manuscript"} | ci.FULL_JOBS}
    jobs["plan"]["outputs"] = {"scope": selected_scope}
    return jobs


class ScopeTests(unittest.TestCase):
    def test_ordinary_docs_still_use_docs(self):
        for name in ("README.md", "docs/start.md", "library/topic.md",
                     "community/README.md", "research/README.md"):
            with self.subTest(path=name):
                self.assertEqual(scope(("M", name), ("M", "MANIFEST.json")), "docs")

    def test_replay_markdown_is_evidence_input(self):
        path = "research/programs/ordinary-components/LEADERBOARD.md"
        self.assertTrue(ci.is_doc(path))
        self.assertEqual(scope(("M", path), ("M", "MANIFEST.json")), "full")
        self.assertIn("research/programs/ordinary-components",
                      {p.as_posix() for p in ci.REPLAY_INPUT_DIRS})
        for root in ci.REPLAY_INPUT_DIRS:
            for status in ("A", "M"):
                with self.subTest(directory=root, status=status):
                    filename = (root / "README.md").as_posix()
                    self.assertTrue(ci.is_doc(filename))
                    self.assertEqual(scope((status, filename)), "full")
        self.assertEqual(scope(("M", "research/programs/ordinary-components-notes/README.md")),
                         "docs")

    def test_manuscript_and_overview(self):
        self.assertEqual(scope(("M", "papers/periodic_forcing/paper.tex"),
                               ("M", "papers/periodic_forcing/paper.pdf")), "manuscript")
        self.assertEqual(scope(("M", "tex/register.tex")), "manuscript")
        self.assertEqual(scope(("M", "papers/periodic_forcing/paper.pdf")), "full")
        self.assertEqual(scope(("M", "paper.tex")), "full")
        self.assertEqual(scope(("M", "paper.pdf")), "full")
        self.assertEqual(scope(("M", "tex/register.tex"),
                               ("M", "research/programs/ordinary-components/LEADERBOARD.md")),
                         "full")

    def test_uncertain_or_non_document_changes_are_full(self):
        for entries in ((), (("M", "MANIFEST.json"),), (("D", "docs/start.md"),),
                        (("T", "docs/start.md"),), (("R100", "docs/start.md"),),
                        (("A", "scripts/new_checker.py"),),
                        (("M", "scripts/scoped_ci.py"),),
                        (("M", ".github/workflows/verify.yml"),),
                        (("M", "README.md"), ("M", "lean/example.lean"))):
            with self.subTest(entries=entries):
                self.assertEqual(scope(*entries), "full")

    def test_bad_source_or_git_failure_is_full(self):
        entry = ("M", "README.md")
        self.assertEqual(scope(entry, event="push"), "full")
        self.assertEqual(scope(entry, event="workflow_dispatch"), "full")
        self.assertEqual(scope(entry, base="main"), "full")
        self.assertEqual(scope(entry, head="not-a-sha"), "full")
        self.assertEqual(scope(entry, checkout=BASE), "full")
        self.assertEqual(scope(entry, ancestor=False), "full")
        for malformed in (b"M\0README.md", b"M\0", b"M\0\xff\0"):
            with self.subTest(diff=malformed):
                with patch.object(ci, "git", side_effect=[HEAD.encode(), b"", malformed]):
                    self.assertEqual(ci.select_scope("pull_request", BASE, HEAD), "full")

    def test_selected_gate_results(self):
        self.assertIn("windows-contributor", ci.FULL_JOBS)
        for selected in ("docs", "manuscript", "full"):
            with self.subTest(scope=selected), contextlib.redirect_stdout(io.StringIO()):
                ci.verify_gate(gate_record(selected))
        for selected, job, result in (
            ("full", "external-rate", "skipped"),
            ("full", "external-pressure", "failure"),
            ("full", "windows-contributor", "failure"),
            ("full", "windows-contributor", "skipped"),
            ("full", "windows-contributor", "cancelled"),
            ("docs", "documentation", "cancelled"),
            ("docs", "full-evidence", "success"),
            ("docs", "windows-contributor", "success"),
            ("manuscript", "manuscript", "skipped"),
        ):
            with self.subTest(scope=selected, job=job, result=result):
                record = gate_record(selected)
                record[job]["result"] = result
                with self.assertRaises(SystemExit):
                    ci.verify_gate(record)
        missing = gate_record("full")
        del missing["external-critical"]
        with self.assertRaises(SystemExit):
            ci.verify_gate(missing)
        missing_windows = gate_record("full")
        del missing_windows["windows-contributor"]
        with self.assertRaises(SystemExit):
            ci.verify_gate(missing_windows)
        extra = gate_record("full")
        extra["unexpected"] = {"result": "success"}
        with self.assertRaises(SystemExit):
            ci.verify_gate(extra)
        invalid = gate_record("docs")
        invalid["plan"]["outputs"]["scope"] = "unknown"
        with self.assertRaises(SystemExit):
            ci.verify_gate(invalid)

    def test_docs_use_utf8_under_legacy_file_default(self):
        original_read = Path.read_text

        def legacy_read(path, *args, **kwargs):
            kwargs.setdefault("encoding", "cp1252")
            return original_read(path, *args, **kwargs)

        with tempfile.TemporaryDirectory(prefix="collatz-doc-encoding-") as directory:
            root = Path(directory)
            (root / "docs").mkdir()
            (root / "README.md").write_text("[Source](docs/caf\u00e9.md)\n", encoding="utf-8")
            (root / "docs/caf\u00e9.md").write_text("# R\u00e9sultat\n", encoding="utf-8")
            paths = "README.md\0docs/caf\u00e9.md\0".encode("utf-8")
            with patch.object(ci, "check_manifest", return_value=2), \
                    patch.object(ci, "git", return_value=paths), \
                    patch.object(Path, "cwd", return_value=root), \
                    patch.object(Path, "read_text", new=legacy_read), \
                    contextlib.redirect_stdout(io.StringIO()):
                ci.verify_docs()


if __name__ == "__main__":
    unittest.main()
