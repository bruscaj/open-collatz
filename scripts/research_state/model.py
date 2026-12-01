"""Read-only prototype. Validates metadata, not mathematics or proof acceptance."""
import argparse
import itertools
import json
import re
from pathlib import Path, PurePosixPath


class Invalid(ValueError):
    pass


def require(condition, message):
    if not condition:
        raise Invalid(message)


def string(value, context):
    require(isinstance(value, str) and bool(value.strip()), f"{context}: expected nonempty string")


def array(value, context):
    require(isinstance(value, list), f"{context}: expected array")
    return value


def fields(value, required, optional=()):
    require(isinstance(value, dict), "expected object")
    missing = set(required) - value.keys()
    extra = value.keys() - set(required) - set(optional)
    require(not missing and not extra, f"fields: missing={sorted(missing)}, extra={sorted(extra)}")


def index(rows, name, required, optional=()):
    result = {}
    for row in array(rows, name):
        fields(row, ("id", *required), optional)
        ident = row["id"]
        require(isinstance(ident, str) and re.fullmatch(r"[a-z][a-z0-9-]*", ident), f"{name}: invalid id")
        require(ident not in result, f"{name}: duplicate {ident}")
        result[ident] = row
    return result


def refs(values, table, context, nonempty=False):
    array(values, context)
    require(not nonempty or bool(values), f"{context}: at least one reference required")
    require(all(isinstance(x, str) and x in table for x in values), f"{context}: unknown reference")
    require(len(values) == len(set(values)), f"{context}: duplicate reference")


def source(value):
    fields(value, ("repository", "commit", "path"), ("declaration",))
    for key in value:
        string(value[key], f"source.{key}")
    require(re.fullmatch(r"[\w.-]+/[\w.-]+", value["repository"], re.ASCII), "source: expected owner/repository")
    require(re.fullmatch(r"[0-9a-f]{40}", value["commit"]), "source: full immutable commit required")
    path = PurePosixPath(value["path"])
    require(not path.is_absolute() and '..' not in path.parts and '\\' not in value['path'] and bool(path.parts), "source: unsafe path")


def load(path):
    def pairs(items):
        obj = {}
        for key, value in items:
            require(key not in obj, f"duplicate JSON key: {key}")
            obj[key] = value
        return obj
    return json.loads(Path(path).read_text(encoding="utf-8"), object_pairs_hook=pairs)


def validate(doc, claims=None):
    fields(doc, ("schema", "campaign", "statements", "reductions", "obligations", "evidence", "attempts"))
    require(type(doc["schema"]) is int and doc["schema"] == 1, "unsupported schema")
    ev = index(doc["evidence"], "evidence", ("kind", "source", "scope", "attribution"), ("claim_id", "assurance"))
    statements = index(doc["statements"], "statements", ("statement", "evidence"), ("formal_source",))
    reductions = index(doc["reductions"], "reductions", ("conclusion", "premises", "status", "evidence", "scope"))
    obligations = index(doc["obligations"], "obligations", ("statement", "kind", "state", "acceptance", "evidence"), ("issue",))
    attempts = index(doc["attempts"], "attempts", ("obligation", "outcome", "summary", "evidence", "attribution"))
    fields(doc["campaign"], ("id", "title", "question", "roots"))
    for key in ("id", "title", "question"):
        string(doc["campaign"][key], f"campaign.{key}")
    refs(doc["campaign"]["roots"], statements, "campaign.roots", True)
    claim_ids = None if claims is None else {x["id"] for x in claims["claims"]}
    for ident, row in ev.items():
        require(row["kind"] in ("written", "historical-lean", "finite-check", "obstruction", "review", "proposal"), f"{ident}: unknown evidence kind")
        for key in ("scope", "attribution"):
            string(row[key], f"{ident}.{key}")
        source(row["source"])
        if "assurance" in row:
            source(row["assurance"])
        if row["kind"] == "historical-lean":
            require("declaration" in row["source"] and "assurance" in row, f"{ident}: historical Lean evidence needs declaration and receipt")
        if "claim_id" in row:
            require(isinstance(row["claim_id"], str) and re.fullmatch(r"[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+", row["claim_id"]), f"{ident}: invalid claim id")
            require(claim_ids is None or row["claim_id"] in claim_ids, f"{ident}: unknown canonical claim")
    for ident, row in statements.items():
        string(row["statement"], f"{ident}.statement")
        refs(row["evidence"], ev, f"{ident}.evidence")
        if "formal_source" in row:
            source(row["formal_source"])
            require("declaration" in row["formal_source"], f"{ident}: missing declaration")
    edges = {ident: set() for ident in statements}
    for ident, row in reductions.items():
        refs([row["conclusion"]], statements, f"{ident}.conclusion")
        refs(row["premises"], statements, f"{ident}.premises", True)
        require(row["conclusion"] not in row["premises"], f"{ident}: self-dependency")
        string(row["scope"], f"{ident}.scope")
        require(row["status"] in ("source-mapped", "candidate", "rejected"), f"{ident}: unknown route status")
        refs(row["evidence"], ev, f"{ident}.evidence", row["status"] == "source-mapped")
        if row["status"] == "source-mapped":
            require(any(ev[e]["kind"] == "historical-lean" for e in row["evidence"]), f"{ident}: source-mapped route requires historical Lean assembly reference")
            edges[row["conclusion"]].update(row["premises"])
    visiting, done = set(), set()
    def visit(node):
        require(node not in visiting, f"source-mapped dependency cycle at {node}")
        if node in done:
            return
        visiting.add(node)
        for child in edges[node]:
            visit(child)
        visiting.remove(node)
        done.add(node)
    for node in edges:
        visit(node)
    for ident, row in obligations.items():
        refs([row["statement"]], statements, f"{ident}.statement")
        require(row["kind"] in ("research", "formalization", "review", "replay"), f"{ident}: unknown obligation kind")
        # No acceptance or task-readiness transitions in this prototype.
        require(row["state"] in ("candidate", "open", "withdrawn"), f"{ident}: unsupported obligation state")
        string(row["acceptance"], f"{ident}.acceptance")
        refs(row["evidence"], ev, f"{ident}.evidence")
        if "issue" in row:
            require(type(row["issue"]) is int and row["issue"] > 0, f"{ident}: invalid issue number")
    for ident, row in attempts.items():
        refs([row["obligation"]], obligations, f"{ident}.obligation")
        require(row["outcome"] in ("partial", "blocked", "obstruction", "reproduced", "already-covered"), f"{ident}: unknown outcome")
        refs(row["evidence"], ev, f"{ident}.evidence", True)
        for key in ("summary", "attribution"):
            string(row[key], f"{ident}.{key}")
    return doc


def cuts(doc, root, cap=256):
    """Enumerate conditional cuts, retaining route witnesses, never asserting truth.

    A direct proof remains an option at each node. Candidate/rejected routes are
    excluded. All leaves remain obligations even if they have evidence metadata.
    A bounded enumeration fails rather than silently truncating alternatives.
    """
    validate(doc)
    statements = {s["id"] for s in doc["statements"]}
    require(root in statements, "unknown root")
    require(type(cap) is int and 0 < cap <= 10000, "invalid cut limit")
    by_conclusion = {}
    for route in doc["reductions"]:
        if route["status"] == "source-mapped":
            by_conclusion.setdefault(route["conclusion"], []).append(route)
    memo = {}
    def expand(node):
        if node in memo:
            return memo[node]
        result = {(frozenset([node]), frozenset())}
        for route in by_conclusion.get(node, []):
            children = [expand(x) for x in route["premises"]]
            count = 0
            for combination in itertools.product(*children):
                count += 1
                require(count <= cap, "cut enumeration limit exceeded")
                result.add((frozenset().union(*(x[0] for x in combination)),
                            frozenset([route["id"]]).union(*(x[1] for x in combination))))
                require(len(result) <= cap, "cut enumeration limit exceeded")
        memo[node] = result
        return result
    return [{"unresolved_statements": list(leaves), "conditional_assemblies": list(routes)}
            for leaves, routes in sorted((tuple(sorted(a)), tuple(sorted(b))) for a, b in expand(root))]


def preview(doc, target):
    """Neutral adapter handoff, NOT a native Choir/OPN request or task claim."""
    validate(doc)
    require(target in ("github", "choir", "opn"), "unknown target")
    statements = {s["id"]: s for s in doc["statements"]}
    briefs = []
    for item in doc["obligations"]:
        if item["state"] == "withdrawn":
            continue
        statement = statements[item["statement"]]
        reasons = ["maintainer readiness and overlap check not recorded"]
        if target == "choir":
            if item["kind"] != "formalization":
                reasons.append("not a formalization task")
            if "formal_source" not in statement:
                reasons.append("no compiled target signature")
            reasons.append("native Choir task and trust-gate mapping not tested")
        elif target == "opn":
            reasons.append("native target admission, fidelity and assembly gate mapping not tested")
        briefs.append({"obligation": item, "statement": statement, "blocked_by": reasons})
    return {"schema": 1, "format": "open-collatz-neutral-preview", "destination": target,
            "publication_enabled": False, "campaign": doc["campaign"],
            "briefs": briefs, "statements": doc["statements"],
            "obligations": doc["obligations"], "source_records": doc["evidence"],
            "reductions": doc["reductions"], "attempts": doc["attempts"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("fixture", type=Path)
    parser.add_argument("--claims", type=Path, help="optional canonical claims.json cross-check")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("validate")
    frontier = sub.add_parser("cuts")
    frontier.add_argument("root")
    frontier.add_argument("--cap", type=int, default=256)
    adapter = sub.add_parser("preview")
    adapter.add_argument("target", choices=["github", "choir", "opn"])
    args = parser.parse_args()
    try:
        doc = validate(load(args.fixture), load(args.claims) if args.claims else None)
        if args.command == "validate":
            output = {"metadata_valid": True, "claim_registry_checked": args.claims is not None, "proof_verification_performed": False}
        elif args.command == "cuts":
            output = cuts(doc, args.root, args.cap)
        else:
            output = preview(doc, args.target)
        print(json.dumps(output, indent=2))
    except (Invalid, OSError, json.JSONDecodeError, KeyError, TypeError) as exc:
        parser.exit(2, f"invalid research state: {exc}\n")


if __name__ == "__main__":
    main()
