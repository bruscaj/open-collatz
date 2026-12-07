"use strict";
// Exact finite checks for CCA08–10. Run: node verify_cca08_10.js
function verify(){
 const T=n=>n%2n===0n?n/2n:(3n*n+1n)/2n;
 const TN=n=>n%2n===0n?n/2n:(3n*n-1n)/2n;
 const p2=n=>1n<<BigInt(n),p3=n=>3n**BigInt(n);
 const assert=(b,m)=>{if(!b)throw Error(m)};
 let smallTicks=0,maxOdd=0,maxSeed=0,maxTicks=0; const S=8192;
 for(let n=1;n<=S;n+=2){let x=BigInt(n),g=0,t=0;while(x!==1n){g+=Number(x%2n);x=T(x);t++;if(t>100000)throw Error("cap small convergence");}smallTicks+=t;if(g>maxOdd){maxOdd=g;maxSeed=n}maxTicks=Math.max(maxTicks,t);}
 const R=maxOdd+1;
 let negSmall={};for(let n=1;n<=8;n++){let y=BigInt(n),seen=new Set();while(!seen.has(y.toString())){seen.add(y.toString());y=TN(y)}negSmall[n]=Number(y);}
 assert(negSmall[1]===1&&negSmall[2]===1&&negSmall[3]===1&&negSmall[4]===1&&negSmall[6]===1&&negSmall[8]===1,"small negative basin");
 let refRoutes=0,matchedSplits=0,offcycleSplits=0,liftFormula=0,comparisonChecks=0;
 for(const m0 of [1,5]){
   let u=BigInt(m0),g=0;const states=[{u,g,j:0}];for(let j=1;j<=12;j++){g+=Number(u%2n);u=TN(u);states.push({u,g,j})}
   let x=p2(12)*17n-BigInt(m0);
   for(const s of states){const start=(p3(s.g)*(x+BigInt(m0)))/p2(s.j)-s.u;assert(start>=x,"forward floor");
      function dfs(v,y,t,r,last){
       refRoutes++;assert(y===p2(t)*p3(s.g-r)*(x+BigInt(m0))/p2(s.j)-v,"lift formula");liftFormula++;
       assert(BigInt(m0)*p2(t)*p3(s.g)>=v*p2(s.j)*p3(r),"negative correction comparison");comparisonChecks++;
       assert(y>=x,"matched protection");
       if(r===s.g&&last==="O"){matchedSplits++;assert(t>=s.j,"d>=0");let d=t-s.j;assert(v<=BigInt(m0)*p2(d)&&v%2n===1n,"side bound");if(d>0){offcycleSplits++;if(m0===1)assert(d>=2,"upper split d");if(m0===5)assert(v>=9n,"lower offcycle split")}}
       if(t===18)return;
       dfs(2n*v,2n*y,t+1,r,"E");
       if(r<s.g&&(2n*v+1n)%3n===0n){assert((2n*y-1n)%3n===0n,"legal transfer");dfs((2n*v+1n)/3n,(2n*y-1n)/3n,t+1,r+1,"O");}
      }
      dfs(s.u,start,0,0,"");
   }
 }
 let anchorCases=0,anchorArrivals=0;
 for(const [m0,A0] of [[5,3],[1,7]])for(let d=0;d<=6;d++){
   const uvals=d===0?[BigInt(m0)]:Array.from({length:Number(p2(d))*m0},(_,i)=>BigInt(i+1)).filter(v=>v%2n===1n&&v>=BigInt(m0===5?9:3));
   for(const v of uvals){let y=p2(d)*BigInt(m0+A0)-v;anchorCases++;
     for(let a=1;a<8;a++){let z=BigInt(a),t=0,r=0;let seen=new Set();while(!seen.has(z.toString())){if(z===y){anchorArrivals++;assert(a>=A0,"anchor smaller");assert(p2(d+t)>=p3(r),"anchor contracting");}seen.add(z.toString());r+=Number(z%2n);z=T(z);t++;}}
   }
 }
 let caps=0,routeTests=0;for(const K of [5,8,11])for(const extra of [1,2,3,4]){let mod=p2(K),b=mod-1n;while((b-7n)%p3(extra)!==0n)b+=mod;b+=mod*p3(extra)*3n;let a=b-4n;
 for(const x of [a,b]){let y=x,g=0;for(let j=0;j<=K;j++){assert(y>=x,"CRT forward floor");function test(v,t,r){routeTests++;assert(v>=x,"extra-odd screen");if(t>=13)return;test(2n*v,t+1,r);if(r<g+extra&&(2n*v-1n)%3n===0n)test((2n*v-1n)/3n,t+1,r+1);}test(y,0,0);caps++;if(j<K){g+=Number(y%2n);y=T(y)}}}}
 const words=["1101101101011011011010110110101101","1111111111011100011111001100001100"];function code(w){let r=0n,B=0n,g=0;for(let j=0;j<w.length;j++){let y=(p3(g)*r+B)/p2(j);if(Number(y%2n)!==Number(w[j]))r+=p2(j);if(w[j]==="1"){B=3n*B+p2(j);g++;}}return {r,B,g};}let [w1,w2]=words.map(code);assert(w1.g===w2.g&&(w1.r+4n-w2.r)%p2(34)===0n&&w1.B-w2.B===4n*p3(w1.g),"Weaver pair identity");
 let pairChecks=0;for(let k=0;k<20;k++){let a=w1.r+p2(34)*BigInt(k),b=a+4n,x=a,y=b;for(let j=0;j<34;j++){assert(Number(x%2n)===Number(words[0][j])&&Number(y%2n)===Number(words[1][j]),"Weaver parity");x=T(x);y=T(y);pairChecks+=2;}assert(x===y,"Weaver merger")}
 let h=.61,H=-h*Math.log2(h)-(1-h)*Math.log2(1-h),rho=Math.log2(3),delta=1/(1+0);const sigma=Math.log2(9/8)/3;const gapDelta=sigma/(1+sigma);
 assert(100n**3200n<2n**3100n*61n**1952n*39n**1248n&&3n**1952n<2n**3100n,"exact compression constants");assert(3n**55n<2n**99n&&3n**32n<2n**55n,"exact long margin");
 return {S,smallOddSeeds:Math.floor((S+1)/2),smallTicks,maxOdd,maxSeed,maxTicks,chosenExtra:R,weightedTailUpper:192/S,shortBadUpper:768/S,negativeSmall:negSmall,refRoutes,matchedSplits,offcycleSplits,liftFormula,comparisonChecks,anchorCases,anchorArrivals,crtExposedEndpoints:caps,finiteInverseRouteTests:routeTests,weaverPair:{r1:w1.r.toString(),r2:w2.r.toString(),B1:w1.B.toString(),B2:w2.B.toString(),g:w1.g,checks:pairChecks},compression:{H,pRho:rho*h,crt:rho*.55,peakCost:rho*.01,arrivalSaving:.55/32},fullClock:{sigma,gapDelta,maxExtraDepth:gapDelta/rho,exampleExponent:gapDelta-.02*rho}};
}
console.log(JSON.stringify(verify(),null,2));


function verifySmallAllArrival(){
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
 let min=new Map(),ticks=0,examples=[],pairs=0,pass=0;
 for(let n=1;n<=8192;n++){let x=BigInt(n);while(true){let k=x.toString();if(!min.has(k))min.set(k,n);if(x===1n){if(!min.has("2"))min.set("2",n);break;}x=T(x);ticks++;if(ticks>3000000)throw Error("cap");}}
 for(const K of [4,5,6,7,8])for(let b=2**K-1;b<=8192;b+=2**K){if(b%9!==7)continue;let a=b-4;if(a<3)continue;pairs++;let ok=true;let tracks=[];for(const x of [a,b]){let y=BigInt(x),ys=[];for(let j=0;j<=K;j++){ys.push(y.toString());if(min.get(y.toString())!==x)ok=false;y=T(y)}tracks.push(ys)}if(ok){pass++;if(examples.length<6)examples.push({a,b,K,tracks});}}
 return {seeds:8192,ticks,distinctTargets:min.size,pairs,pass,examples};
}
console.log(JSON.stringify(verifySmallAllArrival(),null,2));
