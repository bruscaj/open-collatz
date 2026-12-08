// Exact finite controls for CE100–104. Run node verify_ce100_104.js
function verifyCE100_104(){
const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
const P=(p,k)=>p**BigInt(k),mod=(x,m)=>(x%m+m)%m;
function val(x,p){if(x===0n)throw Error("valuation zero");let k=0;while(x%p===0n){x/=p;k++}return k}
function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("not unit");return mod(u,m)}
function trace(x,h){let N=0n,g=0,w="",peak=x;for(let i=0;i<h;i++){let bit=Number(x%2n);w+=bit;if(bit){N=3n*N+P(2n,i);g++}x=T(x);if(x>peak)peak=x}return{x,N,g,w,peak}}
let stats={suffixTargets:0,suffixInverseSources:0,suffixCollisionPairs:0,shortSuffixPairs:0,zeroDOccurrences:0,zeroDShortPairs:0,sourceDivisibility:0,growthConstraints:0,clockWords:0,clockTicks:0,valuationTransitions:0,valuationResonant:0,largeValuationControls:0,adjacentDeepControls:0,constructedResonances:0,constructedDeepPairs:0,phaseWitnesses:0,phaseDistinctPairs:0,phaseClockChecks:0};
function bankCheck(V,G,cycled=false){
 let bank=new Map();
 for(let j=0;j<V.length;j++){
  let Z=V[j],layer=[Z];
  for(let l=0;l<=4;l++){
   for(let y of layer)if(y%2n){
    let w=trace(y,l);if(w.x!==Z)throw Error("suffix");stats.suffixTargets++;
    for(let a=1;a<=10;a++)for(let b=1;b<=16;b++){
     let m=P(3n,a),n=P(2n,a)*(P(2n,b)*y+1n);if(n%m)continue;
     let x=n/m-1n;if(x<1n)continue;
     let full=trace(x,a+b+l);if(full.x!==Z||full.g!==a+w.g||full.w!=="1".repeat(a)+"0".repeat(b)+w.w)throw Error("literal suffix route");
     const h=a+b+l;let key;
     if(cycled){let r=50-h,tail=trace(Z,r);key=[w.w,tail.x,full.g+tail.g].join(",")}
     else key=[w.w,h-j,full.g-G[j]].join(",");
     if(!bank.has(key))bank.set(key,[]);
     bank.get(key).push({x,a,b,l,j,y,Z,s:w.g,C:w.N,h});stats.suffixInverseSources++;
    }
   }
   let next=[];for(let z of layer){next.push(2n*z);if(z%3n===2n)next.push((2n*z-1n)/3n)}layer=next;
  }
 }
 for(let F of bank.values()){
  F.sort((s,t)=>s.h-t.h);
  for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){
   let u=F[i],v=F[j];if(u.x===v.x)continue;
   let d=v.a-u.a,e=v.b-u.b;if(d<0||e<0||d+e===0)throw Error("collision order");
   let q=trace(u.Z,d+e);
   if(q.x!==v.Z||q.g!==d)throw Error("physical cancellation");
   let P0=P(3n,d),Q=P(2n,d+e),M=P(3n,u.s),z=(P0-Q)*u.C+P(2n,u.l)*q.N;
   if(z%M)throw Error("integer pulled offset");let N=z/M;
   if(Q*v.y!==P0*u.y+N)throw Error("pulled affine");
   let C=P(2n,u.b)*N+P(2n,d)-P0;
   if(C===0n||P(3n,u.a+d)*(v.x-u.x)!==P(2n,u.a)*C||C%P(3n,u.a+d))throw Error("source divisibility");
   if((C<0n?-C:C)>=P(2n,u.l+2+v.b)*P0||P(3n,u.a)>=P(2n,u.l+2+v.b))throw Error("suffix size");
   stats.suffixCollisionPairs++;stats.sourceDivisibility++;if(d===0)stats.zeroDOccurrences++;
   if(u.b<u.a&&v.b<v.a){stats.shortSuffixPairs++;if(d===0)stats.zeroDShortPairs++;
    if(u.a>=4*(u.l+2)){if(P(2n,v.a-u.l-2)<=P(3n,u.a)||v.a<=u.a||(v.x-u.x)%P(2n,u.a))throw Error("large short-fibre growth");stats.growthConstraints++}
   }
  }
 }
}
for(let start of [27n,47n,837799n,670617279n,999999999n]){
 let V=[],G=[0],seen=new Set(),x=start;while(!seen.has(x)&&V.length<250){seen.add(x);V.push(x);G.push(G[G.length-1]+Number(x%2n));x=T(x)}bankCheck(V,G);
}
bankCheck([1n,2n],[0,1],true);
for(let n=1n;n<=2500n;n++){
 let x=n,r=0,g=0,prev=0,clock=0,k=n.toString(2).length;
 for(let i=0;i<100;i++){
  let b=Number(x%2n);if(b&&!prev)r++;g+=b;prev=b;x=T(x);clock++;stats.clockTicks++;
  if(r<=3){let num=0n,den=1n;for(let j=0;j<r;j++){num=num*5n+P(8n,j);den*=5n}
   // direct rational upper sum_{j<r}(8/5)^j, using common denominator
   let D=P(5n,r),N=0n;for(let j=0;j<r;j++)N+=P(8n,j)*P(5n,r-j);
   if(BigInt(g)*D>BigInt(k+1)*N)throw Error("run count ceiling");
   if(BigInt(clock)*5n*D>8n*BigInt(k+1)*N+5n*D*BigInt(k+r+1))throw Error("clock ceiling");
   stats.clockWords++;
  }
 }
}
function run(u){let a=val(u+1n,2n),w=val(u+1n,3n),R=(u+1n)/(P(2n,a)*P(3n,w)),z=P(3n,a+w)*R-1n,b=val(z,2n),v=z/P(2n,b);return{a,w,R,b,v}}
function checkRun(u){let {a,w,R,b,v}=run(u),s=val(v+1n,3n),t=a+w,h=b%2?0:1+val(BigInt(b),3n);
 if(P(2n,b)*(v+1n)!==P(3n,t)*R+P(2n,b)-1n)throw Error("run relation");
 if(t!==h&&s!==Math.min(t,h))throw Error("nonresonant valuation");
 if(t===h){if(s<t)throw Error("resonance lower");stats.valuationResonant++}
 if(s>h){if(t!==h||(P(3n,t)*R+P(2n,b)-1n)%P(3n,s))throw Error("deep compression guard");stats.largeValuationControls++}
 let m=Math.min(w,s);if(m>=1){if(b%2||BigInt(b)<2n*P(3n,m-1))throw Error("adjacent deep clock");stats.adjacentDeepControls++}
 stats.valuationTransitions++;
}
for(let u=1n;u<=100001n;u+=2n)checkRun(u);
// Produce nonvacuous deep resonant landings: for b=2 and a=1,
// choose v=3^h*c-1 (odd, unit), u=2*(4v+1)/3-1.
for(let h=2;h<=18;h++)for(let c of [2n,4n,10n]){
 let v=P(3n,h)*c-1n,n=2n*(4n*v+1n);
 if(n%3n)throw Error("constructed residue");
 let u=n/3n-1n,r=run(u);
 if(r.v!==v||r.a!==1||r.b!==2||r.w!==0||val(v+1n,3n)<h)throw Error("constructed resonance");
 checkRun(u);stats.constructedResonances++;
}
// Produce adjacent deep valuations at the required large even clocks.
for(let h=1;h<=6;h++){
 let b=Number(2n*P(3n,h-1)),m=P(2n,b+1);
 // 3^(h+1)*R == 1+2^b mod 2^(b+1); R odd and coprime3.
 let R=mod((1n+P(2n,b))*inv(P(3n,h+1),m),m);while(R%3n===0n)R+=m;
 let u=2n*P(3n,h)*R-1n,r=run(u);
 if(r.a!==1||r.w!==h||r.b!==b||val(r.v+1n,3n)!==h)throw Error("constructed adjacent deep");checkRun(u);stats.constructedDeepPairs++;
}
// Certified CE98 witnesses retain distinct physical clock/phase offsets.
for(let A of [4,8]){
 let D=16*3**A,Y=29n,X=41n*Y*P(2n,D-5);
 for(let y of [1n,5n,7n,11n,13n,17n,19n,23n,29n]){
  let old=-1,H=[];
  for(let a=1;a<=A;a++){
   let M=P(3n,a),b=Math.ceil(D/4)+a,z=P(2n,b)*y;
   while(z%M!==M-1n){z*=2n;b++}
   let x=P(2n,a)*(z+1n)/M-1n,j=0;
   // use bit length to avoid very large repeated doubling
   j=X.toString(2).length-x.toString(2).length;let n=x*P(2n,j);
   if(n<X){j++;n*=2n}if(n/2n>=X){j--;n/=2n}
   let h=j+a+b;
   if(n<X||n>=2n*X||h<=old||(old>=0&&h-old>2))throw Error("phase monotonicity");
   // verify the exact affine clock certificate without replaying all leading evens
   if(n/P(2n,j)!==x||trace(x,a).x!==z||z/P(2n,b)!==y)throw Error("phase route");
   H.push(h);old=h;stats.phaseWitnesses++;stats.phaseClockChecks++;
  }
  for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){if(H[i]===H[j])throw Error("phase");stats.phaseDistinctPairs++}
 }
}
// Nonvacuous short-even collision with a genuine common one-bit suffix.
let x1=1991675n,x2=1991679n,u=trace(x1,3),v=trace(x2,19),s1=trace(u.x,1),s2=trace(v.x,1);
if(u.x!==2240635n||v.x!==224317n||s1.w!=="1"||s2.w!=="1")throw Error("explicit suffix words");
let z=trace(s1.x,16),N=((P(3n,8)-P(2n,16))*s1.N+2n*z.N)/3n;
let C=2n*N+P(2n,8)-P(3n,8);
if(z.x!==s2.x||z.g!==8||P(3n,10)*(x2-x1)!==4n*C||C%P(3n,10)||trace(x1,20).x!==trace(x2,20).x||trace(x1,20).g!==trace(x2,20).g)throw Error("nonvacuous short suffix");
stats.explicitShortSuffix=1;
return stats;
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyCE100_104(),null,2));
