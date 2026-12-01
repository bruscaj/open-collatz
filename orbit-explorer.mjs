import {compareOrbits, tracePoints} from "./orbit-math.mjs";

const seedInput = document.querySelector("#explore-seed");
const compute = document.querySelector("#explore-compute");
const status = document.querySelector("#explore-status");
const chart = document.querySelector("#explore-chart");
const figure = document.querySelector("#explore-figure");
const results = document.querySelector("#explore-results");
const traces = document.querySelector("#explore-traces");

function showTrace(kind, trace, seed) {
  const text = (field, value) => {
    document.querySelector("#explore-" + kind + "-" + field).textContent = value;
  };
  text("steps", String(trace.steps));
  text("peak", trace.peak.toString());
  text("descent", trace.firstDescent === null ? (seed === 1n ? "Not applicable" : "Not observed") : String(trace.firstDescent));
  text("end", trace.reachedOne ? "Reached 1" : "Step limit reached");
  text("trace", trace.values.join(" → "));
}

function update() {
  let comparison;
  try {
    comparison = compareOrbits(seedInput.value);
  } catch (error) {
    status.textContent = error instanceof RangeError ? error.message : "Unable to compute this example.";
    seedInput.setAttribute("aria-invalid", "true");
    results.hidden = true;
    return;
  }
  seedInput.removeAttribute("aria-invalid");
  const {seed, ordinary, shortcut} = comparison;
  const maxSteps = Math.max(ordinary.steps, shortcut.steps);
  const maxPeak = ordinary.peak > shortcut.peak ? ordinary.peak : shortcut.peak;
  showTrace("ordinary", ordinary, seed);
  showTrace("shortcut", shortcut, seed);
  document.querySelector("#explore-ordinary-line").setAttribute("points", tracePoints(ordinary.values, maxSteps, maxPeak));
  document.querySelector("#explore-shortcut-line").setAttribute("points", tracePoints(shortcut.values, maxSteps, maxPeak));
  document.querySelector("#explore-chart-max").textContent = maxPeak.toString();
  document.querySelector("#explore-chart-steps").textContent = String(maxSteps);
  chart.setAttribute("aria-label", "Ordinary and shortcut orbit heights, starting at " + seed + ". Each line uses its own iteration clock; shared maximum height " + maxPeak + ".");
  chart.hidden = maxSteps === 0;
  figure.hidden = maxSteps === 0;
  traces.hidden = false;
  results.hidden = false;
  status.textContent = "Starting value " + seed + ". Exact integer steps; each map stops at its first visit to 1 or at 1,000 updates.";
}

compute.addEventListener("click", update);
seedInput.addEventListener("input", () => {
  // Never show old statistics beside a newly edited seed.
  results.hidden = true;
  seedInput.removeAttribute("aria-invalid");
  status.textContent = "Choose Compare orbits to compute this input (positive integer, up to 18 digits).";
});
seedInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    update();
  }
});
for (const preset of document.querySelectorAll("[data-explore-seed]")) {
  preset.addEventListener("click", () => {
    seedInput.value = preset.dataset.exploreSeed;
    update();
  });
  preset.disabled = false;
}
seedInput.disabled = false;
compute.disabled = false;
update();
