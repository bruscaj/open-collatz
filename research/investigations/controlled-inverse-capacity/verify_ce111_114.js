// CE111--114 exact finite controls. Run: node verify_ce111_114.js
function verifyCE111_114(){
 const P=(p,n)=>BigInt(p)**BigInt(n),mod=(a,m)=>(a%m+m)%m;
 function inv(a,m){let b=m,u=1n,v=0n;for(a=mod(a,m);b;){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("inverse");return mod(u,m)}
 const T=n=>n%2n===0n?n/2n:(3n*n+1n)/2n;
 function trace(n,h){let w="",g=0,N=0n;for(let i=0;i<h;i++){let bit=Number(n%2n);w+=bit;if(bit){g++;N=3n*N+P(2,i)}n=T(n)}return{n,w,g,N}}
 let stats={threeTickTransitions:0,gradeTwoReturns:0,exactDecisiveRows:0,balancedRewrites:0,virtualSlackPeriodicControls:0,twoZeroSlackControls:0,liftedFamilies:0,liftedBlocks:0,liftedTicks:0,integerCompanionIdentities:0};
 const digits=[-4,-2,1,2,4,8];
 const decisive=new Map([
 ["-4,0",[2,5]],["-2,0",[2,3]],["4,0",[2,-4]],
 ["1,3",[2,3]],["1,5",[2,5]],
 ["-2,-4",[1,null]],["8,-4",[2,-13]],
 ["-2,-6",[2,-4]],["4,-6",[1,null]],["8,-6",[2,-15]]
 ]);
 for(let r=2;r<=10;r++)for(let s=2;s<=10;s++)for(let d of digits){
   let Q=P(2,s+1),m=mod(-BigInt(d)*inv(P(3,r),Q),Q)+5n*Q;
   for(let shift=0;shift<4;shift++,m+=Q){
     let m1=(P(3,r)*m+BigInt(d))/Q;
     let z=P(3,r)*m-1n, y=Q*m1-2n, x1=P(2,s)*m1-1n;
     if(y!==2n*x1||y-z!==BigInt(d-1)||y%2n)throw Error("digit identity");
     let a=trace(y,3);
     if(a.w!=="011"||a.g!==2)throw Error("actual even companion");
     if(d===2){
       let u=trace(z,3),v=trace(z-1n,3);
       if(u.w!=="100"||v.w!=="001"||u.n!==v.n||u.g!==v.g)throw Error("d2 rewrite");
       stats.balancedRewrites++;
     }
     for(let delta=-8;delta<=8;delta++){
       let q=trace(z+BigInt(delta),3);
       if(z%8n!==mod(-BigInt(d)-1n,8n))throw Error("source residue");
       stats.threeTickTransitions++;
       let D=decisive.get(d+","+delta);
       if(D){if(q.g!==D[0]||(D[1]!==null&&q.n-a.n!==BigInt(D[1])))throw Error("decisive row");
        stats.exactDecisiveRows++;}
       if(q.g===2){
         let diff=q.n-a.n;
         if(8n*diff!==9n*BigInt(delta)+q.N-1n-9n*BigInt(d))throw Error("offset");
         stats.gradeTwoReturns++;
         if(s>2&&diff%2n!==0n&&a.n%2n!==1n)throw Error("reference remaining O");
         let u=trace(q.n,s-2),v=trace(a.n,s-2);
         if(v.w!=="1".repeat(s-2))throw Error("reference remaining odds");
         if(u.w===v.w&&P(2,s-2)*(u.n-v.n)!==P(3,s-2)*diff)throw Error("return scaling");
       }
     }
   }
 }
 // Rational slack W for a periodic sequence of r_i with b fixed:
 // W_i = (2/3)^r_i ((2^b-1)+2^b W_(i+1)).
 function slackCycle(rs,b){
   let A=0n,B=1n,C=1n;
   // Compose affine maps backwards, rational (A+B*W)/C.
   for(let i=rs.length-1;i>=0;i--){
     let r=rs[i],u=P(2,r),v=P(3,r),p=P(2,b);
     A=u*((p-1n)*C+p*A);B=u*p*B;C=v*C;
   }
   if(C<=B)throw Error("nonexpanding control");return [A,C-B];
 }
 for(let b of [1,2])for(let n=1;n<=5;n++){
   const base=b===1?2:7;
   function rec(rs){if(rs.length===n){
     for(let j=0;j<n;j++){
       let rot=rs.slice(j).concat(rs.slice(0,j)),[a,c]=slackCycle(rot,b);
       if(b===1){if(a>4n*c)throw Error("slack 4");if(rot[0]>=3&&3n*a>8n*c)throw Error("slack 8/3");stats.virtualSlackPeriodicControls++}
       else{if(4n*a>=c)throw Error("slack 1/4");stats.twoZeroSlackControls++}
     }
     return}
     for(let r=base;r<=base+2;r++)rec(rs.concat(r));
   }rec([]);
 }
 // Exact finite construction for the b=2,d=1 receiver (no claim of actual infinite sheets).
 let seed=174307;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
 for(let trial=0;trial<100;trial++){
   let len=2+trial%9,rs=Array.from({length:len+1},()=>7+rand()%6);
   let A=1n,C=0n,Q=1n;
   for(let i=0;i<len;i++){let a=P(3,rs[i]);C=a*C+Q;A*=a;Q*=P(2,rs[i+1]+2)}
   let m=mod(-C*inv(A,Q),Q)+Q;
   for(let i=0;i<len;i++){
     let M=P(2,rs[i+1]+2),n=P(3,rs[i])*m+1n;if(n%M)throw Error("m recurrence");
     let m1=n/M,x=P(2,rs[i])*m-1n,x1=P(2,rs[i+1])*m1-1n;
     let w=3n*x+2n,w1=3n*x1+2n;
     let a=trace(x,rs[i]+2),b=trace(w,rs[i]+2);
     if(a.w!=="1".repeat(rs[i])+"01"||b.w!=="1".repeat(rs[i])+"00"||a.n!==w1||b.n!==w1)throw Error("grade-one lift");
     if(trace(x,rs[i]).n!==4n*x1+2n||x1%3n!==0n)throw Error("zero phase identity");
     stats.liftedBlocks++;stats.liftedTicks+=2*(rs[i]+2);stats.integerCompanionIdentities++;m=m1;
   }stats.liftedFamilies++;
 }
 return stats;
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyCE111_114(),null,2));