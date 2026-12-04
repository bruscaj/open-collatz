"""Offline adapter for the frozen common-futures benchmark and Choir v1 tasks.

Use Choir's own serializer and intake parser from an explicitly pinned local
checkout. No issue creation, network, lease handling, proof acceptance or merge.
The initial scratch-tree pin is not a historical Open Collatz proof-source pin.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

from lean_bridge import (DATA, SHA1, EXPERIMENTAL_BENCHMARK_TOOLCHAIN, git_bytes,
                         prepare_files, read_pin, verify_checkout)
from model import Invalid, load, require

CHOIR_REPO = "Weber-GeoML/Choir"
CHOIR_COMMIT = "75bc39e40c55542d445653356778c21ada4a66ff"
CHOIR_PROTOCOL = 9
COMPARATOR_MIN = (4, 27)
# A maintainer must explicitly approve these settings in the scratch repo's
# protected base. They are a proposed overlay, not a replacement gate.
VERIFY_TOML = '''[audits.axiom_honesty]
policy = "whitelist"
allowed_axioms = ["propext", "Quot.sound", "Classical.choice"]

[audits.sorry_delta]
policy = "block"
'''
NATIVE_FILES = (
    "gate/__init__.py", "gate/state/__init__.py", "gate/state/task_record.py",
    "gate/state/intake.py", "orchestrator/__init__.py", "orchestrator/tasks/__init__.py",
    "orchestrator/tasks/api.py", "orchestrator/tasks/serialize.py",
)

# Run only pinned upstream code, in an isolated interpreter, and call pure
# functions only. Do not import from the working tree or call create_task_issue.
NATIVE_DRIVER = r'''
import json, sys
sys.path.insert(0, sys.argv[1])
from gate.state.task_record import TaskRecord
from gate.state.intake import ParseSuccess, parse_issue_body
from orchestrator.tasks.serialize import task_to_body
request = json.load(sys.stdin)
record = TaskRecord.model_validate(request["record"])
body = task_to_body(record, request["prose"])
parsed = parse_issue_body(body, expected_repo=request["record"]["project_ref"]["repo"], allowed_extensions=(".lean",))
if not isinstance(parsed, ParseSuccess):
    raise ValueError(f"Choir intake rejected the task: {parsed!r}")
if parsed.record.model_dump(by_alias=True, mode="json", exclude_none=True) != request["record"]:
    raise ValueError("native round trip changed the task record")
if parsed.body_prose.rstrip() != request["prose"].rstrip():
    raise ValueError("native round trip changed the prose")
print(json.dumps({"body": body, "record": parsed.record.model_dump(by_alias=True, mode="json", exclude_none=True)}))
'''


def repo_slug(repo):
    require(isinstance(repo, str) and re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]*/[A-Za-z0-9][A-Za-z0-9_.-]*", repo), "invalid scratch repository slug")
    owner, name = repo.split("/")
    require(owner == owner.lower() and name not in (".", "..") and not name.endswith(".git"), "use normalized owner/name without .git")
    require(repo.lower() not in {"bruscaj/open-collatz", "bruscaj/collatz", CHOIR_REPO.lower()}, "production and framework repositories are not valid pilot targets")
    return repo


def toolchain_version(pin):
    require(isinstance(pin, str) and re.fullmatch(r"leanprover/lean4:v\d+\.\d+\.\d+", pin), "require exact stable Lean toolchain")
    return tuple(map(int, pin.split(":v")[1].split(".")))


def review_policy(toolchain):
    major, minor, patch = toolchain_version(toolchain)
    supported = (major, minor) >= COMPARATOR_MIN and patch == 0
    return {
        "status": "not-run", "automatic_acceptance": False, "automation": "manual",
        "toolchain": toolchain,
        "native_comparator_candidate": supported,
        "comparator_required_outcome": "match (not green skip, not-applicable or infrastructure failure)",
        "blocking_reason": None if supported else "Choir comparator requires Lean >=4.27 and an available matching .0 comparator tag; historical toolchain has no native kernel comparator. No pilot merge until a reviewed alternative exact-statement check or compatible scratch port succeeds.",
        "required_checks": ["rebuild", "statement-equiv", "statement-immutability", "axiom-honesty", "sorry-delta", "comparator"],
        "required_target_audit": {"transitive_axioms_allowed": ["propext", "Quot.sound", "Classical.choice"], "sorryAx_allowed": False, "require_exact_target_and_commit": True},
        "additional_review": ["Check exact task and trusted base/head or tested merge revision.",
                              "Reject missing or skipped required checks; do not rely on rollup color.",
                              "Inspect protected definitions/imports/toolchain, full diff and target axiom closure.",
                              "No unapproved assumptions, no hidden proof imports, no new unresolved obligations.",
                              "Check source and statement fidelity independently; maintainer authorizes any merge."],
        "verify_toml_proposal": VERIFY_TOML,
    }


def check_issue_map(mapping, pilot):
    require(isinstance(mapping, dict), "issue map must be an object")
    known = {t["id"] for t in pilot["tasks"]}
    require(set(mapping) <= known, "unknown pilot task ID in issue map")
    require(all(type(n) is int and n > 0 for n in mapping.values()), "issue numbers must be positive integers")
    require(len(set(mapping.values())) == len(mapping), "issue numbers must be unique")
    # A supplied mapping is a manual input, not evidence that an issue exists.
    for t in pilot["tasks"]:
        if t["id"] in mapping:
            require(set(t["requires"]) <= set(mapping), f"mapped task lacks prerequisite issue IDs: {t['id']}")
    return mapping


def scoped_issue_map(document, repo, commit, toolchain, pilot):
    """Bind the operator's issue-number ledger to one initial scratch tree.

    This checks the ledger's scope only. It does not query GitHub or attest
    that the issues exist, match their declarations, or have been completed.
    """
    require(isinstance(document, dict) and set(document) == {"schema", "project_ref", "issues"} and
            type(document["schema"]) is int and document["schema"] == 1, "invalid scoped issue ledger")
    require(document["project_ref"] == {"repo": repo, "commit": commit, "toolchain": toolchain},
            "issue ledger scratch project pin differs")
    return check_issue_map(document["issues"], pilot)


def frozen_scratch(source_checkout, scratch_checkout, scratch_commit, excerpt, spec):
    """Validate initial benchmark files against the independently pinned source.

    Only initial publication templates are supported: once a theorem is proved,
    use Choir's own repinning/lifecycle tools, not this initial seed adapter.
    The rest of the scratch repository (including workflow policy) still needs
    independent review, and a fresh build is still required.
    """
    require(SHA1.fullmatch(scratch_commit) is not None, "full scratch commit required")
    require(source_checkout.resolve() != scratch_checkout.resolve(), "scratch must be a separate checkout")
    require(git_bytes(scratch_checkout, "rev-parse", "--verify", scratch_commit + "^{commit}").decode().strip() == scratch_commit, "scratch commit absent")
    sources = verify_checkout(excerpt, source_checkout)
    actual_toolchain = read_pin(scratch_checkout, scratch_commit, "lean-toolchain").decode("utf-8").strip()
    historical = f"leanprover/lean4:v{excerpt['projects'][spec['project']]['lean_version']}"
    require(actual_toolchain in {historical, EXPERIMENTAL_BENCHMARK_TOOLCHAIN}, "unapproved scratch toolchain")
    experimental = actual_toolchain if actual_toolchain != historical else None
    expected = prepare_files(sources[f"lean/{spec['project']}/{spec['source']}"], excerpt, spec, "benchmark", experimental)
    # Include the copied licence in the immutable baseline comparison.
    expected["UPSTREAM-LICENSE"] = read_pin(source_checkout, excerpt["commit"], "LICENSE").decode("utf-8")
    for path, value in expected.items():
        require(read_pin(scratch_checkout, scratch_commit, path) == value.encode(), f"frozen scratch file differs: {path}")
    return json.loads(expected["pilot.json"]), expected["lean-toolchain"].strip()


def task_preview(pilot, repo, commit, toolchain, issue_map):
    repo_slug(repo)
    require(isinstance(commit, str) and SHA1.fullmatch(commit), "full scratch commit required")
    require(commit != pilot["commit"], "historical source commit is not the scratch commit")
    toolchain_version(toolchain)
    check_issue_map(issue_map, pilot)
    tasks = []
    for t in pilot["tasks"]:
        missing = [dep for dep in t["requires"] if dep not in issue_map]
        # An existing mapping is never a request to create a second issue.
        if t["id"] in issue_map:
            state = "already-mapped-no-create"
        else:
            state = "awaiting-dependency-issue-ids" if missing else "draft-renderable"
        rec = None
        if state == "draft-renderable":
            rec = {"choir-task-version": 1, "type": "prove", "target_file": "Pilot.lean",
                   "target_decl": t["declaration"],
                   "project_ref": {"repo": repo, "commit": commit, "toolchain": toolchain},
                   "deps": [issue_map[dep] for dep in t["requires"]]}
        prose = (f"OFFLINE DRAFT — reproduction benchmark, not an open mathematical conjecture.\n\n"
                 f"Pilot task: `{t['id']}`. Target: `{t['declaration']}`.\n\n"
                 f"Frozen historical printed type (not a fresh elaboration):\n\n```lean\n{t['statement']}\n```\n\n"
                 f"Statement SHA-256: `{t['statement_sha256']}`.\n\n"
                 f"Historical reference: https://github.com/{pilot['repository']}/blob/{pilot['commit']}/{pilot['source']}#L{t['line']}.\n\n"
                 "Replace only the target proof placeholder. Keep all statements, shared definitions, imports and the toolchain unchanged. "
                 "Do not import the historical solutions or introduce axioms or sorry. "
                 "Use the agreed reference-access rule; this is a reproduction experiment. "
                 "A native gate, target-specific transitive axiom audit and maintainer review are required.\n\n"
                 "This draft is not a reservation, authorization to publish, or mathematical acceptance.")
        tasks.append({"id": t["id"], "title": f"Reproduce {t['declaration'].split('.')[-1]}",
                      "requires": t["requires"], "missing_issue_ids": missing, "issue_number": issue_map.get(t["id"]),
                      "state": state, "native_record": rec, "prose": prose,
                      "statement_sha256": t["statement_sha256"], "native_body": None,
                      "review_probe": {"status": "not-run", "trusted_module": "Pilot",
                                       "lean_source": f"import Pilot\n#print axioms {t['declaration']}\n",
                                       "command": ["lake", "env", "lean", "/absolute/trusted/TargetAudit.lean"],
                                       "require_clean_exit_and_named_axiom_output": True,
                                       "note": "Run the maintainer-authored probe outside the worker-controlled tree against a clean reviewed build. This audits axioms, not exact statement equivalence."}})
    return {"schema": 1, "pilot": pilot["id"], "choir": {"repository": CHOIR_REPO, "commit": CHOIR_COMMIT,
             "protocol": CHOIR_PROTOCOL, "task_wire_version": 1},
            "project_ref": {"repo": repo, "commit": commit, "toolchain": toolchain},
            "issue_map_status": "user-supplied-unverified", "publication_enabled": False,
            "native_roundtrip": "not-run", "review_policy": review_policy(toolchain), "tasks": tasks}


def run_native(root, request):
    result = subprocess.run([sys.executable, "-I", "-c", NATIVE_DRIVER, str(root)],
                            input=json.dumps(request), text=True, capture_output=True, timeout=30)
    require(result.returncode == 0, f"native Choir serializer/intake failed: {result.stderr[-3000:]}")
    parsed = json.loads(result.stdout)
    require(parsed["record"] == request["record"], "unexpected native response record")
    return parsed["body"]


def render_native(preview, choir_checkout):
    """Extract only the necessary pinned upstream modules; no working-tree imports."""
    require(git_bytes(choir_checkout, "rev-parse", "--verify", CHOIR_COMMIT + "^{commit}").decode().strip() == CHOIR_COMMIT, "pinned Choir commit absent")
    with tempfile.TemporaryDirectory(prefix="oc-choir-wire-") as tmp:
        root = Path(tmp)
        for path in NATIVE_FILES:
            dest = root / path
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(read_pin(choir_checkout, CHOIR_COMMIT, path))
        count = 0
        for task in preview["tasks"]:
            if task["native_record"] is not None:
                task["native_body"] = run_native(root, {"record": task["native_record"], "prose": task["prose"]})
                count += 1
    preview["native_roundtrip"] = {"status": "passed" if count else "no-renderable-tasks", "count": count}
    return preview


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--source-checkout", type=Path, required=True, help="trusted full Open Collatz source history")
    p.add_argument("--scratch-checkout", type=Path, required=True, help="separate local initial scratch repository")
    p.add_argument("--scratch-repo", required=True, help="intended scratch owner/name; never production")
    p.add_argument("--scratch-commit", required=True, help="full initial scratch commit")
    p.add_argument("--issue-map", type=Path, help="JSON ledger scoped to the exact scratch repo, commit and toolchain")
    p.add_argument("--choir-checkout", type=Path, help="trusted local Choir checkout with pinned commit and installed Python deps; enables native serialization")
    args = p.parse_args()
    try:
        repo_slug(args.scratch_repo)
        excerpt, spec = load(DATA / "inventory_excerpt.json"), load(DATA / "common_futures.json")
        pilot, pin = frozen_scratch(args.source_checkout, args.scratch_checkout, args.scratch_commit, excerpt, spec)
        mapping = scoped_issue_map(load(args.issue_map), args.scratch_repo, args.scratch_commit, pin, pilot) if args.issue_map else {}
        preview = task_preview(pilot, args.scratch_repo, args.scratch_commit, pin, mapping)
        if args.choir_checkout:
            render_native(preview, args.choir_checkout)
        print(json.dumps(preview, ensure_ascii=False, indent=2))
    except (Invalid, KeyError, TypeError, ValueError, OSError, subprocess.TimeoutExpired) as exc:
        print(f"choir_bridge: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
