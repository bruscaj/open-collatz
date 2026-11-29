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
  ctx.fillStyle = "#d1c4ae";
  ctx.strokeStyle = "#504f45";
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
  ctx.strokeStyle = "#f1b184";
  ctx.lineWidth = 2.3;
  ctx.lineJoin = "round";
  ctx.stroke();
  const crest = heights.indexOf(peak);
  ctx.fillStyle = "#f1b184";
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

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const issueFeed = document.querySelector("#issue-feed");
const prFeed = document.querySelector("#pr-feed");
const status = document.querySelector("#activity-status");
let issues = null;
let selectedFilter = "all";
for (const button of filterButtons) button.disabled = true;

function labelNames(issue) {
  return issue.labels.map(label => typeof label === "string" ? label : label.name);
}

function feedRow(item, kind) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = `${repo}/${kind === "PR" ? "pull" : "issues"}/${item.number}`;
  a.textContent = item.title;
  const detail = document.createElement("span");
  const prState = item.merged_at ? "Merged" : item.draft ? "Draft" : item.state === "open" ? "Open" : "Closed";
  detail.textContent = kind === "PR" ? `#${item.number} · ${prState}` : `Issue #${item.number}`;
  li.append(a, detail);
  return li;
}

function renderIssues() {
  if (!issues) return;
  const filtered = issues.filter(issue => {
    const labels = labelNames(issue);
    if (selectedFilter === "starter") return labels.includes("good first issue");
    if (selectedFilter === "review") return labels.includes("human review");
    return true;
  }).slice(0, 5);
  issueFeed.replaceChildren(...filtered.map(issue => feedRow(issue, "Issue")));
  if (!filtered.length) {
    const empty = document.createElement("li");
    empty.textContent = "No matching issues in the current feed.";
    issueFeed.append(empty);
  }
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    filterButtons.forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    renderIssues();
  });
});

async function load(endpoint) {
  const response = await fetch(`${api}/${endpoint}`, {
    headers: { Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(8500),
  });
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Expected a list");
  return data.filter(item => Number.isSafeInteger(item.number) && item.number > 0 && typeof item.title === "string");
}

async function updateActivity() {
  const [open, recent] = await Promise.allSettled([
    load("issues?state=open&sort=updated&direction=desc&per_page=60"),
    load("pulls?state=all&sort=updated&direction=desc&per_page=25"),
  ]);
  if (open.status === "fulfilled") {
    issues = open.value.filter(item => !item.pull_request && Array.isArray(item.labels));
    for (const button of filterButtons) button.disabled = false;
    renderIssues();
  }
  if (recent.status === "fulfilled") {
    const pulls = recent.value.filter(item => !item.head?.ref?.startsWith("ci/probe-")).slice(0, 5);
    if (pulls.length) prFeed.replaceChildren(...pulls.map(item => feedRow(item, "PR")));
  }
  status.textContent = open.status === "fulfilled" && recent.status === "fulfilled"
    ? "Live from GitHub. Browse the full lists for all work."
    : "Some live activity is unavailable. The GitHub links below still work.";
}
const activity = document.querySelector(".activity");
function loadActivityOnOpen() {
  if (!activity.open) return;
  activity.removeEventListener("toggle", loadActivityOnOpen);
  updateActivity();
}
activity.addEventListener("toggle", loadActivityOnOpen);
loadActivityOnOpen();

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
