import {compareForced, plotHeight} from "./forced-orbit.mjs";

const $ = id => document.getElementById(id);
const canvas = $("orbit"), ctx = canvas.getContext("2d");
const controls = ["forced-a", "forced-b", "forced-phase-a", "forced-phase-b", "forced-steps"].map($);
const slider = $("orbit-step"), align = $("forced-align"), scale = $("forced-scale");
const results = $("forced-results"), status = $("forced-status");
let comparison = null;

function setResult() {
  try {
    comparison = compareForced(controls[0].value, controls[1].value,
      Number(controls[2].value), Number(controls[3].value), Number(controls[4].value));
  } catch (error) {
    comparison = null;
    results.hidden = true;
    status.textContent = error instanceof RangeError ? error.message : "Unable to compute the traces.";
    return;
  }
  const {meeting, steps} = comparison;
  results.hidden = false;
  align.disabled = !meeting;
  align.checked = false;
  status.textContent = "Computed " + steps + " ticks for both starts using exact integer arithmetic.";
  $("forced-meeting").textContent = meeting
    ? "Shared phased state: height " + meeting.height + ", phase " + meeting.phase +
      ". A reaches it after " + meeting.i + " ticks; B after " + meeting.j +
      " ticks. Their subsequent states agree at corresponding offsets."
    : "No shared phased state found within these two computed traces. This does not rule out a later meeting.";
  resetClock();
}

function offsets() {
  return align.checked && comparison.meeting ? [comparison.meeting.i, comparison.meeting.j] : [0, 0];
}

function resetClock() {
  const [a, b] = offsets();
  slider.min = String(-Math.max(a, b));
  slider.max = String(comparison.steps - Math.min(a, b));
  slider.value = "0";
  draw();
}

function describe(label, states, tick) {
  $(label + "-tick").textContent = tick >= 0 && tick < states.length ? String(tick) : "—";
  const state = states[tick];
  $(label + "-height").textContent = state ? String(state.height) : "—";
  $(label + "-phase").textContent = state ? String(state.phase) : "—";
}

function draw() {
  if (!comparison) return;
  const {a, b, meeting, steps} = comparison;
  const [oa, ob] = offsets();
  const clock = Number(slider.value);
  describe("forced-a", a, clock + oa);
  describe("forced-b", b, clock + ob);
  const sa = a[clock + oa], sb = b[clock + ob];
  $("orbit-note").textContent = (align.checked ? "Relative tick " : "Tick ") + clock +
    (sa && sb ? " · Height difference A − B: " + (sa.height - sb.height) +
      " · " + (sa.phase === sb.phase ? "Same phase" : "Different phases") : " · One trace is outside the computed window");
  if (!ctx) return;
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
  ctx.scale(ratio, ratio);
  const transform = n => plotHeight(n, scale.value);
  const values = [...a, ...b].map(s => transform(s.height));
  const ymin = Math.min(0, ...values), ymax = Math.max(0, ...values);
  const span = ymax - ymin || 1;
  const left = width < 360 ? 53 : 66, right = width - 12, top = 12, bottom = height - 30;
  const start = Number(slider.min), end = Number(slider.max);
  const x = t => left + (t - start) * (right - left) / Math.max(1, end - start);
  const y = n => bottom - (transform(n) - ymin) * (bottom - top) / span;
  const ink = getComputedStyle(canvas).color;
  ctx.font = "11px ui-monospace, monospace"; ctx.textBaseline = "middle";
  ctx.strokeStyle = "#d1d5da"; ctx.fillStyle = ink; ctx.lineWidth = 1;
  ctx.textAlign = "right";
  for (let i = 0; i <= 4; i++) {
    const v = ymin + span * i / 4, py = bottom - i * (bottom - top) / 4;
    ctx.beginPath(); ctx.moveTo(left, py); ctx.lineTo(right, py); ctx.stroke();
    const label = scale.value === "log" ? Number(v.toFixed(1)).toString() : Number(v.toPrecision(3)).toString();
    ctx.fillText(label.length > 8 ? v.toExponential(1) : label, left - 6, py);
  }
  const ticks = [...new Set([start, 0, end, ...(width > 420 ? [Math.round((start + end) / 2)] : [])])].sort((a,b) => a-b);
  ticks.filter((t, i) => i === 0 || t === end || x(t) - x(ticks[i-1]) > 32).forEach(t => {
    ctx.beginPath(); ctx.moveTo(x(t), top); ctx.lineTo(x(t), bottom); ctx.stroke();
    ctx.textAlign = t === start ? "left" : t === end ? "right" : "center";
    ctx.fillText(String(t), x(t), bottom + 15);
  });
  function path(states, offset, color, dash, current) {
    ctx.beginPath(); ctx.setLineDash(dash);
    states.forEach((state, i) => i === 0 ? ctx.moveTo(x(i - offset), y(state.height)) : ctx.lineTo(x(i - offset), y(state.height)));
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
    if (current) {
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x(clock), y(current.height), 4, 0, 2 * Math.PI); ctx.fill();
    }
  }
  ctx.beginPath(); ctx.moveTo(x(clock), top); ctx.lineTo(x(clock), bottom);
  ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.stroke();
  path(a, oa, "#315b36", [], sa); path(b, ob, "#334f91", [5, 4], sb);
  if (meeting) {
    for (const [tick, offset, color] of [[meeting.i, oa, "#315b36"], [meeting.j, ob, "#334f91"]]) {
      ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x(tick-offset), y(meeting.height), 5.5, 0, 2*Math.PI); ctx.stroke();
    }
  }
  canvas.setAttribute("aria-label", "Computed trajectories, A solid and B dashed. " +
    (align.checked ? "Clocks aligned at the shared phased state. " : "Clocks measured from each launch. ") +
    "Vertical scale: " + (scale.value === "log" ? "signed log base ten of one plus absolute height" : "linear physical height") +
    ". Exact selected states follow the chart.");
}

for (const input of controls) {
  input.disabled = false;
  input.addEventListener("input", () => {
    results.hidden = true; comparison = null;
    status.textContent = "Inputs changed. Select Compare trajectories to recompute.";
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") { event.preventDefault(); setResult(); }
  });
}
$("forced-compute").disabled = false;
$("forced-compute").addEventListener("click", setResult);
$("forced-example").disabled = false;
$("forced-example").addEventListener("click", () => {
  ["113", "95", "1", "1", "70"].forEach((value, i) => { controls[i].value = value; });
  setResult();
});
align.addEventListener("change", resetClock);
scale.addEventListener("change", draw);
slider.addEventListener("input", draw);
new ResizeObserver(draw).observe(canvas);
setResult();
