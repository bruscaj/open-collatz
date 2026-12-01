"""Offline OPN precheck wire preparation for one pinned tutorial node.

This is not a Lean parser, admission engine, gate or publishing client.
"""
import hashlib
import json
from pathlib import Path

GRAPH_COMMIT = "21713088f33a8b8098c722c65842d3d80c4a1e2a"
NETWORK_COMMIT = "38848a84291fae7d3371903b2ce20ed0156e7e2c"
NODE = "tutorial-and-swap"
ROOT = "targets/tutorial"
STATEMENT = f"{ROOT}/nodes/{NODE}/Statement.lean"
GATE = f"{ROOT}/gate-spec.json"
STATEMENT_BLOB = "2d7b0d8d5e3214360b169cd0c8d37fe6efd701d7"
GATE_BLOB = "f1d36c145c3853f39f338cea00615029e31614f5"
PLACEHOLDER = b"  sorry\n"


def git_blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()


def checked_file(root, path, blob):
    root = Path(root).resolve(strict=True)
    candidate = (root / path).resolve(strict=True)
    if not candidate.is_relative_to(root) or not candidate.is_file():
        raise ValueError("source escapes snapshot or is not a file")
    data = candidate.read_bytes()
    if git_blob(data) != blob:
        raise ValueError(f"pinned source mismatch: {path}")
    return data


def prepare_tutorial(snapshot, body):
    """Replace only the exact tutorial placeholder; return a dry-run envelope.

    The caller supplies UTF-8 Lean body text, not a path or a full theorem.
    Only the native precheck request shape is prepared. No authority is inferred.
    """
    statement = checked_file(snapshot, STATEMENT, STATEMENT_BLOB)
    gate_bytes = checked_file(snapshot, GATE, GATE_BLOB)
    gate = json.loads(gate_bytes)
    if gate["network_commit"] != NETWORK_COMMIT or gate["graph_id"] != "tutorial":
        raise ValueError("unexpected gate pins")
    if not isinstance(body, str) or not body.strip() or "\r" in body or "\0" in body:
        raise ValueError("expected nonempty LF Lean body")
    lines = body.rstrip("\n").split("\n")
    if any(line.strip() and not line.startswith("  ") for line in lines):
        raise ValueError("body must be indented; no header changes supported")
    # A conservative text screen only. It is not a syntax or safety guarantee.
    if any(word in body for word in ("sorry", "admit", "axiom", "native_decide")):
        raise ValueError("unsupported placeholder or trust-sensitive text")
    if not statement.endswith(PLACEHOLDER) or statement.count(PLACEHOLDER) != 1:
        raise ValueError("unexpected placeholder layout")
    proof = statement[:-len(PLACEHOLDER)] + ("\n".join(lines) + "\n").encode()
    path = STATEMENT.removesuffix("Statement.lean") + "Proof.lean"
    return {
        "format": "opn-tutorial-precheck-preview/v1",
        "graph_commit": GRAPH_COMMIT,
        "network_commit": NETWORK_COMMIT,
        "lean_toolchain": gate["lean_toolchain"],
        "source_blob": STATEMENT_BLOB,
        "gate_blob": GATE_BLOB,
        "proof_sha256": hashlib.sha256(proof).hexdigest(),
        "publication_enabled": False,
        "gate_executed": False,
        "request": {"node_id": NODE, "bundle": {path: proof.decode()}},
    }
