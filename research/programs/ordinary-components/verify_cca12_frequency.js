"use strict";
// Finite graph controls, not ordinary component assertions.
function verifyFrequency(){
 const words=n=>Array.from({length:2**n},(_,i)=>i.toString(2).padStart(n,"0").replace(/0/g,"C").replace(/1/g,"D"));
 const W=words(3).filter(w=>w!=="CCC"&&w!=="DDD"),V=words(2);
 const rows=[];
 for(let mask=0;mask<64;mask++){
  const F=W.filter((w,i)=>mask>>i&1),edges=words(3).filter(w=>!F.includes(w)).map(w=>({a:w.slice(0,2),b:w.slice(1),c:Number(w[2]==="C"),s:Number(w[1]!==w[2])}));
  const reach=Object.fromEntries(V.map(v=>[v,new Set([v])]));for(let i=0;i<V.length;i++)for(const e of edges)for(const x of reach[e.b])reach[e.a].add(x);
  let comps=[];for(const v of V){if(comps.some(c=>c.includes(v)))continue;comps.push(V.filter(w=>reach[v].has(w)&&reach[w].has(v)));}
  let polys=[];
  for(const vs of comps){let es=edges.filter(e=>vs.includes(e.a)&&vs.includes(e.b));if(!es.some(e=>e.c===0)||!es.some(e=>e.c===1))continue;
    let cyc=[];
    for(const v of vs){
      function dfs(u,seen,n,c,s){for(const e of es.filter(e=>e.a===u)){if(e.b===v)cyc.push({n:n+1,c:c+e.c,s:s+e.s});else if(!seen.includes(e.b))dfs(e.b,[...seen,e.b],n+1,c+e.c,s+e.s);}}
      dfs(v,[v],0,0,0);
    }
    if(!cyc.length)throw Error("mixed without cycle");
    polys.push({minSwitch:Math.min(...cyc.map(z=>z.s/z.n)),maxSwitch:Math.max(...cyc.map(z=>z.s/z.n)),minC:Math.min(...cyc.map(z=>z.c/z.n)),maxC:Math.max(...cyc.map(z=>z.c/z.n))});
  }
  rows.push({mask,F,possible:polys.length>0,zeroSwitch:polys.some(p=>p.minSwitch===0),polys});
 }
 let positive=rows.filter(r=>r.possible&&!r.zeroSwitch);
 let minima=positive.filter(a=>!positive.some(b=>b.mask!==a.mask&&(a.mask&b.mask)===b.mask));
 let alt=rows.find(r=>r.F.join()==="CCD,DDC"),noIso=rows.find(r=>r.F.join()==="CDC,DCD");
 if(!alt?.possible||alt.polys.some(p=>p.minSwitch!==1||p.maxSwitch!==1||p.minC!==.5||p.maxC!==.5))throw Error("alternation");
 if(!noIso?.possible||noIso.polys.some(p=>p.maxSwitch>.5))throw Error("run length");
 return {setsChecked:rows.length,excludingJointInfinity:rows.filter(r=>!r.possible).length,allowsJointInfinity:rows.filter(r=>r.possible).length,allowsJointInfinityAndZeroSwitch:rows.filter(r=>r.possible&&r.zeroSwitch).length,forcesPositiveSwitchNonvacuously:positive.length,minimalPositiveSwitchFamilies:minima.map(r=>r.F),alternation:alt,noIsolated:noIso};
}
console.log(JSON.stringify(verifyFrequency(),null,2));
