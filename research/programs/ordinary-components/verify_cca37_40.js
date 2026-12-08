// Exact finite controls; no actual divergent component assumed. Run with node.
const result=(function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
 const parity=(x,l)=>{let a=[];for(let i=0;i<l;i++){a.push(Number(x%2n));x=T(x)}return a};
 const pow=(a,b)=>a**BigInt(b);
 function affine(w){let A=1n,B=0n,D=1n;for(const e of w){if(e){A*=3n;B=3n*B+D}D*=2n}return[A,B,D]}
 function mod(x,m){return (x%m+m)%m}
 function inv(a,m){let r=m,s=a,u=0n,v=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}assert(r===1n,"inverse");return mod(u,m)}
 function inverse(q,n){let z=[[q,0]];for(let i=0;i<n;i++){let v=[];for(const [x,g] of z){v.push([2n*x,g]);if(x%3n===2n)v.push([(2n*x-1n)/3n,g+1])}z=v}return z}
 let doubleFibres=0,oldCandidates=0,shortMergers=0;
 for(let k=0;k<512;k++){let y=6n*BigInt(k)+3n,q=T(y),x=4n*y;
  let z=inverse(q,3),mx=Math.max(...z.map(a=>a[1])),v=z.filter(a=>a[1]===mx).map(a=>a[0]).sort((a,b)=>a<b?-1:1);
  assert(mx===1&&v.length===2&&v[0]===x&&v[1]===x+1n,"local optimal fibre");
  assert(Math.max(...inverse(q,4).map(a=>a[1]))===1,"four depth");
  doubleFibres++;
  for(let d=-24;d<=24;d++){let w=x+BigInt(d);if(w<1n||w%3n!==2n||w%4n===0n)continue;oldCandidates++;let a=x,b=w,g=0,h=0;
   for(let t=0;t<16;t++){g+=Number(a%2n);h+=Number(b%2n);a=T(a);b=T(b);if(a===b){if(g===h){assert(g>=2,"third pair one odd");shortMergers++}break}}
  }
 }
 let residues=0,routeTicks=0,crtRows=0,crtIntegers=0;
 const banks=new Map();
 for(let g=0;g<=10;g++){let m=pow(3n,g),set=new Set();for(let mask=0;mask<(1<<g);mask++){let w=[];for(let j=0;j<g;j++){w.push(1);if((mask>>j)&1)w.push(0)}
   let [A,B,D]=affine(w),r=g?mod(B*inv(D,m),m):0n;
   let q=r+100n*m,z=(D*q-B)/A;assert(z>0n&&(D*q-B)%A===0n,"positive lift");
   assert(parity(z,w.length).join("")===w.join(""),"word replay");
   let u=z;for(const bit of w)u=T(u);assert(u===q,"terminal");set.add(String(r));residues++;routeTicks+=w.length
  }assert(set.size<=2**g,"bank");banks.set(g,set)
 }
 for(let g=0;g<=4;g++)for(let L=1;L<=7;L++){let m=Number(pow(3n,g)),B=1<<L,N=m*B,bank=banks.get(g);
  let words=[];for(let x=0;x<B;x++)words.push(parity(BigInt(x),L));
  for(let b=0;b<=L;b++){let expected=words.filter(w=>!w.slice(0,b).join("").includes("100")&&w.reduce((a,c)=>a+c,0)>=Math.ceil(L*5/8)).length*bank.size;
    let n=0;for(let x=0;x<N;x++){let w=words[x%B];if(bank.has(String(x%m))&&!w.slice(0,b).join("").includes("100")&&w.reduce((a,c)=>a+c,0)>=Math.ceil(L*5/8))n++}
    assert(n===expected,"CRT product");crtRows++;crtIntegers+=N
  }
 }
 let liftPairs=0,liftTicks=0,rotationRows=0,table=[];
 function binom(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
 for(let L=6;L<=16;L++){let M=1n<<BigInt(L),g=0;while(pow(3n,g)<M)g++;let good=0;
  for(let mask=0;mask<2**L;mask++){let w=[],s=0;for(let j=0;j<L;j++){let e=(mask>>j)&1;w.push(e);s+=e}if(s!==g)continue;let a=0,ok=true;for(let j=0;j<L;j++){a+=w[j];if(pow(3n,a)<(1n<<BigInt(j+1))){ok=false;break}}if(!ok)continue;good++;
   let [A,B,D]=affine(w),r=mod(-B*inv(A,M),M),q=2n*M+r;while(q%9n!==5n)q+=M;
   assert(q>=2n*M&&q<11n*M,"CRT window");
   let y=(2n*q-1n)/3n,x=4n*y,z=x+1n;
   assert(y>=M&&y%6n===3n,"pair floor");
   for(let j=0;j<3;j++){assert(x>=M&&z>=M,"premerge floor");x=T(x);z=T(z);liftTicks+=2}
   assert(x===q&&z===q,"merge");
   assert(parity(q,L).join("")===w.join(""),"protected word");
   let u=q;for(let j=0;j<L;j++){u=T(u);assert(u>=q,"protected floor");liftTicks++}
   liftPairs++;
  }
  assert(BigInt(good*L)>=binom(L,g),"rotation lower");rotationRows++;table.push({L,g,good})
 }
 return {doubleFibres,oldCandidates,shortMergers,residues,routeTicks,crtRows,crtIntegers,liftPairs,liftTicks,rotationRows,table}
})();
console.log(JSON.stringify(result,null,2));
