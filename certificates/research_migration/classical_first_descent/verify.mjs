// Independent migration replay of the scoped CIG-D01 first-crossing certificate.
// Run with Node.js 18+: node verify.mjs
// BigInt for arithmetic; no external packages or inputs.
const replay = function replay(){
 const K=4096;let p=1n,A=0n,max=0n,where=null,rows=0;
 for(let q=1;;q++){let j=p.toString(2).length-1;A=3n*A+(1n<<BigInt(j));p*=3n;let k=p.toString(2).length;if(k>K)break;let r=A/((1n<<BigInt(k))-p);rows++;if(r>max){max=r;where={q,k}}}
 if(max!==620858n||rows!==2584||where.q!==2301||where.k!==3647)throw Error("envelope mismatch");
 let ticks=0,checked=0,unfinished=0,worst={k:0,n:0,q:0},largestHeight=0n;
 for(let n=2;n<=Number(max);n++){let seed=BigInt(n),x=seed,p3=1n,p2=1n,q=0,crossed=false;
  for(let k=1;k<=K;k++){if(x&1n){p3*=3n;q++;x=(3n*x+1n)/2n}else x/=2n;p2*=2n;ticks++;if(x>largestHeight)largestHeight=x;
   if(p3<p2){if(x>=seed)throw Error("crossing without descent at "+n);if(k>worst.k)worst={k,n,q};crossed=true;break}
   if(x<seed)throw Error("early descent at "+n);
  }if(!crossed)unfinished++;checked++;
 }
 if(unfinished!==0||checked!==620857||ticks!==2165601||worst.k!==173||worst.n!==381727||worst.q!==109)throw Error("finite source receipt mismatch");
 let vals=[1n],pows=[1n],counts={},low=0,selected=new Set([1,2,4,8,16,32,64,128,256,512,1024,4096]);
 for(let h=1;h<=K;h++){pows.push(3n*pows.at(-1));let d=1n<<BigInt(h);while(pows[low]<d)low++;
  let nx=Array(h+1).fill(0n);for(let q=low;q<=h;q++)nx[q]=(vals[q]??0n)+(q?vals[q-1]:0n);vals=nx;
  if(selected.has(h)||h<=12)counts[h]=String(vals.reduce((a,b)=>a+b,0n));
 }
 let blockChecks=[];for(let h=1;h<=12;h++){let M=2**h;let direct=[];for(let lo of [2,31,1001]){let c=0;for(let n=lo;n<lo+M;n++){let x=BigInt(n),seed=x,ok=true;for(let j=1;j<=h;j++){x=(x&1n)?(3n*x+1n)/2n:x/2n;if(x<seed){ok=false;break}}if(ok)c++}direct.push(c)}if(direct.some(c=>String(c)!==counts[h]))throw Error("block count mismatch at "+h);blockChecks.push({h,count:direct[0],blocks:direct.length})}
 return {status:"PASS",horizon_shortcut:K,positive_odd_counts:rows,source_upper_bound:String(max),max_envelope_at:where,seeds_checked:checked,shortcut_ticks:ticks,largest_observed_crossing:worst,unfinished,failures:0,largest_height_seen:String(largestHeight),ordinary_ballot_counts:counts,full_block_checks:blockChecks,survivor_count_bitlength_4096:BigInt(counts[4096]).toString(2).length,scope:"Exact first coefficient crossing and ordinary ballot counts only. No universal crossing, global convergence, shifted-tail, Lean or external review claim."};
};
console.log(JSON.stringify(replay(), null, 2));
