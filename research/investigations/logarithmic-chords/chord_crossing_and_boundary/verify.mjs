// Exact finite controls, CT-02/03 scoped candidate
// Run: node verify.mjs
const replay = function replay(){
 const schedules=[[1],[0],[0,1],[1,0],[0,0,0,1,0,0,1]];
 function step(z,h){let b=z&1n,g=Number(b)===h?1:0;return {z:((g?3n:1n)*z+b)/2n,g}}
 function mant(z){let d=1n;while(d*3n<=z)d*=3n;return [z,d]}
 function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
 function mul(a,b){let n=a[0]*b[0],d=a[1]*b[1];while(n<d)n*=3n;while(n>=3n*d)d*=3n;return [n,d]}
 function ideal(n){let a=[[1n,1n]];for(let j=0;j<n;j++)a.push(mul(a[j],[3n,2n]));return a}
 function order(a){return a.map((_,i)=>i).sort((i,j)=>cmp(a[i],a[j]))}
 function rotationToZero(a){let i=a.indexOf(0);return [...a.slice(i),...a.slice(0,i)]}
 function between(a,b,x){return cmp(a,b)<0?cmp(a,x)<0&&cmp(x,b)<0:cmp(a,x)<0||cmp(x,b)<0}
 function crossing(a,i,j){if([i,i+1].some(k=>[j,j+1].some(l=>cmp(a[k],a[l])===0)))return false;return between(a[i],a[i+1],a[j])!==between(a[i],a[i+1],a[j+1])}
 function trace(z,W,p,n){let v=[z],g=[];for(let j=0;j<n;j++){let a=step(z,W[(p+j)%W.length]);z=a.z;v.push(z);g.push(a.g)}return {v,g}}
 function ray(W,p,word){let r=1n,D=1n,c=1n,A=1n;for(let j=0;j<word.length;j++){let h=W[(p+j)%W.length],x=step(c,h);if(x.g!==word[j]){r+=D;c+=A;x=step(c,h)}if(x.g!==word[j])throw Error("lift");D*=2n;A*=x.g?3n:1n;c=x.z;if(r<1n||r>D||c<1n||c>A)throw Error("least reps")}return {r,D,c,A}}
 let windows=0,pairs=0,orderChecks=0,allBranchWindows=0,actualHeights=0,idealFormulaChecks=0,cylinders=0,centerControls=0,intervalControls=0,coverageChecks=0,maxBits=0;
 for(let N of [4,8,16,32,64,96]){
  let a=ideal(N),o=rotationToZero(order(a)),mat=Array.from({length:N},()=>Array(N).fill(false));
  for(let i=0;i<N;i++)for(let j=i+2;j<N;j++){let f=cmp(a[j-i],[3n,2n])<0||cmp(a[j-i],[2n,1n])>0;if(f!==crossing(a,i,j))throw Error("ideal formula");mat[i][j]=f;idealFormulaChecks++}
  let M=BigInt(N)*2n**BigInt(N+1)+1n,base=M*2n**BigInt(N);
  function check(z,W,p){let tr=trace(z,W,p,N);for(let x of tr.v){if(x<M)throw Error("height");actualHeights++;maxBits=Math.max(maxBits,x.toString(2).length)}let b=tr.v.map(mant);if(rotationToZero(order(b)).join()!==o.join())throw Error("cyclic order");orderChecks++;for(let i=0;i<N;i++)for(let j=i+2;j<N;j++){if(crossing(b,i,j)!==mat[i][j])throw Error("crossing");pairs++}windows++;return tr}
  for(let W of schedules)for(let p=0;p<W.length;p++){
   for(let seed of [0n,1n,31n,1777n,123456789n])check(base+seed,W,p);
   for(let g of [0,1]){let r=ray(W,p,Array(N).fill(g));let t=(base-r.r+r.D-1n)/r.D;let tr=check(r.r+t*r.D,W,p);if(tr.g.some(x=>x!==g))throw Error("homogeneous control");allBranchWindows++}
  }
 }
 // Enumerate all branch words by distinct starting residues. Check two-ended exact centers and arbitrary intervals.
 for(let W of schedules)for(let p=0;p<W.length;p++)for(let d=0;d<=9;d++){
  let D=2n**BigInt(d),seen=new Set;
  for(let r=1n;r<=D;r++){let a=trace(r,W,p,d);let key=a.g.join("");if(seen.has(key))throw Error("word collision");seen.add(key);let c0=ray(W,p,a.g);if(c0.r!==r||c0.D!==D||c0.c!==a.v[d])throw Error("ray compiler");cylinders++;
   let G=0;for(let L=0;L<=d;L++){if(L>0)G+=a.g[L-1];let K=d-L,M=3n**BigInt(G)*2n**BigInt(K),c=a.v[L];if(c<1n||c>M)throw Error("least central rep");
    for(let j of [0n,1n,3n]){let t=trace(r+D*j,W,p,d);if(t.g.join("")!==key||t.v[L]!==c+M*j)throw Error("central lift");centerControls++}
    for(let [lo,hi] of [[1n,2n*M],[M+1n,4n*M+1n],[3n*M+2n,3n*M+2n]]){let count=0n;for(let j=0n;c+M*j<=hi;j++){if(c+M*j>=lo)count++}const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);if(count!==floor(hi-c,M)-floor(lo-1n-c,M))throw Error("interval count");intervalControls++}
    // Every central height in a whole fixed interval satisfying the predicted class has a positive witness.
    let x=c+2n*M,j=(x-c)/M;let t=trace(r+D*j,W,p,d);if(t.v[L]!==x||t.g.join("")!==key)throw Error("inverse witness");coverageChecks++;
   }
  }if(seen.size!==Number(D))throw Error("missing word");
 }
 return {status:"PASS",schedules:schedules.length,phases:schedules.reduce((s,w)=>s+w.length,0),horizons:[4,8,16,32,64,96],ideal_formula_checks:idealFormulaChecks,actual_windows:windows,cyclic_order_checks:orderChecks,actual_crossing_pairs:pairs,all_grow_shrink_windows:allBranchWindows,actual_height_checks:actualHeights,largest_test_height_bitlength:maxBits,word_cylinders:cylinders,central_lift_controls:centerControls,interval_count_controls:intervalControls,constructive_center_witnesses:coverageChecks,scope:"CT-02 crossing rigidity with elementary exponential sufficient threshold; CT-03 exact central rays. Conditional escape asymptotics and unbounded-horizon bounded-correction obstruction use written proofs, not simulated escaping trajectories."}
};
console.log(JSON.stringify(replay(),null,2));
