"""Offline regression tests; native integration is opt-in via OC_CHOIR_CHECKOUT."""
import os
from pathlib import Path
import unittest
from unittest.mock import patch

import choir_bridge as c
import lean_bridge as b
from model import Invalid, load


class ChoirBridgeTests(unittest.TestCase):
    def setUp(self):
        self.pilot = b.plan(load(b.DATA / "inventory_excerpt.json"), load(b.DATA / "common_futures.json"))
        self.repo = "example/oc-common-futures-scratch"  # synthetic only
        self.commit = "1" * 40
        self.pin = "leanprover/lean4:v4.24.0"

    def preview(self, mapping=None, repo=None, commit=None):
        return c.task_preview(self.pilot, repo or self.repo, commit or self.commit, self.pin, mapping if mapping is not None else {})

    def test_initial_two_tasks_only(self):
        doc = self.preview()
        self.assertEqual([x["id"] for x in doc["tasks"] if x["native_record"]], ["run-add", "target-invariant"])
        self.assertFalse(doc["publication_enabled"])
        self.assertEqual(doc["native_roundtrip"], "not-run")
        self.assertTrue(all(t["native_body"] is None for t in doc["tasks"]))

    def test_records_native_wire_fields(self):
        rec = self.preview()["tasks"][0]["native_record"]
        self.assertEqual(set(rec), {"choir-task-version", "type", "target_file", "target_decl", "project_ref", "deps"})
        self.assertEqual(rec["target_decl"], "Collatz.Physical.run_add")
        self.assertEqual(rec["target_file"], "Pilot.lean")
        self.assertEqual(rec["project_ref"], {"repo": self.repo, "commit": self.commit, "toolchain": self.pin})
        self.assertEqual(rec["deps"], [])

    def test_partial_mapping_only_unblocks_actual_dependencies(self):
        tasks = {t["id"]: t for t in self.preview({"run-add": 101})["tasks"]}
        self.assertEqual(tasks["run-add"]["state"], "already-mapped-no-create")
        self.assertEqual(tasks["reaches-prepend"]["native_record"]["deps"], [101])
        self.assertEqual(tasks["reaches-tail"]["missing_issue_ids"], ["target-invariant"])
        self.assertIsNone(tasks["coalescence"]["native_record"])

    def test_shared_dependencies(self):
        tasks = {t["id"]: t for t in self.preview({"run-add": 101, "target-invariant": 102})["tasks"]}
        self.assertEqual(tasks["reaches-tail"]["native_record"]["deps"], [101, 102])

    def test_root_dependency_binding(self):
        doc = self.preview({"run-add": 101, "target-invariant": 102, "reaches-prepend": 103, "reaches-tail": 104})
        self.assertEqual(doc["tasks"][-1]["native_record"]["deps"], [103, 104])
        self.assertEqual(doc["issue_map_status"], "user-supplied-unverified")

    def test_all_mapped_never_render_duplicates(self):
        doc = self.preview({t["id"]: i for i,t in enumerate(self.pilot["tasks"], 1)})
        self.assertTrue(all(t["state"] == "already-mapped-no-create" and t["native_record"] is None for t in doc["tasks"]))

    def test_unknown_task(self):
        with self.assertRaisesRegex(Invalid, "unknown pilot task"):
            self.preview({"unrelated": 101})

    def test_mapping_requires_positive_strict_integers(self):
        for value in (True, 0, -2, 1.5, "12"):
            with self.subTest(value=value), self.assertRaisesRegex(Invalid, "positive integers"):
                self.preview({"run-add": value})

    def test_duplicate_issue_number(self):
        with self.assertRaisesRegex(Invalid, "unique"):
            self.preview({"run-add": 101, "target-invariant": 101})

    def test_mapping_cannot_skip_prerequisite_ids(self):
        with self.assertRaisesRegex(Invalid, "lacks prerequisite"):
            self.preview({"reaches-tail": 103, "run-add": 101})

    def test_production_repos_refused(self):
        for repo in ("bruscaj/open-collatz", "bruscaj/OPEN-COLLATZ", "bruscaj/collatz", "weber-geoml/Choir"):
            with self.subTest(repo=repo), self.assertRaisesRegex(Invalid, "production"):
                self.preview(repo=repo)

    def test_repo_slug_safety(self):
        for repo in ("owner/name.git", "../name", "a/b/c", "a/b\n", "OWNER/name", "a/b c"):
            with self.subTest(repo=repo), self.assertRaises(Invalid):
                self.preview(repo=repo)

    def test_historical_pin_is_not_scratch_pin(self):
        with self.assertRaisesRegex(Invalid, "historical source commit"):
            self.preview(commit=self.pilot["commit"])
        with self.assertRaisesRegex(Invalid, "full scratch commit"):
            self.preview(commit="abc1234")

    def test_older_lean_blocks_kernel_comparator(self):
        policy = c.review_policy(self.pin)
        self.assertFalse(policy["native_comparator_candidate"])
        self.assertIsNotNone(policy["blocking_reason"])
        self.assertIn("statement-equiv", policy["required_checks"])
        self.assertFalse(policy["required_target_audit"]["sorryAx_allowed"])
        self.assertFalse(policy["automatic_acceptance"])

    def test_newer_lean_only_candidate_not_verified(self):
        policy = c.review_policy("leanprover/lean4:v4.27.0")
        self.assertTrue(policy["native_comparator_candidate"])
        self.assertEqual(policy["status"], "not-run")
        self.assertFalse(c.review_policy("leanprover/lean4:v4.27.1")["native_comparator_candidate"])
        for pin in ("latest", "leanprover/lean4:v4.27.0-rc1"):
            with self.assertRaisesRegex(Invalid, "exact stable"):
                c.review_policy(pin)

    def test_probe_and_prose_exact_target(self):
        t = self.preview()["tasks"][0]
        self.assertIn(self.pilot["tasks"][0]["statement"], t["prose"])
        self.assertIn(self.pilot["tasks"][0]["statement_sha256"], t["prose"])
        self.assertIn("#print axioms Collatz.Physical.run_add", t["review_probe"]["lean_source"])
        self.assertEqual(t["review_probe"]["status"], "not-run")

    def test_scoped_issue_ledger(self):
        doc = {"schema": 1, "project_ref": {"repo": self.repo, "commit": self.commit, "toolchain": self.pin}, "issues": {"run-add": 101}}
        self.assertEqual(c.scoped_issue_map(doc, self.repo, self.commit, self.pin, self.pilot), {"run-add": 101})
        for field, bad in (("repo", "example/other"), ("commit", "2" * 40), ("toolchain", "leanprover/lean4:v4.27.0")):
            changed = {**doc, "project_ref": {**doc["project_ref"], field: bad}}
            with self.subTest(field=field), self.assertRaisesRegex(Invalid, "ledger scratch project pin differs"):
                c.scoped_issue_map(changed, self.repo, self.commit, self.pin, self.pilot)

    def test_bare_issue_map_rejected_by_scoped_ledger(self):
        with self.assertRaisesRegex(Invalid, "invalid scoped issue ledger"):
            c.scoped_issue_map({"run-add": 101}, self.repo, self.commit, self.pin, self.pilot)

    def test_wrong_native_checkout_pin_fails(self):
        with patch.object(c, "git_bytes", return_value=b"wrong\n"), self.assertRaisesRegex(Invalid, "commit absent"):
            c.render_native(self.preview(), Path("unused"))

    def test_no_native_output_if_no_tasks(self):
        doc = self.preview({t["id"]: i for i,t in enumerate(self.pilot["tasks"], 1)})
        with patch.object(c, "git_bytes", return_value=(c.CHOIR_COMMIT+"\n").encode()), patch.object(c,"read_pin",return_value=b""), patch.object(c,"run_native") as native:
            c.render_native(doc, Path("unused"))
        native.assert_not_called()
        self.assertEqual(doc["native_roundtrip"], {"status": "no-renderable-tasks", "count": 0})

    @unittest.skipUnless(os.environ.get("OC_CHOIR_CHECKOUT"), "requires trusted full pinned Choir checkout and installed deps")
    def test_native_all_five(self):
        root = Path(os.environ["OC_CHOIR_CHECKOUT"])
        seen = set()
        for mapping in ({}, {"run-add": 101, "target-invariant": 102}, {"run-add": 101, "target-invariant": 102, "reaches-prepend": 103, "reaches-tail": 104}):
            doc = c.render_native(self.preview(mapping), root)
            for t in doc["tasks"]:
                if t["native_body"]:
                    self.assertTrue(t["native_body"].startswith("---\n"))
                    self.assertNotIn(t["id"], seen)
                    seen.add(t["id"])
        self.assertEqual(seen, {t["id"] for t in self.pilot["tasks"]})


if __name__ == "__main__":
    unittest.main()
