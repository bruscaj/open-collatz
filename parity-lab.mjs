import {schedules,MAX_DEPTH,prefixFamily,residueFamily,affine} from "./parity-family.mjs";
import {finiteDescent,describeDescent,buildAtlas} from "./parity-atlas.mjs";
import {affineMerger} from "./affine-merger.mjs";
const $=id=>document.getElementById(id);
const mode=$("parity-mode"),map=$("parity-model"),phase=$("parity-phase"),bits=$("parity-prefix"),depth=$("parity-depth"),residue=$("parity-residue");
const status=$("parity-lab-status"),results=$("parity-lab-results");
let current=null;
const mergerBits=$("merger-prefix"),mergerPhase=$("merger-phase"),mergerStatus=$("merger-status"),mergerResult=$("merger-result");
function dirtyMerger(){
  mergerResult.hidden=true;mergerStatus.textContent="Family B changed. Compare families to recompute.";
  mergerBits.removeAttribute("aria-invalid");
}
function renderMerger(){
  if(!current)return;
  mergerResult.hidden=true;mergerBits.removeAttribute("aria-invalid");
  let m;
  try{
    m=affineMerger(current.bits,current.phase,mergerBits.value.trim(),Number(mergerPhase.value),schedules[map.value]);
  }catch(e){
    mergerStatus.textContent=e instanceof RangeError?e.message:"Unable to compare the families.";
    if(e instanceof RangeError)mergerBits.setAttribute("aria-invalid","true");
    return;
  }
  if(m.kind==="phase-mismatch"){
    mergerStatus.textContent="The specified endpoints have different phases ("+m.A.p+" and "+m.B.p+"). No common phased endpoint at these clocks.";return;
  }
  if(m.kind==="disjoint"){
    mergerStatus.textContent="No shared endpoint height at these clocks: the endpoint constant difference is not divisible by "+m.g+".";return;
  }
  const formula=z=>affine(z.slope,z.offset).replace("q","t");
  mergerStatus.textContent="Exact common phased endpoint for every integer t ≥ 0; both finite traces are strictly positive.";
  $("merger-start-a").textContent=formula(m.startA)+" · phase "+m.startA.phase;
  $("merger-start-b").textContent=formula(m.startB)+" · phase "+m.startB.phase;
  $("merger-end").textContent=formula(m.end)+" · phase "+m.end.phase+" · clocks "+m.A.bits.length+" / "+m.B.bits.length;
  const rank=m.rank;
  $("merger-rank").textContent=!rank?"Never":rank.hi===null?(rank.lo===0n?"Every t ≥ 0":"Exactly t ≥ "+rank.lo):
    "Exactly "+rank.lo+" ≤ t ≤ "+rank.hi;
  const rows=$("merger-traces");rows.replaceChildren();
  for(const [name,trace] of [["A",m.traceA],["B",m.traceB]])for(const state of trace){
    const tr=document.createElement("tr");
    for(const [i,value] of [name,state.tick,state.phase,formula(state)].entries()){
      const td=document.createElement(i===0?"th":"td");if(i===0)td.scope="row";td.textContent=String(value);tr.append(td);
    }
    rows.append(tr);
  }
  mergerResult.hidden=false;
}
for(const control of [mergerBits,mergerPhase]){control.disabled=false;control.addEventListener("input",dirtyMerger);}
mergerBits.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();renderMerger();}});
$("merger-compute").disabled=false;$("merger-compute").addEventListener("click",renderMerger);
function updateMode(){
  $("parity-word-input").hidden=mode.value!=="word";
  $("parity-residue-input").hidden=mode.value!=="residue";
}
function updatePhase(){
  phase.replaceChildren(...schedules[map.value].map((_,i)=>new Option(String(i),String(i))));
  const oldB=mergerPhase.value;
  mergerPhase.replaceChildren(...schedules[map.value].map((_,i)=>new Option(String(i),String(i))));
  if(Number(oldB)<schedules[map.value].length)mergerPhase.value=oldB;
}
function dirty(){
  current=null;results.hidden=true;status.textContent="Inputs changed. Resolve family to recompute.";
  for(const input of [bits,depth,residue])input.removeAttribute("aria-invalid");
}
function render(){
  const word=schedules[map.value], p=Number(phase.value);
  try{
    if(mode.value==="word"){
      current=prefixFamily(bits.value.trim(),word,p);
    }else{
      if(!/^\d{1,2}$/.test(depth.value)||!/^\d{1,8}$/.test(residue.value))
        throw new RangeError("Enter an integer depth 0–24 and a nonnegative canonical residue.");
      current=residueFamily(Number(depth.value),BigInt(residue.value),word,p);
    }
  }catch(e){
    current=null;results.hidden=true;status.textContent=e instanceof RangeError?e.message:"Unable to resolve the family.";
    if(mode.value==="word")bits.setAttribute("aria-invalid","true");
    else {depth.setAttribute("aria-invalid","true");residue.setAttribute("aria-invalid","true");}
    return;
  }
  for(const input of [bits,depth,residue])input.removeAttribute("aria-invalid");
  const c=current;
  bits.value=c.bits;depth.value=String(c.bits.length);residue.value=String(c.residue);
  status.textContent="Resolved "+c.bits.length+" input parities exactly under word ("+word.join(", ")+"), launch phase "+p+".";
  $("parity-result-word").textContent=c.bits||"(empty)";
  $("parity-result-class").textContent="n = "+affine(c.modulus,c.residue);
  $("parity-result-image").textContent="n′ = "+affine(c.a,c.b);
  $("parity-result-delta").textContent=affine(c.deltaA,c.deltaB);
  $("parity-result-slope").textContent=c.a+" / "+c.modulus+" · "+(c.a<c.modulus?"below one":c.a>c.modulus?"above one":"equal to one");
  const states=$("parity-state-rows"), lifts=$("parity-lift-rows");
  states.replaceChildren();lifts.replaceChildren();
  function add(parent,values){
    const tr=document.createElement("tr");values.forEach((v,i)=>{
      const td=document.createElement(i===0?"th":"td");if(i===0)td.scope="row";td.textContent=String(v);tr.append(td);
    });parent.append(tr);
  }
  for(const s of c.states)add(states,[s.tick,affine(s.A,s.B),s.phase,c.bits[s.tick]??"—"]);
  for(const l of c.lifts)add(lifts,[l.bits||"∅",l.modulus,l.residue,affine(l.a,l.b)]);
  for(const bit of [0,1]){
    const button=$("parity-append-"+bit), caption=$("parity-child-"+bit);
    button.disabled=c.bits.length===MAX_DEPTH;
    if(button.disabled){caption.textContent="Depth limit reached.";continue;}
    const child=prefixFamily(c.bits+bit,word,p);
    caption.textContent="n = "+affine(child.modulus,child.residue)+" → "+affine(child.a,child.b);
  }
  $("parity-back").disabled=c.bits.length===0;
  $("parity-descent-exact").textContent=describeDescent(finiteDescent(c));
  $("parity-tree-parent").textContent=(c.bits||"∅")+" : "+affine(c.modulus,c.residue)+" → "+affine(c.a,c.b);
  results.hidden=false;
  renderAtlas();
  renderMerger();
}
for(const element of [mode,map,phase,bits,depth,residue])element.disabled=false;
mode.addEventListener("change",()=>{updateMode();dirty();});
map.addEventListener("change",()=>{updatePhase();dirty();});
phase.addEventListener("change",dirty);
for(const input of [bits,depth,residue]){
  input.addEventListener("input",dirty);
  input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();render();}});
}
$("parity-resolve").disabled=false;$("parity-resolve").addEventListener("click",render);
function choose(prefix){mode.value="word";updateMode();bits.value=prefix;render();}
for(const bit of [0,1])$("parity-append-"+bit).addEventListener("click",()=>{if(current&&current.bits.length<MAX_DEPTH)choose(current.bits+bit);});
$("parity-back").addEventListener("click",()=>{if(current&&current.bits.length)choose(current.bits.slice(0,-1));});
const atlasGrid=$("atlas-grid"),atlasDepth=$("atlas-depth"),atlasOrder=$("atlas-order"),atlasMetric=$("atlas-metric");
let atlasCache=null;
function renderAtlas(focusResidue=null){
  if(!current)return;
  const k=Number(atlasDepth.value),model=map.value,p=Number(phase.value),metric=atlasMetric.value;
  const key=[k,model,p].join(":");
  if(atlasCache?.key!==key)atlasCache={key,items:buildAtlas(k,schedules[model],p)};
  const items=[...atlasCache.items];
  if(atlasOrder.value==="word")items.sort((a,b)=>a.family.bits.localeCompare(b.family.bits));
  const categories=metric==="descent"?[["all","All descend"],["some","Some descend"],["none","None descend"]]:
    [["below","Slope < 1"],["equal","Slope = 1"],["above","Slope > 1"]];
  const counts=Object.fromEntries(categories.map(([name])=>[name,0]));
  const legend=$("atlas-legend");legend.replaceChildren();
  for(const [key,label] of categories){
    const span=document.createElement("span");span.className="atlas-key atlas-"+key;span.textContent=label;legend.append(span);
  }
  atlasGrid.replaceChildren();
  for(const item of items){
    const c=item.family,kind=metric==="descent"?item.descent.kind:item.slope;
    counts[kind]++;
    const button=document.createElement("button"),label=categories.find(([id])=>id===kind)[1];
    button.type="button";button.className="atlas-tile atlas-"+kind;button.dataset.residue=String(c.residue);button.dataset.word=c.bits;
    button.textContent=String(c.residue);
    button.setAttribute("aria-label","Residue "+c.residue+", parity "+c.bits+", "+label);
    button.title="r="+c.residue+" · "+c.bits+" · "+affine(c.a,c.b)+" · "+label;
    if(c.bits.startsWith(current.bits)||current.bits.startsWith(c.bits))button.classList.add("atlas-related");
    if(c.bits===current.bits)button.setAttribute("aria-pressed","true");
    else button.setAttribute("aria-pressed","false");
    button.tabIndex=-1;
    button.addEventListener("click",()=>{choose(c.bits);atlasGrid.querySelector('[data-residue="'+c.residue+'"]')?.focus();});
    atlasGrid.append(button);
  }
  const active=atlasGrid.querySelector('[data-residue="'+focusResidue+'"]')||
    atlasGrid.querySelector('[aria-pressed="true"]')||atlasGrid.querySelector(".atlas-related")||atlasGrid.firstElementChild;
  if(active)active.tabIndex=0;
  $("atlas-counts").textContent=categories.map(([name,label])=>label+": "+counts[name]).join(" · ")+" · "+items.length+" classes";
}
atlasGrid.addEventListener("keydown",event=>{
  const buttons=[...atlasGrid.querySelectorAll("button")],i=buttons.indexOf(event.target);
  if(i<0)return;
  const columns=getComputedStyle(atlasGrid).gridTemplateColumns.split(" ").length;
  const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[event.key];
  let j=event.key==="Home"?0:event.key==="End"?buttons.length-1:offset!==undefined?i+offset:null;
  if(j===null)return;event.preventDefault();j=Math.max(0,Math.min(buttons.length-1,j));
  buttons[i].tabIndex=-1;buttons[j].tabIndex=0;buttons[j].focus();
});
for(const control of [atlasDepth,atlasOrder,atlasMetric])control.addEventListener("change",()=>renderAtlas());
updatePhase();updateMode();render();
