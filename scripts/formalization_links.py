"""Validate source-link metadata, not mathematical correspondence or proofs."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import urlsplit


class Invalid(ValueError):
    pass


def need(ok, why):
    if not ok:
        raise Invalid(why)


def fields(obj, required, optional=()):
    need(isinstance(obj, dict), "expected object")
    need(set(required) <= obj.keys() <= set(required) | set(optional),
         f"unexpected or missing fields: {sorted(obj)}")


def string(value):
    need(isinstance(value, str) and bool(value.strip()), "expected nonempty text")


def strings(value, nonempty=False):
    need(isinstance(value, list) and (not nonempty or bool(value)), "expected text list")
    for item in value:
        string(item)
    need(len(value) == len(set(value)), "duplicate text entry")


def source(obj, git_only=False):
    need(isinstance(obj, dict), "expected source object")
    if obj.get("kind") == "git":
        fields(obj, ("kind", "repository", "commit", "path", "locator"))
        for key in obj:
            string(obj[key])
        need(re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", obj["repository"]), "invalid repository")
        need(all(p not in (".", "..") for p in obj["repository"].split("/")), "invalid repository")
        need(re.fullmatch(r"[0-9a-f]{40}", obj["commit"]), "expected immutable full commit")
        need(not any(p in ("", ".", "..") for p in obj["path"].split("/"))
             and "\\" not in obj["path"] and not any(ord(c) < 32 for c in obj["path"]), "unsafe source path")
    else:
        need(not git_only and obj.get("kind") == "publication", "expected pinned git source")
        fields(obj, ("kind", "url", "version", "locator"))
        for key in obj:
            string(obj[key])
        uri = urlsplit(obj["url"])
        need(uri.scheme == "https" and bool(uri.hostname) and not uri.username and not uri.password,
             "expected public HTTPS publication URL")


def credit(obj, authors=False):
    fields(obj, ("status", "names"), ("basis",))
    need(obj["status"] in ("documented", "project-level-only", "unrecorded"), "invalid credit status")
    need(not authors or obj["status"] == "documented", "result authors need a documented byline")
    strings(obj["names"], obj["status"] != "unrecorded")
    if obj["status"] == "unrecorded":
        need(not obj["names"] and "basis" not in obj, "do not invent unknown credit")
    else:
        need("basis" in obj, "credit requires provenance")
        source(obj["basis"])


def index(rows, required):
    need(isinstance(rows, list), "expected collection")
    result = {}
    for row in rows:
        fields(row, ("id", *required))
        string(row["id"])
        need(re.fullmatch(r"[A-Za-z][A-Za-z0-9-]*", row["id"]) and row["id"] not in result,
             "invalid or duplicate ID")
        result[row["id"]] = row
    return result


def validate(doc, claims=None):
    fields(doc, ("schema", "results", "artifacts", "links"))
    need(type(doc["schema"]) is int and doc["schema"] == 1, "unsupported schema")
    results = index(doc["results"], ("source", "authors", "citation"))
    artifacts = index(doc["artifacts"], ("source", "toolchain", "credit", "proof", "reuse"))
    links = index(doc["links"], ("result", "artifact", "coverage", "scope", "limits", "assessment", "mapping_credit", "ai_assistance"))
    claim_ids = None if claims is None else {c["id"] for c in claims["claims"]}
    for ident, row in results.items():
        external = re.fullmatch(r"external-[a-z0-9]+(?:-[a-z0-9]+)*", ident)
        canonical = re.fullmatch(r"[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+", ident)
        need(external or canonical, "unknown result ID form")
        if claim_ids is not None:
            need(ident not in claim_ids if external else ident in claim_ids, "external ID collision or unknown canonical claim")
        source(row["source"])
        credit(row["authors"], authors=True)
        string(row["citation"])
    artifact_sources = set()
    for row in artifacts.values():
        source(row["source"], git_only=True)
        key = tuple(row["source"][k] for k in ("repository", "commit", "path", "locator"))
        need(key not in artifact_sources, "duplicate pinned declaration; reuse artifact ID")
        artifact_sources.add(key)
        string(row["toolchain"])
        string(row["reuse"])
        credit(row["credit"])
        proof = row["proof"]
        fields(proof, ("status",), ("receipt", "axioms"))
        need(proof["status"] in ("reference-only", "open-statement", "historical-inventory", "reproduced"), "invalid proof status")
        if "axioms" in proof:
            strings(proof["axioms"])
        if "receipt" in proof:
            source(proof["receipt"])
        if proof["status"] in ("historical-inventory", "reproduced"):
            need("receipt" in proof and "axioms" in proof, "proof check metadata needs receipt and axioms")
            need("sorryAx" not in proof["axioms"], "open placeholder cannot be recorded as checked proof")
    pairs = set()
    for row in links.values():
        need(isinstance(row["result"], str) and row["result"] in results and isinstance(row["artifact"], str)
             and row["artifact"] in artifacts, "dangling relationship")
        key = (row["result"], row["artifact"])
        need(key not in pairs, "duplicate result-artifact relationship")
        pairs.add(key)
        need(row["coverage"] in ("equivalent", "stronger", "partial", "supporting", "related", "unassessed"), "invalid coverage")
        for k in ("scope", "limits", "ai_assistance"):
            string(row[k])
        credit(row["mapping_credit"])
        assessment = row["assessment"]
        fields(assessment, ("status",), ("source",))
        need(assessment["status"] in ("unassessed", "source-inspected", "review-recorded"), "invalid correspondence status")
        if assessment["status"] == "unassessed":
            need(row["coverage"] == "unassessed" and "source" not in assessment,
                 "unassessed correspondence cannot assert coverage")
        else:
            need(row["coverage"] != "unassessed" and "source" in assessment,
                 "coverage needs scoped assessment reference")
            source(assessment["source"])
    return doc


def load(path):
    def pairs(items):
        obj = {}
        for key, value in items:
            need(key not in obj, "duplicate JSON key")
            obj[key] = value
        return obj
    return json.loads(Path(path).read_text(encoding="utf-8"), object_pairs_hook=pairs)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    parser.add_argument("--claims", type=Path)
    args = parser.parse_args()
    try:
        doc = validate(load(args.file), load(args.claims) if args.claims else None)
    except (Invalid, OSError, ValueError, KeyError, TypeError) as exc:
        parser.exit(2, f"invalid metadata: {exc}\n")
    print(json.dumps({"metadata_valid": True, "results": len(doc["results"]),
                      "artifacts": len(doc["artifacts"]), "links": len(doc["links"]),
                      "claim_ids_checked": args.claims is not None, "proof_verification_performed": False}))


if __name__ == "__main__":
    main()
