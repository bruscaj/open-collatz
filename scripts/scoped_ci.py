#!/usr/bin/env python3
"""Select a conservative PR check scope and verify the selected jobs ran."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import unquote, urlsplit

from verify import check_manifest
from verify_research_drafts import REPLAY_INPUT_DIRS

DOC_FILES = {
    "README.md", "AGENTS.md", "CHANGELOG.md", ".github/CONTRIBUTING.md",
    ".github/pull_request_template.md", ".github/RESEARCH_ROADMAP.md",
    ".github/OPEN_RESEARCH_QUESTIONS.md",
}
FULL_JOBS = {
    "full-evidence", "external-support", "external-analysis-h1", "external-population",
    "external-rate", "external-bridge", "external-optimization",
    "external-unrestricted", "external-critical", "external-pressure", "windows-contributor",
}
LOCAL_LINK = re.compile(r"\]\((?:<([^>\n]+)>|([^\s()]+))(?:\s+[\"'][^\n]*?[\"'])?\)")
SHA = re.compile(r"[a-f0-9]{40}")


def git(*args):
    return subprocess.run(
        ["git", *args], check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
    ).stdout


def is_doc(path):
    return path in DOC_FILES or (path.startswith(("docs/", "library/", "research/", "community/")) and path.endswith(".md"))


def select_scope(event, base, head):
    if event != "pull_request" or not SHA.fullmatch(base) or not SHA.fullmatch(head):
        return "full"
    try:
        if git("rev-parse", "HEAD").decode().strip() != head:
            return "full"
        git("merge-base", "--is-ancestor", base, head)
        diff = git("diff", "--name-status", "--no-renames", "-z", base, head, "--")
        fields = diff.decode("utf-8").split("\0")
    except (OSError, UnicodeError, subprocess.CalledProcessError):
        return "full"

    entries = fields[:-1]
    if fields[-1] or not entries or len(entries) % 2:
        return "full"
    changed = set()
    for status, path in zip(entries[::2], entries[1::2]):
        # Deletions, renames, and type changes get the full suite.
        if status not in {"A", "M"}:
            return "full"
        changed.add(path)
    changed.discard("MANIFEST.json")
    if not changed:
        return "full"
    # Some Markdown is executable evidence input. In particular, the catalogue
    # checker compares LEADERBOARD.md with the exact JSON target records and
    # scans the local Markdown documents. Retain the full suite for any change
    # inside the directories copied by the registered research replay runner.
    # Keep is_doc unchanged so full verification also checks Markdown links.
    if any(p.startswith(directory.as_posix() + "/")
           for p in changed for directory in REPLAY_INPUT_DIRS):
        return "full"
    # The root paper is the overview, with its own build. Do not classify it
    # as the separate periodic-forcing manuscript.
    if changed & {"paper.tex", "paper.pdf"}:
        return "full"
    manuscript = "papers/periodic_forcing/paper.tex" in changed or any(
        (p.startswith("tex/") or p.startswith("papers/periodic_forcing/tex/")) and p.endswith(".tex") for p in changed
    )
    allowed = all(
        is_doc(p) or p in {"papers/periodic_forcing/paper.tex", "papers/periodic_forcing/paper.pdf"} or
        ((p.startswith("tex/") or p.startswith("papers/periodic_forcing/tex/")) and p.endswith(".tex"))
        for p in changed
    )
    if not allowed or ("papers/periodic_forcing/paper.pdf" in changed and not manuscript):
        return "full"
    return "manuscript" if manuscript else "docs"


def verify_docs():
    print(f"PASS manifest ({check_manifest()} files)")
    root = Path.cwd().resolve()
    missing = []
    for name in git("ls-files", "-z").decode("utf-8").split("\0"):
        if not is_doc(name):
            continue
        path = root / name
        for match in LOCAL_LINK.finditer(path.read_text(encoding="utf-8")):
            target = urlsplit(match.group(1) or match.group(2))
            if target.scheme or target.netloc or not target.path or target.path.startswith("/"):
                continue
            resolved = (path.parent / unquote(target.path)).resolve()
            if not resolved.is_relative_to(root) or not resolved.exists():
                missing.append(f"{name}: {target.path}")
    if missing:
        raise SystemExit("Unresolved relative documentation links:\n" + "\n".join(missing))
    print("PASS relative Markdown link targets")


def verify_gate(needs):
    scope = needs.get("plan", {}).get("outputs", {}).get("scope")
    if scope not in {"docs", "manuscript", "full"}:
        raise SystemExit(f"Invalid verification scope: {scope!r}")
    selected = {"plan"}
    if scope == "full":
        selected |= FULL_JOBS
    else:
        selected.add("documentation")
        if scope == "manuscript":
            selected.add("manuscript")
    expected = {"plan", "documentation", "manuscript"} | FULL_JOBS
    if set(needs) != expected:
        raise SystemExit("Verification gate dependencies do not match the expected job set")
    failures = []
    for job in sorted(expected):
        result = "success" if job in selected else "skipped"
        actual = needs[job].get("result")
        if actual != result:
            failures.append(f"{job}: {actual} (expected {result})")
    if failures:
        raise SystemExit("\n".join(failures))
    print(f"PASS {scope} verification: " + ", ".join(sorted(selected - {"plan"})))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    plan = commands.add_parser("plan")
    plan.add_argument("event")
    plan.add_argument("base")
    plan.add_argument("head")
    commands.add_parser("docs")
    commands.add_parser("gate")
    args = parser.parse_args()
    if args.command == "plan":
        print(select_scope(args.event, args.base, args.head))
    elif args.command == "docs":
        verify_docs()
    else:
        verify_gate(json.load(sys.stdin))


if __name__ == "__main__":
    main()
