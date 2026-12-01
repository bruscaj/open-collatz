import {compareSeeds,pairCSV} from "./orbit-intersections.mjs";

const $=id=>document.getElementById(id);
const input=$("intersect-seeds"), map=$("intersect-map"), limit=$("intersect-limit");
const status=$("intersect-status"), results=$("intersect-results");
let comparison=null, selected=0;
function cell(tag,value) {
  const node=document.createElement(tag); node.textContent=String(value); return node;
}
function row(parent,values) {
  const tr=document.createElement("tr"); values.forEach(v=>tr.append(cell("td",v))); parent.append(tr); return tr;
}
function render() {
  try {
    comparison=compareSeeds(input.value,map.value==="shortcut",Number(limit.value));
  } catch (e) {
    comparison=null; results.hidden=true; status.textContent=e instanceof RangeError?e.message:"Unable to compare seeds.";
    input.setAttribute("aria-invalid","true"); return;
  }
  input.removeAttribute("aria-invalid");
  const {traces,pairs,shortcut,limit:steps}=comparison;
  status.textContent="Exact "+(shortcut?"shortcut":"ordinary")+" updates; at most "+steps+" per seed, stopping at first 1.";
  const stats=$("intersect-stats"), pairsBody=$("intersect-pairs");
  stats.replaceChildren(); pairsBody.replaceChildren();
  for (const t of traces) row(stats,[t.seed,t.steps,t.peak,t.firstDescent??"—",t.reachedOne?"Reached 1":"Limit"]);
  for (const [k,p] of pairs.entries()) {
    const a=traces[p.a], b=traces[p.b], m=p.meeting;
    const tr=row(pairsBody,[a.seed+" / "+b.seed,m?m.value:"Not observed",m?m.i+" / "+m.j:"—",m?m.sharedSteps:"—"]);
    const td=document.createElement("td"), button=cell("button","Inspect");
    button.type="button";button.className="button";button.setAttribute("aria-label","Inspect seeds "+a.seed+" and "+b.seed);
    button.dataset.pair=String(k);button.addEventListener("click",()=>select(k));td.append(button);tr.append(td);
  }
  results.hidden=false; select(0);
}
function select(k) {
  selected=k;
  const {traces,pairs}=comparison,p=pairs[k],a=traces[p.a],b=traces[p.b],m=p.meeting;
  for (const button of results.querySelectorAll("[data-pair]")) button.setAttribute("aria-pressed",String(Number(button.dataset.pair)===k));
  $("intersect-pair-title").textContent="Seeds "+a.seed+" and "+b.seed;
  $("intersect-summary").textContent=m?
    "Shared value "+m.value+" at launch ticks "+m.i+" and "+m.j+". "+m.sharedSteps+" further updates observed in both traces."+
      (m.value===1n?" Only the terminal value 1 is shared in these traces.":" Determinism gives a common future from this state."):
    "No common value observed in these bounded traces; a later common future is not ruled out.";
  const figure=$("intersect-figure"), slider=$("intersect-clock");
  figure.hidden=!m;
  if(m) {
    slider.min=String(-Math.max(m.i,m.j));slider.max=String(m.sharedSteps);slider.value="0";
    const x=t=>75+(t+Math.max(m.i,m.j))*500/Math.max(1,Math.max(m.i,m.j)+m.sharedSteps);
    const join=x(0), end=x(m.sharedSteps);
    $("intersect-a-line").setAttribute("d","M"+x(-m.i)+" 25 H"+join+" V60");
    $("intersect-b-line").setAttribute("d","M"+x(-m.j)+" 95 H"+join+" V60");
    $("intersect-shared-line").setAttribute("d","M"+join+" 60 H"+end);
    $("intersect-join").setAttribute("cx",join);
    $("intersect-zero").setAttribute("x",join);
    $("intersect-chart").setAttribute("aria-label","Clock-aligned shared-tail diagram. A takes "+m.i+" ticks, B "+m.j+" ticks to reach "+m.value+"; "+m.sharedSteps+" further shared ticks observed.");
    inspect();
  }
  $("intersect-export").value=pairCSV(a,b,m);
  $("intersect-export-caption").textContent=m?"CSV aligned at the meeting (relative tick zero). Empty fields mean outside a computed trace.":"No observed meeting: CSV uses the original launch clocks.";
}
function inspect() {
  const {traces,pairs}=comparison,p=pairs[selected],m=p.meeting;
  if(!m)return;
  const t=Number($("intersect-clock").value),a=traces[p.a],b=traces[p.b],i=t+m.i,j=t+m.j;
  const va=a.values[i],vb=b.values[j];
  $("intersect-state").textContent="Relative tick "+t+" · A: "+(va===undefined?"outside trace":"tick "+i+", height "+va)+
    " · B: "+(vb===undefined?"outside trace":"tick "+j+", height "+vb);
  const x=75+(t+Math.max(m.i,m.j))*500/Math.max(1,Math.max(m.i,m.j)+m.sharedSteps);
  $("intersect-cursor").setAttribute("x1",x);$("intersect-cursor").setAttribute("x2",x);
}
for(const c of [input,map,limit]) {
  c.disabled=false;c.addEventListener("input",()=>{comparison=null;results.hidden=true;status.textContent="Inputs changed. Compare to recompute.";input.removeAttribute("aria-invalid");});
}
input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();render();}});
$("intersect-compute").disabled=false;$("intersect-compute").addEventListener("click",render);
for(const button of document.querySelectorAll("[data-seed-set]")) {
  button.disabled=false;button.addEventListener("click",()=>{input.value=button.dataset.seedSet;render();});
}
$("intersect-clock").addEventListener("input",inspect);
render();
