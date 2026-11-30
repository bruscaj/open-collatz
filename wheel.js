"use strict";

const wheel = document.querySelector("#wheel");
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
  progress = 0;
  drawWheel();
}
wheel.addEventListener("click", changeModulus);
wheel.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); changeModulus(); }
});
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
  modulusLabel.textContent = modulus;
  wheel.setAttribute("aria-label", "Change modulus randomly. Currently modulo " + modulus);
}
new ResizeObserver(drawWheel).observe(wheel);

function animate(time) {
  const elapsed = previousTime ? Math.min(time - previousTime, 100) : 0;
  previousTime = time;
  if (running && !document.hidden && wheel.getClientRects().length) {
    progress += elapsed / 1500;
    if (progress >= 1) {
      progress %= 1;
      modulus = modulus >= 256 ? 16 : modulus + 1;
      drawWheel();
    }
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
