// Exact finite checks for CE115--121. node verify_ce115_121.js
function verifyCE115_121(){
const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n,P=(p,k)=>BigInt(p)**BigInt(k),abs=x=>x<0n?-x:x,mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let b=m,u=1n,v=0n;for(a=mod(a,m);b;){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("inverse");return mod(u,m)}
const st={localBaseRows:0,localCompanionRows:0,rawDigits:0,successfulRaw:0,forcedCompanions:0,evenClasses:0,gradeTransitions:0,gradeGraphEdges:0,gradeGraphStates:0,gradeGraphLive:0,physicalCarryReplays:0,physicalTicks:0,constructedFamilies:0,constructedBlocks:0,collisionPairBlocks:0,shortRunChecks:0};
function tr(c,h){let g=0;for(let i=0;i<h;i++){g+=Number(c%2n!==0n);c=T(c)}return {c,g}}
function stop(c,j,b){let e=0,h=0;while(c!==-1n&&e<=j+b){if(c%2n===0n)e++;c=T(c);h++;if(h>100000)throw Error("carry stop guard")};return {c,e,h,ok:c===-1n&&e<=j+b,J:j+b-e}}
function raw(b,d,wn,wd){return BigInt(d)*wd>-P(2,b)*wn&&BigInt(d)*wd<(P(2,b)-1n)*wd+P(2,b)*wn&&(b===1?d%3!==0&&(d%2===0||d===1):(d-2**b)%3===0)}
function row(b,d,k,R,B,wn,wd){
 const width=(P(2,b)-1n)*wd+P(2,b)*wn,maxwidth=(P(2,B)-1n)*wd+P(2,B)*wn;
 if(abs(BigInt(k))*wd>=width)return [];
 let c=BigInt(k-1-d),g=0;
 for(let i=0;i<b;i++){g+=Number(c%2n!==0n);c=T(c)}
 if(g===0&&c!==-1n)return [];
 let a=[],r=0;
 while(g>=0){
  if(c===-1n){a.push([Math.max(R,r),"+",g,-1]);break}
  if(r>=R&&(g>0||abs(c+1n)*wd<maxwidth))a.push([r,"=",g,Number(c)]);
  if(c%2n===0n)g--;c=T(c);r++;if(r>10000)throw Error("row stop guard")
 }
 return a
}
function base(R,B,wn,wd){let a=[];for(let b=1;b<=B;b++)for(let d=-100;d<=100;d++)if(raw(b,d,wn,wd)){st.localBaseRows++;for(let q of row(b,d,0,R,B,wn,wd))a.push([b,d,...q])}return a}
const eq=(a,b,msg)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(msg+": "+JSON.stringify(a))}
eq(base(4,2,3n,1n),[[1,1,4,"+",0,-1],[1,4,4,"=",0,-10],[2,-8,4,"=",0,10],[2,1,4,"+",1,-1],[2,4,4,"=",0,-5],[2,4,5,"=",0,-7],[2,4,6,"=",0,-10]],"B2 base");
eq(base(6,3,21n,10n),[[1,1,6,"+",0,-1],[2,1,6,"+",1,-1],[2,4,6,"=",0,-10],[3,2,6,"+",1,-1],[3,5,6,"+",0,-1],[3,8,6,"=",0,-10],[3,20,6,"=",1,-82]],"B3 base");
function comp(k,R,B,wn,wd,sets){let a=[];for(let b=1;b<=B;b++)for(let d of sets[b]){st.localCompanionRows++;for(let q of row(b,d,k,R,B,wn,wd))a.push([b,d,...q])}return a}
let sets={1:[1,4],2:[-8,1,4]};
eq(comp(11,4,2,3n,1n,sets),[[2,1,4,"=",0,13]],"+11");
eq(comp(14,4,2,3n,1n,sets),[[2,4,4,"=",0,13]],"+14");
sets={1:[1,4],2:[1,4]};
eq(comp(-9,4,2,3n,1n,sets),[],"-9");eq(comp(-6,4,2,3n,1n,sets),[],"-6");
eq(comp(-4,4,2,3n,1n,sets),[[2,4,4,"=",0,-10]],"-4");
eq(comp(-9,6,3,21n,10n,{1:[1],2:[1,4],3:[5,8]}),[],"B3 -9");
if(8n*P(2,7)*238n>=13n*P(3,7)*10n)throw Error("next-run slack guard");
if(3n*248n-5n>=820n)throw Error("grade correction guard");
let C=[[],[],[],[]];for(let q=1;q<=8;q++){let r=stop(-BigInt(q),0,3);if(r.ok&&r.e<=3){C[r.e].push(q);st.evenClasses++}}
eq(C,[[1],[2],[3,4],[6,8]],"small even depth classes");
const B=12,R=42;if(P(3,R)<=P(2,R+2*B))throw Error("thin slack");
function replay(c,L,h){let a=tr(c,h),b=tr(L+c,h);if(a.g!==b.g||b.c!==P(3,a.g)*(L/P(2,h))+a.c)throw Error("signed affine replay");st.physicalCarryReplays++;st.physicalTicks+=h;return b}
for(let b=1;b<=B;b++){
 let good=[];
 for(let d=0;d<2**b;d++)if(b===1?d===1:(d-2**b)%3===0){
  let c=-BigInt(d+1),r=stop(c,0,b);st.rawDigits++;if(r.h>b+R)throw Error("digit horizon");
  if(!r.ok)continue;st.successfulRaw++;
  let q=r.e>=4?3n*P(2,r.e-2):r.e>=2?P(2,r.e):BigInt(d+1);
  let s=stop(-q,0,b);if(!s.ok||s.e!==r.e||s.h>b+R)throw Error("companion grade");
  let L=P(2,b+R),h=b+R,one=replay(c,L,h),two=replay(-q,L,h);
  if(one.c!==two.c||one.g!==two.g)throw Error("equal counted endpoint");
  st.forcedCompanions++;
  if(b>=2&&q%4n===0n&&(L-q)%3n!==0n)continue;
  if(r.e>=4||r.e===2)throw Error("unexcluded even class");
  if(b===1?d!==1:b%2===0?d!==1:d!==5)throw Error("deterministic digit");
  good.push(d);
 }
 eq(good,[b===1||b%2===0?1:5],"allowed raw digit");
}
const F=Array.from({length:B},()=>Array(B+1).fill(null));
for(let j=0;j<B;j++)for(let b=1;b<=B;b++){
 let d=b===1||b%2===0?1:5,c=-P(3,j)*BigInt(d)-1n,r=stop(c,j,b);st.gradeTransitions++;
 if(r.h>b+R)throw Error("grade horizon");
 if(r.ok){if(r.J<0||r.J>=B||abs(c)>P(2,r.e))throw Error("grade bound");F[j][b]=r.J}
 let expected=j<=1?(b===1?0:b%2===0?b-1:b-3):([6,7].includes(j)&&[8,10,12].includes(b)?b-7:null);
 if(F[j][b]!==expected)throw Error("grade transition "+j+","+b);
}
let Q=[1n],seen=new Set(Q),E=[];for(let i=0;i<Q.length;i++)for(let b=1;b<=B;b++){
 let z=1n,ok=true;for(let j=0;j<B;j++)if(Q[i]>>BigInt(j)&1n){let a=F[j][b];if(a===null){ok=false;break}z|=1n<<BigInt(a)}
 if(ok){E.push([Q[i],b,z]);if(!seen.has(z)){seen.add(z);Q.push(z)}}
}
let live=new Set(seen);for(;;){let a=new Set([...live].filter(s=>E.some(([p,b,q])=>p===s&&live.has(q))));if(a.size===live.size)break;live=a}
let le=E.filter(([p,b,q])=>live.has(p)&&live.has(q));
eq([...new Set(le.map(x=>x[1]))].sort((a,b)=>a-b),[1,2,3,8,9],"live alphabet");
eq(le.filter(x=>x[1]>3).map(([p,b,q])=>[String(p),b,String(q)]),[["1",8,"129"],["1",9,"65"],["3",8,"129"],["3",9,"65"],["129",8,"131"],["65",8,"131"],["131",8,"131"]],"live high edges");
st.gradeGraphEdges=E.length;st.gradeGraphStates=seen.size;st.gradeGraphLive=live.size;
let seed=912381;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function family(rs,bs){
 let A=1n,C=0n,Q=1n;for(let i=0;i<bs.length;i++){let d=bs[i]===1||bs[i]%2===0?1:5;C=P(3,rs[i])*C+BigInt(d)*Q;A*=P(3,rs[i]);Q*=P(2,bs[i]+rs[i+1])}
 let m=mod(-C*inv(A,Q),Q)+Q,M=[m];for(let i=0;i<bs.length;i++){let d=bs[i]===1||bs[i]%2===0?1:5,v=P(3,rs[i])*m+BigInt(d),q=P(2,bs[i]+rs[i+1]);if(v%q)throw Error("CRT lift");m=v/q;M.push(m)}
 let z=M.map((m,i)=>P(3,rs[i])*m-1n);
 let x=z[0],j=0;
 for(let i=0;i<bs.length;i++){let b=bs[i],h=b+rs[i+1],r=tr(x,h);j+=r.g-rs[i+1];if(j<0||r.c!==P(3,j)*(z[i+1]+1n)-1n)throw Error("physical transducer");x=r.c;st.constructedBlocks++;st.physicalTicks+=h}
 if(bs.every(b=>b<=3)&&j>1)throw Error("small grade");
 if(bs[0]>=8){let a=z[0],y=P(2,bs[0])*(P(2,rs[1])*M[1]-1n),ja=0,jy=0;
  if(a===y)throw Error("distinct sources");for(let i=0;i<bs.length;i++){let h=bs[i]+rs[i+1],u=tr(a,h),v=tr(y,h);ja+=u.g-rs[i+1];jy+=v.g-rs[i+1];a=u.c;y=v.c;if(ja===jy||a===y)throw Error("persistent unequal grade");st.collisionPairBlocks++;st.physicalTicks+=2*h}}
 st.constructedFamilies++;
}
for(let z=0;z<100;z++){let n=3+rand()%5,B=z%2+2,R=B===2?4:6;family(Array.from({length:n+1},()=>R+rand()%7),Array.from({length:n},()=>1+rand()%B))}
for(let z=0;z<24;z++){let n=3+rand()%6;family(Array.from({length:n+1},()=>42+rand()%4),[z%2?8:9,...Array(n-1).fill(8)])}
for(let [d,k] of [[2,0],[1,-1]]){let c=BigInt(k-1-d),z=tr(c,2);if(z.c!==-2n||z.g!==1)throw Error("short run transport");st.shortRunChecks++}
return st}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyCE115_121(),null,2));
