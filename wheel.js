"use strict";

const wheel = document.querySelector("#wheel");
const wheelSeed = document.querySelector("#wheel-seed");
const modulusLabel = document.querySelector("#wheel-modulus");
const pauseButton = document.querySelector("#wheel-pause");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let modulus = 128;
let running = !motionPreference.matches;
let progress = 0, previousTime = 0;
const moduli = [16, 24, 32, 48, 64, 96, 128, 192, 256];
function syncPause() {
  pauseButton.textContent = running ? "Pause" : "Play";
  pauseButton.setAttribute("aria-pressed", String(!running));
}
pauseButton.addEventListener("click", () => { running = !running; syncPause(); });
motionPreference.addEventListener("change", () => { running = !motionPreference.matches; syncPause(); });
function changeModulus() {
  const choices = moduli.filter(value => value !== modulus);
  modulus = choices[Math.floor(Math.random() * choices.length)];
  modulusLabel.textContent = modulus;
  wheelSeed.max = modulus - 1;
  wheelSeed.value = Math.floor(Math.random() * modulus);
  progress = 0;
  drawWheel();
}
wheel.addEventListener("click", changeModulus);
wheel.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); changeModulus(); }
});
wheelSeed.addEventListener("input", () => { progress = 0; drawWheel(); });
syncPause();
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
    const angle = i * 2 * Math.PI / modulus - Math.PI / 2;
    return [w / 2 + r * Math.cos(angle), h / 2 + r * Math.sin(angle)];
  };
  for (let i = 0; i < modulus; i++) {
    const even = i % 2 === 0;
    ctx.strokeStyle = even ? "rgba(25,43,55,.25)" : "rgba(51,85,178,.26)";
    ctx.beginPath();
    ctx.moveTo(...point(i));
    ctx.lineTo(...point((even ? i / 2 : 3 * i + 1) % modulus));
    ctx.stroke();
    ctx.fillStyle = "#2c4569";
    ctx.fillRect(...point(i), 1.8, 1.8);
  }
  const n = Number(wheelSeed.value);
  const next = n % 2 ? 3*n + 1 : n/2;
  const residue = next % modulus;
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
  ctx.arc(start[0] + (end[0] - start[0]) * progress, start[1] + (end[1] - start[1]) * progress, 3.5, 0, 2*Math.PI);
  ctx.fill();
  const calculation = (n % 2 ? `3 × ${n} + 1` : `${n} ÷ 2`) + ` = ${next}`;
  const readout = next === residue ? calculation : calculation + ` ≡ ${residue} (mod ${modulus})`;
  document.querySelector("#wheel-value").textContent = readout;
  wheel.setAttribute("aria-label", "Change modulus randomly. Currently modulo " + modulus);
}
new ResizeObserver(drawWheel).observe(wheel);

function animate(time) {
  const elapsed = previousTime ? Math.min(time - previousTime, 100) : 0;
  previousTime = time;
  if (running && !document.hidden && wheel.getClientRects().length) {
    progress += elapsed / 1100;
    if (progress >= 1) {
      progress %= 1;
      wheelSeed.value = (Number(wheelSeed.value) + 1) % modulus;
    }
    drawWheel();
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
