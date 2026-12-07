// Exact finite controls for CE122--126. Run node verify_ce122_126.js.
function verifyCE122_126(){
const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n,P=(p,k)=>BigInt(p)**BigInt(k),abs=x=>x<0n?-x:x;
const st={localCarryBanks:0,localCarryRows:0,positiveCarryReplays:0,physicalTicks:0,slackGuards:0,periodicScalarModels:0,scalarPhaseSteps:0,tailProductChecks:0,scatteredChecks:0,densityChecks:0,sharedChecks:0,contractingMatchChecks:0,grammarChecks:0,momentInputChecks:0};
function eq(a,b,msg){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(msg+": "+JSON.stringify(a))}
function trace(x,h){let g=0;for(let i=0;i<h;i++){g+=Number(x%2n!==0n);x=T(x)}return {x,g}}
function rows(d,j,c){let z=BigInt(c)-P(3,j)*BigInt(d),g=j+Number(z%2n!==0n);z=T(z);st.localCarryBanks++;
 if(g===0&&z!==-1n)return [];
 let out=[],r=0;
 for(;;){
  if(g<0)break;
  if(z===-1n){out.push([Math.max(1,r),"+",g,-1]);break}
  if(r>0&&(g===0?abs(z+1n)<5n:4n*(-z)<23n*P(3,g)+1n))out.push([r,"=",g,Number(z)]);
  if(z%2n===0n)g--;z=T(z);r++;if(r>10000)throw Error("stop guard")
 }st.localCarryRows+=out.length;return out
}
eq(rows(2,0,-1),[[1,"=",0,-2]],"digit2");
eq(rows(1,0,-2),[[1,"=",0,-2]],"offset-1");
eq(rows(4,0,-1),[[1,"=",1,-10],[2,"=",0,-5]],"digit4");
eq(rows(-2,0,-5),[[1,"=",0,-2]],"offset-4,digit-2");
eq(rows(4,0,-5),[],"offset-4,digit4");
eq(rows(1,1,-10),[[1,"=",2,-28],[2,"=",1,-14]],"grade1 escape");
eq(rows(-2,0,-1),[[1,"=",0,1],[2,"=",0,2]],"digit-2");
eq(rows(1,0,2),[[1,"=",0,1],[2,"=",0,2]],"offset+3,digit1");
eq(rows(1,0,-1),[[1,"+",0,-1]],"physical digit1");
for(let [j,wNum,wDen,carry] of [[2,1n,4n,-28],[1,5n,8n,-14]]){
 let unum=2n*wDen+2n*wNum;if(4n*BigInt(-carry)*wDen<=(4n*unum-wDen)*P(3,j)+wDen)throw Error("tight correction");st.slackGuards++;
}
if((-2n+4n-2n)>0n)throw Error("+2 correction");st.slackGuards++;
for(let d of [-2,1,2,4])for(let [j,c] of [[0,-1],[0,-2],[0,-5],[0,1],[0,2],[1,-10]])for(let r=1;r<=12;r++)for(let m of [13n,17n,29n]){
 let lead=P(3,j)*P(2,r+1)*m,carry=BigInt(c)-P(3,j)*BigInt(d),h=r+1;
 let a=trace(lead+carry,h),b=trace(carry,h);if(lead+carry<=0n||a.g!==b.g||a.x!==P(3,j+b.g)*m+b.x)throw Error("signed lift");
 st.positiveCarryReplays++;st.physicalTicks+=h;
}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k));
const one=Q(1n),two=Q(2n),half=Q(1n,2n),threehalf=Q(3n,2n);
function periodicL(w){let a=one,s=Q(0n);for(let bit of w){s=add(s,a);a=mul(a,bit?Q(2n,3n):two)}if(cmp(a,one)>=0)throw Error("nonexpanding");return div(s,sub(one,a))}
function checkModel(S,L,word){
 let R=S.map((s,i)=>div(L[i],s));
 for(let i=0;i<word.length;i++){if(cmp(S[i+1],mul(S[i],word[i]?threehalf:half))||cmp(R[i+1],sub(R[i],div(one,S[i]))))throw Error("tail recurrence");st.scalarPhaseSteps++}
 for(let start=0;start<Math.min(25,word.length);start++)for(let h of [1,3,7,12,20]){
  let end=start+h;if(end>word.length)continue;let prod=one,g=0,selected=[];
  for(let i=start;i<end;i++){prod=mul(prod,sub(one,div(one,L[i])));g+=word[i];if((i+start)%3===0||i===start)selected.push(i)}
  if(cmp(prod,div(R[end],R[start]))||cmp(div(S[end],S[start]),Q(P(3,g),P(2,h))))throw Error("product identity");st.tailProductChecks++;
  if(cmp(div(R[start],R[end]),mul(div(L[start],Q(3n)),Q(P(3,g),P(2,h))))>0)throw Error('exponential moment pointwise input');st.momentInputChecks++;
  let K=selected.map(i=>L[i]).reduce((a,b)=>cmp(a,b)>=0?a:b),q=sub(one,div(one,K)),m=selected.length;
  if(cmp(div(R[end],R[start]),pow(q,m))>0)throw Error("scattered hazard");
  if(cmp(div(S[end],S[start]),div(one,mul(L[start],pow(q,m))))<0)throw Error("density lower");
  st.scatteredChecks++;st.densityChecks++;
 }
 let idx=[0,2,4,7,9].filter(i=>i<word.length),K=idx.map(i=>L[i]).reduce((a,b)=>cmp(a,b)>=0?a:b);
 if(idx.length){let q=sub(one,div(one,K)),H=idx.map(i=>S[i]).reduce((a,b)=>cmp(a,b)>=0?a:b),m=idx.length,last=idx.at(-1);
  if(cmp(R[0],div(Q(2n,3n),mul(H,pow(q,m))))<0)throw Error("label capacity");
  let H2=mul(two,H),sum=add(R[0],div(R[0],two));if(cmp(sum,div(Q(4n,3n),mul(H2,pow(q,m))))<0)throw Error("shared capacity");
  if(cmp(R[last+1],div(Q(2n,3n),H))<0)throw Error("last-hit guard");st.sharedChecks++;
 }
}
for(let p of [11,19,27,46,65,84,103,128]){
 let g=0;while(P(3,g)<=P(2,p))g++;
 let w=Array.from({length:p},(_,i)=>Math.floor((i+1)*g/p)-Math.floor(i*g/p));
 if(w.some((_,i)=>[0,1,2,3].every(j=>w[(i+j)%p]===0)))throw Error("zero run");
 let Lrot=w.map((_,i)=>periodicL(w.slice(i).concat(w.slice(0,i)))),S=[Q(1000000n)],L=[Lrot[0]],bits=[];
 for(let i=0;i<Math.min(2*p,150);i++){let bit=w[i%p];bits.push(bit);S.push(mul(S.at(-1),bit?threehalf:half));L.push(Lrot[(i+1)%p])}
 checkModel(S,L,bits);st.periodicScalarModels++;
}
for(let p of [5,8,13,16,21,29]){
 let g=0;while(P(3,g+1)<P(2,p))g++;let w=Array.from({length:p},(_,i)=>Math.floor((i+1)*g/p)-Math.floor(i*g/p)),bits=w.concat(w,w);
 let S=[Q(1000000000n)],L=Array(bits.length+1);L[bits.length]=Q(3n);
 for(let bit of bits)S.push(mul(S.at(-1),bit?threehalf:half));
 for(let i=bits.length-1;i>=0;i--)L[i]=add(one,mul(bits[i]?Q(2n,3n):two,L[i+1]));
 checkModel(S,L,bits);let prod=one;for(let i=0;i<bits.length;i++)prod=mul(prod,sub(one,div(one,L[i])));
 if(cmp(div(L[0],L.at(-1)),div(Q(P(2,p*3),P(3,g*3)),prod)))throw Error("mixed match identity");st.contractingMatchChecks++;
}
let N=Array(65).fill(0n);N[0]=1n;
for(let k=1;k<N.length;k++)for(let r=2;r<=k;r++)for(let s=0;s<=2;s++){if(s===2&&r<4)continue;let l=r+1+2*s;if(l<=k)N[k]+=N[k-l]}
for(let k=9;k<N.length;k++){if(N[k]!==N[k-1]+N[k-3]+N[k-5]+N[k-9])throw Error("grammar recurrence");st.grammarChecks++}
return st;
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyCE122_126(),null,2));
