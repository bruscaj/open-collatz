// Exact finite controls for CE96--99. Run: node verify_ce96_99.js
function verifyCCG(){
const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
const P=(p,a)=>p**BigInt(a);
function pm(b,e,m){let z=1n;while(e>0){if(e%2)z=z*b%m;b=b*b%m;e=Math.floor(e/2)}return z}
function mkpath(x){let a=[],g=[0],seen=new Set();while(!seen.has(x)&&a.length<2000){seen.add(x);a.push(x);g.push(g[g.length-1]+Number(x%2n));x=T(x)}return {a,g}}
let stats={targets:0,ordinaryInverseSources:0,OE:0,EO:0,shortOE:0,shortEO:0,collisionPairs:0,OEcollisions:0,EOcollisions:0,shortCollisions:0,cycleCollisions:0,cycleSources:0,windows:0,witnesses:0,successful:0,rotationBlocks:0,oddReplay:0,height:0,clock:0,gapFourTicks:0,knownBasinTicks:0};
function analyze(bank,V,G,cycled=false){
 for(let mode of ["OE","EO"]){
  let mp=new Map();
  for(let z of bank.filter(x=>x.mode===mode)){
   let k=cycled?z.key:[z.a+z.b-z.j,z.a-G[z.j]].join(",");
   if(!mp.has(k))mp.set(k,[]);mp.get(k).push(z);
  }
  for(let F of mp.values()){
   F.sort((x,y)=>(x.a+x.b)-(y.a+y.b));
   for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){
    let s=F[i],t=F[j];if(s.x===t.x)continue;
    let a=s.a,b=s.b,d=t.a-a,e=t.b-b;
    if(d<0||e<0||d+e===0)throw Error("coordinate order");
    let y=s.y,N=0n,g=0;
    for(let k=0;k<d+e;k++){if(y%2n){N=3n*N+P(2n,k);g++}y=T(y)}
    if(y!==t.y||g!==d||N>P(2n,e)*(P(3n,d)-P(2n,d)))throw Error("backbone");
    if(mode==="OE"){
     let q=P(2n,b)*N+P(2n,d)-P(3n,d);
     if(d<1||P(3n,a+d)*(t.x-s.x)!==P(2n,a)*q||q%P(3n,a+d)!==0n||P(3n,a)>=P(2n,t.b))throw Error("OE");
     stats.OEcollisions++;
    }else{
     let q=N+P(2n,d+e)-P(3n,d);
     if(e<1||P(3n,a+d)*(t.x+P(2n,t.b)-s.x-P(2n,b))!==P(2n,a+b)*q||q<=0n||q%P(3n,a+d)!==0n||P(3n,a)>=P(2n,e))throw Error("EO");
     stats.EOcollisions++;
    }
    stats.collisionPairs++;if(cycled)stats.cycleCollisions++;
    if(s.b<s.a&&t.b<t.a){
     stats.shortCollisions++;let k=mode==="OE"?a:b,kk=mode==="OE"?t.a:t.b;
     if(P(2n,kk)<=P(3n,k)||(t.x-s.x)%P(2n,k)!==0n)throw Error("geometric");
    }
   }
  }
 }
}
for(let start of [27n,47n,837799n,670617279n,999999999n,1234567890123n,2n**100n-1n]){
 let {a:V,g:G}=mkpath(start),bank=[];
 for(let j=0;j<V.length;j++){
  let y=V[j];stats.targets++;
  for(let a=1;a<=16;a++)for(let b=1;b<=24;b++){
   let m=P(3n,a),num=P(2n,a)*(P(2n,b)*y+1n),x,mode;
   if(y%2n){if(num%m!==0n)continue;x=num/m-1n;mode="OE";}
   else {num=P(2n,a)*(y+1n);if(num%m!==0n)continue;x=P(2n,b)*(num/m-1n);mode="EO";}
   if(x<1n)continue;
   let z=x;for(let i=0;i<a+b;i++){let bit=mode==="OE"?(i<a?1:0):(i<b?0:1);if(Number(z%2n)!==bit)throw Error("run replay");z=T(z)}
   if(z!==y)throw Error("target");
   bank.push({a,b,x,y,j,mode});stats.ordinaryInverseSources++;stats[mode]++;if(b<a)stats[mode==="OE"?"shortOE":"shortEO"]++;
  }
 }
 analyze(bank,V,G);
}
let B=[];
for(let a=1;a<=6;a++)for(let b=1;b<=1200;b++){let y=1n,num=P(2n,b)+1n,m=P(3n,a);if(num%m!==0n)continue;let x=P(2n,a)*num/m-1n;let L=a+b,K=1300,rem=K-L;let z=rem%2?2n:1n;let g=a+Math.ceil(rem/2);B.push({a,b,x,y,j:0,mode:"OE",key:[z,g].join(",")});stats.cycleSources++}
analyze(B,[],[],true);
for(let A of [4,8]){let D=16*3**A,Y=29n;
 for(let p of [32,39,47,55,63]){
  let X=BigInt(p)*Y*P(2n,D-5),bank=new Set();
  for(let y of [1n,5n,7n,11n,13n,17n,19n,23n,29n]){
   let good=[];
   for(let a=1;a<=A;a++){
    let M=P(3n,a),period=2*3**(a-1),b=Math.ceil(D/4)+a,u=pm(2n,b,M)*y%M,j=0;
    while(u!==M-1n){u=2n*u%M;b++;j++;if(j>=period)throw Error("residue")}
    let z=P(2n,b)*y,x=P(2n,a)*(z+1n)/M-1n;
    if(x<1n||z>=X)throw Error("height");
    let v=x;for(let j=0;j<a;j++){if(v%2n!==1n)throw Error("odd");v=T(v);stats.oddReplay++}
    if(v!==z||x>=z||z%P(2n,b)!==0n||y%2n!==1n)throw Error("return");
    let e=X.toString(2).length-x.toString(2).length,n=x*P(2n,e);
    if(n<X){e++;n*=2n}if(n/2n>=X){e--;n/=2n}
    if(n<X||n>=2n*X||e<0)throw Error("window");
    if(bank.has(n))throw Error("collision");bank.add(n);
    if(a+b+e-2*a-3>D+1+Y.toString(2).length-y.toString(2).length)throw Error("clock");
    stats.clock++;stats.height++;stats.witnesses++;
    good.push(2n*n<=3n*X);if(good[good.length-1])stats.successful++;
   }
   for(let i=0;i<A;i+=4){if(!good.slice(i,i+4).some(Boolean))throw Error("rotation block");stats.rotationBlocks++}
   stats.windows++;
  }
 }
}
for(let [x,w] of [[1991675n,"1101101101001100010"],[1991679n,"1111111111000000000"]]){
 let n=x,g=0;
 for(let bit of w){if(String(n%2n)!==bit)throw Error("gap four word");g+=Number(n%2n);n=T(n);stats.gapFourTicks++}
 if(n!==224317n||g!==10)throw Error("gap four endpoint");
 while(n!==1n&&stats.knownBasinTicks<20000){n=T(n);stats.knownBasinTicks++}if(n!==1n)throw Error("basin");
}
return stats;
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyCCG(),null,2));
