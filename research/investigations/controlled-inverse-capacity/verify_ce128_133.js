// CE128--133: exact finite interface controls. Run node verify_ce128_133.js.
// Scalar profiles and finite max-grade layers are NOT actual divergent components.
function verifyCE128_133(){
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n,P=(p,k)=>BigInt(p)**BigInt(k),abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function Q(a,b=1n){if(b<=0n)throw Error("denominator");let d=gcd(a,b);return [a/d,b/d]}
 const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0};
 const one=Q(1n),step=b=>b?Q(3n,2n):Q(1n,2n);
 const st={finiteLayers:0,finiteMinimumSources:0,phaseGradeChecks:0,phaseShiftChecks:0,recordPrefixes:0,protectedPrefixChecks:0,relativeOccupationChecks:0,endpointWindowChecks:0,dpHorizonChecks:0,dpExhaustiveWords:0,dpProtectedWordsSmall:0,dpMidHitWordsSmall:0,scalarHumpProfiles:0,scalarPhaseSteps:0,scalarTailChecks:0,scalarCapChecks:0,collisionPairs:0,collisionTicks:0,collisionGradeChecks:0};
 function trace(x,h){let g=0,w="",v=[x];for(let i=0;i<h;i++){let bit=Number(x%2n!==0n);g+=bit;w+=bit;x=T(x);v.push(x)}return {x,g,w,v}}
 // Finite inverse max-grade layers, exact homogeneous virtual scale to a fixed terminal.
 for(let y=1n;y<=90n;y++){
  let L=[{x:y,g:0}],F=[],G=[],S=[];
  for(let d=0;d<=15;d++){
   if(d){let N=[];for(let z of L){N.push({x:2n*z.x,g:z.g});if(z.x%3n===2n)N.push({x:(2n*z.x-1n)/3n,g:z.g+1})}L=N}
   let g=Math.max(...L.map(z=>z.g));G[d]=g;F[d]=L.filter(z=>z.g===g);S[d]=Q(y*P(2,d),P(3,g));st.finiteLayers++;st.finiteMinimumSources+=F[d].length;
   if(d){let nu=G[d]-G[d-1];if(nu!==0&&nu!==1||cmp(S[d-1],mul(S[d],step(nu))))throw Error("virtual shift");st.phaseShiftChecks++}
  }
  for(let d=1;d<=15;d++)for(let z of F[d]){
   let x=z.x,g=0,record=S.slice(0,d).every(s=>cmp(s,S[d])>=0),A=S[d],r=Q(0n);
   for(let j=0;j<=d;j++){
    let grade=G[d-j]-G[d]+g;
    if(grade<0||cmp(mul(S[d-j],Q(P(3,grade))),A)||cmp(Q(x),A)>0)throw Error("actual grade");
    st.phaseGradeChecks++;
    r=add(r,div(one,S[d-j]));
    if(record){if(P(3,g)<P(2,j))throw Error("record protection");st.protectedPrefixChecks++}
    if(j<d){let b=Number(x%2n!==0n);g+=b;x=T(x);A=mul(A,step(b))}
   }
   if(x!==y||g!==G[d])throw Error("terminal");
   if(!record)continue;
   st.recordPrefixes++;
   let Q0=mul(r,mul(S[d],Q(P(3,g),P(2,d))));
   for(let K of [1,2,4,16]){
    let n=0;for(let j=0;j<d;j++)if(cmp(S[d-j],mul(Q(BigInt(K)),A))<=0)n++;
    if(cmp(Q(BigInt(n)),mul(Q(BigInt(K)),Q0))>0)throw Error("relative occupation");
    st.relativeOccupationChecks++;
   }
   for(let ell=1;ell<=Math.min(d,5);ell++){
    let gv=G[ell]-G[0],num=P(3,gv),den=P(2,ell);
    if(cmp(Q(num,den),div(A,S[ell]))!==0||cmp(Q(num,den),div(A,S[d]))>0)throw Error("late window");
    st.endpointWindowChecks++;
   }
  }
 }
 // DP on exact protected parity words; compare independent exhaustive enumeration.
 // A middle hit means 0 <= g_j-theta*j <= K at some j in middle third.
 function dp(h,K){
  let a=Array.from({length:h+1},()=>[0n,0n]);a[0][0]=1n;
  const p2=Array.from({length:h+1},(_,i)=>P(2,i)),p3=Array.from({length:h+K+1},(_,i)=>P(3,i));
  for(let j=1;j<=h;j++){
   let z=Array.from({length:h+1},()=>[0n,0n]);
   for(let g=0;g<j;g++)for(let b=0;b<=1;b++){
    let q=g+b;if(p3[q]<p2[j])continue;
    let hit=j>=Math.ceil(h/3)&&j<=Math.floor(2*h/3)&&p3[q]<=p2[j]*p3[K];
    z[q][hit?1:0]+=a[g][0];z[q][1]+=a[g][1];
   }a=z;
  }return a.reduce((v,x)=>[v[0]+x[0]+x[1],v[1]+x[1]],[0n,0n]);
 }
 for(let h=3;h<=14;h++)for(let K of [0,1,2]){
  let d=dp(h,K),N=0n,B=0n;
  for(let w=0;w<2**h;w++){
   let g=0,ok=true,hit=false;st.dpExhaustiveWords++;
   for(let j=1;j<=h;j++){g+=(w>>(j-1))&1;if(P(3,g)<P(2,j)){ok=false;break}
    if(j>=Math.ceil(h/3)&&j<=Math.floor(2*h/3)&&P(3,g)<=P(2,j)*P(3,K))hit=true}
   if(ok){N++;if(hit)B++}
  }
  if(N!==d[0]||B!==d[1])throw Error("DP parity count");
  st.dpHorizonChecks++;st.dpProtectedWordsSmall+=Number(N);st.dpMidHitWordsSmall+=Number(B);
 }
 for(let h of [32,64,128,256,512]){let a=dp(h,0),b=dp(h,1),c=dp(h,4);if(a[0]!==b[0]||b[0]!==c[0]||a[1]>b[1]||b[1]>c[1]||c[1]>c[0])throw Error("DP nesting");st.dpHorizonChecks+=3}
 // Proper scalar hump: ascend to rank N, neutral mechanical plateau, descend near 1,
 // then 110 forever (remaining normalized reciprocal V=19 at its start).
 for(let N of [32,64,128,256,512,1024]){
  let S=[one],w=[];const push=b=>{w.push(b);S.push(mul(S.at(-1),step(b)));st.scalarPhaseSteps++};
  while(cmp(S.at(-1),Q(BigInt(N)))<0){for(let b of [1,1,0])push(b)}
  let g=0;for(let j=1;j<=N;j++){let old=g;while(P(3,g)<P(2,j))g++;push(g-old)}
  while(cmp(mul(S.at(-1),Q(3n,4n)),one)>=0){push(1);push(0)}
  let end=S.at(-1);if(S.some(s=>cmp(s,one)<0)||cmp(end,Q(4n,3n))>=0)throw Error("scalar floor");
  if(w.join("").includes("0000"))throw Error("scalar zero guard");
  let R=div(Q(19n),end),R0=R;
  for(let j=w.length-1;j>=0;j--)R0=add(R0,div(one,S[j]));
  if(cmp(R0,Q(50n))>0)throw Error("bounded scalar reciprocal");
  st.scalarTailChecks++;
  for(let K of [2,4,8,16]){
   let low=S.slice(0,-1).filter(s=>cmp(s,mul(Q(BigInt(K)),end))<=0).length;
   if(cmp(Q(BigInt(low)),mul(Q(BigInt(K)),mul(end,R0)))>0)throw Error("scalar relative cap");
   if(low>100*Math.log2(K+1))throw Error("scalar cap diagnostic");
   st.scalarCapChecks++;
  }
  for(let ell of [4,8,12,16]){
   let z=w.slice(-ell).reduce((n,b)=>n+b,0),ratio=Q(P(3,z),P(2,ell));
   if(cmp(ratio,div(end,S[w.length-ell]))||cmp(ratio,end)>0)throw Error("scalar late word");
   st.endpointWindowChecks++;
  }
  st.scalarHumpProfiles++;
 }
 // ME1 actual short C-route arithmetic and grade relative to the virtual segment.
 function pair(a,b,wa,wb,virt){
  let u=trace(a,wa.length),v=trace(b,wb.length);
  if(u.w!==wa||v.w!==wb||u.x!==v.x||u.g!==v.g||u.v.slice(0,-1).some((x,i)=>x===v.v[i]))throw Error("first counted merger");
  if(wa.split("0").length-1!==2||wb.split("0").length-1!==2)throw Error("even budget");
  let j=0,k=0;
  for(let i=0;i<virt.length;i++){
   j+=Number(wa[i])-Number(virt[i]);k+=Number(wb[i])-Number(virt[i]);
   if(j<0||k<0||j>1||k>1)throw Error("C-route grade");
   st.collisionGradeChecks+=2;
  }
  if(j!==k)throw Error("terminal grade");
  st.collisionPairs++;st.collisionTicks+=wa.length+wb.length;
 }
 for(let r=1;r<=40;r++)for(let q=0;q<12;q++){
  let m=BigInt(4*q+1);while((P(3,r)*m)%4n!==3n)m++;
  let x=P(2,r)*m-1n,a=2n*x;
  for(let bit of ["0","1"])pair(a,a+1n,"0"+"1".repeat(r)+"01","1".repeat(r+1)+"00","0"+"1".repeat(r)+"0"+bit);
 }
 for(let y=3n;y<=1503n;y+=6n)pair(4n*y,4n*y+1n,"001","100","001");
 return st;
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyCE128_133(),null,2));
