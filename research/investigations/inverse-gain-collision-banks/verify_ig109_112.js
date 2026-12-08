function verifyIG109112(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const pow=(p,n)=>p**BigInt(n);
 const T=x=>x%2n!==0n?(3n*x+1n)/2n:x/2n;
 const mod=(x,m)=>(x%m+m)%m;
 function walk(x,n){let w="",g=0;for(let i=0;i<n;i++){const b=Number(mod(x,2n));w+=b;g+=b;x=T(x);}return{x,w,g}}
 const table={2:[-7,-5,-3,1,3,5],3:[-3,1],4:[1]};
 const states={D:{r:2,h:-5},A:{r:2,h:3},B3:{r:3,h:-3},B:{r:2,h:-3},C:{r:2,h:5}};
 const expectedF={"2:-5":-6,"2:-3":-4,"2:3":3,"2:5":5,"3:-3":-6};
 let gapTests=0,lifts=0,growthTests=0,diameterCuts=0,arrivalGuards=0;
 for(let r=2;r<=28;r++){
   const den=pow(3n,r),num=18n*pow(2n,r),raw=[];
   for(let h=-11;h<=11;h+=2){
     if(BigInt(h)*den<=-num||BigInt(h-1)*den>=num)continue;
     let w=walk(BigInt(h-2),r+1);gapTests++;
     if(w.g<r)continue;
     if(w.g===r&&((w.x+1n>=9n)||(w.x+1n<=-9n))){diameterCuts++;continue}
     raw.push(h);
     if(w.g===r)ck(w.x+1n===BigInt(expectedF[r+":"+h]),"signed gap image");
     for(let m of [2n,3n,7n,15n,104n]){
       const E=pow(2n,r+1)*m-2n,z=E+BigInt(h);
       ck(z>0n,"positive lift");const a=walk(E,r+1),b=walk(z,r+1);
       ck(a.w==="0"+"1".repeat(r)&&b.w===w.w,"literal lift matches signed word");
       if(b.g===r)ck(b.x-a.x===w.x+1n,"actual equal-grade offset");
       lifts++;
     }
   }
   ck(JSON.stringify(raw)===JSON.stringify(table[Math.min(r,4)]),"complete arithmetic gap table");
   for(let h of raw){if(mod(BigInt(h),3n)===1n){ck(h===1||h===-5,"arrival modular exclusions");arrivalGuards++;}}
   ck(2n*num>0n&&num<=8n*den,"uniform U bound");
   growthTests++;
 }
 // Exhaust the small propagation state graph, including allowed next zero type.
 const expected={D:["B"],A:["A","B","B3"],B3:["B"],B:["B","C"],C:["C"]};
 let graphChecks=0,edges=0,loops=0;
 for(const [s,{r,h}] of Object.entries(states)){
   let dest=new Set(),f=expectedF[r+":"+h];
   for(let R=2;R<=4;R++){
     const H=[0,...table[R]],K=H.filter(k=>k===0||mod(BigInt(k),3n)!==1n);
     for(let k of K){
       graphChecks++;if(!H.includes(k+f))continue;
       const have= new Set([k,k+f]);
       let target;
       if(s==="D"||s==="B3")target="B";
       else if(s==="A")target=k===0?"A":R===3?"B3":"B";
       else if(s==="B")target=k===-3?"B":"C";
       else target="C";
       ck(R===states[target].r&&have.has(states[target].h),"valid propagated gap state");
       if(s===target){ck(R===2&&k===(s==="B"?-3:0),"constant-digit self-loop");loops++}
       dest.add(target);edges++;
     }
   }
   ck(JSON.stringify([...dest].sort())===JSON.stringify(expected[s].slice().sort()),"exact transition graph");
 }
 const topo={D:0,A:0,B3:1,B:2,C:3};
 for(const [s,ds] of Object.entries(expected))for(const d of ds)ck(s===d||topo[d]>topo[s],"acyclic switches");
 // Constant digit d=1 or4: exact integrality threshold.
 let affine=0,divisibility=0;
 for(let d of [1n,4n])for(let k=1;k<=18;k++)for(let u of [1n,2n,7n]){
   let m=pow(8n,k)*u-d,initial=m;
   for(let j=0;j<k;j++){
      ck((9n*m+d)%8n===0n,"constant digit integer step");m=(9n*m+d)/8n;affine++;
      ck((m+d)*pow(8n,j+1)===pow(9n,j+1)*(initial+d),"telescoped affine identity");divisibility++;
   }
   ck((initial+d)%pow(8n,k)===0n,"constant digit clock cap");
 }
 // Exact compulsory neighbor: O^(r+1)EE vs E O^r E O.
 let companions=0,companionTicks=0,companionEndpoints=0;
 for(let r=2;r<=60;r++)for(let j=0;j<20;j++){
   let m=1n;while(mod(pow(3n,r)*m-1n,8n)!==6n)m++;
   m+=8n*BigInt(j);
   const E=pow(2n,r+1)*m-2n,z=E+1n;
   const a=walk(E,r+3),b=walk(z,r+3);
   ck(a.w==="0"+"1".repeat(r)+"01"&&b.w==="1".repeat(r+1)+"00","companion exact words");
   ck(a.x===b.x&&a.g===b.g&&a.g===r+1&&a.x%2n===1n,"balanced odd entry");
   ck(walk(E,r+2).x!==walk(z,r+2).x,"first counted meeting not earlier at last tick");
   companions++;companionTicks+=2*(r+3);companionEndpoints++;
 }
 // Language count endpoint recurrence. Exhaust only small L.
 let grammarChecks=0,grammarWords=0,phaseChecks=0,full=[];
 for(let L=0;L<=18;L++){
   let n=0;for(let u=0;u<2**L;u++){let w=u.toString(2).padStart(L,"0");if(L===0)w="";if(!w.includes("00")&&!w.includes("010")){n++;for(let j=0;j+3<=L;j++){ck(w.slice(j,j+3).split("1").length-1>=2,"three-bit growth guard");phaseChecks++;}}}
   full.push(n);if(L>=3)ck(n===full[L-1]+full[L-3],"grammar recurrence");grammarChecks++;grammarWords+=n;
 }
 // Exact slack bound at two subsequent good transitions.
 ck(4n*8n*8n*2n<7n*9n*9n,"two-block contraction excludes digit8");
 return {gapTests,lifts,growthTests,diameterCuts,arrivalGuards,graphChecks,edges,loops,affine,divisibility,companions,companionTicks,companionEndpoints,grammarChecks,grammarWords,phaseChecks,full};
}
console.log(JSON.stringify(verifyIG109112(),null,2));
