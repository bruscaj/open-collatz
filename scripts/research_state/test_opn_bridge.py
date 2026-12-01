import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import opn_bridge as bridge


class TutorialPreview(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.statement = (
            "/-! The tutorial node (D-27): permanently open, off-ledger. Lean core only. -/\n\n"
            "theorem OpnProp.and_swap : ∀ p q : Prop, p ∧ q → q ∧ p := by\n  sorry\n"
        ).encode()
        self.gate = json.dumps({"network_commit": bridge.NETWORK_COMMIT,
                                "graph_id": "tutorial", "lean_toolchain": "leanprover/lean4:v4.33.1"}).encode()
        for path, data in ((bridge.STATEMENT, self.statement), (bridge.GATE, self.gate)):
            dest = self.root / path
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
        # Synthetic gate fixture; statement bytes are the actual pinned upstream file.
        p = patch.object(bridge, "GATE_BLOB", bridge.git_blob(self.gate))
        p.start()
        self.addCleanup(p.stop)
        self.body = "  intro p q hpq\n  exact ⟨hpq.right, hpq.left⟩"

    def test_native_shape_and_source(self):
        self.assertEqual(bridge.git_blob(self.statement), bridge.STATEMENT_BLOB)
        result = bridge.prepare_tutorial(self.root, self.body)
        self.assertFalse(result["publication_enabled"])
        self.assertFalse(result["gate_executed"])
        request = result["request"]
        self.assertEqual(set(request), {"node_id", "bundle"})
        self.assertEqual(request["node_id"], bridge.NODE)
        self.assertEqual(list(request["bundle"]), [f"{bridge.ROOT}/nodes/{bridge.NODE}/Proof.lean"])
        self.assertEqual(next(iter(request["bundle"].values())),
                         self.statement.decode().removesuffix("  sorry\n") + self.body + "\n")

    def test_statement_drift(self):
        (self.root / bridge.STATEMENT).write_bytes(self.statement.replace(b"theorem", b"lemma"))
        with self.assertRaisesRegex(ValueError, "pinned source mismatch"):
            bridge.prepare_tutorial(self.root, self.body)

    def test_gate_drift(self):
        (self.root / bridge.GATE).write_bytes(b"{}")
        with self.assertRaisesRegex(ValueError, "pinned source mismatch"):
            bridge.prepare_tutorial(self.root, self.body)

    def test_bad_bodies(self):
        for body in ("", "theorem x : True := trivial", "  sorry", "  admit", "  native_decide", "  exact trivial\r\n", None):
            with self.subTest(body=body), self.assertRaises(ValueError):
                bridge.prepare_tutorial(self.root, body)

    def test_missing_snapshot(self):
        with self.assertRaises(FileNotFoundError):
            bridge.prepare_tutorial(self.root / "missing", self.body)

    def test_symlink_escape(self):
        with tempfile.TemporaryDirectory() as other:
            external = Path(other) / "Statement.lean"
            external.write_bytes(self.statement)
            dest = self.root / bridge.STATEMENT
            dest.unlink()
            dest.symlink_to(external)
            with self.assertRaisesRegex(ValueError, "escapes"):
                bridge.prepare_tutorial(self.root, self.body)


if __name__ == "__main__":
    unittest.main()
