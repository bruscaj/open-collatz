function verifyCCA41(){
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
  const par=x=>Number((x%2n+2n)%2n);
  const v2=x=>{assert(x!==0n,"v2 zero");let v=0;while(x%2n===0n){x/=2n;v++}return v};
  const abs=x=>x<0n?-x:x;
  let traces=0,affine=0,blocks=0,forced=0,zero=0,weightChecks=0,fusion=0;
  for(let n=1;n<=11;n++){
    const N=2**n;
    for(let d=1;d<=24;d++){
      let total=0n,childTotal=0n;
      const masses=new Map();
      for(let x=0;x<N;x++){
        let a=BigInt(x),b=a+BigInt(d),aa=a+BigInt(N),bb=b+BigInt(N),s=0,t=0,w=1n;
        const states=[],bits=[];
        for(let j=0;j<=n;j++){
          const k=t-s,A=3n**BigInt(Math.max(k,0)),D=3n**BigInt(Math.max(-k,0)),B=D*b-A*a;
          assert(D*bb-A*aa===B,"lift state");affine++;
          states.push({k,A,D,B,a,b});
          if(k===0&&B===0n){assert(a===b&&aa===bb,"balanced fusion");fusion++}
          if(j===n)break;
          const p=par(a),q=par(b);
          assert(par(aa)===p&&par(bb)===q,"lift parities");
          const m=p===q?(p===1?16n:9n):12n;
          w*=m;bits.push([p,q]);a=T(a);b=T(b);aa=T(aa);bb=T(bb);s+=p;t+=q;
        }
        total+=w;
        // Child mass identity uses the two possible next bits on this cylinder.
        const m0=par(a)===par(b)?(par(a)?16n:9n):12n;
        const m1=par(a)===par(b)?(par(a)?9n:16n):12n;
        assert(m0+m1===(par(a)===par(b)?25n:24n),"affinity child sum");
        childTotal+=w*(m0+m1);weightChecks++;
        // Verify every maximal matching-parity run, including truncated final run.
        for(let j=0;j<n;){
          if(bits[j][0]!==bits[j][1]){j++;continue}
          let l=0;while(j+l<n&&bits[j+l][0]===bits[j+l][1])l++;
          const {k,A,D,B}=states[j];blocks++;
          if(k===0&&B!==0n){assert(v2(B)>=l,"equal-grade valuation");zero++}
          if(k!==0){
            const den=D-A,v=v2(den);
            assert(v<=2+Math.floor(Math.log2(Math.abs(k))),"LTE");
            if(l>v){
              const q=2n**BigInt(v);
              assert(B%q===0n,"shadow integral");
              let num=B/q,dd=den/q;
              for(let h=0;h<l-v;h++){
                const p=par(num);assert(p===bits[j+h][0],"forced shadow parity");
                num=p?(3n*num+dd)/2n:num/2n;forced++;
              }
            }
          }
          j+=l;
        }
        // Exact absorption state remains absorbed across all later prefixes.
        let absorbed=false;
        for(const st of states){
          if(absorbed)assert(st.k===0&&st.B===0n,"absorption persists");
          if(st.k===0&&st.B===0n)absorbed=true;
        }
        traces++;
      }
      assert(total<=25n**BigInt(n),"subprobability");
      assert(childTotal<=25n*total,"affinity contraction");
    }
  }
  return {traces,affine,blocks,forced,zero,weightChecks,fusion};
}
console.log(JSON.stringify(verifyCCA41()));
