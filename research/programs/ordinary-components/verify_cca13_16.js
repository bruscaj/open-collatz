"use strict";
// Exact finite scope controls. Run node verify_cca13_16.js
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)}, T=n=>n%2n===0n?n/2n:(3n*n+1n)/2n;
 const MAX=16384, cache=new Map([["1",0],["2",1]]);let completed=0,steps=0,dyadicIdentities=0,ternaryIdentities=0,phaseEquivariance=0;
 function phase(n){let x=BigInt(n),path=[];while(!cache.has(x.toString())){path.push(x.toString());x=T(x);steps++;if(path.length>100000)throw Error("completion cap");}let p=cache.get(x.toString());for(let i=path.length-1;i>=0;i--){p=1-p;cache.set(path[i],p)}return cache.get(BigInt(n).toString());}
 for(let n=1;n<=MAX;n++){phase(n);completed++;assert(phase(T(BigInt(n)))===1-phase(n),"phase equivariance");phaseEquivariance++;
   assert(phase(2*n)===1-phase(n),"dyadic");dyadicIdentities++;
   assert(phase(3*n+2)===1-phase(2*n+1),"ternary");ternaryIdentities++;
 }
 let dyadicTV=0,ternaryTV=0,harmonicTV=0,empirical=[];
 for(const N of [31,32,63,64,127,128,257,512,1023,2048,4096,8192,16384]){
  let K=Math.floor(N/2),p0=0,q0=0,bad=0;
  for(let n=1;n<=N;n++)p0+=Number(phase(n)===0);
  for(let n=1;n<=K;n++){q0+=Number(phase(n)===1);bad+=Number(phase(2*n-1)!==phase(2*n))}
  // exact TV of two-point natural probability; pair coupling bound plus unmatched endpoint
  assert(Math.abs(p0*K-q0*N)*2<=bad*N+2*K*(N%2),"natural dyadic coupling");dyadicTV++;
  let J=Math.floor((N-2)/3),s0=0,badCells=0;for(let n=1;n<=J;n++){s0+=Number(phase(n)===0);for(let d=0;d<3;d++)badCells+=Number(phase(3*n+d)!==phase(n))}
  // blocks [3,3J+2] vs [1,N], leftover N-3J endpoints; compare to p_{floor(N/3)}
  assert(Math.abs(p0*J-s0*N)<=badCells*J+(N-3*J)*J,"natural ternary block coupling");ternaryTV++;
  if(N<=128){
   const gcd=(a,b)=>{while(b!==0n){[a,b]=[b,a%b]}return a};
   let L=1n;for(let n=1n;n<=BigInt(N);n++)L=L/gcd(L,n)*n;
   let a=[0n,0n],b=[0n,0n],weightError=0n,mismatchError=0n;
   for(let n=1;n<=N;n++)a[phase(n)]+=L/BigInt(n);
   for(let n=1;n<=K;n++){b[1-phase(n)]+=L/BigInt(n);let w1=L/BigInt(2*n-1),w2=L/BigInt(2*n);weightError+=w1-w2;if(phase(2*n-1)!==phase(2*n))mismatchError+=2n*w2;}
   const abs=x=>x<0n?-x:x,halfDiff=(a[0]+a[1])-(b[0]+b[1]);
   assert(abs(a[0]-b[0])+abs(a[1]-b[1])<=weightError+mismatchError+(N%2?L/BigInt(N):0n),"harmonic pairing L1");
   assert(2n*abs(a[0]-a[1])<=weightError+mismatchError+(N%2?L/BigInt(N):0n)+halfDiff,"harmonic shift L1");
   harmonicTV++;
  }
  if(N===1023||N===16384)empirical.push({N,phase0:p0,phase1:N-p0,adjacentPairMismatches:bad});
 }
 // Exact line/cycle probability vectors (integer masses) and quotient projections.
 let vectorChecks=0,quotientChecks=0,sharpBlocks=0,jointChecks=0;
 let rng=129137;const rnd=m=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%m;};
 const lineVar=a=>{let v=a[0]+a[a.length-1];for(let i=1;i<a.length;i++)v+=Math.abs(a[i]-a[i-1]);return v/2;};
 const cycleVar=a=>a.reduce((s,v,i)=>s+Math.abs(v-a[(i+1)%a.length]),0)/2;
 const sum=a=>a.reduce((s,v)=>s+v,0);
 for(let k=0;k<400;k++){
  let lines=Array.from({length:1+rnd(8)},()=>Array.from({length:1+rnd(40)},()=>rnd(31)));
  assert(sum(lines.map(a=>Math.max(...a)))<=sum(lines.map(lineVar)),"joint line maxima");jointChecks++;
  for(const a of lines){
   let e=lineVar(a),w=sum(a),r=a.filter(x=>x>0).length;
   assert(Math.max(...a)<=e,"line max");if(r)assert(w<=e*r,"line harmonic mean");vectorChecks++;
   for(const p of [1,2,3,5,11,17,41]){
    let b=Array(p).fill(0);for(let i=0;i<a.length;i++)b[i%p]+=a[i];
    let v=cycleVar(b),l=b.filter(x=>x>0).length;assert(v<=e&&sum(b)===w,"projection contraction");
    assert(Math.max(...b)-Math.min(...b)<=v,"cycle osc");
    if(l)assert(w*p<=v*l*p+w*l,"general support");
    if(l<p&&l)assert(w<=l*v,"deficient full support");
    let tv2=b.reduce((s,z)=>s+Math.abs(p*z-w),0);
    assert(tv2<=p*(p-1)*v,"rotation averaging");
    quotientChecks++;
   }
  }
 }
 for(let p=2;p<=32;p++)for(let r=1;r<p;r++){
  let a=Array.from({length:p},(_,i)=>i<r?7:0);
  assert(cycleVar(a)===7&&sum(a)===7*r,"sharp block equality");sharpBlocks++;
 }
 // Auxiliary (not Collatz) divergent functional graph: even halve, odd triple.
 // n = 2^a 3^b u with gcd(u,6)=1, phase t=b-a, component u.
 function toyLabel(n){let x=BigInt(n),a=0,b=0;while(x%2n===0n){x/=2n;a++}while(x%3n===0n){x/=3n;b++}return {u:x.toString(),t:b-a}}
 let toyEquivariance=0,tailChecks=0,lowHits=0;
 for(let n=1;n<=4096;n++){let a=toyLabel(n),x=BigInt(n),b=toyLabel(x%2n===0n?x/2n:3n*x);assert(a.u===b.u&&b.t===a.t+1,"toy phase");toyEquivariance++}
 const cut=u=>Number(BigInt(u)%7n)-3;
 for(const M of [8,32,128,512]){
  let L=0;for(let y=1;y<=M;y++){let q=toyLabel(y);L=Math.max(L,q.t-cut(q.u));}
  for(let n=1;n<=4096;n++){let q=toyLabel(n);if(q.t<cut(q.u))continue;let y=BigInt(n),j=0;while(y%2n===0n||y<=BigInt(M)){if(y<=BigInt(M)){let v=toyLabel(y);assert(v.u===q.u&&v.t-q.t===j,"toy hitting phase difference");assert(j<=L&&BigInt(n)<=BigInt(M)*(1n<<BigInt(L)),"fixed tail finite hit bound");lowHits++;}
   y=y%2n===0n?y/2n:3n*y;j++;}
   tailChecks++;
  }
 }
 return {ordinary:{completedStarts:completed,uncachedTicks:steps,phaseEquivariance,dyadicIdentities,ternaryIdentities,dyadicTV,ternaryTV,harmonicTV,empirical},probabilityVectors:{vectorChecks,quotientChecks,sharpBlocks,jointChecks},auxiliaryDivergentMap:{toyEquivariance,tailChecks,lowHits},scope:"Ordinary examples only known cycle; auxiliary map and integer mass vectors are exact controls, not Collatz counterexamples or proof of BC/PD/NT."}
}
console.log(JSON.stringify(verify(),null,2));
