import {compareSeeds,pairCSV,localMerger} from "./orbit-intersections.mjs";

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
    drawLocalGraph(a,b,m);
    inspect();
  }
  $("intersect-export").value=pairCSV(a,b,m,comparison.shortcut,comparison.limit);
  $("intersect-export-caption").textContent=m?"CSV includes seeds, map and maximum ticks, aligned at the meeting (relative tick zero). Empty fields mean outside a computed trace.":"No observed meeting: CSV includes seeds, map and maximum ticks; uses the original launch clocks.";
}
function drawLocalGraph(a,b,m) {
  const group=$("intersect-graph"), ns="http://www.w3.org/2000/svg", local=localMerger(a,b,m);
  group.replaceChildren();
  const add=(tag,attrs,text,parent=group)=>{
    const node=document.createElementNS(ns,tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
    if(text!==undefined)node.textContent=text;
    parent.append(node);return node;
  };
  const x=t=>80+(t+3)*100;
  const ink="#202328", green="#315b36", blue="#334f91";
  for(const [label,y] of [["A",40],["B",116],["Both",78]])add("text",{x:5,y:y+4,fill:ink,"font-size":12},label);
  function connect(from,to,color){
    const dx=to.x-from.x,dy=to.y-from.y;
    const distance=Math.hypot(dx,dy),ux=dx/distance,uy=dy/distance;
    add("line",{x1:from.x+ux*34,y1:from.y+uy*17,x2:to.x-ux*38,y2:to.y-uy*19,
      stroke:color,"stroke-width":1.6,"marker-end":"url(#intersect-arrow)"});
  }
  const lane=(items,y)=>items.map(n=>({...n,x:x(n.relative),y}));
  const aa=lane(local.a,40),bb=lane(local.b,116),tail=lane(local.shared,78);
  for(const [nodes,color] of [[aa,green],[bb,blue]]){
    for(let k=1;k<nodes.length;k++)connect(nodes[k-1],nodes[k],color);
    if(nodes.length)connect(nodes.at(-1),tail[0],color);
  }
  for(let k=1;k<tail.length;k++)connect(tail[k-1],tail[k],ink);
  for(const [nodes,color] of [[aa,green],[bb,blue],[tail,ink]])for(const n of nodes){
    const exact=String(n.value),short=exact.length>9?exact.slice(0,7)+"…":exact;
    const g=add("g",{"data-relative":n.relative});
    add("title",{},"Relative tick "+n.relative+": "+exact,g);
    add("rect",{x:n.x-34,y:n.y-15,width:68,height:30,rx:2,fill:n.relative===0?"#e8eaf1":"#fafafa",stroke:color,"stroke-width":n.relative===0?2:1},undefined,g);
    add("text",{x:n.x,y:n.y+4,"text-anchor":"middle",fill:color,"font-size":12,"font-family":"monospace"},short,g);
  }
  for(let t=-3;t<=3;t++)add("text",{x:x(t),y:163,"text-anchor":"middle",fill:ink,"font-size":11},t===0?"0 · meeting":String(t));
  $("intersect-chart").setAttribute("aria-label","Directed local merger graph. A reaches "+m.value+" at tick "+m.i+
    "; B at tick "+m.j+". Three preceding or following updates where available. Exact values in the clock inspector.");
}

function inspect() {
  const {traces,pairs}=comparison,p=pairs[selected],m=p.meeting;
  if(!m)return;
  const t=Number($("intersect-clock").value),a=traces[p.a],b=traces[p.b],i=t+m.i,j=t+m.j;
  const va=a.values[i],vb=b.values[j];
  $("intersect-state").textContent="Relative tick "+t+" · A: "+(va===undefined?"outside trace":"tick "+i+", height "+va)+
    " · B: "+(vb===undefined?"outside trace":"tick "+j+", height "+vb);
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
