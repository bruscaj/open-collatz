import {residueFamily,schedules} from "./parity-family.mjs";

// Mathematical floor, including negative numerators. Denominator positive.
function floorDiv(n,d) {
  return n/d-(n%d<0n?1n:0n);
}

// Positive starts in the signed shortcut model are n=Mq+r, q>=qMin.
// Determine exactly which q have n_j<n_0 at some 1<=j<=k.
// Each linear inequality gives a lower or upper half-line (or all/none).
export function finiteDescent(family) {
  const {modulus:M,residue:r,states}=family;
  const qMin=r===0n?1n:0n;
  let lowEnd=null,highStart=null;
  const all=()=>({kind:"all",qMin,intervals:[{lo:qMin,hi:null}]});
  for(const {A,B} of states.slice(1)){
    const a=A-M,b=B-r;
    if(a===0n){if(b<0n)return all();continue;}
    if(a>0n){
      const end=floorDiv(-b-1n,a);
      if(end>=qMin&&(lowEnd===null||end>lowEnd))lowEnd=end;
    }else{
      const start=floorDiv(b,-a)+1n;
      if(start<=qMin)return all();
      if(highStart===null||start<highStart)highStart=start;
    }
  }
  if(lowEnd!==null&&highStart!==null&&lowEnd+1n>=highStart)return all();
  const intervals=[];
  if(lowEnd!==null)intervals.push({lo:qMin,hi:lowEnd});
  if(highStart!==null)intervals.push({lo:highStart,hi:null});
  return {kind:intervals.length?"some":"none",qMin,intervals};
}

export function describeDescent(d) {
  if(d.kind==="all")return "Every positive start (q ≥ "+d.qMin+") descends below its initial height within the prefix.";
  if(d.kind==="none")return "No positive start descends below its initial height within the prefix.";
  const ranges=d.intervals.map(({lo,hi})=>hi===null?"q ≥ "+lo:lo===hi?"q = "+lo:lo+" ≤ q ≤ "+hi);
  return "Exactly "+ranges.join(" or ")+" descend below the initial height within the prefix.";
}

// A complete finite atlas, not sampled seeds. Depth capped to keep the UI usable.
export function buildAtlas(k,word=schedules.classical,phase=0) {
  if(!Number.isInteger(k)||k<1||k>8)throw new RangeError("Atlas depth must be 1–8.");
  return Array.from({length:2**k},(_,r)=>{
    const family=residueFamily(k,BigInt(r),word,phase);
    return {family,descent:finiteDescent(family),
      slope:family.a<family.modulus?"below":family.a>family.modulus?"above":"equal"};
  });
}
