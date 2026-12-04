// affine_rank_criterion
// Node.js 18+; no external packages.
const replay = function rankReplay(){
 const abs=x=>x<0n?-x:x,gcd=(x,y)=>{x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t;}return x},lcm=(x,y)=>x/gcd(x,y)*y;
 const R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 const one=R(1),zero=R(0);
 function synth(n,edges){function pot(E,initial,fn){let v=Array(n).fill(initial);for(let k=0;k<n;k++){let q=[...v];for(let e of E){let z=fn(e,v[e.j]);if(cmp(z,q[e.i])>0)q[e.i]=z;}if(q.every((x,i)=>cmp(x,v[i])===0))return v;v=q;}return null}
 let w=pot(edges,one,(e,z)=>mul(e.a,z));if(w===null)return null;let E=edges.filter(e=>cmp(w[e.i],mul(e.a,w[e.j]))===0).map(e=>({...e,c:mul(w[e.j],e.b)}));let D=E.reduce((d,e)=>lcm(d,e.c[1]),1n),eps=R(1n,BigInt(n+1)*D);let c=pot(E,zero,(e,z)=>add(add(e.c,eps),z));if(c===null)return null;
 let common=[...w,...c].reduce((d,x)=>lcm(d,x[1]),1n),W=w.map(x=>x[0]*(common/x[1])),C=c.map(x=>x[0]*(common/x[1]));
 for(let e of edges){let gain=cmp(R(W[e.i]),mul(e.a,R(W[e.j])));if(gain<0||gain===0&&cmp(R(C[e.i]-C[e.j]),mul(R(W[e.j]),e.b))<=0)throw Error("invalid rank witness");}
 return {w:W.map(String),c:C.map(String)}}
 function brute(n,edges){for(let start=0;start<n;start++){function visit(i,seen,A,B){for(let e of edges.filter(e=>e.i===i)){let a=mul(e.a,A),b=add(mul(e.a,B),e.b);if(e.j===start){if(cmp(a,one)>0||cmp(a,one)===0&&cmp(b,zero)>=0)return false;}else if(!seen.includes(e.j)&&!visit(e.j,[...seen,e.j],a,b))return false;}return true;}if(!visit(start,[start],one,zero))return false;}return true}
 function edge(i,j,a,b){return {i,j,a,b}}const opts=[null,...[R(1,2),R(1),R(2)].flatMap(a=>[-1,0,1].map(b=>({a,b:R(b)})))];let nGraphs=0,accepted=0,rejected=0;
 function test(n,E){let w=synth(n,E),b=brute(n,E);if(Boolean(w)!==b)throw Error("cycle mismatch");nGraphs++;if(w)accepted++;else rejected++;}
 for(let o0 of opts)for(let o1 of opts)for(let o2 of opts)for(let o3 of opts){let E=[o0,o1,o2,o3].flatMap((x,i)=>x?[edge(Math.floor(i/2),i%2,x.a,x.b)]:[]);test(2,E);}
 let state=719n;function rand(n){state=(state*1664525n+1013904223n)%4294967296n;return Number(state%BigInt(n))}
 for(let t=0;t<2048;t++){let n=3+rand(2),E=[],m=1+rand(12);for(let i=0;i<m;i++)E.push(edge(rand(n),rand(n),[R(1,3),R(1,2),one,R(3,2),R(2),R(3)][rand(6)],R(rand(9)-4,1+rand(3))));test(n,E);}
 let good=[edge(0,1,R(2),R(1)),edge(1,0,R(1,2),R(-3,2))],bad=[good[0],edge(1,0,R(1,2),R(-1,2))];let witness=synth(2,good);if(!witness||synth(2,bad)!==null)throw Error("neutral controls");test(2,good);test(2,bad);
 function route(A,B,start){let w="UUUTUUT",path=[[A,B]];for(let t=0;t<5;t++){if(A%2n!==0n)throw Error("parity not uniform");let e=B%2n,g=w[(start+t)%w.length]==="T"?e===1n:e===0n,m=g?3n:1n;A=m*A/2n;B=(m*B+e)/2n;path.push([A,B]);}return path}
 let a=route(96n,30n,3),b=route(96n,27n,3);if(a.at(-1).map(String).join()!=="27,9"||b.at(-1).map(String).join()!=="27,9")throw Error("physical merger");
 return {status:"PASS",graphs:nGraphs,accepted,rejected,exhaustive_two_type_graphs:10000,seeded_graphs:2048,neutral_cycle_controls:2,neutral_rank_witness:witness,physical_symbolic_paths:[a,b].map(x=>x.map(y=>y.map(String))),scope:"GT-12 fixed selected finite affine menu, exact rational relaxation and independent simple-cycle enumeration. No optimal cut, compiler completeness, universal arithmetic coverage or Lean claim."};
};
console.log(JSON.stringify(replay(),null,2));
