/* IG132–137 exact finite controls; no observed divergent component. Run node verify_ig132_137.js. */
function verify_ig132_137(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const mod=(x,m)=>((x%m)+m)%m, abs=x=>x<0n?-x:x;
 const bit=x=>mod(x,2n);
 const T=x=>bit(x)===0n?x/2n:(3n*x+1n)/2n;
 const inv=(a,m)=>{if(m===1n)return 0n;let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}assert(a===1n,"inverse unit");return mod(u,m)};
 const v2=x=>{assert(x!==0n,"v2 nonzero");let n=0;while(x%2n===0n){x/=2n;n++}return n};
 const p3=Array.from({length:80},(_,i)=>3n**BigInt(i)),p2=Array.from({length:80},(_,i)=>2n**BigInt(i));
 function trace(x,n){let a=[x],b=[],p=[0],C=[0n];for(let i=0;i<n;i++){let e=bit(a[i]);b.push(Number(e));a.push(T(a[i]));p.push(p[i]+Number(e));C.push((e?3n:1n)*C[i]+e*p2[i]);assert(p2[i+1]*a[i+1]===p3[p[i+1]]*x+C[i+1],"affine trace")}return {a,b,p,C}}
 function pre(u,n){let m=new Map([[u.toString(),{x:u,p:0}]]);for(let i=0;i<n;i++){let z=new Map();for(let {x,p} of m.values()){z.set(String(2n*x),{x:2n*x,p});let v=2n*x-1n;if(v%3n===0n&&v/3n>0n&&bit(v/3n)===1n)z.set(String(v/3n),{x:v/3n,p:p+1})}m=z}return [...m.values()]}
 const maxodd=bank=>Math.max(...bank.map(v=>v.p));
 let traces=0,aff=0,branches=0,forced=0,zeroBlocks=0,weights=0,reset=0,orders=0,crt=0,pairedCRT=0,forests=0,sheets=0,horizon=0,gradeSwitch=0,reconstructed=0,wordControls=0,gadget=0,twoWing=0,targets=0,correction=0;
 // Affine two-arm relation for all residues, including signed intercepts.
 for(let n=1;n<=8;n++)for(let g=0;g<=4;g++)for(let j=-8;j<=8;j++)for(let y=0n;y<p2[n];y++){
  let z=p3[g]*y+BigInt(j),Y=trace(y,n),Z=trace(z,n),Y2=trace(y+p2[n],n),Z2=trace(z+p3[g]*p2[n],n);
  let states=[],D=0,W=1n,Q=1n;traces++;
  for(let i=0;i<=n;i++){
   let k=g+Z.p[i]-Y.p[i],den=p3[Math.max(0,-k)],num=p3[Math.max(0,k)],N=(p3[Z.p[i]]*BigInt(j)+Z.C[i])*den-num*Y.C[i];
   assert(N%p2[i]===0n,"2-adic intercept");let B=N/p2[i];
   assert(den*Z.a[i]===num*Y.a[i]+B&&den*Z2.a[i]===num*Y2.a[i]+B,"affine both lifts");aff++;
   states.push({k,den,num,B});
   if(i<n){
    let eq=Y.b[i]===Z.b[i];assert(eq===(B%2n===0n),"match deterministic");branches++;
    if(eq){let a=Y.b[i]?16n:9n;W*=a;Q*=2n*a;}else{D++;W*=12n;Q*=25n;}
   }
  }
  assert(W*p2[n]*25n**BigInt(D)===Q*24n**BigInt(D),"Hellinger branch product");weights++;
  for(let i=0;i<n;i++){
   let l=0;while(i+l<n&&Y.b[i+l]===Z.b[i+l])l++;
   if(!l)continue;
   let {k,den,num,B}=states[i];
   if(k===0&&B!==0n){assert(l<=v2(B),"zero-grade valuation");zeroBlocks++;}
   if(k!==0){let d=den-num,v=v2(d);if(l>v){assert(B%p2[v]===0n,"shadow integral");let m=p2[l-v],h=mod((B/p2[v])*inv(d/p2[v],m),m),S=trace(h,l-v);for(let a=0;a<l-v;a++){assert(S.b[a]===Y.b[i+a],"forced shadow");forced++;}}}
   // Actual reset excursion: from end of a complete zero-grade matching run to first return.
   if(k===0&&B!==0n&&i+l<n&&l===v2(B)){
    let a=i+l,b=a+1;while(b<=n&&states[b].k!==0)b++;
    if(b<=n){let s=Y.p[a]-Y.p[i],e=b-a,q=Y.p[b]-Y.p[a],bb=B/p2[l],F=trace(Y.a[a],e),G=trace(Z.a[a],e);
      assert(Z.p[b]-Z.p[a]===q,"return odd balance");
      let numerator=p3[q+s]*bb+G.C[e]-F.C[e];
      assert(numerator===p2[e]*states[b].B,"zero-grade reset identity");reset++;
    }
   }
   i+=l-1;
  }
 }
 for(let h=3;h<=15;h++){let seen=new Set(),m=p2[h],x=1n;for(let i=0;i<2**(h-2);i++){assert(!seen.has(String(x)),"order not shorter");seen.add(String(x));x=mod(3n*x,m);orders++;}assert(x===1n,"exact order")}
 // Incoming record CRT plus paired outgoing parity bijection on fixed ternary AP.
 for(let L=2;L<=8;L++)for(let x=1n;x<=p2[L];x++)for(let t=0;t<=L;t++){
  let a=trace(x,t),z=a.a[t],p=a.p[t],m=p2[L-t];
  for(let g=0;g<=p;g++)for(let e=-1n;e<=1n;e++){
   let G=p3[g],q=p-g,Q=p3[q],H=Q*m,y=z/G+e;if(y<1n||y>H)continue;
   let j=z-G*y,N=a.C[t]-p2[t]*j;assert(N%G===0n,"ternary quotient");
   let ry=mod(inv(p2[t],Q)*(N/G),Q),rb=mod(y,m),u=ry+Q*mod((rb-ry)*inv(Q,m),m);if(u===0n)u=H;
   assert(u===y,"CRT reconstruction");crt++;
   let n=Math.min(L-t,4),bmod=p2[n],aSet=new Set(),zSet=new Set();for(let k=0n;k<bmod;k++){let yy=ry+Q*k,zz=G*yy+j;let wa=trace(yy,n).b.join(""),wb=trace(zz,n).b.join("");assert(!aSet.has(wa)&&!zSet.has(wb),"paired parity bijection on AP");aSet.add(wa);zSet.add(wb);pairedCRT++;}
  }
 }
 // Finite common-target exact optimum at two horizons; not true infinite D.
 for(let u=1n;u<=60n;u++)for(let L=1;L<=9;L++){
  let bank=pre(u,L),P=maxodd(bank),anchor=bank.find(a=>a.p===P).x,A=trace(anchor,L);forests++;
  for(let t=0;t<=L;t++){
   let d=L-t,bs=pre(u,d),pstar=maxodd(bs),F=bs.filter(a=>a.p===pstar),z=A.a[t],pz=A.p[L]-A.p[t],g=pstar-pz,Q=P-pstar;
   assert(Q>=0&&g>=0&&A.p[t]===Q+g,"horizon accounting");sheets++;
   assert(maxodd(pre(z,t))===Q+g,"anchor incoming optimal");
   for(let {x:y} of F){assert(maxodd(pre(y,t))<=Q,"min-sheet incoming limit");horizon++;if(g>0)gradeSwitch++;}
   // Shorter target reconstruction if all long-horizon minimizers meet anchor there.
   for(let k=0;k<=d;k++){let w=trace(z,k).a[k];if(F.every(({x})=>trace(x,k).a[k]===w)){
     let B=pre(w,k),max=maxodd(B),S=B.filter(a=>a.p===max).map(a=>String(a.x)).sort().join(",");
     assert(S===F.map(a=>String(a.x)).sort().join(","),"finite reconstruction");reconstructed++;
   }}
  }
 }
 // Protected fixed-endpoint words, actual local counted collisions and depth-three optimum.
 for(let n=8;n<=19;n++){
  let p=0;while(p3[p]<p2[n])p++;
  let terminalMap=new Map();
  function rec(w,j,k){
   if(k>p||k+n-j<p||p3[k]<p2[j])return;
   if(j===n){
    if(k!==p)return;
    let word=Array(8).fill(1).concat(w),L=word.length,P=8+p,C=0n;for(let i=0;i<L;i++)C=(word[i]?3n:1n)*C+BigInt(word[i])*p2[i];
    let x=p2[L]+mod(-C*inv(p3[P],p2[L]),p2[L]),R=trace(x,L);
    assert(R.b.join("")===word.join("")&&R.a.every(v=>v>=x),"literal protected lift");wordControls++;
    assert(p2[L]*R.a[L]===p3[P]*x+C,"terminal identity");correction++;
    let early=0,late=0;
    for(let i=8;i+5<=L;i++){
     if(word.slice(i,i+5).join("")!=="10100")continue;
     let t=i+2,z=R.a[t],a=z-1n,B=trace(a,3),Z=trace(z,3),u=Z.a[3];
     assert(mod(u,9n)===5n&&Z.b.join("")==="100"&&B.b.join("")==="001"&&B.a[3]===u&&B.a[1]!==Z.a[1]&&B.a[2]!==Z.a[2],"collision and ternary guard");
     assert(maxodd(pre(u,3))===1&&B.a.every(v=>v>=x),"local optimality/floor");
     assert(trace(a,L-t).a[L-t]===R.a[L],"same terminal");gadget++;
     if(i+5<=8+Math.floor(n/2))early++;if(i>=8+Math.floor(n/2))late++;
    }
    if(early&&late)twoWing++;
    if(C<=30n*p3[P]){let k=String(R.a[L]),a=terminalMap.get(k)||[];a.push(x);terminalMap.set(k,a);}
    return;
   }
   rec(w.concat(0),j+1,k);rec(w.concat(1),j+1,k+1);
  }
  rec([],0,0);
  for(let a of terminalMap.values()){assert(a.length<=31&&new Set(a.map(String)).size===a.length,"bounded terminal multiplicity");targets++;}
 }
 return {affine_pair_traces:traces,affine_lift_identities:aff,deterministic_match_branches:branches,forced_shadow_bits:forced,zero_grade_matching_blocks:zeroBlocks,exact_weight_identities:weights,reset_identities:reset,order_checks:orders,matched_CRT:crt,paired_AP_parity_checks:pairedCRT,finite_forests:forests,finite_sheets:sheets,inverse_horizon_checks:horizon,nonzero_grade_switch_checks:gradeSwitch,conditional_finite_reconstructions:reconstructed,protected_word_lifts:wordControls,locally_optimal_collision_gadgets:gadget,two_wing_finite_examples:twoWing,bounded_correction_terminal_targets:targets,terminal_correction_identities:correction};
}
console.log(JSON.stringify(verify_ig132_137(), null, 2));
