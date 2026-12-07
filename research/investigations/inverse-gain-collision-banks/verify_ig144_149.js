/* IG144–149 exact finite arithmetic controls (original local verifier retained after concurrent renumber). Run node verify_ig144_149.js. No observed divergent component. */
function verifyIG138143(){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const mod=(x,m)=>((x%m)+m)%m, unit=x=>x%3n!==0n;
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
 const pow=(b,e)=>b**BigInt(e);
 const v2=x=>{let a=0;while(x%2n===0n){x/=2n;a++}return a};
 const v3=x=>{ok(x!==0n,"v3 zero");let a=0;while(x%3n===0n){x/=3n;a++}return a};
 function trace(x,n){let a=[x],p=[0],b=[];for(let i=0;i<n;i++){let bit=Number(x%2n);b.push(bit);p.push(p[i]+bit);x=T(x);a.push(x);}return {a,p,b}}
 function extend(bank){let out=[];for(let {x,p} of bank){out.push({x:2n*x,p});if(x%3n===2n)out.push({x:(2n*x-1n)/3n,p:p+1})}return out}
 function layers(w,n){let out=[[{x:w,p:0}]];for(let i=0;i<n;i++)out.push(extend(out[i]));return out}
 function maxima(b){let m=Math.max(...b.map(v=>v.p)),u=Math.max(...b.filter(v=>unit(v.x)).map(v=>v.p));return {m,u}}
 const sig=b=>b.map(v=>String(v.x)).sort().join(",");
 function inv(a,m){if(m===1n)return 0n;let b=m,x=1n,y=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}ok(a===1n,"inv");return mod(x,m)}
 function aff(bits){let p=0,c=0n;for(let i=0;i<bits.length;i++){if(bits[i]){p++;c=3n*c+pow(2n,i)}}return {p,c}}
 let forestLayers=0,deadCompanions=0,liveRescues=0,triggerTests=0,deficitOne=0,depthClock=0,phaseTransitions=0,prunedFour=0,deadRun=0,finiteIsolation=0,unitIsolation=0,bellman=0,actualUnitDeficit=0,blockChecks=0,rankBanks=0,rankCodes=0,earlyRankCodes=0,linearExamples=0,linearTicks=0,weightCounts=0,weightRoots=0;
 for(let w=1n;w<=180n;w++){if(!unit(w))continue;let bs=layers(w,13),ms=bs.map(maxima);
  for(let d=0;d<=13;d++){let b=bs[d],{m,u}=ms[d],live=b.filter(v=>unit(v.x)&&v.p===u);forestLayers++;
   ok(m-u===0||m-u===1,"pruned deficit");
   let predicted=[];
   for(let {x:v} of live){if(d>=1&&v%18n===10n)predicted.push({x:(v-1n)/3n});if(d>=2&&v%36n===20n)predicted.push({x:(v-2n)/3n});triggerTests++}
   ok(m-u===Number(predicted.length>0),"residue trigger");
   if(m===u+1){deficitOne++;let opt=b.filter(v=>v.p===m);ok(opt.every(v=>!unit(v.x)&&v2(v.x)<=1),"dead max shallow");ok(sig(opt)===sig(predicted),"dead sheet reconstruction")}
   for(let {x,p} of b){if(unit(x))continue;let a=v2(x),k=pow(2n,a),z=3n*x+k;ok(a+1<=d,"dead exit depth");let tr=trace(z,d);ok(unit(z)&&tr.a[d]===w&&tr.p[d]===p-1,"canonical companion");deadCompanions++;
    if(a>=2){let y=x+pow(2n,a-2),r=trace(y,d);ok(unit(y)&&r.a[d]===w&&r.p[d]===p,"live rescue");liveRescues++}
    if(p===m)ok(a<=5,"dead max trailing tail");
   }
   if(d>=1){let nu=m-ms[d-1].m,nuu=u-ms[d-1].u,e=m-u,en=ms[d-1].m-ms[d-1].u;ok((nu===0||nu===1)&&(nuu===0||nuu===1)&&nuu===nu+en-e,"phase bits");if(nu===1)ok(en===0,"odd resets deficit");phaseTransitions++}
   if(d>=2){ok(![d,d-1,d-2].every(i=>ms[i].m-ms[i].u===1),"dead triple");deadRun++}
   if(d>=4){ok(u-ms[d-4].u>=1,"pruned zero cap");prunedFour++}
  }
  for(let k=1;k<=ms[13].m;k++){let d=ms.findIndex(v=>v.m>=k);if(d<=11){ok(ms[d+2].u>=k,"two tick recovery");depthClock++}}
 }
 // Finite analogues of the actual amplitude argument, with exact unrolled inverse layers.
 for(let w=1n;w<=60n;w++){if(!unit(w))continue;let ls=layers(w,11),ms=ls.map(maxima);
  for(let d0=4;d0<=11;d0++){let m=ms[d0].m,root=ls[d0].find(v=>v.p===m).x,X=trace(root,d0);
   let traces=ls[d0].map(v=>({...v,tr:trace(v.x,d0)}));
   for(let G=0;G<=Math.min(4,m);G++){let bank=traces.filter(v=>m-v.p<=G);let n=0;while(!bank.every(v=>v.tr.a[n]===X.a[n]))n++;
    for(let t=n;t<=d0;t++){let d=d0-t, q=m-ms[d].m, eps=ms[d].m-ms[d].u, z=X.a[t],gz=X.p[t]-q;
     for(let y of ls[d]){
      if(y.x===z)continue;let e=ms[d].m-y.p;
      let aa=traces.filter(v=>v.tr.a[t]===y.x);
      ok(aa.length>0,"ancestor nonempty");
      let incoming=aa.map(v=>v.tr.p[t]),max=Math.max(...incoming);
      ok(max<=q+e-G-1,"isolation horizon");
      ok(max+y.p<=m-G-1,"Bellman gap");finiteIsolation++;bellman++;
      if(unit(y.x)&&unit(z)&&y.p===ms[d].u){let uz=Math.max(...traces.filter(v=>v.tr.a[t]===z&&unit(v.x)).map(v=>v.tr.p[t])),uy=Math.max(...aa.filter(v=>unit(v.x)).map(v=>v.tr.p[t]));ok(uz-uy>=gz-eps+G,"unit isolation");unitIsolation++}
     }
    }
   }
   for(let v of traces){for(let t=0;t<d0;t++){if(!unit(v.tr.a[t]))continue;let p=v.p-v.tr.p[t],h=ms[d0-t].u-p;ok(h>=0,"pruned grade");actualUnitDeficit++;
     for(let d=1;t+d<=d0;d++){if(v.tr.b[t+d-1])break;ok(h>=Math.floor(d/4),"all-even forcing");blockChecks++}
   }}
  }
 }
 // Exact ternary residue rank code for disjoint equal-count collision substitutions.
 for(let k=1;k<=9;k++){for(let pre of [[1],[1,0,1],[],[0,0]]){let seen=new Set(),counts=new Map();for(let mask=0;mask<2**k;mask++){let bits=[...pre];for(let i=0;i<k;i++){if(i)bits.push(0,1);bits.push(...((mask>>i)&1?[0,0,1]:[1,0,0]));}let {p,c}=aff(bits),m=pow(3n,p),res=String(mod(inv(pow(2n,bits.length),m)*c,m));seen.add(res);counts.set(res,(counts.get(res)||0)+1);rankCodes++}
   if(pre.includes(1)){ok(seen.size===2**k,"rank injection");rankBanks++}else{ok(seen.size===2**(k-1)&&[...counts.values()].every(x=>x===2),"only zero-prefix collision");earlyRankCodes++}
 }}
 // Positive-integer short-fused, 3-unit neighbors with inverse-max linear gap.
 for(let d=1;d<=20;d++){let k=1n;while(k%3n!==0n||mod(pow(3n,d)*k,16n)!==9n)k++;ok(k<=48n,"CRT coefficient");let z=pow(3n,d)*k-1n,y=z+2n,a=pow(2n,d)*k-1n,A=trace(a,d),Z=trace(z,4),Y=trace(y,4);
  ok(unit(z)&&unit(y)&&unit(a)&&A.a[d]===z&&A.p[d]===d,"all odd unit route");
  ok(Z.a[4]===Y.a[4]&&Z.p[4]===Y.p[4]&&Z.a.slice(0,4).every((v,i)=>v!==Y.a[i]),"first balanced merge");
  let b1=layers(1n,d)[d],by=layers(y,d)[d],m1=maxima(b1),my=maxima(by);
  ok(my.m===m1.m&&my.u===m1.u&&pow(3n,my.m)<=pow(2n,d),"inverse score residue/upper");linearExamples++;linearTicks+=d+8;
 }
 // Exact first-moment law across complete ternary residue banks (small depths).
 for(let d=0;d<=7;d++){let M=pow(3n,d+1),count=Array(d+1).fill(0n),bin=1n;
  for(let w=1n;w<=M;w++){if(!unit(w))continue;let bank=layers(w,d)[d];for(let {x,p} of bank)if(unit(x))count[p]++;weightRoots++}
  for(let p=0;p<=d;p++){if(p)bin=bin*BigInt(d-p+1)/BigInt(p);ok(count[p]===2n*bin*pow(3n,d-p),"exact ternary weighted census");weightCounts++}
 }
 return {forestLayers,deadCompanions,liveRescues,triggerTests,deficitOne,depthClock,phaseTransitions,prunedFour,deadRun,finiteIsolation,unitIsolation,bellman,actualUnitDeficit,blockChecks,rankBanks,rankCodes,earlyRankCodes,linearExamples,linearTicks,weightCounts,weightRoots};
}
console.log(JSON.stringify(verifyIG138143(),null,2));

function verifyExactCompulsoryPair(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
 function tr(x,d){let a=[x],p=0;for(let i=0;i<d;i++){p+=Number(x%2n);x=T(x);a.push(x)}return {a,p}}
 function max(w,d){let bank=[{x:w,p:0}];for(let i=0;i<d;i++){let next=[];for(let {x,p} of bank){next.push({x:2n*x,p});if(x%3n===2n)next.push({x:(2n*x-1n)/3n,p:p+1})}bank=next}return {full:Math.max(...bank.map(v=>v.p)),unit:Math.max(...bank.filter(v=>v.x%3n!==0n).map(v=>v.p))}}
 let pairs=0,ticks=0;
 for(let d=1;d<=24;d++){let k=1n,M=3n**BigInt(d);while(k%3n!==0n||M*k%8n!==5n)k++;assert(k<=24n,"CRT k");let y0=M*k-1n,y1=3n*y0+4n,x=2n**BigInt(d)*k-1n;
 let a=tr(y0,3),b=tr(y1,3),c=tr(x,d);assert(y0%8n===4n&&y1%8n===0n&&y0%3n!==0n&&y1%3n!==0n&&x%3n!==0n,"unit guard");
 assert(a.p===1&&b.p===0&&a.a[3]===b.a[3]&&a.a.slice(0,3).every((v,i)=>v!==b.a[i]),"first grade-different merge");
 assert(c.p===d&&c.a[d]===y0,"all odd route");
 let q=max(y1,d),r=max(1n,d);assert(q.full===r.full&&q.unit===r.unit&&3n**BigInt(q.full)<=2n**BigInt(d),"inverse score bound");pairs++;ticks+=d+6;
 }
 return {compulsoryFormPairs:pairs,compulsoryFormTicks:ticks};
}
console.log(JSON.stringify(verifyExactCompulsoryPair(),null,2));
