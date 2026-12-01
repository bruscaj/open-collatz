// Exact bounded arithmetic for the public educational explorer.
export function parseSeed(text) {
  const value = String(text).trim();
  if (!/^[0-9]{1,18}$/.test(value) || BigInt(value) === 0n) {
    throw new RangeError("Enter a positive integer with at most 18 digits.");
  }
  return BigInt(value);
}

export function traceOrbit(seed, shortcut, limit = 1000) {
  if (typeof seed !== "bigint" || seed <= 0n || !Number.isInteger(limit) || limit < 0 || limit > 1000) {
    throw new RangeError("Invalid seed or iteration limit.");
  }
  const values = [seed];
  let peak = seed, firstDescent = null, n = seed;
  while (n !== 1n && values.length - 1 < limit) {
    n = n % 2n === 0n ? n / 2n : shortcut ? (3n * n + 1n) / 2n : 3n * n + 1n;
    values.push(n);
    if (n > peak) peak = n;
    if (firstDescent === null && n < seed) firstDescent = values.length - 1;
  }
  return {values, peak, firstDescent, steps: values.length - 1, reachedOne: n === 1n};
}

export function compareOrbits(text, limit = 1000) {
  const seed = parseSeed(text);
  return {seed, ordinary: traceOrbit(seed, false, limit), shortcut: traceOrbit(seed, true, limit)};
}

export function tracePoints(values, sharedSteps, sharedPeak) {
  const steps = Math.max(1, sharedSteps);
  return values.map((n, i) => {
    const x = 24 + i * 552 / steps;
    // Scale via integer arithmetic before conversion, even for very large peaks.
    const y = 164 - Number((n * 100000n) / sharedPeak) * 144 / 100000;
    return x.toFixed(2) + "," + y.toFixed(2);
  }).join(" ");
}
