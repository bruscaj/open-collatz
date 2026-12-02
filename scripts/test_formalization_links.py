import copy
import json
import tempfile
import unittest
from pathlib import Path

from formalization_links import Invalid, load, validate


class Links(unittest.TestCase):
    def setUp(self):
        self.src = {"kind": "git", "repository": "example/math", "commit": "a" * 40,
                    "path": "Proof.lean", "locator": "Example.thm"}
        credit = {"status": "documented", "names": ["Author A", "Author B"], "basis": self.src}
        self.doc = {"schema": 1,
                    "results": [{"id": "REL-1", "source": self.src, "authors": credit, "citation": "Example"}],
                    "artifacts": [{"id": "proof-a", "source": self.src, "toolchain": "Lean 4.24.0",
                                   "credit": {"status": "unrecorded", "names": []}, "reuse": "MIT",
                                   "proof": {"status": "reference-only"}}],
                    "links": [{"id": "link-a", "result": "REL-1", "artifact": "proof-a",
                               "coverage": "unassessed", "scope": "possible correspondence", "limits": "not checked",
                               "assessment": {"status": "unassessed"}, "mapping_credit": credit,
                               "ai_assistance": "none"}]}
        self.claims = {"claims": [{"id": "REL-1"}]}

    def test_reference_only(self):
        self.assertIs(validate(self.doc, self.claims), self.doc)
        self.assertEqual(self.doc["results"][0]["authors"]["names"], ["Author A", "Author B"])

    def test_many_to_many(self):
        r = copy.deepcopy(self.doc["results"][0]); r["id"] = "external-result"
        a = copy.deepcopy(self.doc["artifacts"][0]); a["id"] = "proof-b"; a["source"]["locator"] = "Example.other"
        self.doc["results"].append(r); self.doc["artifacts"].append(a)
        for i, result, artifact in [("b", "REL-1", "proof-b"), ("c", "external-result", "proof-a")]:
            link = copy.deepcopy(self.doc["links"][0]); link.update(id="link-" + i, result=result, artifact=artifact)
            self.doc["links"].append(link)
        validate(self.doc, self.claims)

    def test_all_canonical_id_families_require_registry_membership(self):
        for ident in ("REL-O3-H1", "REL-EXT-O3PRIME", "DRAFT-70-X", "UPDATE-REGISTER"):
            d = copy.deepcopy(self.doc)
            d["results"][0]["id"] = ident
            d["links"][0]["result"] = ident
            with self.subTest(ident=ident):
                validate(d, {"claims": [{"id": ident}]})
                with self.assertRaises(Invalid):
                    validate(d, self.claims)
        d = copy.deepcopy(self.doc)
        d["results"][0]["id"] = "external-existing"
        d["links"][0]["result"] = "external-existing"
        with self.assertRaises(Invalid):
            validate(d, {"claims": [{"id": "external-existing"}]})

    def test_publication_source(self):
        self.doc["results"][0]["source"] = {"kind": "publication", "url": "https://example.org/paper", "version": "v1", "locator": "Theorem 2"}
        validate(self.doc, self.claims)

    def test_source_inspected_is_not_reproduced(self):
        link = self.doc["links"][0]; link.update(coverage="supporting", assessment={"status": "source-inspected", "source": self.src})
        validate(self.doc, self.claims)
        self.assertEqual(self.doc["artifacts"][0]["proof"]["status"], "reference-only")

    def test_invalid_metadata(self):
        def invalid(edit):
            d = copy.deepcopy(self.doc); edit(d)
            with self.assertRaises(Invalid):
                validate(d, self.claims)
        for edit in [
            lambda d: d.update(schema=True),
            lambda d: d["results"][0].update(id="REL-999"),
            lambda d: d["results"][0].update(authors={"status": "unrecorded", "names": []}),
            lambda d: d["artifacts"][0]["credit"].update(names=["Invented"]),
            lambda d: d["artifacts"][0]["source"].update(commit="main"),
            lambda d: d["artifacts"][0]["source"].update(path="../Proof.lean"),
            lambda d: d["links"][0].update(artifact="missing"),
            lambda d: d["links"][0].update(coverage="equivalent"),
            lambda d: d["links"][0].update(assessment={"status": "review-recorded"}),
            lambda d: d["artifacts"][0].update(proof={"status": "reproduced"}),
            lambda d: d["artifacts"][0].update(proof={"status": "historical-inventory", "receipt": self.src, "axioms": ["sorryAx"]}),
            lambda d: d["artifacts"].append(dict(d["artifacts"][0], id="proof-copy")),
            lambda d: d["links"].append(dict(d["links"][0], id="link-copy")),
            lambda d: d["links"][0].update(accepted=True),
        ]:
            with self.subTest(edit=edit):
                invalid(edit)

    def test_duplicate_json_keys(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "duplicate.json"; path.write_text('{"schema": 1, "schema": 2}')
            with self.assertRaises(Invalid):
                load(path)


if __name__ == "__main__":
    unittest.main()
