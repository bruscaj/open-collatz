"use strict";
// Exact finite controls for CCA21–24. Run node verify_cca21_24.js
function verify(){
 const assert=(b,m)=>{if(!b)throw Error(m)},T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n,p2=n=>1n<<BigInt(n),p3=n=>3n**BigInt(n);
 let sheets=0,roots=0,vertices=0,guardChecks=0,defectIdentities=0,dominanceChecks=0,excessChecks=0;
 for(const y0 of [1,2,5,7,11,17,27,85,113,241,1009]){
  const y=BigInt(y0),layers=[new Map([[y.toString(),0]])];roots++;
  for(let d=1;d<=17;d++){const a=new Map();for(const [s,g] of layers[d-1]){let z=BigInt(s);a.set((2n*z).toString(),g);if(z%3n===2n){let x=(2n*z-1n)/3n;if(x>0n)a.set(x.toString(),g+1);}}layers.push(a);vertices+=a.size}
  const g=layers.map(a=>Math.max(...a.values())),F=layers.map((a,d)=>[...a].filter(([s,k])=>k===g[d]).map(([s])=>BigInt(s)));
  for(let d=1;d<layers.length;d++){sheets++;let nu=g[d]-g[d-1];assert(nu===0||nu===1,"virtual bit");if(nu===0)for(const x of F[d-1]){assert(x%3n!==2n,"no odd inverse after virtual zero");guardChecks++;}
   let G=g[d],den=p3(G),V=0n;for(let j=0;j<d;j++)V+=p2(j)*p3(g[d-j]); // Mvirt_j times 3^G
   const end=p2(d),virt4=den+V-end;
   for(const x of F[d]){let z=x,k=0,W=0n;for(let j=0;j<d;j++){let v=G-g[d-j];assert(k>=v,"nonnegative excess");excessChecks++;W+=p2(j)*p3(G-k);if(z%2n)k++;z=T(z);}
    assert(z===y&&k===G,"endpoint");const defNum=p2(d)*y-den*x;assert(4n*defNum===den+W-end,"finite defect identity");defectIdentities++;assert(4n*defNum<=virt4,"virtual majorant");dominanceChecks++;
   }
  }
 }
 // Exact periodic virtual U at each rotation.
 function U(w){let B=0n,g=0;for(let j=0;j<w.length;j++){if(w[j]==="1"){B=3n*B+p2(j);g++;}}let den=p3(g)-p2(w.length);assert(den>0n,"expanding word");return [B,den]}
 let blockProfiles=0,runBounds=0,variableSlackGuards=0;
 const runLists=[[3],[4],[5],[3,4],[3,8,3],[4,9,3,5],[3,3,3,10],[5,3,7,3],[4,4,4],[3,19,3,6]];
 for(let rs of runLists){let eps=[];for(let j=0;j<rs.length;j++){let rot=rs.slice(j).concat(rs.slice(0,j)),w=rot.map(r=>"1".repeat(r)+"0").join(""),[B,D]=U(w);assert(B>D&&11n*(B-D)<=8n*D,"epsilon upper");eps.push([B-D,D]);runBounds++}
  for(let j=0;j<rs.length;j++){let [N,D]=eps[j],[N2,D2]=eps[(j+1)%rs.length],r=rs[j];assert(N*p3(r)*D2===p2(r)*(D2+2n*N2)*D,"exact virtual block epsilon");assert(2n*N2<2n*D2&&D2+2n*N2<3n*D2,"digit range");variableSlackGuards++}blockProfiles++;
 }
 let digitAlphabets=[];for(let r=2;r<=40;r++){let p=p3(r),q=p2(r+1),den=p-q,ds=[];for(let d=-10;d<=10;d++){let a=BigInt(d);if(a*den<=-q||a*den>=p)continue;if(d%2!==0&&d!==1)continue;if(d%3===0)continue;ds.push(d)}
  let expected=r===2?[-4,-2,1,2,4,8]:r===3?[1,2]:[1];assert(ds.join()===expected.join(),"digit alphabet");digitAlphabets.push({r,digits:ds});}
 const D=[-4,-2,1,2,4,8],V=[17,20,20,18,18,11];
 const A=D.map(d=>D.map(e=>Math.max(0,-9*d,8*e)<Math.min(72,9*(9-d),8*(e+8))?1:0));
 // The bounds use denominator72 = lcm(8,9). Verify exact row norm.
 for(let i=0;i<6;i++)assert(5*A[i].reduce((s,a,j)=>s+a*V[j],0)<=26*V[i],"weighted adjacency bound");
 assert(26n**5n<5n**5n*8n**4n,"beta less than .8");
 let wordCounts=[];for(let k=1;k<=5;k++){const M=8**k,mod=(a,m)=>(a%m+m)%m;let words=0,ms=new Set();
   function rec(ds){if(ds.length===k){let c=0n;for(let j=0;j<k;j++)c=9n*c+p2(3*j)*BigInt(ds[j]);let q=BigInt(M);let n=0n; // odd p^k inverse mod 2^(3k) via bit lift
     let pk=9n**BigInt(k),rhs=(-c%q+q)%q;for(let b=0;b<3*k;b++)if((pk*n-rhs)%p2(b+1)!==0n)n+=p2(b);assert((pk*n+c)%q===0n,"integer prefix class");ms.add(n.toString());words++;return}
    for(let i=0;i<6;i++){if(!ds.length||A[D.indexOf(ds.at(-1))][i])rec([...ds,D[i]])}
   }rec([]);assert(ms.size<=words,"residue upper");wordCounts.push({k,words,residues:ms.size});
 }
 // Exact integer-scaled interval feasibility, and exhaustive first grade-beating inverse guard through k=7.
 const mod=(a,m)=>((a%m)+m)%m;
 function inv(a,m){let t=0,nt=1,r=m,nr=a;while(nr){let k=Math.floor(r/nr);[t,nt]=[nt,t-k*nt];[r,nr]=[nr,r-k*nr]}return mod(t,m)}
 let guardNodes=0;function firstViolation(n,depth,J){let M=3**J;
  function dfs(y,h,g,m){if(g>Math.floor(2*h/3))return true;if(h===depth)return false;guardNodes++;if(dfs(mod(2*y,m),h+1,g,m))return true;if(g<J&&mod(y,3)===2)return dfs(mod((2*y-1)/3,m/3),h+1,g+1,m/3);return false}
  return dfs(mod(n,M),0,0,M);
 }
 let exactFeasible=[];for(let k=1;k<=7;k++){let M=3**(2*k),qi=inv(8,M),total=0,bad=0;
  function rec(j,m,l,u,den){if(j===k){total++;if(firstViolation(4*m-1,3*k-1,2*k))bad++;return}
   for(const d of D){let nd=den*8,ll=Math.max(0,9*l-d*den),uu=Math.min(nd,9*u-d*den);if(ll<uu){let v=(9*m+d)*qi;assert(Number.isSafeInteger(v),"exact CRT integer");rec(j+1,mod(v,M),ll,uu,nd)}}
  }rec(0,0,0,1,1);exactFeasible.push({k,feasible:total,additionalInverseExclusions:bad});
 }
 let falseDiscovery=0;for(const ds of [[-2,1,4,4,4],[1,1,4,4,4],[4,1,4,4,4]]){let M=3**10,qi=inv(8,M),m=0,l=0,u=1,den=1;for(const d of ds){m=mod((9*m+d)*qi,M);let ll=Math.max(0,9*l-d*den),uu=Math.min(8*den,9*u-d*den);l=ll;u=uu;den*=8}assert(firstViolation(4*m-1,14,10)&&l>=u,"redundant inverse discovery");falseDiscovery++}
 let f=110n;for(const d of [-2,2,2]){let x=9n*f-BigInt(d)*217n;assert(x%8n===0n,"fractional cycle");f=x/8n;assert(f>0n&&f<217n,"interior")}assert(f===110n,"fractional repeat");
 return {finiteSheets:{roots,vertices,sheets,guardChecks,defectIdentities,dominanceChecks,excessChecks},virtualBlocks:{blockProfiles,runBounds,variableSlackGuards},digitAlphabets:digitAlphabets.filter(x=>x.r<=6||x.r===40),digitAlphabetCases:digitAlphabets.length,A,wordCounts,exactFeasible,guardNodes,falseDiscovery,fractionalExample:[110,178,146],scope:"Exact finite controls only, no ordinary divergent sheet or exceptional cycle observed. Interval and CRT calculations integer-scaled; full infinite proofs in note."}
}
console.log(JSON.stringify(verify(),null,2));
