#!/usr/bin/env python3
"""Refresh public fallback data before publishing the GitHub Pages branch."""
import base64
import datetime
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
REPO = "repos/bruscaj/open-collatz"

def api(endpoint):
    return json.loads(subprocess.check_output(["gh", "api", endpoint], text=True))

revision = api(REPO + "/commits/main")["sha"]
claims = api(REPO + "/contents/claims.json?ref=" + revision)
snapshot = {
    "capturedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "revision": revision,
    "views": {
        "issues": api(REPO + "/issues?state=open&sort=updated&per_page=100"),
        "pulls": api(REPO + "/pulls?state=all&sort=updated&direction=desc&per_page=100"),
        "releases": api(REPO + "/releases?per_page=100"),
        "claims": json.loads(base64.b64decode(claims["content"])),
    },
    "comments": api(REPO + "/issues/comments?sort=created&direction=desc&per_page=100"),
    "contributors": api(REPO + "/contributors?per_page=100"),
}
target = ROOT / "site-data.json"
temporary = target.with_suffix(".tmp")
temporary.write_text(json.dumps(snapshot, ensure_ascii=False) + "\n")
temporary.replace(target)
print("Saved public site data at " + snapshot["capturedAt"])
