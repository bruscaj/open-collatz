"use strict";

const repo = "https://github.com/bruscaj/open-collatz";
const api = "https://api.github.com/repos/bruscaj/open-collatz";
const impulses = [0, 0, 1, -1, 0, 1, -1];

function forcedOrbit(seed, steps = 28, phase = 1) {
  const heights = [seed];
  for (let tick = 0; tick < steps; tick++) {
    const n = heights[tick];
    const next = n % 2 === 0 ? n / 2 : (3 * n + 1) / 2;
    heights.push(next + impulses[(phase + tick) % impulses.length]);
  }
  return heights;
}

const canvas = document.querySelector("#orbit");
const ctx = canvas.getContext("2d");
const note = document.querySelector("#orbit-note");
let seed = 113;
const compareOrbit = document.querySelector("#compare-orbit");
const orbitStep = document.querySelector("#orbit-step");
compareOrbit.addEventListener("change", drawOrbit);
orbitStep.addEventListener("input", drawOrbit);

function drawOrbit() {
  if (!ctx) return;
  const heights = forcedOrbit(seed);
  const neighbor = compareOrbit.checked ? forcedOrbit(seed + 1) : [];
  const peak = Math.max(...heights, ...neighbor);
  const stride = 10 ** Math.floor(Math.log10(peak));
  const cap = Math.ceil(peak / stride) * stride;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.scale(ratio, ratio);
  const left = 40, right = width - 10, top = 12, bottom = height - 29;
  const x = i => left + i * (right - left) / (heights.length - 1);
  const y = n => bottom - n * (bottom - top) / cap;
  ctx.font = "12px ui-monospace, monospace";
  ctx.fillStyle = "#56634e";
  ctx.strokeStyle = "#c4ccbc";
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const value = Math.round(i * cap / 4);
    const point = top + (bottom - top) * (4 - i) / 4;
    ctx.beginPath();
    ctx.moveTo(left, point);
    ctx.lineTo(right, point);
    ctx.stroke();
    ctx.fillText(String(value), left - 8, point);
  }
  const checkpoints = width < 350 ? [0, 14, 28] : [0, 7, 14, 21, 28];
  for (const tick of checkpoints) {
    ctx.beginPath();
    ctx.moveTo(x(tick), top);
    ctx.lineTo(x(tick), bottom);
    ctx.stroke();
    ctx.textAlign = tick === 28 ? "right" : "center";
    ctx.fillText(tick === 28 ? "28 steps" : String(tick), x(tick), bottom + 16);
  }
  const tick = Number(orbitStep.value);
  function path(values, color, dash) {
    ctx.beginPath();
    ctx.setLineDash(dash);
    values.forEach((n, i) => i === 0 ? ctx.moveTo(x(i), y(n)) : ctx.lineTo(x(i), y(n)));
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x(tick), y(values[tick]), 3.6, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(x(tick), top);
  ctx.lineTo(x(tick), bottom);
  ctx.strokeStyle = "#777e83";
  ctx.stroke();
  path(heights, "#315b36", []);
  if (neighbor.length) path(neighbor, "#485ba0", [4,3]);
  const report = neighbor.length
    ? `Step ${tick} · solid (seed ${seed}): ${heights[tick]} · dashed (seed ${seed + 1}): ${neighbor[tick]}`
    : `Step ${tick} · height ${heights[tick]} · peak ${peak}`;
  note.textContent = report;
  canvas.setAttribute("aria-label", "28 steps from phase one. " + report);
}

document.querySelectorAll("[data-seed]").forEach(button => {
  button.addEventListener("click", () => {
    seed = Number(button.dataset.seed);
    document.querySelectorAll("[data-seed]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    drawOrbit();
  });
});
new ResizeObserver(drawOrbit).observe(canvas);
drawOrbit();

const publicMain = `${repo}/blob/main`;
const viewButtons = [...document.querySelectorAll("[data-view]")];
const query = document.querySelector("#board-query");
const filter = document.querySelector("#board-filter");
const controls = document.querySelector("#board-controls");
const boardStatus = document.querySelector("#board-status");
const boardSource = document.querySelector("#board-source");
const results = document.querySelector("#board-results");
const showMore = document.querySelector("#board-more");
const batchSize = 10;

function pullState(item) {
  if (item.merged_at) return "Merged";
  if (item.state === "closed") return "Closed";
  return item.draft ? "Draft" : "Open";
}

function dateLabel(value) {
  const date = new Date(value);
  return value && !Number.isNaN(date.valueOf())
    ? date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
    : "";
}

function sectionLink(path, revision = "main") {
  return `${repo}/blob/${revision}/${path.split("/").map(encodeURIComponent).join("/")}`;
}

const baselineRevision = "bc757b01e18151e5c9705d54b478d9c2c0b62f3d";
const starterTasks = {
  "5": [
    "Python 3.10+ · 15–30 minutes",
    "python3 -c \"import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())\"",
    "Expect 12166 exact baseline transitions. On the seven-phase schedule try phase 0, exponent 1, offset −2 and parity 0. Predict the next state before comparing with (1, 1, −3).",
    "Derive both updates independently. Report inputs, predicted and observed outputs, and any discrepancy on issue #5."
  ],
  "4": [
    "Python 3.10+ · 30–60 minutes",
    "python3 certificates/frontier/basin_frontier/two_clock.py",
    "At lift v = 0, B1 parameters 19 and 16 reach normalized height 183 in phase one after 28 and 7 steps respectively.",
    "Check the affine identities, parity conditions, common phase, and strict decrease for all lifts v ≥ 0. Report your derivation or the first gap on issue #4."
  ],
  "3": [
    "Lean 4.24.0 · 1–2 hours with Lean experience",
    "cd lean/frontier && lake build",
    "At q = 0 the phase-two trace is 19 → 10 → 5 → 3 → 2 → 1 → 1 → 1.",
    "Find or prove the exact seven-shrink identity for z = 128q + 19, ending at q + 1 in phase two. Report the declaration, build and #print axioms output on issue #3."
  ]
};
const views = {
  activity: { source: repo, label: "Repository", all: "", placeholder: "" },
  issues: {
    url: `${api}/issues?state=open&sort=updated&per_page=100`,
    source: `${repo}/issues`,
    label: "GitHub issues",
    all: "All open issues",
    placeholder: "Title, issue number, or keyword",
    map: data => data.filter(item => !item.pull_request && Number.isSafeInteger(item.number)).map(item => ({
      id: `#${item.number}`, title: item.title, href: `${repo}/issues/${item.number}`,
      tags: (item.labels ?? []).map(label => label.name).filter(Boolean),
      people: item.assignees.map(person => person.login), updated: item.updated_at,
      searchText: item.body, meta: dateLabel(item.updated_at),
    })),
  },
  claims: {
    url: "https://raw.githubusercontent.com/bruscaj/open-collatz/main/claims.json",
    source: `${publicMain}/claims.json`,
    label: "claims.json",
    all: "All evidence statuses",
    placeholder: "Claim ID, result, or Lean declaration",
    map: (data, revision) => data.claims.map(item => ({
      id: item.id, title: item.title, tags: [item.evidence_status].filter(Boolean),
      revision, href: sectionLink(item.manuscript || "claims.json", revision),
      details: [
        ["Record type", item.record_type],
        ["Statement", item.statement || ({
          "REL-21": "For the fixed seven-step word, every safe phased state is captured if and only if every positive B1 launch (height 6t−1, phase one) outside the five sufficient guards is captured. Universal capture of that remainder is open.",
          "REL-23": "In every fixed arithmetic progression of t ≥ 2, the parameters for which B(t) and B(t−1) reach the same state after equally many updates have relative natural density one."
        })[item.id]],
        ["Source revision", revision],
        ["Evidence", item.evidence_status],
        ["Independent human review", item.human_reviews?.length ? item.human_reviews.map(r => [r.reviewer,r.revision,r.scope,r.outcome,r.url].join(" · ")).join("\n") : "Awaiting a recorded independent review."],
        ["Lean coverage", item.lean_coverage || item.evidence_status || "Coverage is unspecified in the ledger."],
        ["Scope and limits", item.limitations],
        ["Lean declarations", item.lean_declarations?.join(", ")],
      ].filter(([, value]) => value),
      artifacts: item.artifacts,
    })),
  },
  pulls: {
    url: `${api}/pulls?state=all&sort=updated&per_page=100`,
    source: `${repo}/pulls`,
    label: "GitHub pull requests",
    all: "All PR states",
    placeholder: "Title, PR number, or keyword",
    map: data => data.filter(item => Number.isSafeInteger(item.number) && !item.head?.ref?.startsWith("ci/probe-")).map(item => ({
      id: `#${item.number}`, title: item.title, href: `${repo}/pull/${item.number}`,
      people: item.user ? [item.user.login] : [], updated: item.updated_at, merged: item.merged_at, tags: [pullState(item)], searchText: item.body, meta: dateLabel(item.updated_at),
    })),
  },
  releases: {
    url: `${api}/releases?per_page=100`,
    source: `${repo}/releases`,
    label: "GitHub releases",
    all: "All releases",
    placeholder: "Release name or tag",
    map: data => data.filter(item => !item.draft && typeof item.tag_name === "string").map(item => ({
      id: item.tag_name, title: item.name || item.tag_name,
      href: `${repo}/releases/tag/${encodeURIComponent(item.tag_name)}`,
      published: item.published_at, people: item.author ? [item.author.login] : [], tags: [item.prerelease ? "Prerelease" : "Release"],
      pdfs: (item.assets || []).filter(asset => asset.name.toLowerCase().endsWith(".pdf")).map(asset => ({
        title: asset.label || asset.name, href: `${repo}/releases/download/${encodeURIComponent(item.tag_name)}/${encodeURIComponent(asset.name)}`
      })),
      searchText: item.body, meta: dateLabel(item.published_at),
    })),
  },
};

let currentView = "activity";
let limit = batchSize;
let selection = 0;
const loaded = new Map();

async function loadView(name) {
  if (loaded.has(name)) return loaded.get(name);
  const view = views[name];
  let revision;
  let url = view.url;
  if (name === "claims") {
    const head = await fetch(api + "/commits/main", {signal: AbortSignal.timeout(8500)});
    if (!head.ok) throw new Error("Source revision unavailable");
    revision = (await head.json()).sha;
    if (!/^[0-9a-f]{40}$/.test(revision)) throw new Error("Invalid Git revision");
    url = url.replace("/main/claims.json", "/" + revision + "/claims.json");
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(8500) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const rows = view.map(await response.json(), revision).filter(row => typeof row.title === "string");
  loaded.set(name, rows);
  return rows;
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function resultLink(title, href) {
  const link = element("a", title);
  link.href = href;
  return link;
}

const record = document.querySelector("#record");
const saveButton = document.querySelector("#record-save");
const savedOnly = document.querySelector("#saved-only");
let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem("open-collatz-saved") || "[]"));
} catch { /* Storage can be unavailable in private browsing. */ }
let activeKey;
function showRecord(row) {
  activeKey = currentView + "/" + row.id;
  document.querySelector("#record-id").textContent = views[currentView].label + "  /  " + row.id;
  document.querySelector("#record-title").textContent = row.title;
  const body = document.querySelector("#record-body");
  body.replaceChildren();
  if (row.pdfs?.length) {
    body.append(element("h3", "Download papers"));
    for (const pdf of row.pdfs) body.append(resultLink(pdf.title, pdf.href));
  }
  const task = currentView === "issues" && starterTasks[row.id.slice(1)];
  if (task) {
    body.append(element("h3", "Reproduce this task"),element("p", task[0]),element("code", task[1]),element("p", task[2]),element("p", task[3]),resultLink("Baseline source ↗", repo + "/tree/" + baselineRevision));
  }
  if (row.details) {
    for (const [label, value] of row.details) body.append(element("h3", label), element("p", value));
    for (const path of row.artifacts || []) body.append(resultLink(path, sectionLink(path, row.revision)));
  } else {
    body.append(element("p", row.searchText || "See the source for the full record."));
  }
  document.querySelector("#record-source").href = row.href;
  saveButton.textContent = saved.has(activeKey) ? "Remove from saved" : "Save on this device";
  const address = new URL(location.href);
  address.searchParams.set("record", row.id);
  history.replaceState(null, "", address);
  record.showModal();
}
saveButton.addEventListener("click", () => {
  if (saved.has(activeKey)) saved.delete(activeKey);
  else saved.add(activeKey);
  saveButton.textContent = saved.has(activeKey) ? "Remove from saved" : "Save on this device";
  try { localStorage.setItem("open-collatz-saved", JSON.stringify([...saved])); }
  catch { saveButton.textContent += " (session only)"; }
});
record.addEventListener("close", () => {
  const address = new URL(location.href);
  address.searchParams.delete("record");
  history.replaceState(null, "", address);
  if (savedOnly.checked) renderResults();
});
savedOnly.addEventListener("change", () => { limit = batchSize; renderResults(); });

function renderRow(row) {
  const li = element("li", null, "board-row");
  const id = element("span", row.id, "row-id");
  const main = element("div", null, "row-main");
  const title = element("button", row.title);
  title.type = "button";
  title.addEventListener("click", () => showRecord(row));
  title.className = "row-title";
  main.append(title);
  if (row.tags.length && !row.details) {
    const tags = element("div", null, "row-tags");
    tags.append(...row.tags.map(tag => element("span", tag, "row-tag")));
    main.append(tags);
  }
  if (row.details) {
    const details = element("details", null, "claim-details");
    details.append(element("summary", "Evidence and Lean coverage"));
    const fields = element("dl");
    for (const [label, value] of row.details) {
      fields.append(element("dt", label), element("dd", value));
    }
    details.append(fields);
    if (Array.isArray(row.artifacts) && row.artifacts.length) {
      const artifacts = element("ul", null, "claim-artifacts");
      for (const path of row.artifacts) {
        const artifact = element("li");
        artifact.append(resultLink(path, sectionLink(path, row.revision)));
        artifacts.append(artifact);
      }
      details.append(artifacts);
    }
    main.append(details);
  }
  li.append(id, main);
  if (row.meta) li.append(element("span", row.meta, "row-date"));
  return li;
}

function renderResults() {
  const rows = loaded.get(currentView);
  if (!rows) return;
  const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = rows.filter(row => {
    const searchText = [row.id, row.title, ...row.tags, row.searchText, row.details?.flat().join(" ")].join(" ").toLowerCase();
    return (!savedOnly.checked || saved.has(currentView + "/" + row.id)) && (!filter.value || row.tags.includes(filter.value)) && words.every(word => searchText.includes(word));
  });
  const address = new URL(location.href);
  for (const [key, value] of [["view", currentView], ["q", query.value], ["filter", filter.value]]) {
    if (value) address.searchParams.set(key, value);
    else address.searchParams.delete(key);
  }
  history.replaceState(null, "", address);
  const visible = matches.slice(0, limit);
  boardStatus.textContent = `Showing ${visible.length} of ${matches.length} matches · ${rows.length} loaded from GitHub`;
  results.replaceChildren(...visible.map(renderRow));
  showMore.hidden = matches.length <= limit;
  if (!matches.length) {
    const empty = element("li", rows.length ? "No entries match these filters." : "No entries have been published in this view.", "board-empty");
    if (currentView === "releases" && !rows.length) {
      empty.append(" ", resultLink("Read the repository changelog ↗", `${publicMain}/CHANGELOG.md`));
    }
    results.append(empty);
  }
}

async function showActivity(request) {
  const feeds = await Promise.allSettled([
    ...["issues", "pulls", "releases"].map(loadView),
    fetch(api + "/issues/comments?sort=created&direction=desc&per_page=100", {signal:AbortSignal.timeout(8500)}).then(async response => {
      if (!response.ok) throw new Error("Comments unavailable");
      return response.json();
    })
  ]);
  if (selection !== request) return;
  const [issues, pulls, releases, comments] = feeds.map(feed => feed.status === "fulfilled" ? feed.value : []);
  const attempts = comments.flatMap(comment => {
    const issue = issues.find(row => row.id === "#" + comment.issue_url.split("/").pop());
    const match = /^Attempt:\s*(.+)/i.exec(comment.body?.trim());
    if (!issue || !match || !comment.user) return [];
    return [{row:{title: issue.id + " · " + match[1].slice(0,220), href:comment.html_url, people:[comment.user.login]}, type:"Attempt update", date:comment.created_at}];
  });
  const ongoing = [
    ...attempts,
    ...issues.filter(row => row.people.length).map(row => ({row, type: "Assigned issue", date: row.updated})),
    ...pulls.filter(row => ["Open", "Draft"].includes(row.tags[0])).map(row => ({row, type: row.tags[0] + " PR", date: row.updated}))
  ];
  const outcomes = [
    ...pulls.filter(row => row.merged).map(row => ({row, type: "Merged PR", date: row.merged})),
    ...releases.map(row => ({row, type: row.tags[0], date: row.published}))
  ];
  const feed = document.querySelector("#activity-feed");
  feed.replaceChildren();
  for (const [heading, entries] of [["Work underway", ongoing], ["Recent outcomes", outcomes]]) {
    const section = element("section");
    section.append(element("h3", heading));
    const list = element("ul");
    for (const {row, type, date} of entries.sort((a,b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 3)) {
      const item = element("li");
      item.append(element("small", type + " · " + dateLabel(date)), resultLink(row.title, row.href));
      const byline = element("div", null, "byline");
      for (const login of row.people) byline.append(resultLink("@" + login, "https://github.com/" + encodeURIComponent(login)));
      item.append(byline);
      list.append(item);
    }
    if (entries.length) section.append(list);
    else section.append(element("p", "No entries in the available feeds."));
    feed.append(section);
  }
  feed.append(resultLink("Explore mathematical results and proof status →", "?view=claims#workspace"));
  feed.hidden = false;
  boardStatus.textContent = feeds.every(f => f.status === "fulfilled")
    ? "From GitHub · public attempt notes, assignees, PR authors and release publishers"
    : "Some GitHub feeds are unavailable. Showing the activity we could load.";
}

async function selectView(name, initial = new URLSearchParams()) {
  const request = ++selection;
  currentView = name;
  document.querySelector("#workspace-title").textContent = viewButtons.find(button => button.dataset.view === name).textContent;
  limit = batchSize;
  const view = views[name];
  document.querySelector("#activity-feed").hidden = true;
  savedOnly.parentElement.hidden = name === "activity";
  for (const button of viewButtons) button.setAttribute("aria-pressed", String(button.dataset.view === name));
  query.value = initial.get("q") || "";
  savedOnly.checked = false;
  query.placeholder = view.placeholder;
  filter.replaceChildren(new Option(view.all, ""));
  controls.hidden = true;
  showMore.hidden = true;
  results.replaceChildren();
  boardSource.href = view.source;
  boardSource.textContent = `${view.label} ↗`;
  boardStatus.textContent = "Loading from GitHub…";
  try {
    if (name === "activity") {
      const address = new URL(location.href);
      for (const key of ["filter", "q", "record"]) address.searchParams.delete(key);
      address.searchParams.set("view", name);
      history.replaceState(null, "", address);
      await showActivity(request);
      return;
    }
    const rows = await loadView(name);
    if (selection !== request) return;
    const tags = [...new Set(rows.flatMap(row => row.tags))].sort((a, b) => a.localeCompare(b));
    filter.append(...tags.map(tag => new Option(tag.length > 82 ? `${tag.slice(0, 79)}…` : tag, tag)));
    if (tags.includes(initial.get("filter"))) filter.value = initial.get("filter");
    filter.parentElement.hidden = tags.length === 0;
    controls.hidden = rows.length === 0;
    renderResults();
    const requested = initial.get("record");
    const target = requested && rows.find(row => row.id === requested);
    if (target) showRecord(target);
    else if (requested) {
      boardStatus.textContent = "This record is outside the current list.";
      if (name === "issues" && /^#\d+$/.test(requested)) boardStatus.append(" ", resultLink("Open issue " + requested + " on GitHub ↗", repo + "/issues/" + requested.slice(1)));
    }
  } catch {
    if (selection === request) boardStatus.textContent = "Couldn’t load this view. Open the source on GitHub to continue.";
  }
}

for (const button of viewButtons) button.addEventListener("click", () => selectView(button.dataset.view));
for (const control of [query, filter]) control.addEventListener("input", () => {
  limit = batchSize;
  renderResults();
});
showMore.addEventListener("click", () => {
  limit += batchSize;
  renderResults();
  const firstNewRow = results.children[limit - batchSize]?.querySelector(".row-title");
  firstNewRow?.focus();
});
document.addEventListener("keydown", event => {
  const editable = event.target.closest("input, textarea, select, [contenteditable]");
  if (document.body.classList.contains("reading") || record.open || event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || editable || controls.hidden) return;
  event.preventDefault();
  query.focus();
});
const initial = new URLSearchParams(location.search);
selectView(Object.hasOwn(views, initial.get("view")) ? initial.get("view") : currentView, initial);

const selectedTask = document.querySelector("#agent-task");
const copyBrief = document.querySelector("#copy-brief");
const readBrief = document.querySelector("#agent-link");
const copyStatus = document.querySelector("#copy-status");
const defaultBrief = readBrief.getAttribute("href");
let briefRequest;

function getBrief(task) {
  briefRequest ??= fetch(defaultBrief).then(response => {
    if (!response.ok) throw new Error("Brief unavailable");
    return response.text();
  }).catch(error => {
    briefRequest = undefined;
    throw error;
  });
  return briefRequest.then(brief => [
    brief.replace(`${repo}/issues/5`, `${repo}/issues/${task}`),
    "Baseline checkout: " + repo + "/tree/" + baselineRevision,
    ...starterTasks[task],
    "Check the issue for existing attempts. If a check fails, record the command, input, actual output and first unresolved step."
  ].join("\n\n"));
}

function updateBriefLink() {
  copyStatus.hidden = true;
  readBrief.href = defaultBrief;
  readBrief.removeAttribute("download");
  readBrief.textContent = "Read example brief";
  const task = selectedTask.value;
  getBrief(task).then(brief => {
    if (selectedTask.value === task) {
      readBrief.href = `data:text/plain;charset=utf-8,${encodeURIComponent(brief)}`;
      readBrief.download = `open-collatz-issue-${task}.txt`;
      readBrief.textContent = "Download brief";
    }
  }).catch(() => {
    readBrief.removeAttribute("download");
    readBrief.textContent = "Read example brief";
  });
}

copyBrief.addEventListener("click", async () => {
  const task = selectedTask.value;
  let message;
  try {
    await navigator.clipboard.writeText(await getBrief(task));
    message = `Copied the brief for issue #${task}.`;
  } catch {
    message = "Clipboard access is unavailable. Use the brief link.";
  }
  if (selectedTask.value !== task) return;
  copyStatus.hidden = false;
  copyStatus.textContent = message;
});
selectedTask.addEventListener("change", updateBriefLink);
updateBriefLink();

const wheel = document.querySelector("#wheel");
const wheelSeed = document.querySelector("#wheel-seed");
wheelSeed.addEventListener("input", drawWheel);
const compactLayout = matchMedia("(max-width:760px)");
function placeWheel() {
  const parent = document.querySelector(compactLayout.matches ? "#first-orbit" : ".masthead");
  parent.append(wheel.closest("figure"));
}
compactLayout.addEventListener("change", placeWheel);
placeWheel();
function drawWheel() {
  const ctx = wheel.getContext("2d");
  const w = wheel.clientWidth, h = wheel.clientHeight;
  if (!ctx || !w || !h) return;
  const scale = Math.min(devicePixelRatio || 1, 3);
  wheel.width = Math.round(w * scale);
  wheel.height = Math.round(h * scale);
  ctx.scale(scale, scale);
  const r = Math.min(w, h) * .46;
  const point = i => {
    const angle = i * Math.PI / 64 - Math.PI / 2;
    return [w / 2 + r * Math.cos(angle), h / 2 + r * Math.sin(angle)];
  };
  for (let i = 0; i < 128; i++) {
    const even = i % 2 === 0;
    ctx.strokeStyle = even ? "rgba(25,43,55,.25)" : "rgba(51,85,178,.26)";
    ctx.beginPath();
    ctx.moveTo(...point(i));
    ctx.lineTo(...point((even ? i / 2 : 3 * i + 1) % 128));
    ctx.stroke();
    ctx.fillStyle = "#2c4569";
    ctx.fillRect(...point(i), 1.8, 1.8);
  }
  const n = Number(wheelSeed.value);
  const next = n % 2 ? 3*n + 1 : n/2;
  const residue = next % 128;
  const start = point(n), end = point(residue);
  ctx.strokeStyle = "#244994";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(...start);
  ctx.lineTo(...end);
  ctx.stroke();
  ctx.fillStyle = "#244994";
  ctx.fillRect(start[0]-3,start[1]-3,6,6);
  ctx.beginPath();
  ctx.arc(...end, 3.5, 0, 2*Math.PI);
  ctx.fill();
  const calculation = (n % 2 ? `3 × ${n} + 1` : `${n} ÷ 2`) + ` = ${next}`;
  const readout = next === residue ? calculation : calculation + ` ≡ ${residue} (mod 128)`;
  document.querySelector("#wheel-value").textContent = readout;
  wheel.setAttribute("aria-label", "Highlighted chord from seed " + n + " to residue " + residue + ". " + readout);
}
new ResizeObserver(drawWheel).observe(wheel);

let classicalValue = 7;
document.querySelector("#orbit-next").addEventListener("click", () => {
  classicalValue = classicalValue % 2 ? 3 * classicalValue + 1 : classicalValue / 2;
  document.querySelector("#classical-trace").append(" → " + classicalValue);
  document.querySelector("#orbit-next").disabled = classicalValue === 1;
});
document.querySelector("#orbit-reset").addEventListener("click", () => {
  classicalValue = 7;
  document.querySelector("#classical-trace").textContent = "7";
  document.querySelector("#orbit-next").disabled = false;
});

const reader = document.querySelector("#paper-reader");
let paperModule;
let readerSession = 0;
let paperOpener;
const mobilePaper = matchMedia("(max-width:850px)");
function syncReaderAccess() {
  for (const node of document.querySelectorAll("body > header, body > main, body > footer, body > .skip")) {
    node.inert = !reader.hidden && mobilePaper.matches;
  }
}
mobilePaper.addEventListener("change", syncReaderAccess);
function closePaper() {
  reader.hidden = true;
  document.body.classList.remove("reading");
  readerSession++;
  paperModule?.clear();
  syncReaderAccess();
  paperOpener?.focus();
}
document.querySelector("#close-paper").addEventListener("click", closePaper);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !reader.hidden && !record.open) closePaper();
});
document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || link.id === "paper-tab" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href);
  const directory = new URL("./pdf/", location.href);
  if (url.origin !== directory.origin || !url.pathname.startsWith(directory.pathname) || !url.pathname.endsWith(".pdf")) return;
  event.preventDefault();
  paperOpener = link;
  reader.hidden = false;
  document.body.classList.add("reading");
  syncReaderAccess();
  const card = [...document.querySelectorAll(".manuscript-card")].find(card => [...card.querySelectorAll("a")].some(a => a.href === link.href));
  document.querySelector("#paper-name").textContent = card?.querySelector("h3").textContent || "Research paper";
  document.querySelector("#paper-edition").textContent = link.textContent.includes("Citable") ? "Citable release · November 2026" : "Working draft · November 2026";
  document.querySelector("#paper-tab").href = link.href;
  const session = ++readerSession;
  document.querySelector("#paper-status").textContent = "Loading manuscript…";
  import("./paper-reader.mjs?v=continuous-toc-2").then(module => {
    if (session !== readerSession) return;
    paperModule = module;
    module.openPaper(link.href);
  }).catch(() => {
    if (session === readerSession) document.querySelector("#paper-status").textContent = "The reader could not load. Use Open PDF above.";
  });
  document.querySelector("#close-paper").focus();
});

function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  const details = target?.closest("details.disclosure");
  if (details && !details.open) {
    details.open = true;
    target.scrollIntoView();
  }
}
window.addEventListener("hashchange", revealSection);
revealSection();
