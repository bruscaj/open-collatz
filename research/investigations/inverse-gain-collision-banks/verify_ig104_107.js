function verifyIG104107(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const P=(b,e)=>b**BigInt(e);
 const T=n=>n%2n?(3n*n+1n)/2n:n/2n;
 const mod=(a,m)=>(a%m+m)%m;
 function inv(a,m){if(m===1n)return 0n;let x=1n,y=0n,c=mod(a,m),d=m;while(d){let q=c/d;[c,d]=[d,c-q*d];[x,y]=[y,x-q*y]}ck(c===1n,"unit");return mod(x,m)}
 function affine(w){let c=0n,g=0;for(let i=0;i<w.length;i++)if(w[i]){c=3n*c+P(2n,i);g++}return {c,g}}
 function word(n,L){let w=[];for(let i=0;i<L;i++){w.push(Number(n&1n));n=T(n)}return w}
 const avoids=w=>!w.join("").includes("100");
 let rewrite=0,ticks=0;
 for(let x=5n;x<16384n;x+=8n){const a=word(x,3),b=word(x-1n,3);ck(a.join("")==="100"&&b.join("")==="001","literal rewrite");ck(T(T(T(x)))===T(T(T(x-1n))),"balanced merge");rewrite++;ticks+=6}
 // Truncated exact equal-clock minimum-amplitude sheets of a fixed target.
 // These are finite counted preimages, not actual divergent phase minima.
 let roots=0,levels=0,vertices=0,edges=0,births=0,deaths=0,breakPhases=0,motifBlocks=0,allDeath=0,latticePairs=0,ageChecks=0,forwardChecks=0,mixedChecks=0,assignmentChecks=0;
 for(let a=1n;a<=96n;a++){
   const sets=[new Map([[a,0]])],F=[new Set([a])],G=[0],maxDepth=24;
   for(let d=1;d<=maxDepth;d++){let n=new Map();for(let [y,g] of sets[d-1]){n.set(2n*y,g);if(y%3n===2n){let x=(2n*y-1n)/3n;ck(T(x)===y&&x%2n===1n,"odd inverse");n.set(x,g+1);}}
     let max=-1;for(let g of n.values())if(g>max)max=g;
     sets.push(n);G.push(max);F.push(new Set([...n].filter(z=>z[1]===max).map(z=>z[0])));ck(G[d]-G[d-1]>=0&&G[d]-G[d-1]<=1,"virtual binary increment");levels++;vertices+=F[d].size;
   }
   const next=new Map(),prev=new Map(),key=(d,x)=>d+":"+x;
   for(let d=maxDepth;d>=1;d--){let b=G[d]-G[d-1],hasDeath=false;
     for(let x of F[d]){let y=T(x);if(F[d-1].has(y)){ck(Number(x&1n)===b,"sheet edge bit");ck(!prev.has(key(d-1,y)),"sheet injectivity");next.set(key(d,x),y);prev.set(key(d-1,y),x);edges++;}else{ck(b===0&&x%2n===1n,"death bit");ck([...F[d]].some(z=>z%2n===0n),"actual even collision counterpart");hasDeath=true;deaths++;}}
     if(hasDeath)breakPhases++;
     for(let y of F[d-1])if(!prev.has(key(d-1,y))){ck(b===1&&y%3n!==2n,"birth residue");births++;}
     if(d>=3&&b===1&&G[d-1]===G[d-2]&&G[d-2]===G[d-3]){
       motifBlocks++;for(let x of F[d]){let z=x,alive=true;for(let j=0;j<3;j++){if(!next.has(key(d-j,z))){alive=false;break}z=next.get(key(d-j,z));}ck(!alive,"100 extinguishes all entering lineages");allDeath++;}
     }
   }
   const ages=new Map(),futures=new Map();
   for(let d=maxDepth;d>=0;d--)for(let x of F[d]){
     let z=x,j=d,g=0,bits=[];while(j<maxDepth&&prev.has(key(j,z))){z=prev.get(key(j,z));bits.unshift(Number(z&1n));g+=Number(z&1n);j++;}
     ck(avoids(bits),"incoming sheet word");ages.set(key(d,x),{g,len:bits.length});ageChecks++;
     z=x;j=d;bits=[];while(j>0&&next.has(key(j,z))){bits.push(Number(z&1n));z=next.get(key(j,z));j--;}
     ck(avoids(bits),"forward sheet word");futures.set(key(d,x),bits.length);forwardChecks++;
   }
   for(let d=0;d<=maxDepth;d++){
     const a=[...F[d]];
     for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
       const x=a[i],y=a[j],g=Math.min(ages.get(key(d,x)).g,ages.get(key(d,y)).g),k=Math.min(futures.get(key(d,x)),futures.get(key(d,y))),diff=x-y;
       ck(diff%P(3n,g)===0n&&diff%P(2n,k)===0n,"two-sided congruence");latticePairs++;
       ck(diff%(P(3n,g)*P(2n,k))===0n,"mixed lattice");mixedChecks++;
     }
   }
   // Verify assignment to first departure; the preimage chain is unique.
   const m=new Map(),L=7;
   for(let d=L;d<=maxDepth;d++){let x=[...F[d]][0],z=x,j=d;
      for(let k=0;k<L;k++){if(!next.has(key(j,z))){let f=key(j,z);m.set(f,(m.get(f)||0)+1);ck(m.get(f)<=L,"bounded assignment multiplicity");assignmentChecks++;break}z=next.get(key(j,z));j--;}
   }roots++;
 }
 // Backward odd-word residue injection and actual positive lifts.
 let residues=0,inverseRoutes=0,inverseTicks=0,backwardCases=0;
 for(let g=1;g<=10;g++){
   const Q=P(3n,g),seen=new Set();
   for(let i=0;i<2**g;i++){
     const a=Array.from({length:g},(_,j)=>1+((i>>j)&1));let w=[];for(let z of a)w.push(1,...Array(z-1).fill(0));
     const {c}=affine(w),r=mod(c*inv(P(2n,w.length),Q),Q);
     ck(!seen.has(String(r)),"distinct ternary residue");seen.add(String(r));residues++;
     let y=r+Q;if(y%2n===0n)y+=Q;
     let z=y;for(let j=g-1;j>=0;j--){let b=a[j],n=P(2n,b)*z-1n;ck(n%3n===0n,"integral inverse");z=n/3n;ck(z>0n&&z%2n===1n,"positive odd inverse");}
     ck(word(z,w.length).join("")===w.join(""),"literal inverse word");for(let b of w){z=T(z);inverseTicks++;}ck(z===y,"terminal recovered");inverseRoutes++;
   }
   ck(seen.size===2**g,"exact residue count");backwardCases++;
 }
 // Exact Fibonacci enumeration, first-crossing prefix-free weights at s=1,
 // and macro-cylinder domination for rational weights with sum=1.
 let fibChecks=0,languageWords=0,firstCross=0,weightChecks=0,macroChecks=0;
 let f0=1,f1=2;
 for(let L=0;L<=16;L++){
   let n=0;for(let i=0;i<2**L;i++){let w=Array.from({length:L},(_,j)=>(i>>j)&1);if(avoids(w))n++;}
   // words without 100 = F_{L+3}-1 with F_0=0,F_1=1.
   let a=0,b=1;for(let j=0;j<L+3;j++){[a,b]=[b,a+b]}ck(n===a-1,"Fibonacci formula");fibChecks++;languageWords+=n;
 }
 for(let L of [8,12,16,20])for(let Z of [2n,4n,8n,16n]){
   const den=P(4n,L);let total=0n,prob=0n;
   function rec(w,g){let t=w.length;if(!avoids(w))return;
     if(P(3n,g)>=Z*P(2n,t)){// fair weight times gain, denominator 4^L
       total+=P(3n,g)*P(4n,L-t);prob+=P(2n,L-t);firstCross++;return;}
     if(t===L)return;rec(w.concat(0),g);rec(w.concat(1),g+1);
   }rec([],0);
   ck(3n*total<=4n*den,"s=1 weighted crossing bound");
   ck(3n*Z*prob*P(2n,L)<=4n*den,"unweighted crossing bound");weightChecks++;
 }
 // Macro prefix probabilities with rational block weights (3/4,1/4).
 // In a prefix-free family, unresolved last 1 has combined child mass 1.
 for(let L of [6,10,14]){
    let leaves=0n,den=P(4n,L);
    function f(w,k){if(w.length>=L){leaves+=k;return;}
      // probabilities per full macro block; use a fixed max L denominator
      // use recursive numerator denominator directly in separate exact control
      f(w+"1",k*3n/4n);f(w+"10",k/4n)
    }
    f("",den);ck(leaves===den,"macro law total");macroChecks++;
 }
 // Count cyclic motif incidence at arbitrary window lengths (including wrap).
 let motifChecks=0,chargeChecks=0;
 for(let P0=1;P0<=11;P0++)for(let m=0;m<2**P0;m++){
    const w=Array.from({length:P0},(_,i)=>(m>>i)&1),B=w.filter((b,i)=>b===1&&!w[(i+1)%P0]&&!w[(i+2)%P0]).length;
    for(let L of [3,5,11,17,31]){let all=0,bad=0;for(let i=0;i<P0;i++){let a=0;for(let j=0;j<L-2;j++)if(w[(i+j)%P0]===1&&!w[(i+j+1)%P0]&&!w[(i+j+2)%P0])a++;all+=a;if(a*20>L)bad++;}
      ck(all===B*(L-2),"cyclic motif count");ck(bad<=20*B,"bad window bound");motifChecks++;
    }
    chargeChecks++;
 }
 return {rewrite,ticks,roots,levels,vertices,edges,births,deaths,breakPhases,motifBlocks,allDeath,latticePairs,ageChecks,forwardChecks,mixedChecks,assignmentChecks,residues,inverseRoutes,inverseTicks,backwardCases,fibChecks,languageWords,firstCross,weightChecks,macroChecks,motifChecks,chargeChecks};
}
console.log(JSON.stringify(verifyIG104107(),null,2));

function verifyRawRoughPhase(){
 const chk=(x,m)=>{if(!x)throw Error(m)};
 const P=(p,k)=>p**BigInt(k);
 function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
 function rational(a,b){let g=gcd(a,b);return[a/g,b/g]}
 function rough(x){let a=0,b=0;while(!(x&1n)){x/=2n;a++}while(x%3n===0n){x/=3n;b++}return{x,a,b}}
 function prod(x,k){let n=x,N=1n,D=1n,g=0;for(let i=0;i<k;i++){if(n%2n){N*=3n*n+1n;D*=3n*n;n=(3n*n+1n)/2n;g++;}else n/=2n;}return{n,N,D,g}}
 let roots=0,pairs=0,identities=0,zero=0,oddDistinct=0;
 for(let y=1n;y<=64n;y++){
   const a=[{x:y,k:0,g:0}],levels=[[{x:y,k:0,g:0}]];let prev=levels[0];
   for(let k=1;k<=16;k++){let v=[];for(let z of prev){v.push({x:2n*z.x,k,g:z.g});if(z.x%3n===2n)v.push({x:(2n*z.x-1n)/3n,k,g:z.g+1})}a.push(...v);prev=v;}
   const map=new Map();
   for(let z of a){let r=rough(z.x),q=map.get(String(r.x))||[];q.push({...z,r});map.set(String(r.x),q)}
   for(let rows of map.values())for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
      let x=rows[i],z=rows[j],u=prod(x.x,x.k),v=prod(z.x,z.k);
      chk(u.n===y&&v.n===y&&u.g===x.g&&v.g===z.g,"common-target grades");
      const A=x.k-z.k+z.r.a-x.r.a,B=x.g-z.g-(z.r.b-x.r.b);
      let n=P(3n,Math.max(0,B))*P(2n,Math.max(0,-A)),d=P(3n,Math.max(0,-B))*P(2n,Math.max(0,A));
      chk(v.N*u.D*d===u.N*v.D*n,"rough quotient exact correction identity");
      if(v.N*u.D===u.N*v.D){chk(A===0&&B===0,"zero form multiplicative independence");zero++}
      if(x.x%2n&&z.x%2n&&x.k!==z.k){chk(A!==0,"distinct odd phase nonzero form");oddDistinct++}
      pairs++;identities++;
   }roots++;
 }
 return {roots,pairs,identities,zero,oddDistinct}
}
console.log(JSON.stringify(verifyRawRoughPhase(),null,2));
