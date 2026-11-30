"use strict";

const wheel = document.querySelector("#wheel");
const wheelSeed = document.querySelector("#wheel-seed");
wheelSeed.addEventListener("input", drawWheel);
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
