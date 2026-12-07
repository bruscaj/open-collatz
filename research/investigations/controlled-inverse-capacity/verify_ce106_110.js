// CE106–110 exact finite controls. Run: node verify_ce106_110.js
function verifyCE106_110(){
const P=(b,k)=>b**BigInt(k), T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
const mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("inverse");return mod(u,m)}
function val(x,p){if(!x)throw Error("valuation zero");let a=0;while(x%p===0n){a++;x/=p;}return a}
function V(b){if(b===1)return 0;if(b>=2&&b<=4)return 1;return 3*2**b-2*b-4;}
function offset(w){let B=0n,g=0;for(let i=0;i<w.length;i++){if(w[i]==="1"){g++;B*=3n}else B+=P(2n,i)}return{B,g,b:w.length-g}}
function trace(x,h){let w="",g=0,m=x;for(let j=0;j<h;j++){let a=Number(x%2n);w+=a;g+=a;x=T(x);if(x<m)m=x}return{x,w,g,m}}
function oddInverse(y,s){let q=P(3n,s);if((y+1n)%q)return null;let x=P(2n,s)*((y+1n)/q)-1n;return x>0n?x:null}
function decode(y,g,b){
 if(b===0){let x=oddInverse(y,g);return x===null?[]:[x]}
 let a=Math.min(g,val(y+1n,3n)),lo=Math.max(0,a-V(b)),out=[];
 for(let s=lo;s<=a;s++){let z=oddInverse(y,s);if(z===null)continue;out.push(...decode(2n*z,g-s,b-1))}
 return out;
}
let stats={wordValuations:0,smallBudgetValuations:0,inverseGroups:0,inverseSources:0,exactDecoderMatches:0,oppositeFirstMergerPairs:0,twoEvenClassified:0,oddMinimumChecks:0,threeEvenCompanionChecks:0,dominancePairs:0,bankTargets:0,bankGroups:0,bankSources:0,maxBankFiber:0,constructedFamilies:0,familySources:0,fullOptimalityChecks:0,familyTicks:0,lateTailChecks:0};
for(let h=1;h<=15;h++)for(let i=0;i<2**h;i++){
 let w=i.toString(2).padStart(h,"0"),{B,g,b}=offset(w);if(!b)continue;
 let s=h-1-w.lastIndexOf("0"),v=val(B,3n);
 if(v<s||v>s+V(b))throw Error("valuation bound");stats.wordValuations++;
 if(b<=4)stats.smallBudgetValuations++;
}
function cmpBig(a,b){return a<b?-1:a>b?1:0}
function exactTree(y,h){let L=[{x:y,g:0,w:""}];for(let j=1;j<=h;j++){let n=[];for(let a of L){n.push({x:2n*a.x,g:a.g,w:"0"+a.w});if(a.x%3n===2n)n.push({x:(2n*a.x-1n)/3n,g:a.g+1,w:"1"+a.w});}L=n}return L}
for(let root=1n;root<=180n;root++)for(let h=1;h<=13;h++){
 let L=exactTree(root,h),G=new Map();for(let a of L){let b=h-a.g;if(b>6)continue;if(!G.has(b))G.set(b,[]);G.get(b).push(a)}
 for(let [b,F] of G){
  let A=decode(root,h-b,b).sort(cmpBig),B=F.map(z=>z.x).sort(cmpBig);if(A.length!==B.length||A.some((v,i)=>v!==B[i]))throw Error("decoder completeness");stats.inverseGroups++;stats.inverseSources+=B.length;stats.exactDecoderMatches++;
  let min=B[0];if(b<=3&&min%2n===1n){if(B.some(x=>x%2n===0n))throw Error("odd minimum low-even tie");stats.oddMinimumChecks++}
  for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){
   let u=F[i],v=F[j];if(u.x>v.x)[u,v]=[v,u];
   let A=0,C=0,neg=false;for(let k=0;k<h;k++){A+=Number(u.w[k]);C+=Number(v.w[k]);if(A<C)neg=true}if(!neg)throw Error("dominance");
   stats.dominancePairs++;
   if(u.w[0]===v.w[0]||u.w.at(-1)===v.w.at(-1))continue;
   stats.oppositeFirstMergerPairs++;
   if(b===2){let a=u.x%2n?v:u,odd=u.x%2n?u:v,g=h-b;
    if(odd.x-a.x!==1n||odd.w!=="1".repeat(g)+"00"||a.w!=="0"+"1".repeat(g-1)+"01")throw Error("two even classification");stats.twoEvenClassified++}
   if(b===3&&u.x%2n===1n){if(!B.includes(u.x-1n)||v.x-u.x!==1n)throw Error("third companion");stats.threeEvenCompanionChecks++}
  }
 }
}
// Actual finite injective forward trace / counted collision bank.
// Finite trace test uses only entries whose common continuation reaches its final endpoint.
for(let start of [27n,47n,837799n,670617279n]){
 let v=[],G=[0],seen=new Set(),x=start;while(!seen.has(x)&&v.length<120){seen.add(x);v.push(x);G.push(G.at(-1)+Number(x%2n));x=T(x)}
 let map=new Map(),B=4;
 for(let i=0;i<v.length;i++){stats.bankTargets++;
  for(let h=0;h<=14;h++)for(let b=0;b<=Math.min(B,h);b++){
   for(let n of decode(v[i],h-b,b)){let key=[h-i,h-b-G[i]].join(",");let L=map.get(key)||new Map();if(!L.has(n))L.set(n,{x:n,i,h,b});map.set(key,L)}
  }
 }
 let D=1n,F=1n;for(let j=1;j<=B;j++){F*=BigInt(V(j)+1);D+=F}
 for(let L of map.values()){
  if(BigInt(L.size)>D)throw Error("bank fiber bound");stats.bankGroups++;stats.bankSources+=L.size;stats.maxBankFiber=Math.max(stats.maxBankFiber,L.size);
 }
}
for(let g=3;g<=60;g++)for(let l of [0,1,4,16,50]){
 let w="010"+"1".repeat(g-1)+"00",a="10100"+"1".repeat(g-3)+"01",b="1100"+"1".repeat(g-2)+"00",h=g+4;
 let B=offset(w).B,M=P(2n,h+l),r=mod(-1n-B*inv(P(3n,g),M),M);
 let x=r+M;while(x%3n===1n)x+=M;
 let z=trace(x,h),u=trace(x-1n,h),v=trace(x+1n,h);
 if(z.w!==w||u.w!==a||v.w!==b||u.x!==z.x||v.x!==z.x||u.g!==g||v.g!==g||z.g!==g||val(z.x+1n,3n)!==1)throw Error("constructed triple");
 if((z.x+1n)%P(2n,l))throw Error("odd extension guard");
 // First meetings for both pairs with opposite last bit; no earlier meeting possible.
 if(u.w.at(-1)===z.w.at(-1))throw Error("first merger");
 let n=h+l,G=g+l,y=trace(x,n).x;
 if(trace(x-1n,n).x!==y||trace(x+1n,n).x!==y||val(y+1n,3n)!==l+1)throw Error("extended terminal");
 for(let e=0;e<4;e++){if(decode(y,n-e,e).length!==0)throw Error("higher grade competitor");stats.fullOptimalityChecks++}
 let A=decode(y,G,4).sort(cmpBig);if(A.length!==3||A[0]!==x-1n||A[1]!==x||A[2]!==x+1n)throw Error("complete optimal triple");
 // Direct comparison with full inverse tree for short clocks.
 if(n<=15){let L=exactTree(y,n),m=Math.max(...L.map(a=>a.g)),F=L.filter(a=>a.g===m).map(a=>a.x).sort(cmpBig);
 if(m!==G||F.length!==3||F.some((a,i)=>a!==A[i]))throw Error("full tree check");stats.lateTailChecks++}
 for(let k of [x-1n,x,x+1n]){let Q=trace(k,n);if(Q.g!==G||Q.x!==y||16n*Q.m<k)throw Error("physical floor");stats.familyTicks+=n;stats.familySources++}
 stats.constructedFamilies++;
}
// Finite maximum-grade sheet strands: not actual divergent infinite sheets.
stats.sheetLayers=0;stats.birthChecks=0;stats.deathChecks=0;stats.mixedAdicOverlapChecks=0;stats.largerStrandExitChecks=0;
for(let root=1n;root<=100n;root++){
 const H=14,F=[],G=[];
 let L=[{x:root,g:0}];
 for(let d=0;d<=H;d++){
  if(d>0){let N=[];for(let z of L){N.push({x:2n*z.x,g:z.g});if(z.x%3n===2n)N.push({x:(2n*z.x-1n)/3n,g:z.g+1})}L=N}
  G[d]=Math.max(...L.map(z=>z.g));F[d]=new Set(L.filter(z=>z.g===G[d]).map(z=>z.x));stats.sheetLayers++;
 }
 const pre=(x,d)=>{if(d===H)return null;let bit=G[d+1]-G[d],y=bit?(2n*x-1n)/3n:2n*x;
   return (!bit||x%3n===2n)&&F[d+1].has(y)?y:null;};
 const post=(x,d)=>{if(d===0)return null;let y=T(x);return F[d-1].has(y)&&Number(x%2n)===G[d]-G[d-1]?y:null;};
 for(let d=1;d<=H;d++){
  let nu=G[d]-G[d-1],D=0,A=0,img=new Set();if(nu!==0&&nu!==1)throw Error("virtual bit");
  for(let x of F[d]){let y=post(x,d);if(y===null){if(nu!==0||x%2n!==1n)throw Error("death");D++;stats.deathChecks++}
   else{if(img.has(y))throw Error("strand injection");img.add(y)}}
  for(let y of F[d-1])if(!img.has(y)){if(nu!==1||y%3n===2n)throw Error("birth");A++;stats.birthChecks++}
  if(F[d-1].size!==F[d].size-D+A)throw Error("birth death balance");
  let S=[...F[d]].sort(cmpBig);
  for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
   let x=S[i],y=S[j],a=x,b=y,gg=0,age=0,r=0;
   while(d+age<H){let u=pre(a,d+age),v=pre(b,d+age);if(u===null||v===null)break;gg+=Number(u%2n);a=u;b=v;age++}
   a=x;b=y;
   while(d-r>0){let u=post(a,d-r),v=post(b,d-r);if(u===null||v===null)break;if(u===v)throw Error("distinct retained strands");a=u;b=v;r++}
   if((y-x)%(P(3n,gg)*P(2n,r)))throw Error("mixed adic overlap");stats.mixedAdicOverlapChecks++;
   a=x;b=y;let exit=false,go=0;
   for(let k=0;k<d;k++){if(post(b,d-k)===null)exit=true;a=T(a);b=T(b);if(a===b){if(!exit)throw Error("larger strand survives to merger");go=1;break}}
   if(!go)throw Error("no meeting");stats.largerStrandExitChecks++;
  }
 }
}
return stats;
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyCE106_110(),null,2));
