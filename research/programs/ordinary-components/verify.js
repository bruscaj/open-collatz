// Exact finite controls for the draft; run with node verify.js.
function verify(){
 const assert=(c,m)=>{if(!c)throw Error(m)};
 const triples=["CCD","CDC","CDD","DCC","DCD","DDC"],vs=["CC","CD","DC","DD"],dec=[];
 for(let mask=0;mask<64;mask++){
  const forbidden=new Set(triples.filter((_,i)=>mask&(1<<i)));
  const edges=[];for(let i=0;i<4;i++)for(const c of ["C","D"]){const w=vs[i]+c;if(!forbidden.has(w))edges.push([i,vs.indexOf(w.slice(1)),c])}
  const reach=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j));
  for(const [a,b] of edges)reach[a][b]=true;
  for(let k=0;k<4;k++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)reach[i][j]=reach[i][j]||(reach[i][k]&&reach[k][j]);
  let mixed=false;for(let i=0;i<4;i++){const labels=new Set(edges.filter(([a,b])=>reach[i][a]&&reach[a][i]&&reach[i][b]&&reach[b][i]).map(e=>e[2]));if(labels.size===2)mixed=true}
  if(!mixed)dec.push(mask);
 }
 const minimal=dec.filter(m=>!dec.some(n=>n!==m&&(n&m)===n)).map(m=>triples.filter((_,i)=>m&(1<<i)).join(",")).sort();
 assert(dec.length===39,"portfolio count");assert(JSON.stringify(minimal)===JSON.stringify(["CCD,DCD","CDC,CDD","CDC,DDC","DCC,DCD"]),"minimal portfolios");
 const T=n=>n%2n===0n?n/2n:(3n*n+1n)/2n;
 const oddInv=n=>n%3n===2n?(2n*n-1n)/3n:null;
 let roots=0,shortPaths=0,collisionChecks=0;
 for(let y=3n;y<=6003n;y+=6n){const q=T(y);assert(q%9n===5n,"root residue");
   let z=q;for(const bit of "EEOEO"){z=bit==="E"?2n*z:oddInv(z);assert(z!==null&&z>0n,"inverse legality");}
   assert(z===16n*y/3n+1n,"five tick endpoint");let w=z;for(let j=0;j<5;j++)w=T(w);assert(w===q,"five tick return");
   let layer=[[q,0]];for(let k=0;k<4;k++){let next=[];for(const [a,g] of layer){next.push([2n*a,g]);const v=oddInv(a);if(v!==null)next.push([v,g+1])}for(const [,g] of next){assert(g<=1,"short inverse bound");shortPaths++}layer=next}
   let a=4n*y,b=a+1n;for(let j=0;j<3;j++){assert(a!==b,"early collision");a=T(a);b=T(b)}assert(a===q&&b===q,"adjacent merge");collisionChecks++;roots++;
 }
 return {forbidden_subsets:64,decisive_subsets:dec.length,minimal_portfolios:minimal,odd_multiple_of_three_roots:roots,short_inverse_path_checks:shortPaths,adjacent_collision_checks:collisionChecks};
}
console.log(JSON.stringify(verify(), null, 2));
