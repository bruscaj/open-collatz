/* IG138–143 exact finite controls. No actual divergent component constructed. Run node verify_ig138_143.js. */
function verify_ig138_143(){
 const assert=(v,m)=>{if(!v)throw Error(m)},mod=(a,m)=>((a%m)+m)%m,abs=x=>x<0n?-x:x,bit=x=>Number(mod(x,2n));
 const unit=x=>mod(x,3n)!==0n;
 const pow=(b,n)=>b**BigInt(n);
 const T=(x,D=1n)=>bit(x)?(3n*x+D)/2n:x/2n;
 const kids=(x,D=1n)=>{let a=[{x:2n*x,b:0}];if((2n*x-D)%3n===0n){let y=(2n*x-D)/3n;if((x>0n&&y>0n)||(x<0n&&y<0n))a.push({x:y,b:1});}return a;};
 function bank(x,d,D=1n){let m=[{x,p:0,w:""}];for(let i=0;i<d;i++){let next=[];for(let v of m)for(let u of kids(v.x,D))next.push({x:u.x,p:v.p+u.b,w:v.w+u.b});m=next;}return m;}
 function max(b){return Math.max(...b.map(v=>v.p))}
 function trace(x,d,D=1n){let a=[x],p=[0];for(let i=0;i<d;i++){p.push(p[i]+bit(x));x=T(x,D);a.push(x)}return {a,p}}
 function v2(x){let a=0;while(x%2n===0n){a++;x/=2n;}return a}
 function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}assert(a===1n,"inv");return mod(u,m)}
 let unitBanks=0,unitGrow=0,deadTransforms=0,deadAge=0,deadMultiplicity=0,finiteCuts=0,finiteBranches=0,finiteGradeHist=0,cycleCount=0,cycleTicks=0,liftBanks=0,liftWordIdentities=0,liftMax=0,liftMargins=0,affine=0,negativeTerminal=0;
 for(let w=1n;w<=80n;w++){
  if(!unit(w))continue;
  let prev=[];
  for(let d=0;d<=12;d++){
   let b=bank(w,d),u=b.filter(v=>unit(v.x)),m=max(b),p=max(u);assert(m-p===0||m-p===1,"pruned deficit");prev.push(p);unitBanks++;
   if(d>=4){assert(p>=prev[d-4]+1,"unit gain four");unitGrow++;}
   let lookup=new Map(b.map(v=>[String(v.x),v.p])),map=new Map();
   for(let v of b)if(!unit(v.x)){
    let a=v2(v.x),z=3n*v.x+pow(2n,a),h=m-v.p;
    assert(lookup.get(String(z))===v.p-1&&unit(z),"dead unit sibling");deadTransforms++;
    assert(a<=4*(h+2)-1,"dead age");deadAge++;
    let key=String(z);if(!map.has(key))map.set(key,[]);map.get(key).push(a);
    let A=trace(v.x,a+1),B=trace(z,a+1);assert(A.a[a+1]===B.a[a+1]&&A.p[a+1]===1&&B.p[a+1]===0,"sibling exact merge");affine++;
   }
   for(let [key,ages] of map){let z=BigInt(key);let pz=lookup.get(key),h=m-pz-1;assert(new Set(ages).size===ages.length&&ages.length<=1+Math.floor((4*h+7)/6),"multiplicity");for(let a of ages)assert(mod(z,9n)===mod(pow(2n,a),9n),"age mod6");deadMultiplicity++;}
  }
 }
 // Finite analogue of an anchored grade bank: near-optimal source weights into a common target.
 for(let w=1n;w<=65n;w++)for(let d=3;d<=10;d++){
  let b=bank(w,d),m=max(b),anchor=b.find(v=>v.p===m),A=trace(anchor.x,d),G=1;
  let high=b.filter(v=>v.p>=m-G),routes=high.map(v=>trace(v.x,d));
  let n=0;while(n<=d&&!routes.every(v=>v.a[n]===A.a[n]))n++;
  assert(n<=d,"finite synchronization");
  for(let t=n;t<=d;t++){
   let z=A.a[t],P=A.p[t],tail=m-P,bb=bank(z,t);assert(max(bb)===P,"prefix optimum");
   for(let h=0;h<=G;h++)assert(bb.filter(v=>v.p===P-h).length===high.filter(v=>v.p===m-h).length,"histogram stable");finiteGradeHist++;
   if(t>n){for(let y of kids(z))if(y.x!==A.a[t-1]){
    assert(y.b+max(bank(y.x,t-1))<=P-G-1,"Bellman margin");finiteBranches++;
   }}
   for(let y of bank(w,d-t)){
    if(y.x===z)continue;
    let h=m-y.p,mt=max(bank(y.x,t));assert(mt<=h-G-1,"other branch cut");finiteCuts++;
   }
  }
 }
 // Signed negative nonperiodic target: verify exact distinctness and affine products.
 for(let a of [-2n,-3n,-4n,-6n,-14n,-34n]){
  if(a===-34n)continue; // -34 is on the known -17 cycle
  for(let d=1;d<=12;d++)for(let v of bank(a,d)){
   let R=trace(v.x,d);assert(R.a[d]===a&&R.p[d]===v.p,"signed tree replay");
   assert(new Set(R.a.map(String)).size===d+1,"nonperiodic simple");negativeTerminal++;
  }
 }
 function cycleFromWord(w){let C=0n,p=0;for(let i=0;i<w.length;i++){let b=Number(w[i]);C=(b?3n:1n)*C+BigInt(b)*pow(2n,i);p+=b}let D=pow(3n,p)-pow(2n,w.length);if(D<=0n)return null;let a=-C,R=trace(a,w.length,D);assert(R.a[w.length]===a&&R.p[w.length]===p,"rational cycle");assert(R.a.slice(0,-1).map(bit).join("")===w,"periodic parity");assert(R.a.every(x=>x<0n)&&unit(D),"negative denom");return {D,a,R,p,P:w.length}}
 let words=["1","110","11110111000","1110110","11011010","11101011010","111110000","10110110110110","11010110110110"];
 for(let w of words){
  let C=cycleFromWord(w);if(!C)continue;cycleCount++;cycleTicks+=C.P;
  let {D,a,P,p}=C;
  for(let phase=0;phase<Math.min(P,4);phase++){
   let z=C.R.a[phase];
   for(let d=1;d<=15;d++){
    let B=bank(z,d,D),m=max(B),M=pow(3n,m+1),W=M+mod(z*inv(D,M),M),pos=bank(W,d);
    assert(pos.length===B.length&&max(pos)===m,"adaptive precision");let map=new Map(pos.map(v=>[v.w,v]));liftBanks++;liftMax++;
    for(let v of B){let u=map.get(v.w);assert(u&&u.p===v.p,"inverse word lift");
     assert((D*u.x-v.x)*pow(3n,v.p)===(D*W-z)*pow(2n,d),"affine lift relation");liftWordIdentities++;
    }
    let opt=B.find(v=>v.p===m),po=map.get(opt.w),S=trace(opt.x,d,D),U=trace(po.x,d);
    for(let t=1;t<=d;t++){
     assert(S.p[t]===U.p[t]&&max(bank(S.a[t],t,D))===S.p[t]&&max(bank(U.a[t],t))===U.p[t],"optimal prefix both");
     let sm=kids(S.a[t],D),pm=kids(U.a[t]);for(let ch of sm){let ch2=pm.find(v=>v.b===ch.b);assert(ch2&&max(bank(ch.x,t-1,D))===max(bank(ch2.x,t-1)),"branch margin lift");liftMargins++;}
    }
   }
  }
 }
 // Explicit actual positive all-odd optimal, sibling unit and full inverse margin at every branch.
 for(let d=1;d<=24;d++){
  let z=2n*pow(3n,d)-1n, y=3n*z+1n;assert(unit(z)&&unit(y)&&bit(z)===1&&T(z)===T(y),"unit siblings");
  if(d<=18){assert(max(bank(z,d))===d&&max(bank(y,d))===max(bank(-2n,d)),"negative sibling optimum");}
 }
 return {unit_banks:unitBanks,unit_four_clock_extensions:unitGrow,dead_companion_transforms:deadTransforms,dead_age_bounds:deadAge,dead_multiplicity_bounds:deadMultiplicity,exact_short_mergers:affine,finite_cut_inequalities:finiteCuts,finite_Bellman_margins:finiteBranches,grade_histogram_stability:finiteGradeHist,signed_nonperiodic_simple_paths:negativeTerminal,rational_cycles:cycleCount,rational_cycle_ticks:cycleTicks,adaptive_lift_banks:liftBanks,lift_word_identities:liftWordIdentities,lift_maxima:liftMax,lift_branch_margin_checks:liftMargins};
}
console.log(JSON.stringify(verify_ig138_143(),null,2));
