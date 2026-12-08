/* IG127–131 exact finite controls. No actual divergent component constructed. Run node verify_ig127_131.js. */
function runChecks(){
  const T=x=>(x%2n===0n?x/2n:(3n*x+1n)/2n);
  const mod=(a,m)=>((a%m)+m)%m;
  const abs=a=>a<0n?-a:a;
  function inv(a,m){if(m===1n)return 0n;let b=m,x=1n,y=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y];}if(a!==1n)throw Error("nonunit");return mod(x,m);}
  function aff(x,n){let z=x,p=0,C=0n,code=0n;for(let i=0;i<n;i++){let b=z%2n;C=(b?3n:1n)*C+b*2n**BigInt(i);p+=Number(b);code+=b*2n**BigInt(i);z=T(z);}if(2n**BigInt(n)*z!==3n**BigInt(p)*x+C)throw Error("affine");return {z,p,C,code};}
  const assert=(b,msg)=>{if(!b)throw Error(msg);};
  let affine=0,crt=0,gapCases=0,pairs=0,local=0,proxy=0,model=0;
  const maps=[];
  for(let n=0;n<=9;n++){let m=new Map();for(let x=1n;x<=2n**BigInt(n);x++){let a=aff(x,n);assert(!m.has(a.code.toString()),"parity permutation");m.set(a.code.toString(),mod(x,2n**BigInt(n)));}maps.push(m);}
  for(let L=2;L<=9;L++)for(let x=1n;x<=2n**BigInt(L);x++)for(let t=1;t<=L;t++){
    let {z,p,C}=aff(x,t);affine++;
    for(let g=1;g<=p;g++){
      let q=p-g,G=3n**BigInt(g),Q=3n**BigInt(q),B=2n**BigInt(L-t),H=Q*B;
      for(let e=-2n;e<=2n;e++){
        let y=z/G+e;if(y<1n||y>H)continue;
        let j=z-G*y;assert(mod(j,G)===mod(inv(2n**BigInt(t),G)*C,G),"offset residue");
        let v=C-2n**BigInt(t)*j;assert(v%G===0n,"quotient integral");
        let ry=mod(inv(2n**BigInt(t),Q)*(v/G),Q);
        let rb=maps[L-t].get(aff(y,L-t).code.toString());
        let res=ry+Q*mod((rb-ry)*inv(Q,B),B);if(res===0n)res=H;
        assert(res===y,"CRT unique representative");crt++;
      }
    }
  }
  for(let g=1;g<=7;g++){let G=3n**BigInt(g);
    for(let a=0n;a<G;a+=1n+G/19n)for(let K=1n;K<=12n;K++){
      let count=0n;for(let k=-K-2n;k<=K+2n;k++)if(abs(a+k*G)<=K*G)count++;
      assert(count<=2n*K+1n,"normalized gap progression");gapCases++;
    }
  }
  for(let u=1n;u<=55n;u++){
    let lev=[new Map([[u.toString(),0]])],mx=[0];
    for(let k=1;k<=10;k++){
      let m=new Map();
      for(let [a,p] of lev[k-1]){let n=BigInt(a),v=2n*n;m.set(v.toString(),p);if((v-1n)%3n===0n){let w=(v-1n)/3n;if(w>0n&&w%2n===1n)m.set(w.toString(),p+1);}}
      lev.push(m);mx.push(Math.max(...m.values()));
      let best=[...m].filter(e=>e[1]===mx[k]);
      for(let [ys,py] of best)for(let [zs,pz] of m){
        if(py<=pz)continue;let y=BigInt(ys),z=BigInt(zs),g=py-pz,j=z-3n**BigInt(g)*y;
        let a=aff(y,k),b=aff(z,k);assert(a.z===u&&b.z===u&&a.p===py&&b.p===pz,"true finite merger");
        assert(3n**BigInt(pz)*j===a.C-b.C,"exact tail cancellation");pairs++;
        let budget=0n;for(let i=0;i<k;i++)budget+=2n**BigInt(i)*3n**BigInt(mx[k-i]);
        assert(abs(j)*3n**BigInt(mx[k]-g+1)<=budget,"finite amplitude reciprocal bound");local++;
      }
    }
  }
  // Rational 5/8 proxy: exact word weights and both first-hit decompositions,
  // not a proof of the actual irrational-slope ballot estimate.
  for(let n=4;n<=11;n++)for(let d=1;d<=Math.floor(n/2);d++)for(let W of [0,4,8,16]){
    let early=0n,late=0n,union=0n,overlap=0n;
    for(let word=0;word<2**n;word++){
      let X=[0],p=0;for(let i=0;i<n;i++){p+=(word>>i)&1;X.push(8*p-5*(i+1));}
      if(Math.min(...X)<0)continue;
      let weight=5n**BigInt(p)*3n**BigInt(n-p);
      let a=X.slice(d,Math.floor(n/2)+1).some(x=>x<=W),b=X.slice(Math.ceil(n/2),n-d+1).some(x=>x<=W);
      let hit=X.slice(d,n-d+1).some(x=>x<=W);
      assert(hit===(a||b),"two-half coverage");
      if(a)early+=weight;if(b)late+=weight;if(a&&b)overlap+=weight;if(hit)union+=weight;
    }
    assert(union===early+late-overlap,"weighted union");proxy++;
  }
  for(let m=4;m<=30;m++){
    let N=2n**BigInt(m),b=Math.floor(m/2);
    for(let j=1;j<=b;j++){assert(BigInt(b-j+1)*2n**BigInt(j)<=N,"marginal tail countermodel");model++;}
  }
  return {affine_prefixes:affine,matched_CRT:crt,offset_progressions:gapCases,finite_equal_clock_pairs:pairs,finite_local_budget:local,proxy_first_hit_partitions:proxy,marginal_countermodel_checks:model};
}
console.log(JSON.stringify(runChecks(), null, 2));
