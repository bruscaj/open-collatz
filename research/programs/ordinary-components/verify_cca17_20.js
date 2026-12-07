"use strict";
// Run node verify_cca17_20.js. Exact finite controls for CCA17–20.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const T=n=>n%2n===0n?n/2n:(3n*n+1n)/2n;
 const p2=k=>1n<<BigInt(k), p3=k=>3n**BigInt(k);
 const bits=x=>x.toString(2).length;
 function liftNet(y,X,J,replay=false){
  let a=y,K=0,ks=[],out=[],ticks=0;
  for(let j=0;j<=J;j++){
   assert(a<=X,"source cap pre-pump");
   let l=Math.max(0,bits(X)-bits(a));while((a<<BigInt(l))<X)l++;while(l>0&&(a<<BigInt(l-1))>=X)l--;
   let n=a<<BigInt(l),h=K+l;
   assert(n>=X&&n<2n*X,"dyadic window");
   if(j)assert(h-out[j-1].h===1||h-out[j-1].h===2,"distinct adjacent clocks");
   if(replay){let z=n,g=0;for(let i=0;i<h;i++){g+=Number(z%2n);z=T(z);ticks++;}assert(z===y&&g===j,"exact target and odd count");}
   out.push({j,h,n,a});
   if(j<J){let k=4;while(![4n,7n].includes(((a<<BigInt(k))%9n)))k++;assert(k<=9,"unit steering");
    let z=((a<<BigInt(k))-1n)/3n;assert(z>=5n*a&&z<171n*a&&z%3n!==0n&&z%2n===1n,"growth/unit");
    a=z;K+=k;ks.push(k);}
  }
  return {out,ticks};
 }
 let roots=0,witnesses=0,clockGaps=0,replayTicks=0,thinHits=0;
 for(const y0 of [1,2,5,7,11,17,25,127,1009])for(const D of [80,160,320,640]){
   const y=BigInt(y0),X=y*p2(D),J=Math.floor(D/40),r=liftNet(y,X,J,true);roots++;witnesses+=r.out.length;clockGaps+=J;replayTicks+=r.ticks;thinHits+=r.out.filter(z=>4n*z.n<=5n*X).length;
 }
 let ageCases=0,ageWitnesses=0,ageTicks=0,commonOffsetHits=0;
 for(const D of [120,240,480,960]){
  let L=Math.floor(4*D/3),J=Math.floor(D/40),Y=p2(L+8),X=Y*p2(D);
  let offsets=[];
  for(const t of [1n,2n,3n]){
    // Finite actual all-odd lift; use its own scale as Y (not a claimed divergent suffix record).
    let x=t*p2(L+8)-1n,scale=x,Xi=scale*p2(D),y=x;
    for(let j=0;j<L;j++){assert(y%2n===1n,"finite odd lift");y=T(y);ageTicks++;}
    let r=liftNet(y,Xi,J,true);ageTicks+=r.ticks;ageCases++;ageWitnesses+=r.out.length;
    assert(r.out.every(z=>z.h<=L),"future age inequality");offsets.push(new Set(r.out.map(z=>L-z.h)));
  }
  let union=new Set(offsets.flatMap(a=>[...a]));for(let k of union){let n=offsets.filter(a=>a.has(k)).length;if(n>=2)commonOffsetHits++;}
 }
 let crossingBanks=0,crossingClockLevels=0,crossingWitnesses=0;
 for(const D of [120,240,480,960]){
   let L=Math.floor(4*D/3),J=Math.floor(D/40),Y=p2(L+16),X=Y*p2(D),Z=Y*p2(Math.floor(3*D/5));
   let family=[];
   for(const t of [1n,2n,3n]){let x=t*p2(L+12)-1n,j=0;while(x<Z){x=T(x);j++;if(j>L)throw Error("crossing horizon");}
    assert(x>=Z&&2n*x<=3n*Z+1n&&x%3n!==0n,"crossing targets");let r=liftNet(x,X,J,true);replayTicks+=r.ticks;assert(r.out.every(z=>z.h<=j),"crossing age");family.push(r.out);
   }
   crossingBanks++;for(let j=0;j<=J;j++){if(family.every(z=>z[j].h===family[0][j].h)){crossingClockLevels++;crossingWitnesses+=family.length;}}
 }
 let quotientControls=0,quotientFull=0,quotientCounts=[];
 // A long real inverse bank for fixed p, not a growing-P claim.
 const r=liftNet(7n,p2(3100),360,false);
 for(const p of [2,3,5,7,11,17,23,31]){
   let residues=new Set(r.out.filter(z=>4n*z.n<=5n*p2(3100)).map(z=>z.h%p));quotientControls++;if(residues.size===p)quotientFull++;quotientCounts.push({p,occupied:residues.size});
 }
 // Exact near-resonant rotation using rho=log2(3), rational comparison for points j rho mod P:
 // determine floor of j rho by bitlength(3^j), then test position in a unit cell and a half-log window.
 let resonanceTests=0,resonanceDetails=[];
 for(const [P,Q] of [[8,5],[65,41]]){
   assert(p2(P)>p3(Q),"positive defect");let d=P-Q*Math.log2(3),V=Math.ceil((Math.log2(3)+d)/d),N=(V+1)*Q;
   // exact ceiling of rho*j and half-log window via comparison 3^(2j) with 2^(2h-1).
   let pow=1n,seen=new Set();
   for(let j=0;j<N;j++){let h=bits(pow)-1;if(pow!==p2(h))h++;if(pow*pow>=p2(Math.max(0,2*h-1)))seen.add(h%P);pow*=3n;resonanceTests++;}
   assert(seen.size===P,"fixed half-width residue sweep");resonanceDetails.push({P,Q,V,N,covered:seen.size,scope:"rational approximation clocks, not actual positive cycles"});
 }
 // finite positive inverse trees to exact target: maximal grade sheets.
 let inverseNodes=0,sheetLayers=0,breakPhases=0,countedPairChecks=0,oneRuns=0;
 for(const y0 of [1,2,5,7,11,17,27,85,113]){
   let y=BigInt(y0),layers=[new Map([[y.toString(),0]])];
   for(let d=1;d<=16;d++){
    let a=new Map();for(const [s,g] of layers[d-1]){let x=BigInt(s);a.set((2n*x).toString(),g);if(x%3n===2n){let z=(2n*x-1n)/3n;if(z>0n)a.set(z.toString(),g+1);}}
    layers.push(a);inverseNodes+=a.size;
   }
   const max=layers.map(a=>Math.max(...a.values()));
   const F=layers.map((a,d)=>[...a].filter(([s,g])=>g===max[d]).map(([s])=>BigInt(s)));
   for(let d=1;d<layers.length;d++){
    let nu=max[d]-max[d-1],set=new Set(F[d-1].map(x=>x.toString()));assert(nu===0||nu===1,"virtual parity");
    if(nu===1){for(const x of F[d])assert(x%2n===1n&&set.has(T(x).toString()),"all odd min grade");}
    else{
      const ev=F[d].filter(x=>x%2n===0n).map(x=>x/2n).map(x=>x.toString());assert(ev.length===set.size&&ev.every(x=>set.has(x)),"exact even preimage sheet");
      const x=F[d].find(x=>x%2n!==0n);if(x!==undefined){breakPhases++;let z=2n*F[d-1][0];assert(F[d].includes(z),"even collider");
        let a=x,b=z,g1=0,g2=0;for(let i=0;i<d;i++){g1+=Number(a%2n);g2+=Number(b%2n);a=T(a);b=T(b);}
        assert(a===y&&b===y&&g1===g2&&((x-z)%2n!==0n),"actual counted pair");countedPairChecks++;
      }
    }
    let L=0;while(d-L>0&&max[d-L]-max[d-L-1]===1)L++;
    if(L)for(const x of F[d]){assert((x+1n)%p2(L)===0n,"odd run congruence");oneRuns++;}
    sheetLayers++;
   }
 }
 // Periodic-prefix bound on actual finite parity lifts of rational periodic references.
 let periodicControls=0,periodicTicks=0;
 for(const w of ["110","1110","10110","10","11010"]){
   let B=0n,g=0;for(let i=0;i<w.length;i++)if(w[i]==="1"){B=3n*B+p2(i);g++;}
   let Delta=p2(w.length)-p3(g);
   for(let L of [9,17,35,61,93]){
    let r=0n,b=0n,k=0;
    for(let j=0;j<L;j++){let z=(p3(k)*r+b)/p2(j),want=w[j%w.length]==="1";if((z%2n===1n)!==want)r+=p2(j);if(want){b=3n*b+p2(j);k++;}}
    let n=r+p2(L),z=n;for(let j=0;j<L;j++){assert(Number(z%2n)===Number(w[j%w.length]),"periodic parity lift");z=T(z);periodicTicks++;}
    let diff=Delta*n-B;assert(diff!==0n&&diff%p2(L)===0n,"rational reference congruence");periodicControls++;
   }
 }
 return {net:{roots,witnesses,clockGaps,replayTicks,thinHits},futureAge:{ageCases,ageWitnesses,ageTicks,commonOffsetHits},crossing:{crossingBanks,crossingClockLevels,crossingWitnesses},quotient:{quotientControls,quotientFull,quotientCounts,resonanceTests,resonanceDetails},sheets:{inverseNodes,sheetLayers,breakPhases,countedPairChecks,oneRuns},periodic:{periodicControls,periodicTicks},scope:"Finite ordinary inverse trees and prefixes, not actual divergent full-phase sheets or exceptional cycles. Rotation controls use rational approximants only."}
}
console.log(JSON.stringify(verify(),null,2));
