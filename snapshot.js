"use strict";

// The scheduled public copy is independent of Pages deployment. Keep the
// bundled copy as a fallback, and never prefer an older scheduled snapshot.
let publicSnapshotRequest;
function getPublicSnapshot() {
  publicSnapshotRequest ??= Promise.allSettled([
    "https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/site-data.json",
    "site-data.json",
  ].map(async url => {
    const response = await fetch(url, {signal: AbortSignal.timeout(5000)});
    if (!response.ok) throw new Error("Saved data unavailable");
    const data = await response.json();
    if (!data.views || !Array.isArray(data.views.issues) || !Array.isArray(data.views.pulls) ||
        !Array.isArray(data.views.releases) || !Array.isArray(data.views.claims?.claims) ||
        !Array.isArray(data.comments) || !Array.isArray(data.contributors) ||
        !/^[0-9a-f]{40}$/.test(data.revision) || !Number.isFinite(Date.parse(data.capturedAt))) {
      throw new Error("Invalid saved data");
    }
    return data;
  })).then(results => {
    const valid = results.filter(result => result.status === "fulfilled").map(result => result.value);
    if (!valid.length) throw new Error("Saved data unavailable");
    return valid.sort((a, b) => Date.parse(b.capturedAt) - Date.parse(a.capturedAt))[0];
  }).catch(error => {
    publicSnapshotRequest = undefined;
    throw error;
  });
  return publicSnapshotRequest;
}
