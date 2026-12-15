// Finite classical shortcut parity words, not random independent orbit steps.
export function stoppingCounts(horizon) {
  if (!Number.isInteger(horizon) || horizon < 1 || horizon > 256) throw new RangeError('Choose a horizon from 1 to 256.');
  const rows = [];
  let live = [1n], all = [1n], denominator = 1n, previous = 1n;
  let threshold = 0, power = 1n;
  for (let k = 1; k <= horizon; k++) {
    denominator *= 2n;
    while (power < denominator) { power *= 3n; threshold++; }
    const next = Array(k + 1).fill(0n), binomial = Array(k + 1).fill(0n);
    let survivors = 0n, endpoint = 0n;
    for (let g = 0; g <= k; g++) {
      binomial[g] = (all[g] ?? 0n) + (all[g - 1] ?? 0n);
      if (g >= threshold) {
        next[g] = (live[g] ?? 0n) + (live[g - 1] ?? 0n);
        survivors += next[g]; endpoint += binomial[g];
      }
    }
    rows.push({k, denominator, survivors, endpoint, recovered: endpoint - survivors, firstCrossing: 2n * previous - survivors});
    live = next; all = binomial; previous = survivors;
  }
  return rows;
}

// Rounded rendering only; counts and classification use exact integers.
export function percent(count, denominator) {
  if (count === 0n) return '0%';
  const value = 100 * Number(count) / Number(denominator);
  return value >= 0.01 ? value.toFixed(4).replace(/\.?0+$/, '') + '%' : value.toExponential(4) + '%';
}
