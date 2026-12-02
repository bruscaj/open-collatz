import {parseSeed, traceOrbit} from "./orbit-math.mjs";

export function parseSeeds(text) {
  const raw = String(text).trim();
  if (raw.length > 200) throw new RangeError("Enter two to eight distinct positive seeds (up to 18 digits each).");
  const tokens = raw.split(/[,\s]+/);
  if (tokens.length < 2 || tokens.length > 8) throw new RangeError("Enter two to eight distinct positive seeds.");
  const seeds = tokens.map(parseSeed);
  if (new Set(seeds).size !== seeds.length) throw new RangeError("Starting values must be distinct.");
  return seeds;
}

// Select the witness with the earliest completed observation, then smallest
// sum of launch clocks, then A's clock. Use only the actual bounded traces.
export function sharedTail(a,b) {
  const seen = new Map();
  a.forEach((n,i) => { if (!seen.has(n)) seen.set(n,i); });
  let best = null;
  b.forEach((n,j) => {
    const i = seen.get(n);
    if (i === undefined) return;
    if (!best || Math.max(i,j) < Math.max(best.i,best.j) ||
        (Math.max(i,j) === Math.max(best.i,best.j) &&
         (i+j < best.i+best.j || (i+j === best.i+best.j && i < best.i)))) {
      best = {i,j,value:n,sharedSteps:Math.min(a.length-1-i,b.length-1-j)};
    }
  });
  return best;
}

export function compareSeeds(text, shortcut=false, limit=1000) {
  const traces = parseSeeds(text).map(seed => ({seed,...traceOrbit(seed,shortcut,limit)}));
  const pairs = [];
  for (let a=0; a<traces.length; a++) for (let b=a+1; b<traces.length; b++) {
    pairs.push({a,b,meeting:sharedTail(traces[a].values,traces[b].values)});
  }
  return {traces,pairs,shortcut,limit};
}

// Keep the local graph proportional to a fixed number of updates, not the full tail.
export function localMerger(a,b,meeting,radius=3) {
  if(!meeting)return null;
  if(!Number.isInteger(radius)||radius<0||radius>6)throw new RangeError("Invalid graph radius.");
  const {i,j,sharedSteps}=meeting;
  const incoming=(values,clock)=>Array.from({length:Math.min(radius,clock)},(_,k)=>{
    const relative=k-Math.min(radius,clock); return {relative,value:values[clock+relative]};
  });
  return {a:incoming(a.values,i),b:incoming(b.values,j),
    shared:Array.from({length:Math.min(radius,sharedSteps)+1},(_,relative)=>({relative,value:a.values[i+relative]}))};
}

export function pairCSV(a,b,meeting,shortcut=false,limit=1000) {
  const oa=meeting?.i ?? 0, ob=meeting?.j ?? 0;
  const start=-Math.max(oa,ob), end=Math.max(a.values.length-1-oa,b.values.length-1-ob);
  const rows=["relative_tick,a_tick,a_height,b_tick,b_height,map,maximum_ticks,seed_a,seed_b,clock_origin"];
  for (let t=start;t<=end;t++) {
    const i=t+oa,j=t+ob,va=a.values[i],vb=b.values[j];
    rows.push([t,va===undefined?"":i,va===undefined?"":String(va),
      vb===undefined?"":j,vb===undefined?"":String(vb),shortcut?"shortcut":"ordinary",limit,a.seed,b.seed,meeting?"meeting":"launch"].join(","));
  }
  return rows.join("\n");
}
