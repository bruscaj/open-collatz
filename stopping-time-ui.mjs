import {stoppingCounts, percent} from './stopping-time.mjs';
const form = document.getElementById('stopping-controls');
const horizon = document.getElementById('stopping-horizon');
const status = document.getElementById('stopping-status');
const result = document.getElementById('stopping-result');
const summary = document.getElementById('stopping-summary');
const body = document.getElementById('stopping-rows');
const chart = document.getElementById('stopping-chart');
const svgNS = 'http://www.w3.org/2000/svg';
function draw(rows) {
  chart.replaceChildren();
  function add(tag, attrs, label) {
    const element = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    if (label !== undefined) element.textContent = label;
    chart.append(element);
  }
  const log = (r, key) => Math.log10(Number(r[key]) / Number(r.denominator));
  const bottom = Math.min(-1, Math.floor(Math.min(...rows.map(r => log(r, 'survivors')))));
  const x = k => 48 + (k - 1) * 298 / Math.max(1, rows.length - 1);
  const y = value => 12 + 150 * value / bottom;
  for (let exponent = 0; exponent >= bottom; exponent--) {
    if (bottom < -5 && exponent !== bottom && exponent % 2 !== 0) continue;
    const height = y(exponent);
    add('line', {x1:48, y1:height, x2:346, y2:height, stroke:'currentColor', opacity:'.16'});
    add('text', {x:43, y:height+4, 'text-anchor':'end', fill:'currentColor', 'font-size':10}, exponent === 0 ? '1' : `1e${exponent}`);
  }
  for (const k of [...new Set([1, Math.ceil(rows.length / 2), rows.length])]) {
    add('text', {x:x(k), y:178, 'text-anchor':'middle', fill:'currentColor', 'font-size':10}, String(k));
  }
  add('text', {x:197, y:195, 'text-anchor':'middle', fill:'currentColor', 'font-size':10}, 'Shortcut ticks');
  for (const [key, color, dash] of [['endpoint','#a55214','5 3'],['survivors','#165d9c','none']]) {
    const points = rows.map(r => `${x(r.k)},${y(log(r, key))}`).join(' ');
    add('polyline', {points, fill:'none', stroke:color, 'stroke-width':2.5, 'stroke-dasharray':dash});
    const last = rows.at(-1);
    add('circle', {cx:x(last.k), cy:y(log(last, key)), r:3, fill:color});
  }
}
function render() {
  result.hidden = true;
  const raw = horizon.value.trim();
  if (!/^\d{1,3}$/.test(raw) || Number(raw) < 1 || Number(raw) > 256) {
    horizon.setAttribute('aria-invalid', 'true');
    status.textContent = 'Enter a whole number from 1 to 256.';
    return;
  }
  horizon.removeAttribute('aria-invalid');
  const rows = stoppingCounts(Number(raw));
  const last = rows.at(-1);
  summary.replaceChildren();
  for (const [label, count] of [['Never crossed below one', last.survivors], ['Crossed earlier, recovered by the endpoint', last.recovered], ['Below one at the endpoint', last.denominator - last.endpoint]]) {
    const item = document.createElement('li');
    item.textContent = `${label}: ${count} / ${last.denominator} (${percent(count, last.denominator)})`;
    summary.append(item);
  }
  draw(rows);
  body.replaceChildren();
  for (const row of rows) {
    const tr = document.createElement('tr');
    for (const value of [row.k, row.denominator, row.survivors, row.endpoint, row.recovered, row.firstCrossing]) {
      const cell = document.createElement('td'); cell.textContent = String(value); tr.append(cell);
    }
    body.append(tr);
  }
  result.hidden = false;
  status.textContent = `Exact counts through ${last.k} shortcut ticks. Percentages are rounded.`;
}
form.addEventListener('submit', event => { event.preventDefault(); render(); });
horizon.addEventListener('input', () => { result.hidden = true; horizon.removeAttribute('aria-invalid'); status.textContent = 'Input changed. Calculate to update the counts.'; });
form.hidden = false;
render();
