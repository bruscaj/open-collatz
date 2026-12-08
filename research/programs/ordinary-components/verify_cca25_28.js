"use strict";
// Exact finite controls for CCA25–28. Run: node verify_cca25_28.js
function verify(){
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n, p2=k=>1n<<BigInt(k),p3=k=>3n**BigInt(k);
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const ds=[-4,-2,1,2,4,8];let tests=0,ticks=0;
 function step(h,r,m,d){
  let w=3n*(p2(r)*m-1n)+BigInt(h),g=1,word="";
  const target=(p3(r)*m+BigInt(d))/2n-1n;
  for(let j=0;j<=r;j++){let b=Number(w%2n);word+=b;g+=b-Number(j<r);w=T(w);ticks++;if(g<0)return {bad:true,word};}
  return {bad:false,g,h:w-p3(g)*target,word};
 }
 for(let r=2;r<=42;r++)for(let m0=100;m0<116;m0++){
  let m=BigInt(m0);
  for(let d of ds.filter(d=>((d&1)===Number(m%2n)))){
   const R=h=>step(h,r,m,d);
   assert(R(-1).bad,"-1 two even deficit");tests++;
   let a=R(8),b=R(5);
   if(r>=3){assert(a.bad&&b.bad,"8/5 cannot enter long odd run");tests+=2}
   else if(d===1){assert(!a.bad&&a.g===1&&a.h===8n&&!b.bad&&b.g===1&&b.h===5n,"8/5 preserve");tests+=2}
   else{assert(!a.bad&&a.g===0&&a.h===BigInt(6-d)/2n,"8 zero return");assert(!b.bad&&b.g===0&&b.h===BigInt(4-d)/2n,"5 zero return");tests+=2}
   let c=R(-4);
   if(r>=5){assert(c.bad,"-4 five-bit deficit");tests++}
   else if(r===2){if(d===1)assert(c.g===0&&c.h===-2n,"-4 r2 odd");else assert(c.g===1&&c.h===BigInt(-8-3*d)/2n,"-4 r2 even");tests++}
   else if(r===3){if(d===1)assert(c.g===0&&c.h===-3n,"-4 r3 odd");else assert(c.g===1&&c.h===BigInt(-14-3*d)/2n,"-4 r3 even");tests++}
   else if(r===4){if(d===1)assert(c.g===1&&c.h===-13n,"-4 r4 odd");else assert(c.g===0&&c.h===BigInt(-8-d)/2n,"-4 r4 even");tests++}
   if(r===2&&d===4){let q=R(-10);assert(q.g===1&&q.h===-17n,"double4");tests++}
   if(r===3&&d===-2){let q=R(-10);assert(q.g===0&&q.h===-5n,"double4 then -2");tests++}
  }
 }
 // All forward grade and singleton-return constraints on finite 110 words (BigInt).
 function invOdd(a,bits){let v=1n;for(let i=1;i<bits;i++)if((a*v-1n)%p2(i+1)!==0n)v+=p2(i);return v}
 let forwardCounts=[],forwardChecks=0;
 for(let k=1;k<=6;k++){
  let feasible=0,survive=0,mod=p2(3*k),inv=invOdd(p3(2*k),3*k);
  function check(a){
   feasible++;let B=0n;for(let j=0;j<k;j++)B=9n*B+p2(3*j)*BigInt(a[j]);
   let m0=((-B*inv)%mod+mod)%mod+mod,ms=[m0];
   for(let d of a){let u=9n*ms.at(-1)+BigInt(d);assert(u%8n===0n,"digit integrality");ms.push(u/8n);}
   for(let s=0;s<k;s++){
    let x=4n*ms[s]-1n,g=0;
    for(let h=1;h<=3*(k-s)+2;h++){g+=Number(x%2n);x=T(x);forwardChecks++;
     let v=2*Math.floor(h/3)+Math.min(2,h%3);
     if(g<v||h%3===0&&g===v&&x!==4n*ms[s+h/3]-1n)return;
    }
   }
   survive++;
  }
  function rec(a,l,u,den){if(a.length===k){check(a);return}
   for(let d of ds){let nd=8*den,ll=Math.max(0,9*l-d*den),uu=Math.min(nd,9*u-d*den);if(ll<uu)rec([...a,d],ll,uu,nd)}
  }
  rec([],0,1,1);forwardCounts.push({k,feasible,survive});
 }
 assert(forwardCounts.map(x=>x.survive).join()==="5,12,21,30,40,51","forward controls");
 // Exact correction bound for synthetic periodic high-run profiles and alphabet checks.
 let correctionProfiles=0,alphabetChecks=0,rootDiagnostics=[];
 function R(S){let r=1;while(p2(r+2*S)>=p3(r))r++;return r;}
 function U(w){let B=0n,g=0;for(let i=0;i<w.length;i++)if(w[i]==="1"){B=3n*B+p2(i);g++}return [B,p3(g)-p2(w.length)]}
 for(let S of [1,2,3,4,8,16,32,64]){
  let r=R(S);assert(p2(r+2*S)<p3(r)&&p2(r-1+2*S)>=p3(r-1),"exact threshold");
  if(S<=8){
   let blocks=[[r,S],[r+2,1],[r+1,Math.max(1,S-1)]];
   for(let j=0;j<blocks.length;j++){let w=blocks.slice(j).concat(blocks.slice(0,j)).map(([a,b])=>"1".repeat(a)+"0".repeat(b)).join(""),[B,D]=U(w);assert(B>D&&(B-D)*p2(S)<D,"exact correction cap");correctionProfiles++}
   for(let s=1;s<=S;s++){let a=Array.from({length:2**s},(_,i)=>i).filter(d=>s===1?d===1:d%3===2**s%3);assert(a.length===(s===1?1:Math.floor(2**s/3)),"digit alphabet count");alphabetChecks++}
  }
  let l=1.0000000001,u=2;for(let it=0;it<80;it++){let mid=(l+u)/2,weight=0;for(let s=1;s<=S;s++)weight+=(s===1?1:Math.floor(2**s/3))*mid**(-s);weight*=mid**(-r)/(1-1/mid);if(weight>1)l=mid;else u=mid}
  rootDiagnostics.push({S,R:r,exponent:Math.log2((l+u)/2)});
 }
 // Build exact positive finite d=1 recurrences with specified variable s=1,2 and r>=7.
 let profiles=0,blockChecks=0,liftTicks=0,mergeChecks=0,gradeChecks=0;
 for(const ss of [[1,1,1,1],[2,2,2,2],[1,2,1,2],[2,1,1,2],[2,2,1,1],[1,2,2,1]]){
  let rs=[7,8,11,9,7],A=1n,B=0n,L=0;
  for(let n=0;n<ss.length;n++){B=p3(rs[n])*B+p2(L+rs[n]);A*=p3(rs[n]);L+=rs[n]+ss[n];}
  let modulus=p2(L+rs.at(-1)),z0=((-B*invOdd(A,L+rs.at(-1)))%modulus+modulus)%modulus+modulus;
  let zs=[z0];for(let n=0;n<ss.length;n++){let u=p3(rs[n])*zs.at(-1)+p2(rs[n]);assert(u%p2(rs[n]+ss[n])===0n,"exact block recurrence");zs.push(u/p2(rs[n]+ss[n]));}
  for(let n=0;n<zs.length;n++)assert(zs[n]%p2(rs[n])===0n,"anchor odd run");
  for(let n=0;n<ss.length;n++){let x=zs[n]-1n,xn=zs[n+1]-1n,r=rs[n],s=ss[n];let results=[];
   for(let h of [0,1,2]){
    let y=h===0?x:3n*x+BigInt(h),g=h===0?0:1;
    for(let j=0;j<r+s;j++){g+=Number(y%2n)-Number(j<r);assert(g>=0&&g<=1,"finite grade-state bound");gradeChecks++;y=T(y);liftTicks++}
    let expected=h===2?(s===1?3n*xn+1n:3n*xn+2n):(s===1?xn:3n*xn+2n);
    assert(y===expected,"grade lift endpoint");results.push(y);blockChecks++;
   }
   assert(results[0]===results[1]&&(s!==2||results[0]===results[2]),"actual common time merger");mergeChecks++;
  }
  profiles++;
 }
 // Positive recurrence divisibility identities (finite arithmetic control only).
 let divisibilityChecks=0;
 for(let k=1;k<=18;k++){
  let m=p2(3*k)-1n,a=m;for(let j=0;j<k;j++){assert((9n*a+1n)%8n===0n,"finite all1");a=(9n*a+1n)/8n;}
  assert(a+1n===9n**BigInt(k),"all1 endpoint");divisibilityChecks++;
  // 128 m'=243m+14: select finite positive lift of congruence (115m+14)=0 mod128^k.
  let q=p2(7*k),r=((-14n*invOdd(115n,7*k))%q+q)%q+q,b=r;
  for(let j=0;j<k;j++){assert((243n*b+14n)%128n===0n,"finite alternating digits");b=(243n*b+14n)/128n;}
  assert(p2(7*k)*(115n*b+14n)===243n**BigInt(k)*(115n*r+14n),"alternating endpoint");divisibilityChecks++;
 }
 return {offsets:{tests,ticks},forwardCounts,forwardChecks,correctionProfiles,alphabetChecks,rootDiagnostics,gradeLifts:{profiles,blockChecks,liftTicks,mergeChecks,gradeChecks},divisibilityChecks,scope:"Exact finite positive lifts and formal profiles only; no actual divergent components observed. Root values are numerical diagnostics; infinite proofs written separately."}
}
console.log(JSON.stringify(verify(),null,2));
