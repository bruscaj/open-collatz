// AI-assisted independent finite replay, source: https://arxiv.org/html/2611.39424v1
// Node.js 18+; --quick or no arguments runs n=12; --full also enumerates through n=26.
// IEEE-754 integer operations stay exactly in range through n=26; energy products use BigInt.
const benchmarks={"12":1383,"14":5118,"16":18945,"18":70227,"20":260286,"22":965955,"24":3585706,"26":13325369};
function choose(n,k){let c=1;for(let i=1;i<=k;i++)c=c*(n-k+i)/i;if(!Number.isSafeInteger(c))throw Error("binomial count");return c}

function run(n){
 if(!Number.isInteger(n)||n<0||n>26)throw Error("exact range 0..26");
 const N=2**n,p3=Array.from({length:n+2},(_,i)=>3**i),p2=Array.from({length:n+1},(_,i)=>2**i);
 if(!Number.isSafeInteger(2*p3[n])||!Number.isSafeInteger(p3[n+1])||!Number.isSafeInteger(choose(n,Math.floor(n/2))**2))throw Error("unsafe arithmetic range");
 let numerator=0,mass=0,slices=[];
 for(let q=0;q<=n;q++){
  const C=choose(n,q),M=p3[q],keys=new Float64Array(C);let ix=0;
  // Direct descending-position sum, independently of the source's append recursion.
  function descend(m,k,s){
   if(!k){keys[ix++]=3*(s%M)+Math.floor(s/M)%3;return}
   const coeff=p3[q-k];for(let j=k;j<=m;j++)descend(j-1,k-1,s+coeff*p2[j]);
  }
  descend(n,q,0);if(ix!==C)throw Error("slice mass mismatch");
  keys.sort();let spread=0,topSq=0,parSq=0,cur=-1,a=0,b=0,c=0;
  function flush(){spread+=Math.max(a,b,c)-Math.min(a,b,c);topSq+=a*a+b*b+c*c;parSq+=(a+b+c)**2;}
  for(let k=0;k<C;){let v=keys[k],j=k+1;while(j<C&&keys[j]===v)j++;let p=Math.floor(v/3),d=v%3;if(p!==cur){if(cur>=0)flush();a=b=c=0;cur=p}if(d===0)a=j-k;else if(d===1)b=j-k;else c=j-k;k=j;}
  flush();if(!Number.isSafeInteger(topSq)||!Number.isSafeInteger(parSq)||spread>C)throw Error("invalid count");
  const energyNumerator=BigInt(M)*(3n*BigInt(topSq)-BigInt(parSq)),energyDenominator=BigInt(C)**2n;
  if(energyNumerator<0n||3n*BigInt(spread)**2n>2n*energyNumerator)throw Error("Proposition 9.5 finite inequality");
  if((q===0||q===n)&&(C!==1||spread!==1))throw Error("endpoint slice");
  slices.push({q,C,spread,topSq,parSq,energyNumerator:String(energyNumerator),energyDenominator:String(energyDenominator)});
  numerator+=spread;mass+=C;
 }
 if(mass!==N)throw Error("total mass mismatch");
 if(benchmarks[n]!==undefined&&numerator!==benchmarks[n])throw Error("benchmark mismatch at "+n);
 return {n,numerator,denominator:N,slices};
}

function smallIndependentControl(){
 let comparisons=0;
 for(let n=0;n<=8;n++){
  const rows=Array.from({length:n+1},()=>new Map());
  // Distinct oracle: append recurrence and literal cyclic translated histograms.
  for(let w=0;w<2**n;w++){let q=0,x=0;for(let j=1;j<=n;j++)if(w&(1<<(j-1))){q++;x=3*x+2**j}let r=x%(3**(q+1)),row=rows[q];row.set(r,(row.get(r)||0)+1)}
  const res=run(n);for(let q=0;q<=n;q++){let M=3**q,mod=3*M,row=rows[q],parent=new Map(),tv=0,total=0,ss=0;for(let x=0;x<mod;x++){let v=row.get(x)||0,prev=row.get((x+mod-M)%mod)||0;tv+=Math.abs(v-prev);ss+=v*v;total+=v;let p=x%M;parent.set(p,(parent.get(p)||0)+v)}let pp=[...parent.values()].reduce((s,v)=>s+v*v,0);let a=res.slices[q];if(tv!==2*a.spread||total!==a.C||ss!==a.topSq||pp!==a.parSq)throw Error("independent literal translation mismatch");comparisons++;}
 }
 return comparisons;
}

function replay(full){let ns=full?[12,14,16,18,20,22,24,26]:[12];return {status:"PASS",source:"arXiv:2611.39424v1, Section 9 and Appendix A.1; Problem 14.1",smallIndependentSliceControls:smallIndependentControl(),publishedBenchmarkHorizons:ns.filter(n=>n<=24),extensionHorizons:ns.filter(n=>n>24),results:ns.map(run),scope:"Exact finite parity-subset histograms only; no asymptotic rate, novelty, or pointwise Collatz conclusion."}}
const args=process.argv.slice(2);
if(args.length>1||(args.length&&args[0]!=="--quick"&&args[0]!=="--full"))throw Error("Usage: node verify.mjs [--quick|--full]");
console.log(JSON.stringify(replay(args[0]==="--full"),null,2));
