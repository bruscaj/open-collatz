"use strict";
// Exact finite controls for CCA33–36; node verify_cca33_36.js
function verify(){
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n,p2=k=>1n<<BigInt(k),p3=k=>3n**BigInt(k),assert=(b,m)=>{if(!b)throw Error(m)};
 let transitions=0,ticks=0;
 function step(h,r,m,d){let w=3n*(p2(r)*m-1n)+BigInt(h),g=1;let y=(p3(r)*m+BigInt(d))/2n-1n;for(let i=0;i<=r;i++){g+=Number(w%2n)-Number(i<r);w=T(w);ticks++;if(g<0)return {bad:true};}return {bad:false,g,h:w-p3(g)*y};}
 for(let r=1;r<=50;r++)for(let m0=100;m0<110;m0++)for(let d of (m0%2?[1]:[-2,2,4])){
   let m=BigInt(m0),a=step(-1,r,m,d);transitions++;
   if(r>=2)assert(a.bad,"negative -1");else if(d===1)assert(!a.bad&&a.g===1&&a.h===-1n,"r1 -1");else assert(!a.bad&&a.g===0&&a.h===-BigInt(d)/2n,"r1 -1 even");
   if(d===2)continue;
   let b=step(-4,r,m,d),c=step(5,r,m,d);transitions+=2;
   if(r===1&&d===1){assert(b.g===2&&b.h===-10n,"r1 -4");assert(c.g===0&&c.h===1n,"r1 5");}
   if(r===2){if(d===1){assert(b.g===0&&b.h===-2n&&c.g===1&&c.h===5n,"r2 odd");}else{assert(b.g===1&&b.h===-4n-3n*BigInt(d)/2n&&c.g===0&&c.h===BigInt(4-d)/2n,"r2 even");}}
   if(r===3){if(d===1)assert(b.g===0&&b.h===-3n,"r3 odd");else assert(b.g===1&&b.h===-7n-3n*BigInt(d)/2n,"r3 even");}
   if(r===4){if(d===1)assert(b.g===1&&b.h===-13n,"r4 odd");else assert(b.g===0&&b.h===BigInt(-8-d)/2n,"r4 even");}
   if(r>=5)assert(b.bad,"-4 long");if(r>=3)assert(c.bad,"5 long");
 }
 function U(w){let B=0n,g=0;for(let j=0;j<w.length;j++)if(w[j]==="1"){B=3n*B+p2(j);g++;}return [B,p3(g)-p2(w.length)];}
 let profileChecks=0,profiles=[[1,4],[1,5],[4,4],[1,4,1,6],[7,1,4,5],[1,100],[4,1,4,1,4]];
 for(const rs of profiles)for(let j=0;j<rs.length;j++){
   let w=rs.slice(j).concat(rs.slice(0,j)).map(r=>"1".repeat(r)+"0").join(""),[B,D]=U(w);assert(D>0n&&B>D&&B<=3n*D,"W<=2");profileChecks++;
 }
 const gcd=(a,b)=>{a=a<0n?-a:a;while(b){let z=a%b;a=b;b=z}return a};
 const rat=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
 const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 let hazards=0,endpointChecks=0,ghostChecks=0;
 // Synthetic finite prefixes with summable homogeneous continuation, not physical D.
 for(let n=1;n<=12;n++)for(let mask=0;mask<Math.min(2**n,256);mask++){
   let s=[[1n,1n]];for(let j=0;j<n;j++)s.push(mul(s.at(-1),[((mask>>j)&1)?3n:1n,2n]));
   let W=Array(n+1);W[n]=div([3n,1n],s[n]);for(let j=n-1;j>=0;j--)W[j]=add(div([1n,1n],s[j]),W[j+1]);
   let V=s.map((x,i)=>mul(x,W[i])),prod=[1n,1n],ghost=V.map((v,i)=>add(v,mul([5n,7n],s[i])));
   // reduce the added constant product above before checking.
   ghost=V.map((v,i)=>add(v,mul(rat(5n,7n),s[i])));
   for(let j=0;j<n;j++){let q=sub([1n,1n],div([1n,1n],V[j]));assert(eq(mul(W[j],q),W[j+1]),"hazard");assert(eq(V[j+1],mul(div(s[j+1],s[j]),sub(V[j],[1n,1n]))),"V recurrence");assert(eq(ghost[j+1],mul(div(s[j+1],s[j]),sub(ghost[j],[1n,1n]))),"ghost recurrence");ghostChecks++;prod=mul(prod,q);hazards++;}
   assert(eq(div(s[n],s[0]),div(div(V[n],V[0]),prod)),"endpoint identity");endpointChecks++;
 }
 let paddingCases=0;for(let k=1;k<=60;k++)for(let g=1;g<=Math.min(k,29);g++)if(29*g>=14*k){let L=Math.max(k,2*g);assert(L<=60&&29*g>=14*L&&L-g>=g,"floor-safe padding");paddingCases++;}
 assert(p2(46)>p3(29),"18 tick shifted floor buffer");
 const rho=Math.log2(3),alpha=14/29,b=1-rho*alpha,kappa=rho-1;
 let root=1;{let l=1,u=2;for(let j=0;j<70;j++){let x=(l+u)/2;if(x**7-x**6-x**2-1>0)u=x;else l=x;}root=(l+u)/2;}
 return {transitions,ticks,profileChecks,hazards,endpointChecks,ghostChecks,paddingCases,diagnostics:{alpha,backwardExponent:b,centralPairExponent:kappa*b/(kappa+b),mixedLatticeA:1/kappa+rho*alpha/b,newFamilyEntropy:Math.log2(root)},scope:"Exact finite arithmetic and formal amplitude controls only; no exceptional Collatz component or reconstruction of Applegate–Lagarias certificate."}
}
console.log(JSON.stringify(verify(),null,2));
