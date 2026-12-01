"use strict";

// Read-only navigation over the existing saved snapshot. No inference of proof status.
const discoveryLabels = {
  linked: "Structured links",
  "named-only": "Named declarations only",
  "record-only": "Inspect recorded coverage",
};
const discoveryActions = {
  linked: "Inspect indexed relationships",
  "named-only": "Inspect catalogued declarations and compare statements",
  "record-only": "Inspect the recorded scope and search existing references",
};
const discoveryActionIds = {
  linked: "inspect-indexed-relationships",
  "named-only": "inspect-catalogued-declarations",
  "record-only": "inspect-recorded-coverage",
};
const discoveryText = value => typeof value === "string" && value.trim().length > 0;
const discoveryId = value => typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9-]*$/.test(value);
const discoveryHash = (value, length) => typeof value === "string" && value.length === length && /^[a-f0-9]+$/.test(value);

function discoveryRows(snapshot) {
  const claims = snapshot?.views?.claims?.claims;
  const view = snapshot?.views?.formalization_frontier;
  if (!discoveryHash(snapshot?.revision, 40) || !Array.isArray(claims) || !Array.isArray(view?.claim_frontier) ||
      view.schema !== 1 || view.kind !== "formalization-discovery-preview" ||
      view.publication_enabled !== false || view.reservation_enabled !== false || view.proof_verification_performed !== false ||
      !Array.isArray(view.related_obligations) || view.related_obligations.length !== 0 ||
      !discoveryHash(view.catalogue_sha256, 64) || !discoveryHash(view.claims_sha256, 64) ||
      !Array.isArray(view.results) || claims.length !== view.claim_frontier.length || claims.length > 10000) {
    throw new Error("Compatible discovery snapshot unavailable");
  }
  const refs = new Map();
  for (const row of view.results) {
    const result = row?.result;
    if (!discoveryId(result?.id) || refs.has(result.id) || !Array.isArray(row.formalizations) ||
        !Array.isArray(result.authors?.names) || !result.authors.names.length || !result.authors.names.every(discoveryText) ||
        !discoveryText(result.citation)) throw new Error("Malformed structured reference");
    for (const pair of row.formalizations) {
      if (pair?.link?.result !== result.id || pair?.link?.artifact !== pair?.artifact?.id ||
          !discoveryText(pair?.link?.coverage) || !discoveryText(pair.link.scope) || !discoveryText(pair.link.limits) ||
          !discoveryText(pair.link.assessment?.status) || !discoveryText(pair.artifact?.source?.locator) ||
          !discoveryText(pair.artifact.proof?.status) || !Array.isArray(pair.artifact.credit?.names) ||
          !pair.artifact.credit.names.every(discoveryText) || !Array.isArray(pair.link.mapping_credit?.names) ||
          !pair.link.mapping_credit.names.every(discoveryText)) throw new Error("Malformed formalization reference");
    }
    refs.set(result.id, row);
  }
  const seen = new Set();
  return claims.map((claim, i) => {
    const index = view.claim_frontier[i];
    const declarations = claim?.lean_declarations ?? [];
    if (!discoveryId(claim?.id) || seen.has(claim.id) || ![claim.title, claim.evidence_status, claim.lean_coverage, claim.limitations].every(discoveryText) ||
        !Array.isArray(declarations) || !declarations.every(discoveryText) || new Set(declarations).size !== declarations.length) {
      throw new Error("Malformed canonical claim record");
    }
    seen.add(claim.id);
    const ref = refs.get(claim.id);
    const count = ref?.formalizations.length ?? 0;
    const category = count ? "linked" : declarations.length ? "named-only" : "record-only";
    if (index?.claim_id !== claim.id || index.index_category !== category || index.named_declaration_count !== declarations.length ||
        index.formalization_link_count !== count || index.has_result_reference !== Boolean(ref) || index.claimable !== false ||
        index.suggested_action !== discoveryActionIds[category]) throw new Error("Inconsistent discovery index");
    return {claim, declarations, ref, category, count};
  });
}

function filterDiscoveryRows(rows, query, category) {
  const q = query.trim().toLowerCase();
  return rows.filter(row => (category === "all" || row.category === category) &&
    [row.claim.id, row.claim.title, row.claim.record_type, row.claim.evidence_status, row.claim.lean_coverage,
      row.claim.limitations, ...row.declarations, ...(row.ref?.result.authors.names ?? []), row.ref?.result.citation]
      .filter(discoveryText).join(" ").toLowerCase().includes(q));
}

function discoveryNode(tag, value) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  return node;
}
function discoveryLink(text, href) {
  const a = discoveryNode("a", text);
  a.href = href;
  return a;
}
function discoverySource(source) {
  if (source?.kind === "git" && typeof source.repository === "string" && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(source.repository) &&
      !source.repository.split("/").some(p => p === "." || p === "..") && discoveryHash(source.commit, 40) &&
      typeof source.path === "string" && !source.path.split("/").some(p => !p || p === "." || p === ".." || /[\\\x00-\x1f]/.test(p))) {
    return "https://github.com/" + source.repository + "/blob/" + source.commit + "/" + source.path.split("/").map(encodeURIComponent).join("/");
  }
  if (source?.kind === "publication" && typeof source.url === "string") {
    try {
      const url = new URL(source.url);
      if (url.protocol === "https:" && url.hostname && !url.username && !url.password) return url.href;
    } catch (_) { /* Invalid source remains text only. */ }
  }
  return null;
}
function discoverySourceLink(parent, label, source) {
  const url = discoverySource(source);
  if (url) parent.append(discoveryLink(label, url));
}

function discoveryCard(row) {
  const {claim, ref, category, count, declarations} = row;
  const article = discoveryNode("article");
  article.className = "pathway";
  article.dataset.discoveryClaim = claim.id;
  article.style.overflowWrap = "anywhere";
  const kicker = discoveryNode("p", claim.id + " · " + discoveryLabels[category]);
  kicker.className = "kicker";
  article.append(kicker, discoveryNode("h3", claim.title));
  article.append(discoveryNode("p", count + " structured links · " + declarations.length + " named declaration references"));
  article.append(discoveryNode("p", discoveryActions[category] + ". Not a reserved task."));
  const detail = discoveryNode("details");
  detail.append(discoveryNode("summary", "Recorded evidence, scope and citations"),
    discoveryNode("p", "Evidence status: " + claim.evidence_status),
    discoveryNode("p", "Recorded Lean coverage: " + claim.lean_coverage),
    discoveryNode("p", "Limits: " + claim.limitations));
  if (declarations.length) detail.append(discoveryNode("p", "Listed declarations: " + declarations.join("; ")));
  if (ref) {
    detail.append(discoveryNode("p", "Original authors: " + ref.result.authors.names.join(", ")),
      discoveryNode("p", ref.result.citation));
    discoverySourceLink(detail, "Original result source ↗", ref.result.source);
    for (const {link, artifact} of ref.formalizations) {
      const group = discoveryNode("div");
      group.className = "contribution-template";
      group.append(discoveryNode("p", artifact.source.locator),
        discoveryNode("p", link.coverage + " correspondence · " + link.assessment.status + " · " + artifact.proof.status),
        discoveryNode("p", "Formalization credit: " + (artifact.credit.names.join(", ") || "Unrecorded")),
        discoveryNode("p", "Mapping credit: " + (link.mapping_credit.names.join(", ") || "Unrecorded")),
        discoveryNode("p", link.scope), discoveryNode("p", "Limits: " + link.limits));
      discoverySourceLink(group, "Pinned formal source ↗", artifact.source);
      discoverySourceLink(group, "Evidence source ↗", artifact.proof.receipt);
      detail.append(group);
    }
  } else detail.append(discoveryNode("p", "Structured attribution and correspondence not yet indexed here; consult the original sources."));
  article.append(detail, discoveryLink("Open current claim record ↗", "claims.html?record=" + encodeURIComponent(claim.id) + "#workspace"));
  return article;
}

async function initializeDiscovery() {
  const status = document.getElementById("discovery-status");
  if (!status) return;
  const controls = document.getElementById("discovery-controls");
  const query = document.getElementById("discovery-query");
  const category = document.getElementById("discovery-category");
  const list = document.getElementById("discovery-list");
  const count = document.getElementById("discovery-count");
  try {
    const snapshot = await getPublicSnapshot();
    const rows = discoveryRows(snapshot);
    const revision = snapshot.revision;
    status.replaceChildren(document.createTextNode("Saved source revision " + revision.slice(0, 12) + " · " + rows.length + " catalogue records. "),
      discoveryLink("Pinned claim catalogue ↗", "https://github.com/bruscaj/open-collatz/blob/" + revision + "/claims.json"));
    function render() {
      const selected = filterDiscoveryRows(rows, query.value, category.value);
      count.textContent = selected.length + " of " + rows.length + " records";
      list.replaceChildren(...selected.map(discoveryCard));
    }
    query.addEventListener("input", render);
    category.addEventListener("change", render);
    render();
    controls.hidden = false;
  } catch (_) {
    list.replaceChildren();
    controls.hidden = true;
    status.textContent = "A compatible saved discovery snapshot is unavailable. The source-pinned examples below remain usable; the claim catalogue is still accessible.";
  }
}

if (typeof document !== "undefined") initializeDiscovery();
if (typeof module !== "undefined") module.exports = {discoveryRows, filterDiscoveryRows, discoverySource};
