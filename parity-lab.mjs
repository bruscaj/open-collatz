import {schedules,MAX_DEPTH,prefixFamily,residueFamily,affine} from "./parity-family.mjs";
const $=id=>document.getElementById(id);
const mode=$("parity-mode"),map=$("parity-model"),phase=$("parity-phase"),bits=$("parity-prefix"),depth=$("parity-depth"),residue=$("parity-residue");
const status=$("parity-lab-status"),results=$("parity-lab-results");
let current=null;
function updateMode(){
  $("parity-word-input").hidden=mode.value!=="word";
  $("parity-residue-input").hidden=mode.value!=="residue";
}
function updatePhase(){
  phase.replaceChildren(...schedules[map.value].map((_,i)=>new Option(String(i),String(i))));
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
  results.hidden=false;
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
updatePhase();updateMode();render();
