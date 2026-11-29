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

function drawOrbit() {
  if (!ctx) return;
  const heights = forcedOrbit(seed);
  const peak = Math.max(...heights);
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
  ctx.beginPath();
  heights.forEach((n, i) => i === 0 ? ctx.moveTo(x(i), y(n)) : ctx.lineTo(x(i), y(n)));
  ctx.strokeStyle = "#315b36";
  ctx.lineWidth = 2.3;
  ctx.lineJoin = "round";
  ctx.stroke();
  const crest = heights.indexOf(peak);
  ctx.fillStyle = "#315b36";
  for (const i of [0, crest, heights.length - 1]) {
    ctx.beginPath();
    ctx.arc(x(i), y(heights[i]), 3.3, 0, Math.PI * 2);
    ctx.fill();
  }
  canvas.setAttribute("aria-label", `Physical heights for seed ${seed} at phase one over 28 steps, peak ${peak}`);
  note.textContent = `Phase one · peak ${peak}`;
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

function sectionLink(path) {
  return `${publicMain}/${path.split("/").map(encodeURIComponent).join("/")}`;
}

const views = {
  issues: {
    url: `${api}/issues?state=open&sort=updated&per_page=100`,
    source: `${repo}/issues`,
    label: "GitHub issues",
    all: "All open issues",
    placeholder: "Title, issue number, or keyword",
    map: data => data.filter(item => !item.pull_request && Number.isSafeInteger(item.number)).map(item => ({
      id: `#${item.number}`, title: item.title, href: `${repo}/issues/${item.number}`,
      tags: (item.labels ?? []).map(label => label.name).filter(Boolean),
      searchText: item.body, meta: dateLabel(item.updated_at),
    })),
  },
  claims: {
    url: "https://raw.githubusercontent.com/bruscaj/open-collatz/main/claims.json",
    source: `${publicMain}/claims.json`,
    label: "claims.json",
    all: "All evidence statuses",
    placeholder: "Claim ID, result, or Lean declaration",
    map: data => data.claims.map(item => ({
      id: item.id, title: item.title, tags: [item.evidence_status].filter(Boolean),
      href: item.manuscript ? sectionLink(item.manuscript) : `${publicMain}/claims.json`,
      details: [
        ["Evidence", item.evidence_status],
        ["Lean coverage", item.lean_coverage || "Coverage is unspecified in the ledger."],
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
      tags: [pullState(item)], searchText: item.body, meta: dateLabel(item.updated_at),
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
      tags: [item.prerelease ? "Prerelease" : "Release"],
      searchText: item.body, meta: dateLabel(item.published_at),
    })),
  },
};

let currentView = "issues";
let limit = batchSize;
let selection = 0;
const loaded = new Map();

async function loadView(name) {
  if (loaded.has(name)) return loaded.get(name);
  const view = views[name];
  const response = await fetch(view.url, { signal: AbortSignal.timeout(8500) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const rows = view.map(await response.json()).filter(row => typeof row.title === "string");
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
  if (row.details) {
    for (const [label, value] of row.details) body.append(element("h3", label), element("p", value));
    for (const path of row.artifacts || []) body.append(resultLink(path, sectionLink(path)));
  } else {
    body.append(element("p", row.searchText || "See the source for the full record."));
  }
  document.querySelector("#record-source").href = row.href;
  saveButton.textContent = saved.has(activeKey) ? "Remove from saved" : "Save on this device";
  record.showModal();
}
saveButton.addEventListener("click", () => {
  if (saved.has(activeKey)) saved.delete(activeKey);
  else saved.add(activeKey);
  saveButton.textContent = saved.has(activeKey) ? "Remove from saved" : "Save on this device";
  try { localStorage.setItem("open-collatz-saved", JSON.stringify([...saved])); }
  catch { saveButton.textContent += " (session only)"; }
});
record.addEventListener("close", () => { if (savedOnly.checked) renderResults(); });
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
        artifact.append(resultLink(path, sectionLink(path)));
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

async function selectView(name, initial = new URLSearchParams()) {
  const request = ++selection;
  currentView = name;
  document.querySelector("#workspace-title").textContent = viewButtons.find(button => button.dataset.view === name).textContent;
  limit = batchSize;
  const view = views[name];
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
    const rows = await loadView(name);
    if (selection !== request) return;
    const tags = [...new Set(rows.flatMap(row => row.tags))].sort((a, b) => a.localeCompare(b));
    filter.append(...tags.map(tag => new Option(tag.length > 82 ? `${tag.slice(0, 79)}…` : tag, tag)));
    if (tags.includes(initial.get("filter"))) filter.value = initial.get("filter");
    filter.parentElement.hidden = tags.length === 0;
    controls.hidden = rows.length === 0;
    renderResults();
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
  if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || editable || controls.hidden) return;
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
  return briefRequest.then(brief => brief.replace(`${repo}/issues/5`, `${repo}/issues/${task}`));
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
    ctx.strokeStyle = even ? "rgba(25,43,55,.55)" : "rgba(51,85,178,.48)";
    ctx.beginPath();
    ctx.moveTo(...point(i));
    ctx.lineTo(...point((even ? i / 2 : 3 * i + 1) % 128));
    ctx.stroke();
    ctx.fillStyle = "#2c4569";
    ctx.fillRect(...point(i), 1.8, 1.8);
  }
}
new ResizeObserver(drawWheel).observe(wheel);
