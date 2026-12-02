"""Read pinned Lean inventory records; prepare isolated, unexecuted pilot projects.

No network, publication, kernel verification, or automatic acceptance. An
inventory records checked theorem types and transitive axioms at its revision;
its entries are not proof dependencies, nor proofs of premises in their types.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys
import textwrap

from model import Invalid, load, require, validate

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "research/state/lean"
SHA1 = re.compile(r"[0-9a-f]{40}\Z")
SHA256 = re.compile(r"[0-9a-f]{64}\Z")
EXPERIMENTAL_BENCHMARK_TOOLCHAIN = "leanprover/lean4:v4.27.0"


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def blob_sha1(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()


def path_ok(value):
    return (isinstance(value, str) and bool(value) and
            PurePosixPath(value).as_posix() == value and
            not PurePosixPath(value).is_absolute() and bool(PurePosixPath(value).parts) and
            all(p not in (".", "..") for p in PurePosixPath(value).parts) and
            not any(c in value for c in "\\:\n\r\0"))


def selected_records(excerpt):
    require(excerpt["schema"] == 1 and excerpt["repository"] == "bruscaj/open-collatz", "unsupported inventory excerpt")
    require(SHA1.fullmatch(excerpt["commit"]) and SHA1.fullmatch(excerpt["inventory_blob_sha1"]), "invalid inventory pin")
    require(excerpt["inventory_path"] == "lean/inventory.json", "unexpected inventory path")
    require(isinstance(excerpt["projects"], dict) and bool(excerpt["projects"]), "empty projects")
    result = {}
    for project, p in excerpt["projects"].items():
        require(re.fullmatch(r"[a-z]+", project), "invalid project")
        require(p["status"] == "passed" and p["clean_build"] is True, "historical clean-build record required")
        require(re.fullmatch(r"\d+\.\d+\.\d+", p["lean_version"]), "invalid Lean version")
        require(type(p["theorem_count"]) is int and p["theorem_count"] >= len(p["declarations"]) > 0, "invalid declaration count")
        for d in p["declarations"]:
            require(set(d) == {"declaration", "statement", "axioms", "source", "line"}, "unexpected declaration fields")
            name = d["declaration"]
            require(re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)+", name), "invalid declaration name")
            require((project, name) not in result, "duplicate declaration")
            require(isinstance(d["statement"], str) and d["statement"].strip(), "missing historical statement")
            require(isinstance(d["axioms"], list) and all(isinstance(a, str) and a for a in d["axioms"]), "invalid axioms")
            require(len(set(d["axioms"])) == len(d["axioms"]), "duplicate axiom")
            require(type(d["line"]) is int and d["line"] > 0, "invalid source line")
            require(path_ok(d["source"]) and d["source"].endswith(".lean"), "invalid source path")
            digest = p["sources_sha256"].get(d["source"], "")
            require(SHA256.fullmatch(digest), "missing or invalid source digest")
            result[project, name] = {**d, "project": project, "lean_version": p["lean_version"],
                                    "repository_path": f"lean/{project}/{d['source']}", "source_sha256": digest,
                                    "historical_evidence": "recorded-clean-build-and-axioms"}
    return result


def git_bytes(checkout, *args):
    proc = subprocess.run(["git", "-C", str(checkout), *args], capture_output=True, check=False)
    require(proc.returncode == 0, f"git {' '.join(args)}: {proc.stderr.decode(errors='replace').strip()}")
    return proc.stdout


def read_pin(checkout, pin, path):
    require(SHA1.fullmatch(pin) and path_ok(path), "unsafe revision or path")
    return git_bytes(checkout, "show", f"{pin}:{path}")


def validate_source(data, record):
    require(sha256(data) == record["source_sha256"], f"source SHA-256 differs: {record['repository_path']}")
    lines = data.decode("utf-8").splitlines()
    index = record["line"] - 1
    name = record["declaration"].split(".")[-1]
    require(index < len(lines) and re.match(rf"^theorem\s+{re.escape(name)}(?:\s|:|$)", lines[index]),
            f"recorded theorem source line differs: {record['declaration']}")


def verify_checkout(excerpt, checkout):
    """Verify selected excerpt against full pinned Git inventory and source bytes."""
    records = selected_records(excerpt)
    pin = excerpt["commit"]
    require(git_bytes(checkout, "rev-parse", "--verify", pin + "^{commit}").decode().strip() == pin,
            "pinned commit not present")
    data = read_pin(checkout, pin, excerpt["inventory_path"])
    require(blob_sha1(data) == excerpt["inventory_blob_sha1"], "historical inventory Git blob differs")
    full = json.loads(data)
    require(full["status"] == "passed", "pinned inventory did not pass")
    sources = {}
    for project, p in excerpt["projects"].items():
        actual = full["projects"][project]
        for key in ("status", "clean_build", "lean_version", "theorem_count"):
            require(actual[key] == p[key], f"inventory project field differs: {project}.{key}")
        original = {d["declaration"]: d for d in actual["declarations"]}
        require(len(original) == len(actual["declarations"]) == actual["theorem_count"], "full inventory count differs")
        for d in p["declarations"]:
            require(original.get(d["declaration"]) == d, f"pinned declaration record differs: {d['declaration']}")
            require(actual["sources_sha256"].get(d["source"]) == p["sources_sha256"][d["source"]], "inventory source digest differs")
            record = records[project, d["declaration"]]
            path = record["repository_path"]
            if path not in sources:
                sources[path] = read_pin(checkout, pin, path)
            validate_source(sources[path], record)
    return sources


def evidence_bindings(campaigns, excerpt):
    """Bind historical theorem references, never infer closure or theorem fidelity."""
    records = selected_records(excerpt)
    result = []
    for doc in campaigns:
        validate(doc)
        campaign = doc["campaign"]["id"]
        for e in doc["evidence"]:
            if e["kind"] != "historical-lean":
                continue
            s, a = e["source"], e["assurance"]
            require(s["repository"] == a["repository"] == excerpt["repository"] and
                    s["commit"] == a["commit"] == excerpt["commit"] and
                    a["path"] == excerpt["inventory_path"], f"{campaign}/{e['id']}: receipt pin mismatch")
            project = PurePosixPath(s["path"]).parts[1] if len(PurePosixPath(s["path"]).parts) > 1 else ""
            record = records.get((project, s["declaration"]))
            require(record is not None and record["repository_path"] == s["path"], f"{campaign}/{e['id']}: historical declaration absent or path differs")
            result.append({"campaign": campaign, "evidence_id": e["id"], "declaration": record["declaration"],
                           "project": project, "statement": record["statement"], "axioms": record["axioms"],
                           "acceptance": "not-evaluated"})
    return result


def plan(excerpt, spec):
    require(spec["schema"] == 1 and spec["edge_kind"] == "source-inspected-proof-reference", "unsupported plan")
    require(spec["project"] == "inverse" and spec["namespace"] == "Collatz.Physical" and
            spec["source"] == "Collatz/Physical.lean" and SHA1.fullmatch(spec["source_blob_sha1"]), "unexpected pilot source")
    require(spec["definitions"] == ["run", "Reaches"], "unexpected pilot definitions")
    records = selected_records(excerpt)
    seen, names, tasks, levels = set(), set(), [], {}
    for t in spec["tasks"]:
        ident, name, deps = t["id"], t["declaration"], t["requires"]
        require(re.fullmatch(r"[a-z][a-z0-9-]*", ident) and ident not in seen, "invalid or duplicate task ID")
        require(name.startswith(spec["namespace"] + ".") and name not in names, "duplicate or invalid pilot declaration")
        require(isinstance(deps, list) and len(set(deps)) == len(deps) and all(x in seen for x in deps), "tasks must be topologically ordered")
        record = records.get((spec["project"], name))
        require(record is not None and record["source"] == spec["source"], "pilot theorem missing from source")
        levels[ident] = 0 if not deps else 1 + max(levels[d] for d in deps)
        tasks.append({**t, "statement": record["statement"], "statement_sha256": sha256(record["statement"].encode()),
                      "historical_axioms": record["axioms"], "line": record["line"], "layer": levels[ident],
                      "pilot_status": "unexecuted-reproduction-target"})
        seen.add(ident)
        names.add(name)
    require(spec["root"] in seen, "missing pilot root")
    reachable = {spec["root"]}
    for t in reversed(tasks):
        if t["id"] in reachable:
            reachable.update(t["requires"])
    require(reachable == seen, "pilot contains task outside root dependency closure")
    return {"schema": 1, "id": spec["id"], "scope": spec["scope"], "root": spec["root"],
            "repository": excerpt["repository"], "commit": excerpt["commit"], "inventory_blob_sha1": excerpt["inventory_blob_sha1"],
            "source": f"lean/{spec['project']}/{spec['source']}", "source_blob_sha1": spec["source_blob_sha1"],
            "lean_version": excerpt["projects"][spec["project"]]["lean_version"], "edge_kind": spec["edge_kind"],
            "tasks": tasks, "publication_enabled": False}



def markdown_report(doc):
    """Human-readable declaration blueprint, not a compiled LeanArchitect output."""
    base = f"https://github.com/{doc['repository']}/blob/{doc['commit']}/{doc['source']}"
    out = ["# Common futures — declaration blueprint", "",
           "**Generated source-linked plan; not fresh proof evidence.** Five existing theorems are",
           "reproduction targets, not unresolved Open Collatz mathematics. The dependency edges",
           "represent inspected proof-source references restricted to these five theorems, not",
           "a complete elaborated Lean dependency graph. No framework was executed.", "",
           f"Pinned source: [{doc['source']}]({base}); Lean {doc['lean_version']}.", "",
           "| Layer | Target | Direct dependencies within pilot | Historical axioms |",
           "| --- | --- | --- | --- |"]
    for t in doc["tasks"]:
        name = t["declaration"].split(".")[-1]
        deps = ", ".join(t["requires"]) or "None"
        axioms = ", ".join(t["historical_axioms"]) or "None recorded"
        out.append(f"| {t['layer']} | [`{name}`]({base}#L{t['line']}) | {deps} | {axioms} |")
    out += ["", "The statement hashes freeze the exact historical printed types, not a semantic",
            "proof of type equivalence. A fresh build and framework-specific statement-fidelity",
            "and axiom gates remain required before any accepted submission.", ""]
    for t in doc["tasks"]:
        out += [f"## `{t['id']}`", "", f"Declaration: `{t['declaration']}`. [Source]({base}#L{t['line']}).", "",
                "```lean", t["statement"], "```", "", f"Statement SHA-256: `{t['statement_sha256']}`.", ""]
    out += ["Generated by `python3 scripts/research_state/lean_bridge.py report --format markdown`.", ""]
    return "\n".join(out)

def checked_physical_source(data, excerpt, spec):
    require(blob_sha1(data) == spec["source_blob_sha1"], "pilot source Git blob differs")
    records = selected_records(excerpt)
    for task in spec["tasks"]:
        validate_source(data, records[spec["project"], task["declaration"]])
    return data.decode("utf-8")


def named_block(source, keyword, name):
    # Deliberately restricted to the hash-pinned, blank-separated Physical.lean.
    # Not a general Lean parser; any source change requires a new reviewed pin.
    matches = list(re.finditer(rf"^{keyword}\s+{re.escape(name)}(?:\s|:)[\s\S]*?(?=\n\n|\Z)", source, re.M))
    require(len(matches) == 1, f"cannot uniquely extract pinned {keyword} {name}")
    return matches[0].group(0).rstrip()


def verify_source_edges(source, spec):
    """Check only named, explicit references among the five selected theorems.

    This is source inspection, not elaborated dependency extraction. Other
    declarations, tactics, implicit constants and definitions are not counted.
    """
    names = {t["declaration"].split(".")[-1]: t["id"] for t in spec["tasks"]}
    for name, ident in names.items():
        block = named_block(source, "theorem", name)
        require(":= by" in block, "unexpected pinned proof layout")
        body = block.split(":= by", 1)[1]
        found = {other_id for other, other_id in names.items() if other != name and
                 re.search(rf"(?<![\w.]){re.escape(other)}(?![\w'])", body)}
        expected = set(next(t["requires"] for t in spec["tasks"] if t["id"] == ident))
        require(found == expected, f"source references differ for {ident}: {found} != {expected}")


def prepare_files(data, excerpt, spec, mode, benchmark_toolchain=None):
    source = checked_physical_source(data, excerpt, spec)
    pilot = plan(excerpt, spec)
    verify_source_edges(source, spec)
    require(mode in ("benchmark", "blueprint"), "unknown scratch mode")
    require(benchmark_toolchain is None or (mode == "benchmark" and benchmark_toolchain == EXPERIMENTAL_BENCHMARK_TOOLCHAIN),
            "experimental toolchain allowed only for isolated 4.27.0 benchmark")
    config = "import Lake\nopen Lake DSL\n\npackage OpenCollatzPilot where\n"
    if mode == "blueprint":
        a = spec["lean_architect"]
        require(a["repository"] == "hanwenzhu/LeanArchitect" and SHA1.fullmatch(a["commit"]) and
                a["lean_toolchain"] == f"leanprover/lean4:v{pilot['lean_version']}", "Architect source pin mismatch")
        config += f'\nrequire LeanArchitect from git\n  "https://github.com/hanwenzhu/LeanArchitect.git" @ "{a["commit"]}"\n'
        defs = {"def " + name for name in spec["definitions"]}
        thms = {"theorem " + t["declaration"].split(".")[-1] for t in spec["tasks"]}
        output = ["import Architect"]
        tagged = 0
        for line in source.splitlines():
            if any(line.startswith(prefix + " ") or line.startswith(prefix + " :") for prefix in defs | thms):
                output.append("@[blueprint]")
                tagged += 1
            output.append(line)
        require(tagged == len(defs) + len(thms), "blueprint annotation count differs")
        lean = "\n".join(output) + "\n"
        note = "Documentation overlay of existing proved source. Run lake update (review lockfile), lake build, lake build :blueprintJson and lake build :blueprint in a trusted disposable environment. This Python generator has NOT executed these commands."
    else:
        chunks = ["import Std", "namespace Collatz.Physical"]
        chunks += [named_block(source, "def", name) for name in spec["definitions"]]
        for task in pilot["tasks"]:
            name = task["declaration"].split(".")[-1]
            chunks.append(f"-- Frozen reproduction target: {task['id']}\ntheorem {name} :\n{textwrap.indent(task['statement'], '  ')} := by\n  sorry")
        chunks.append("end Collatz.Physical")
        lean = "\n\n".join(chunks) + "\n"
        note = "UNPROVED reproduction scaffold; exactly five intentional sorry placeholders. Never publish as mathematics or merge into a proof library. Run lake build to test elaboration, then use the selected framework's native task/fidelity/axiom gates. Historical source has solutions; measure workflow, not novel proof discovery."
    config += "\n@[default_target]\nlean_lib Pilot\n"
    config_name = "lakefile.lean"
    if mode == "benchmark":
        # Choir's native comparator reads the protected base's TOML config.
        # Keep the documentation overlay's LeanArchitect DSL separate.
        config_name = "lakefile.toml"
        config = 'name = "OpenCollatzPilot"\ndefaultTargets = ["Pilot"]\n\n[[lean_lib]]\nname = "Pilot"\n'
    pilot.update({"mode": mode, "fresh_lean_build": False, "native_adapter_tested": False,
                  "pilot_source_sha256": sha256(lean.encode()), "lakefile_sha256": sha256(config.encode())})
    pin = f"leanprover/lean4:v{pilot['lean_version']}"
    if benchmark_toolchain is not None:
        pilot["scratch_toolchain"] = benchmark_toolchain
        pilot["scratch_toolchain_status"] = "experimental-port-not-built"
        pin = benchmark_toolchain
        note += " Experimental Lean 4.27.0 scratch port for Choir comparator testing; theorem text is unchanged, but actual elaboration and compatibility are unverified. The historical Lean version remains recorded separately."
    return {"Pilot.lean": lean, config_name: config, "lean-toolchain": pin + "\n",
            "pilot.json": json.dumps(pilot, ensure_ascii=False, indent=2) + "\n",
            "README.md": f"# Isolated Open Collatz pilot\n\n{note}\n\nOriginal source: https://github.com/{excerpt['repository']}/blob/{excerpt['commit']}/{pilot['source']}. Retain the original source licence and credit. No production workflow or publication is enabled.\n"}


def write_scratch(checkout, destination, files):
    destination = destination.resolve()
    checkout = checkout.resolve()
    require(destination != checkout and checkout not in destination.parents, "scratch destination must be outside checkout")
    require(not destination.exists(), "scratch directory must not already exist")
    destination.mkdir(parents=False)
    for name, value in files.items():
        (destination / name).write_text(value, encoding="utf-8")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--excerpt", type=Path, default=DATA / "inventory_excerpt.json")
    p.add_argument("--spec", type=Path, default=DATA / "common_futures.json")
    p.add_argument("--checkout", type=Path, help="local Git checkout containing the immutable inventory/source commit")
    p.add_argument("command", choices=["report", "benchmark", "blueprint"])
    p.add_argument("--format", choices=["json", "markdown"], default="json", help="report presentation")
    p.add_argument("--out", type=Path, help="new scratch directory outside checkout (required for generators)")
    p.add_argument("--experimental-lean-427", action="store_true", help="explicit opt-in to unbuilt Lean 4.27.0 benchmark, not a production upgrade")
    args = p.parse_args()
    excerpt, spec = load(args.excerpt), load(args.spec)
    try:
        require(not args.experimental_lean_427 or args.command == "benchmark", "experimental toolchain only applies to benchmark")
        records = selected_records(excerpt)
        sources = verify_checkout(excerpt, args.checkout) if args.checkout else None
        if args.command == "report":
            require(args.out is None, "report writes to stdout only")
            doc = plan(excerpt, spec)
            if sources is not None:
                verify_source_edges(checked_physical_source(sources[doc["source"]], excerpt, spec), spec)
            doc.update({"verification": "pinned-inventory-and-source-bytes" if sources is not None else "offline-selected-excerpt-only",
                        "selected_declarations": len(records), "historical_bindings": evidence_bindings(
                            [load(ROOT / f"research/state/pilots/{name}.json") for name in ("rel03", "rel21")], excerpt),
                        "fresh_lean_build": False, "native_adapter_tested": False})
            if args.format == "markdown":
                print(markdown_report(doc), end="")
            else:
                print(json.dumps(doc, ensure_ascii=False, indent=2))
        else:
            require(args.checkout is not None and args.out is not None, "scratch generators require --checkout and --out")
            require(args.format == "json", "--format is only for report")
            files = prepare_files(sources[f"lean/{spec['project']}/{spec['source']}"], excerpt, spec, args.command,
                                  EXPERIMENTAL_BENCHMARK_TOOLCHAIN if args.experimental_lean_427 else None)
            # Preserve upstream licence text in scratch rather than guess terms.
            files["UPSTREAM-LICENSE"] = read_pin(args.checkout, excerpt["commit"], "LICENSE").decode("utf-8")
            write_scratch(args.checkout, args.out, files)
            print(f"Prepared unexecuted {args.command} workspace: {args.out}")
    except (Invalid, KeyError, TypeError, ValueError, OSError) as exc:
        print(f"lean_bridge: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
