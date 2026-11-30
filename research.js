"use strict";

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
