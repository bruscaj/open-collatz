"use strict";

// The scheduled public copy is independent of Pages deployment. Keep the
// bundled copy as a fallback, and never prefer an older scheduled snapshot.
let publicSnapshotRequest;
// A consumer may select a record view; a malformed newer view must not hide a usable older one.
async function getPublicSnapshot(select = data => data) {
  publicSnapshotRequest ??= Promise.allSettled([
    "https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/site-data.json",
    "site-data.json",
  ].map(async (url, index) => {
    // Do not hold the bundled fallback for a slow remote data host.
    const response = await fetch(url, {signal: AbortSignal.timeout(index === 0 ? 1500 : 5000)});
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
    return valid.sort((a, b) => Date.parse(b.capturedAt) - Date.parse(a.capturedAt));
  }).catch(error => {
    publicSnapshotRequest = undefined;
    throw error;
  });
  const request = publicSnapshotRequest;
  for (const data of await request) {
    try { return select(data); }
    catch { /* This consumer cannot use this copy; try the next one. */ }
  }
  if (publicSnapshotRequest === request) publicSnapshotRequest = undefined;
  throw new Error("No usable saved data for this view");
}
