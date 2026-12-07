// Exact uniform-history and precision controls
// Run with Node.js 18+, no external dependencies.
const replay = function partnerReplay(){
 const word="UUUTUUT",ph=[1,2,3,5],marks=new Map(ph.map(i=>[i,0n]));const mod=(x,m)=>((x%m)+m)%m,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a},lcm=(a,b)=>a/gcd(a,b)*b;
 const R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 const one=R(1),zero=R(0);
 function branch(p,A,B){const e=mod(B,2n),h=word[p]==="T"?1n:0n,m=e===h?3n:1n;return [(p+1)%7,m*A/2n,(m*B+e)/2n,m===3n?"G":"S"]}
 const rows=[];
 function split(i,p,M,r,A,B,trace){if(trace.length>7)throw Error("unbounded first mark");if(trace.length&&marks.has(p)&&B%3n===0n){if(A%3n!==0n)throw Error("bad image");rows.push({i,M,r,A:A/3n,B:B/3n,j:p,d:trace.length,trace});return;}for(let b of [0n,1n]){let [q,a,c,g]=branch(p,2n*A,B+A*b);split(i,q,2n*M,r+M*b,a,c,trace+g)}}
 for(let i of ph)split(i,i,1n,0n,3n,0n,"");
 if(rows.length!==43)throw Error("partition count");
 for(let i of ph){let seen=new Set();for(let r of rows.filter(r=>r.i===i))for(let x=r.r;x<128n;x+=r.M){if(seen.has(String(x)))throw Error("overlap");seen.add(String(x));}if(seen.size!==128)throw Error("coverage");}
 function v3(x){let c=0;while(x%3n===0n){c++;x/=3n}return c}
 function compile(W,q,V,i,d,r,L=1n,cap=null){let M=2n**BigInt(d)*L,A=q*M,B=q*r+V.get(i),p=i,states=0,farthest=0,bank=new Map();let h=v3(q),q0=q/3n**BigInt(h);
 function update(j,a,b,k,path){let old=bank.get(j);if(!old||a<old.a||a===old.a&&b<old.b)bank.set(j,{i,j,a,b,k,path,gain:R(a,M),bias:sub(R(b),mul(R(a,M),R(r)))});}
 for(let k=0;k<=d;k++){
  let C=v3(A),mods=Array.from({length:C+1},(_,c)=>q0*3n**BigInt(c)),key=(j,c,b)=>`${j},${c},${mod(b,mods[c])}`;
  let layer=new Map([[key(p,C,B),{j:p,c:C,b:B,path:""}]]),visited=new Set(),ell=0;
  while(layer.size){let next=new Map();for(let id of layer.keys())visited.add(id);
   for(let s of layer.values()){
    if(V.has(s.j)&&mod(s.b,q)===V.get(s.j)){let a=A*2n**BigInt(ell)/3n**BigInt(C-s.c);if(a%q)throw Error("mark slope");update(s.j,a/q,(s.b-V.get(s.j))/q,k,s.path)}
    if(cap!==null&&ell>=cap)continue;let j=(s.j+W.length-1)%W.length,e=W[j]==="T"?1n:0n;
    function push(c,b,x){let id=key(j,c,b);if(visited.has(id))return;let old=next.get(id);if(!old||b<old.b)next.set(id,{j,c,b,path:s.path+x});}
    push(s.c,2n*s.b-(1n-e),"S");if(s.c>h&&(2n*s.b-e)%3n===0n)push(s.c-1,(2n*s.b-e)/3n,"G");
   }layer=next;ell++;
  }states+=visited.size;farthest=Math.max(farthest,ell-1);
  if(k<d){let e=mod(B,2n),m=e===(W[p]==="T"?1n:0n)?3n:1n;A=m*A/2n;B=(m*B+e)/2n;p=(p+1)%W.length;}
 }return {bank:[...bank.values()],states,farthest}
 }
 const menus=rows.map(row=>({...row,...compile(word,3n,marks,row.i,row.d,row.r)}));
 let witnessCount=0;
 function advance(W,p,A,B,k,trace=null){for(let t=0;t<k;t++){if(A%2n)throw Error("parity");let e=mod(B,2n),g=e===(W[p]==="T"?1n:0n),m=g?3n:1n;if(trace!==null&&trace[t]!== (g?"G":"S"))throw Error("inverse guard");A=m*A/2n;B=(m*B+e)/2n;p=(p+1)%W.length;}return [p,A,B]}
 for(let row of menus)for(let e of row.bank){let x=advance(word,row.i,3n*row.M,3n*row.r,e.k),y=advance(word,e.j,3n*e.a,3n*e.b,e.path.length,[...e.path].reverse().join(""));if(x.some((v,i)=>v!==y[i]))throw Error("merger witness");witnessCount++}
 let visited=menus.reduce((s,r)=>s+r.states,0),maxDistance=Math.max(...menus.map(r=>r.farthest)),maxPartner=Math.max(...menus.flatMap(r=>r.bank.map(e=>e.path.length)));
 function synth(E){function pot(edges,initial,fn){let v=new Map(ph.map(i=>[i,initial]));for(let k=0;k<ph.length;k++){let q=new Map(v);for(let e of edges){let z=fn(e,v.get(e.j));if(cmp(z,q.get(e.i))>0)q.set(e.i,z);}if(ph.every(i=>cmp(q.get(i),v.get(i))===0))return v;v=q;}return null}
 let w=pot(E,one,(e,z)=>mul(e.gain,z));if(!w)return null;let T=E.filter(e=>cmp(w.get(e.i),mul(e.gain,w.get(e.j)))===0).map(e=>({...e,bb:mul(w.get(e.j),e.bias)}));let D=T.reduce((s,e)=>lcm(s,e.bb[1]),1n),eps=R(1n,5n*D),c=pot(T,zero,(e,z)=>add(add(e.bb,eps),z));return c?{w,c}:null}
 function desc(e,rank){let a=cmp(mul(rank.w.get(e.j),e.gain),rank.w.get(e.i));return a<0||a===0&&cmp(add(mul(rank.w.get(e.j),e.bias),rank.c.get(e.j)),rank.c.get(e.i))<0}
 function feasible(cost,budget){let arr=menus.filter(row=>!row.bank.some(e=>e.i===e.j&&(cmp(e.gain,one)<0||cmp(e.gain,one)===0&&cmp(e.bias,zero)<0))).map(row=>({cost:cost(row),opts:row.bank.filter(e=>e.i!==e.j)})),nodes=0;
 function recurse(E,om,left){nodes++;let rank=synth(E);if(!rank)return false;let pick=null;for(let i=0;i<arr.length;i++){let row=arr[i];if(om.has(i)||row.opts.some(e=>desc(e,rank)))continue;let choices=row.opts.filter(e=>synth([...E,e])!==null),pri=choices.length+(row.cost<=left?1:0);if(!pick||pri<pick.pri||pri===pick.pri&&row.cost>pick.cost)pick={i,choices,pri,cost:row.cost};}if(!pick)return true;for(let e of pick.choices)if(recurse([...E,e],om,left))return true;if(pick.cost<=left){let next=new Set(om);next.add(pick.i);return recurse(E,next,left-pick.cost);}return false}
 return {feasible:recurse([],new Set(),budget),nodes};}
 let rank={w:new Map(ph.map((i,k)=>[i,R([4,2,5,5][k])])),c:new Map(ph.map(i=>[i,zero]))};
 let residual=menus.filter(r=>r.bank.every(e=>!desc(e,rank))),mass=residual.reduce((s,r)=>add(s,R(1n,4n*r.M)),zero);
 if(witnessCount!==166||visited!==11382||maxDistance!==377||maxPartner!==12||residual.length!==3||cmp(mass,R(3,16)))throw Error("historical control mismatch");
 let countLower=feasible(()=>1,2),massLower=feasible(r=>Number(128n/r.M),95);
 if(countLower.feasible||massLower.feasible)throw Error("lower budget passed");
 let table=[];
 for(let [a,b] of [[0,0],[1,0],[0,1],[1,1],[2,0],[0,2],[2,1],[1,2],[2,2]]){let stride=2n**BigInt(a)*3n**BigInt(b),n=0,share=zero;
 for(let row of rows){let d=row.d+a,factor=2n**BigInt(d)*3n**BigInt(b)*rank.w.get(row.i)[0]/2n,cap=factor.toString(2).length-1;for(let l=0n;l<stride;l++){let bank=compile(word,3n,marks,row.i,d,row.r+l*row.M,3n**BigInt(b),cap).bank;if(bank.every(e=>!desc(e,rank))){n++;share=add(share,R(1n,4n*row.M*stride));}}}table.push({extra_binary:a,extra_ternary:b,atoms:rows.length*Number(stride),residual:n,share:share.map(String).join("/")});}
 if(table.map(t=>t.share).join()!==["3/16","3/16","3/16","3/16","23/128","17/96","65/384","17/96","31/192"].join())throw Error("precision table");
 let allGrow=0,ternary=0;
 for(let W of ["T","U","TU","UUUTUUT"])for(let i=0;i<W.length;i++){let V=new Map(Array.from(W,(_,j)=>[j,0n]));for(let d=1;d<=5;d++){let M=2n**BigInt(d),r=null;for(let x=0n;x<M;x++){let z=x,p=i,g=0;for(let j=0;j<d;j++){let e=mod(z,2n),isg=e===(W[p]==="T"?1n:0n);g+=Number(isg);z=((isg?3n:1n)*z+e)/2n;p=(p+1)%W.length;}if(g===d){if(r!==null)throw Error("duplicate allgrow");r=x}}if(r===null)throw Error("missing allgrow");
 let bad=e=>cmp(e.gain,one)<0||cmp(e.gain,one)===0&&cmp(e.bias,zero)<0;
 if(compile(W,1n,V,i,d,r).bank.some(bad))throw Error("dyadic obstruction");allGrow++;
 let useful=0;for(let j=0n;j<3n;j++)if(compile(W,1n,V,i,d,r+M*j,3n).bank.some(bad))useful++;if(useful>1)throw Error("trit obstruction");ternary++;}}
 let boundChecks=0;const choose=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z};
 for(let d=7;d<=12;d++){let total=0;for(let i of ph)for(let x=0;x<2**d;x++){let z=3*x,p=i,g=0,ok=true;for(let k=1;k<=d;k++){let e=z%2,h=word[p]==="T"?1:0,m=e===h?3:1;g+=Number(m===3);z=(m*z+e)/2;p=(p+1)%7;if(ph.includes(p)&&z%3===0&&BigInt([4,2,5,5][ph.indexOf(p)])*3n**BigInt(g)<BigInt([4,2,5,5][ph.indexOf(i)])*2n**BigInt(k)){ok=false;break;}}if(ok)total++;}
 let a=0;while(3n**BigInt(a)<2n**BigInt(d))a++;let upper=0n;for(let j=0;j<=d;j++)if(5n*3n**BigInt(j)>=2n*2n**BigInt(d-6))upper+=choose(d,j);
 if(BigInt(total)*BigInt(d)<choose(d,a)||BigInt(total)>4n*upper)throw Error("direct rate bound");boundChecks++;}
 // Independently check the explicit upper-certificate policy, all finite rank failures, and actual capture of those starts.
 const boundary=[];const weights=new Map(ph.map((i,k)=>[i,BigInt([4,2,5,5][k])]));
 for(let row of rows){
   if(residual.some(r=>r.i===row.i&&r.trace===row.trace))continue;
   if(row.i===3&&row.trace==="GG"){if(5n-2n*2n<=0n)throw Error("extra merger rank");continue;}
   const P=weights.get(row.i)*row.M-weights.get(row.j)*row.A,Q=weights.get(row.i)*row.r-weights.get(row.j)*row.B;
   if(P<=0n)throw Error("nonpositive direct rank slope");
   for(let t=row.r===0n?1n:0n;P*t+Q<=0n;t++){let m=row.M*t+row.r,p=row.i,z=3n*m,steps=0;while(!(p===5&&z===3n)&&steps<1000){let e=z%2n,h=word[p]==="T"?1n:0n;z=((e===h?3n:1n)*z+e)/2n;p=(p+1)%7;steps++;}if(!(p===5&&z===3n))throw Error("boundary capture");boundary.push({phase:row.i,m:String(m),clock:steps});}
 }
 if(boundary.length!==9)throw Error("finite boundary count");
 return {status:"PASS",rows:rows.length,ray_target_pairs:witnessCount,states:visited,maxDistance,maxPartner,minimum_residual_rows:3,minimum_equal_phase_share:mass.map(String).join("/"),residual:residual.map(r=>({phase:r.i,trace:r.trace,M:String(r.M),r:String(r.r)})),count_budget_2:countLower,mass_budget_95_of_512:massLower,precision_table:table,all_grow_dyadic_controls:allGrow,one_trit_controls:ternary,direct_rate_bound_checks:boundChecks,upper_policy_boundary_starts:boundary,scope:"Unrefined selected uniform-history bank and stated fixed-rank precision tests; finite boundaries checked for explicit upper policy only. No capture or general optimality on refinements."}
};
console.log(JSON.stringify(replay(),null,2));
