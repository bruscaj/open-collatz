#!/usr/bin/env python3
"""Explicit bounded draft-evidence replays, not certification of written theorems.

Run from any directory. Commands are allowlisted, not discovered from research
documents. A temporary workspace isolates scripts that write witness receipts.
The central full/all release runner invokes this entry point; no existing
release or Lean checks are replaced.
"""
from __future__ import annotations

import json
import re
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
INV = Path("research/investigations")
CCA = Path("research/programs/ordinary-components")
CE = INV / "controlled-inverse-capacity"
IG = INV / "inverse-gain-collision-banks"
CHORD_DIRS = tuple(INV / "logarithmic-chords" / name for name in (
    "chord_observability", "chord_crossing_and_boundary",
))
SHIFTED_REPAIR = INV / "shifted-component-repair"
FINITE_REPAIR = INV / "finite-repair-bank-obstruction"
B1_FIFTH_SHRINK = INV / "b1-fifth-shrink"
# The runner copies each of these complete directories, including Markdown.
# Keep this input boundary shared with the CI scope selector.
REPLAY_INPUT_DIRS = (*CHORD_DIRS, SHIFTED_REPAIR, FINITE_REPAIR, B1_FIFTH_SHRINK, CCA, CE, IG)

CCA_FILES = (
    "verify.js", "verify_catalogue.js", "verify_cca08_10.js",
    "verify_cca12_frequency.js", "verify_cca13_16.js",
    "verify_cca17_20.js", "verify_cca21_24.js", "verify_cca25_28.js",
    "verify_cca29_32.js", "verify_cca33_36.js", "verify_cca37_40.js",
    "verify_cca41_44.js",
)
CE_FILES = (
    "verify_ce96_99.js", "verify_ce100_104.js", "verify_ce106_110.js",
    "verify_ce111_114.js", "verify_ce115_121.js", "verify_ce122_126.js",
    "verify_ce128_133.js",
)
IG_FILES = (
    "verify_ig104_107.js", "verify_ig109_112.js",
    "verify_ig127_131.js", "verify_ig132_137.js",
    "verify_ig138_143.js", "verify_ig144_149.js",
)

def require(condition, message):
    if not condition:
        raise RuntimeError(message)

def json_records(data):
    decoder = json.JSONDecoder()
    rest = data.decode("utf-8").strip()
    records = []
    while rest:
        obj, end = decoder.raw_decode(rest)
        require(isinstance(obj, dict) and bool(obj), "Empty/nonobject checker record")
        records.append(obj)
        rest = rest[end:].strip()
    require(bool(records), "No checker records")
    return records

def main():
    if not __debug__:
        raise SystemExit("Normal Python required; -O is unsupported.")
    env = dict(os.environ)
    env.pop("PYTHONOPTIMIZE", None)
    env["PYTHONDONTWRITEBYTECODE"] = "1"
    reports = []
    with tempfile.TemporaryDirectory(prefix="open-collatz-draft-replay-") as temp:
        work = Path(temp)
        copied = {}

        def replay(folder, name, args=(), receipt=None, kind=None, generated=()):
            folder = Path(folder)
            require(folder in REPLAY_INPUT_DIRS, f"Unregistered replay input directory: {folder}")
            # Preserve local imports, source receipts, and sibling dependencies,
            # but never allow generated witnesses to modify the tracked checkout.
            if folder not in copied:
                dest = work / folder
                shutil.copytree(ROOT / folder, dest)
                copied[folder] = dest
            dest = copied[folder]
            exe = sys.executable if name.endswith(".py") else "node"
            proc = subprocess.run(
                [exe, name, *args], cwd=dest, env=env, capture_output=True,
                timeout=600, check=False,
            )
            if proc.returncode:
                sys.stderr.write(proc.stdout.decode("utf-8", errors="replace"))
                sys.stderr.write(proc.stderr.decode("utf-8", errors="replace"))
                raise RuntimeError(f"Failed {folder / name}: {proc.returncode}")
            require(bool(proc.stdout.strip()), f"No output: {folder / name}")
            report = {"checker": str(folder / name), "status": "pass"}
            records = None
            if kind in ("json", "json_pass", "json_pair_pass"):
                records = json_records(proc.stdout)
                report["records"] = records
            if receipt:
                expected = (ROOT / folder / receipt).read_bytes()
                if kind == "json":
                    require(records == json_records(expected), f"JSON receipt mismatch: {receipt}")
                elif kind == "json_pass":
                    prefix, sep, tail = expected.partition(b"\nPASS")
                    require(bool(sep) and bool(tail.strip()), f"Invalid saved receipt: {receipt}")
                    require(records == json_records(prefix), f"JSON receipt mismatch: {receipt}")
                elif kind == "json_pair_pass":
                    # The historical IG144–149 receipt has two JSON records,
                    # separated by a PASS line and the supplemental-check label.
                    match = re.fullmatch(
                        r"(\{.*?\})\nPASS[^\n]*\n\n"
                        r"Additional executed exact controls for compulsory pair relation y1=3y0\+4:\n"
                        r"(\{.*?\})\nPASS\.\n", expected.decode("utf-8"), re.DOTALL)
                    require(match is not None, f"Invalid paired receipt: {receipt}")
                    require(records == [json.loads(match.group(1)), json.loads(match.group(2))],
                            f"JSON paired receipt mismatch: {receipt}")
                elif kind == "grade_python":
                    # Floating root displays are diagnostics. The script itself
                    # asserts exact rational sign brackets; compare the exact
                    # discrete counters and successful completion, not libm text.
                    prefix_keys = (
                        "finite grade-envelope", "mixed-adic escape",
                        "grade-dependent majorant", "exact exponent/clock",
                        "PASS.",
                    )
                    def counters(raw):
                        return [line for line in raw.decode("utf-8").splitlines()
                                if line.startswith(prefix_keys)]
                    require(len(counters(expected)) == 5 and counters(proc.stdout) == counters(expected),
                            f"Exact grade counters mismatch: {receipt}")
                else:
                    require(proc.stdout == expected, f"Byte receipt mismatch: {receipt}")
                report["receipt"] = str(folder / receipt)
            for output in generated:
                require((dest / output).read_bytes() == (ROOT / folder / output).read_bytes(),
                        f"Generated witness mismatch: {folder / output}")
            if generated:
                report["generated_witness_files"] = list(generated)
            reports.append(report)
            print(f"PASS {folder / name}", flush=True)
            return records

        for directory in CHORD_DIRS:
            replay(directory, "verify.mjs",
                   receipt="receipt.json", kind="json")
        for name, receipt in (
            ("audit.py", "stage_transfers.csv"),
            ("multidebt_audit.py", "multidebt_transfers.csv"),
            ("debt_rank.py", "debt_rank.csv"),
            ("inherited_relaxation_audit.py", "inherited_relaxation.csv"),
        ):
            replay(SHIFTED_REPAIR, name, receipt=receipt)
        repair = FINITE_REPAIR
        replay(repair, "admission.py", receipt="admission.csv",
               generated=("admission_witnesses.json",))
        replay(repair, "inverse_coverage.py", ("14",), receipt="inverse_coverage.txt")
        replay(repair, "periodic_anchor.py", receipt="periodic_anchor.txt",
               generated=("negative_anchor_witnesses.csv",))
        replay(repair, "audit.py", receipt="audit.txt")
        replay(B1_FIFTH_SHRINK, "check_dyadic_shadow.py",
               generated=("dyadic-shadow-verification.json",))
        replay(B1_FIFTH_SHRINK, "audit/check_independent_audit.py",
               receipt="audit/independent-audit-verification.json", kind="json")

        for name in CCA_FILES:
            records = replay(CCA, name, kind="json")
            if name == "verify_catalogue.js":
                rec = records[0]
                require(rec["targets"] == 139 and rec["coverage"] == 139
                        and len(rec["axes"]) == 12 and rec["principalTarget"] == "open",
                        "Unexpected catalogue scope")
            if name == "verify_cca12_frequency.js":
                rec = records[0]
                require((rec["setsChecked"], rec["excludingJointInfinity"],
                         rec["allowsJointInfinityAndZeroSwitch"],
                         rec["forcesPositiveSwitchNonvacuously"]) == (64, 39, 16, 9),
                        "Unexpected frequency classification")
        for name in CE_FILES:
            replay(CE, name, kind="json")
        for name in IG_FILES:
            receipt = {"verify_ig127_131.js": "ig127_131_verify.txt",
                       "verify_ig132_137.js": "ig132_137_verify.txt",
                       "verify_ig138_143.js": "ig138_143_verify.txt",
                       "verify_ig144_149.js": "ig144_149_verify.txt"}.get(name)
            kind = "json_pair_pass" if name == "verify_ig144_149.js" else ("json_pass" if receipt else "json")
            replay(IG, name, receipt=receipt, kind=kind)
        replay(IG, "ig121_126_verify.py", receipt="ig121_126_verify.txt",
               kind="grade_python")
    print(json.dumps({"status": "pass", "replays": len(reports),
                      "scope": "finite draft controls only",
                      "checks": reports}, indent=2, sort_keys=True))

if __name__ == "__main__":
    main()
