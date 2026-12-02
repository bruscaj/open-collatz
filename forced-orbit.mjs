// Exact finite trajectories for the signed, seven-phase shortcut map.
import {parseSeed} from "./orbit-math.mjs";

export const impulses = Object.freeze([0n, 0n, 1n, -1n, 0n, 1n, -1n]);

export function forcedTrace(seed, phase, steps) {
  if (typeof seed !== "bigint" || seed <= 0n ||
      !Number.isInteger(phase) || phase < 0 || phase >= impulses.length ||
      !Number.isInteger(steps) || steps < 1 || steps > 280) {
    throw new RangeError("Invalid starting phase or step count.");
  }
  const states = [{height: seed, phase}];
  for (let tick = 0; tick < steps; tick++) {
    const {height, phase: p} = states[tick];
    const shortcut = height % 2n === 0n ? height / 2n : (3n * height + 1n) / 2n;
    states.push({height: shortcut + impulses[p], phase: (p + 1) % impulses.length});
  }
  return states;
}

function key(state) { return state.phase + ":" + state.height; }

// Minimize the larger of the two clocks, then their sum, then A's clock.
// First occurrence of each state suffices, even when either trace cycles.
export function firstMeeting(a, b) {
  const seen = new Map();
  a.forEach((state, i) => { if (!seen.has(key(state))) seen.set(key(state), i); });
  let best = null;
  b.forEach((state, j) => {
    const i = seen.get(key(state));
    if (i === undefined) return;
    const horizon = Math.max(i, j), total = i + j;
    if (best === null || horizon < Math.max(best.i, best.j) ||
        (horizon === Math.max(best.i, best.j) &&
         (total < best.i + best.j || (total === best.i + best.j && i < best.i)))) {
      best = {i, j, height: state.height, phase: state.phase};
    }
  });
  return best;
}

export function compareForced(a, b, phaseA, phaseB, steps) {
  const traceA = forcedTrace(parseSeed(a), phaseA, steps);
  const traceB = forcedTrace(parseSeed(b), phaseB, steps);
  return {a: traceA, b: traceB, meeting: firstMeeting(traceA, traceB), steps};
}

// Chart coordinates only: no approximate number is used to determine a meeting.
export function plotHeight(n, scale) {
  const value = Number(n);
  return scale === "log" ? Math.sign(value) * Math.log10(1 + Math.abs(value)) : value;
}
