import {prefixFamily,schedules} from "./parity-family.mjs";

// Exact solutions of a*qA+b=c*qB+d under the SAME forcing schedule.
// Endpoint coefficients are powers of 3, so one divides the other.
const ceilDiv=(n,d)=>n/d+(n%d>0n?1n:0n); // d>0
const floorDiv=(n,d)=>n/d-(n%d<0n?1n:0n); // d>0

// Restrict an affine integer difference D(t)>0 to t>=0.
function strictRank(slope,offset){
  if(slope===0n)return offset>0n?{lo:0n,hi:null}:null;
  if(slope>0n){
    const lo=ceilDiv(1n-offset,slope);
    return {lo:lo>0n?lo:0n,hi:null};
  }
  const hi=floorDiv(offset-1n,-slope);
  return hi<0n?null:{lo:0n,hi};
}

// A and B may have different finite clocks and launch phases.
// Return ALL matching pairs whose complete finite traces are strictly positive,
// parameterized by an integer t>=0. Not a global capture or formal proof claim.
export function affineMerger(bitsA,phaseA,bitsB,phaseB,word=schedules.classical){
  const A=prefixFamily(bitsA,word,phaseA),B=prefixFamily(bitsB,word,phaseB);
  if(A.p!==B.p)return {kind:"phase-mismatch",A,B};
  const g=A.a<B.a?A.a:B.a,d=B.b-A.b;
  if(d%g!==0n)return {kind:"disjoint",A,B,g};
  const u=A.a/g,v=B.a/g;
  let qA=u===1n?d/g:0n,qB=u===1n?0n:-d/g;
  // Every solution is (qA+v*t,qB+u*t), t in Z. Every state
  // coefficient is positive, so simultaneous positivity is one lower bound.
  let lower=null;
  for(const [family,q,step] of [[A,qA,v],[B,qB,u]]){
    for(const {A:a,B:b} of family.states){
      const bound=ceilDiv(1n-(a*q+b),a*step);
      if(lower===null||bound>lower)lower=bound;
    }
  }
  qA+=v*lower;qB+=u*lower;
  const lift=(family,q,step)=>family.states.map(s=>({
    tick:s.tick,phase:s.phase,slope:s.A*step,offset:s.A*q+s.B
  }));
  const traceA=lift(A,qA,v),traceB=lift(B,qB,u);
  const startA=traceA[0],startB=traceB[0],end=traceA.at(-1);
  const endB=traceB.at(-1);
  if(end.phase!==endB.phase||end.slope!==endB.slope||end.offset!==endB.offset)
    throw new Error("Internal affine merger mismatch.");
  const rank=strictRank(startA.slope-startB.slope,startA.offset-startB.offset);
  return {kind:"merger",A,B,g,parameters:{a:{offset:qA,slope:v},b:{offset:qB,slope:u}},
    traceA,traceB,startA,startB,end,rank};
}
