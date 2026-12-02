"""Metadata and generator tests; no Lean build is claimed."""
import copy
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

import lean_bridge as b
from model import Invalid, load


class HistoricalBridgeTests(unittest.TestCase):
    def setUp(self):
        self.excerpt = load(b.DATA / "inventory_excerpt.json")
        self.spec = load(b.DATA / "common_futures.json")
        self.campaigns = [load(b.ROOT / f"research/state/pilots/{n}.json") for n in ("rel03", "rel21")]

    def test_selected_records(self):
        records = b.selected_records(self.excerpt)
        self.assertEqual(len(records), 13)
        self.assertEqual(records["inverse", "Collatz.Physical.target_invariant"]["axioms"], [])
        self.assertEqual(records["frontier", "Collatz.SevenStepCertificate.global_capture_iff_final_obligation"]["line"], 127)
        self.assertNotIn(("frontier", "Collatz.SevenStepCertificate.B1FinalObligation"), records)

    def test_duplicate_record(self):
        p = self.excerpt["projects"]["inverse"]
        p["declarations"].append(p["declarations"][0])
        with self.assertRaisesRegex(Invalid, "duplicate declaration"):
            b.selected_records(self.excerpt)

    def test_wrong_source_digest(self):
        self.excerpt["projects"]["inverse"]["sources_sha256"]["Collatz/Physical.lean"] = "bad"
        with self.assertRaisesRegex(Invalid, "source digest"):
            b.selected_records(self.excerpt)

    def test_historical_binding_is_not_acceptance(self):
        bound = b.evidence_bindings(self.campaigns, self.excerpt)
        self.assertEqual(len(bound), 4)
        self.assertTrue(all(x["acceptance"] == "not-evaluated" for x in bound))
        self.assertTrue(any("↔" in x["statement"] for x in bound))
        self.assertFalse(any(x["declaration"].endswith(".B1FinalObligation") for x in bound))

    def test_binding_rejects_mismatched_revision(self):
        self.campaigns[0]["evidence"][1]["assurance"]["commit"] = "1" * 40
        with self.assertRaisesRegex(Invalid, "receipt pin mismatch"):
            b.evidence_bindings(self.campaigns, self.excerpt)

    def test_binding_rejects_mismatched_project_path(self):
        self.campaigns[0]["evidence"][1]["source"]["path"] = "lean/frontier/Collatz/Admissibility.lean"
        with self.assertRaisesRegex(Invalid, "absent or path differs"):
            b.evidence_bindings(self.campaigns, self.excerpt)

    def test_exact_frozen_plan(self):
        plan = b.plan(self.excerpt, self.spec)
        self.assertEqual([t["layer"] for t in plan["tasks"]], [0, 0, 1, 1, 2])
        self.assertEqual(sum(len(t["requires"]) for t in plan["tasks"]), 5)
        self.assertEqual(plan["root"], "coalescence")
        self.assertFalse(plan["publication_enabled"])
        for t in plan["tasks"]:
            self.assertEqual(t["statement_sha256"], b.sha256(t["statement"].encode()))
            self.assertEqual(t["pilot_status"], "unexecuted-reproduction-target")

    def test_generated_blueprint_is_reproducible(self):
        expected = (b.DATA / "common-futures-blueprint.md").read_text()
        self.assertEqual(b.markdown_report(b.plan(self.excerpt, self.spec)), expected)

    def test_cycle_or_forward_reference(self):
        self.spec["tasks"][0]["requires"] = ["coalescence"]
        with self.assertRaisesRegex(Invalid, "topologically ordered"):
            b.plan(self.excerpt, self.spec)

    def test_orphan_task(self):
        self.spec["tasks"][-1]["requires"] = ["reaches-tail"]
        with self.assertRaisesRegex(Invalid, "outside root"):
            b.plan(self.excerpt, self.spec)


class SyntheticPinnedCheckoutTests(unittest.TestCase):
    """Small real Git object store, synthetic receipt and theorem source.

    These test byte verification and file generation, not the public commit or
    Lean elaboration. The real-source smoke test is separately documented.
    """
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.repo = self.root / "repo"
        self.repo.mkdir()
        self.spec = load(b.DATA / "common_futures.json")
        self.excerpt = load(b.DATA / "inventory_excerpt.json")
        self.excerpt["projects"] = {"inverse": self.excerpt["projects"]["inverse"]}
        p = self.excerpt["projects"]["inverse"]
        names = {t["declaration"] for t in self.spec["tasks"]}
        p["declarations"] = [d for d in p["declarations"] if d["declaration"] in names]
        source = ["import Std", "", "namespace Collatz.Physical", "",
                  "def run (n : Nat) := n", "", "def Reaches (n : Nat) := True", ""]
        for t in self.spec["tasks"]:
            d = next(x for x in p["declarations"] if x["declaration"] == t["declaration"])
            d["line"] = len(source) + 1
            d["statement"] = "True"  # synthetic, not a historical theorem type
            refs = [next(y["declaration"].split(".")[-1] for y in self.spec["tasks"] if y["id"] == x) for x in t["requires"]]
            body = "\n".join([f"  have h{i} : True := {ref}" for i, ref in enumerate(refs)] + ["  trivial"])
            source += [f"theorem {d['declaration'].split('.')[-1]} : True := by", body, ""]
            # body can occupy multiple lines; flatten before recording next line
            source = "\n".join(source).split("\n")
        source += ["end Collatz.Physical", ""]
        self.data = "\n".join(source).encode()
        self.spec["source_blob_sha1"] = b.blob_sha1(self.data)
        p["sources_sha256"] = {"Collatz/Physical.lean": b.sha256(self.data)}
        p["theorem_count"] = len(p["declarations"])
        full = {"status": "passed", "projects": self.excerpt["projects"]}
        inventory = (json.dumps(full, ensure_ascii=False) + "\n").encode()
        self.excerpt["inventory_blob_sha1"] = b.blob_sha1(inventory)
        path = self.repo / "lean/inverse/Collatz/Physical.lean"
        path.parent.mkdir(parents=True)
        path.write_bytes(self.data)
        (self.repo / "lean/inventory.json").write_bytes(inventory)
        (self.repo / "LICENSE").write_text("synthetic licence\n")
        for args in (["init", "-q"], ["add", "."], ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "synthetic fixture"]):
            subprocess.run(["git", "-C", str(self.repo), *args], check=True, capture_output=True)
        self.excerpt["commit"] = subprocess.check_output(["git", "-C", str(self.repo), "rev-parse", "HEAD"], text=True).strip()

    def test_full_pinned_inventory_and_source_verification(self):
        files = b.verify_checkout(self.excerpt, self.repo)
        self.assertEqual(files["lean/inverse/Collatz/Physical.lean"], self.data)
        # Dirty working tree must not influence reads of the immutable commit.
        (self.repo / "lean/inverse/Collatz/Physical.lean").write_text("tampered")
        self.assertEqual(b.verify_checkout(self.excerpt, self.repo), files)

    def test_modified_excerpt_rejected(self):
        self.excerpt["projects"]["inverse"]["declarations"][0]["statement"] = "False"
        with self.assertRaisesRegex(Invalid, "record differs"):
            b.verify_checkout(self.excerpt, self.repo)

    def test_wrong_inventory_blob_rejected(self):
        self.excerpt["inventory_blob_sha1"] = "0" * 40
        with self.assertRaisesRegex(Invalid, "Git blob differs"):
            b.verify_checkout(self.excerpt, self.repo)

    def test_modified_source_rejected(self):
        with self.assertRaisesRegex(Invalid, "Git blob differs"):
            b.prepare_files(self.data + b"\n", self.excerpt, self.spec, "benchmark")

    def test_source_edge_mismatch(self):
        self.spec["tasks"][-1]["requires"] = ["reaches-prepend"]
        with self.assertRaisesRegex(Invalid, "source references differ"):
            b.verify_source_edges(self.data.decode(), self.spec)

    def test_benchmark_scaffold(self):
        files = b.prepare_files(self.data, self.excerpt, self.spec, "benchmark")
        self.assertEqual(files["Pilot.lean"].count("  sorry"), 5)
        self.assertNotIn("import Architect", files["Pilot.lean"])
        self.assertNotIn("LeanArchitect", files["lakefile.toml"])
        self.assertNotIn("lakefile.lean", files)
        self.assertFalse(json.loads(files["pilot.json"])["fresh_lean_build"])

    def test_blueprint_scaffold(self):
        files = b.prepare_files(self.data, self.excerpt, self.spec, "blueprint")
        self.assertEqual(files["Pilot.lean"].count("@[blueprint]"), 7)
        self.assertNotIn("sorry", files["Pilot.lean"])
        self.assertIn(self.spec["lean_architect"]["commit"], files["lakefile.lean"])
        self.assertEqual(files["Pilot.lean"].replace("import Architect\n", "", 1).replace("@[blueprint]\n", ""), self.data.decode())

    def choir_scratch(self, benchmark_toolchain=None):
        import choir_bridge as c
        files = b.prepare_files(self.data, self.excerpt, self.spec, "benchmark", benchmark_toolchain)
        files["UPSTREAM-LICENSE"] = "synthetic licence\n"
        scratch = self.root / "choir-scratch"
        b.write_scratch(self.repo, scratch, files)
        for args in (["init", "-q"], ["add", "."], ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "scratch fixture"]):
            subprocess.run(["git", "-C", str(scratch), *args], check=True, capture_output=True)
        pin = subprocess.check_output(["git", "-C", str(scratch), "rev-parse", "HEAD"], text=True).strip()
        return c, scratch, pin

    def test_choir_frozen_scratch_checks_immutable_commit(self):
        c, scratch, pin = self.choir_scratch()
        (scratch / "Pilot.lean").write_text("uncommitted edits")
        pilot, toolchain = c.frozen_scratch(self.repo, scratch, pin, self.excerpt, self.spec)
        self.assertEqual(pilot["mode"], "benchmark")
        self.assertEqual(toolchain, "leanprover/lean4:v4.24.0")
        self.assertFalse(pilot["fresh_lean_build"])

    def test_experimental_benchmark_changes_no_lean_text(self):
        baseline = b.prepare_files(self.data, self.excerpt, self.spec, "benchmark")
        experimental = b.prepare_files(self.data, self.excerpt, self.spec, "benchmark", b.EXPERIMENTAL_BENCHMARK_TOOLCHAIN)
        self.assertEqual(experimental["Pilot.lean"], baseline["Pilot.lean"])
        self.assertEqual(experimental["lakefile.toml"], baseline["lakefile.toml"])
        doc = json.loads(experimental["pilot.json"])
        self.assertEqual(doc["lean_version"], "4.24.0")
        self.assertEqual(doc["scratch_toolchain_status"], "experimental-port-not-built")
        self.assertEqual(doc["tasks"], json.loads(baseline["pilot.json"])["tasks"])
        self.assertEqual(experimental["lean-toolchain"].strip(), b.EXPERIMENTAL_BENCHMARK_TOOLCHAIN)
        with self.assertRaisesRegex(Invalid, "experimental toolchain"):
            b.prepare_files(self.data, self.excerpt, self.spec, "blueprint", b.EXPERIMENTAL_BENCHMARK_TOOLCHAIN)

    def test_experimental_scratch_verified_separately(self):
        c, scratch, pin = self.choir_scratch(b.EXPERIMENTAL_BENCHMARK_TOOLCHAIN)
        pilot, toolchain = c.frozen_scratch(self.repo, scratch, pin, self.excerpt, self.spec)
        self.assertEqual(toolchain, b.EXPERIMENTAL_BENCHMARK_TOOLCHAIN)
        self.assertEqual(pilot["lean_version"], "4.24.0")
        self.assertFalse(pilot["fresh_lean_build"])

    def test_choir_frozen_scratch_rejects_committed_changes(self):
        c, scratch, pin = self.choir_scratch()
        (scratch / "Pilot.lean").write_text("tampered target")
        subprocess.run(["git", "-C", str(scratch), "-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qam", "altered proof target"], check=True, capture_output=True)
        bad = subprocess.check_output(["git", "-C", str(scratch), "rev-parse", "HEAD"], text=True).strip()
        with self.assertRaisesRegex(Invalid, "frozen scratch file differs"):
            c.frozen_scratch(self.repo, scratch, bad, self.excerpt, self.spec)

    def test_choir_same_checkout_rejected(self):
        import choir_bridge as c
        with self.assertRaisesRegex(Invalid, "separate checkout"):
            c.frozen_scratch(self.repo, self.repo, self.excerpt["commit"], self.excerpt, self.spec)

    def test_scratch_output_isolation(self):
        with self.assertRaisesRegex(Invalid, "outside checkout"):
            b.write_scratch(self.repo, self.repo / "output", {"Pilot.lean": "x"})
        dest = self.root / "scratch"
        b.write_scratch(self.repo, dest, {"Pilot.lean": "x"})
        self.assertEqual((dest / "Pilot.lean").read_text(), "x")
        with self.assertRaisesRegex(Invalid, "already exist"):
            b.write_scratch(self.repo, dest, {"Pilot.lean": "y"})
        self.assertEqual((dest / "Pilot.lean").read_text(), "x")


if __name__ == "__main__":
    unittest.main()
