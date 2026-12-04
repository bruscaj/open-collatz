# A collaborative classical exercise: every orbit hits 2 modulo 9

**Known result, not a new conjecture or claim of priority.** Keenan Monks, Kenneth G. Monks, Kenneth M. Monks and Maria Monks, *Strongly sufficient sets and the distribution of arithmetic sequences in the 3x+1 graph*, Discrete Mathematics 313 (2013), 468–489, [DOI](https://doi.org/10.1016/j.disc.2012.11.019), [author preprint](https://arxiv.org/abs/1204.3904), Corollary 5.8 in the inspected preprint. The paper proves much more than this forward-hitting result. This original educational reconstruction and its loose explicit clock bound are offered for checking, not as a new research result. Material AI assistance was used in exposition and computation; no independent human or Lean review has been recorded.

## Explore first (about 10–20 minutes)

Let T(n)=n/2 for even positive n and (3n+1)/2 for odd positive n. Try n=27 or another positive start. Stop the first time the current height is 2 modulo 9; there is no need to reach 1. For n=27 the first few heights are 27, 41, 62, 31, 47, so the target is reached after four shortcut steps. Try a few starts by hand. What do they have in common? Can the time to hit the residue class be large? This is an exercise; it does not need a PR.

## Build the residue graph

Since 2 is invertible modulo 9 with inverse 5, the even branch sends a residue r to 5r mod 9 and the odd branch sends it to 5(3r+1) mod 9. Both parity possibilities must be retained; the parity of a residue modulo an odd modulus is not the parity of the integer.

| Residue r | Even branch | Odd branch |
| ---: | ---: | ---: |
| 0 | 0 | 5 |
| 1 | 5 | 2 |
| 2 | 1 | 8 |
| 3 | 6 | 5 |
| 4 | 2 | 2 |
| 5 | 7 | 8 |
| 6 | 3 | 5 |
| 7 | 8 | 2 |
| 8 | 4 | 8 |

Think of a directed graph with two labelled edges from each residue. Stop on reaching vertex 2. The nonmultiples of three can reach 2 or 8 in at most three steps, no matter which allowed edges are followed. In fact, from 4 both edges reach 2; from 7 both reach 2 or 8; from 5 both go to 7 or 8; and from 1 both go to 2 or 5. These statements are properties of the finite graph, independent of an infinite orbit.

A path could appear to remain forever at residue 8 by taking the odd edge. Does that path correspond to a positive integer trajectory?

## Recover the arithmetic the graph forgets

For odd x we have T(x)+1=(3/2)(x+1). If v_2 is the exponent of two dividing a positive integer, then v_2(T(x)+1)=v_2(x+1)-1. Thus a run of consecutive odd inputs from x lasts exactly v_2(x+1) ticks. When the run ends, the new height is even. In residue 8 the odd edge stays at 8, so the even exit goes to 4; the following step goes to 2.

If the starting integer is divisible by 3, repeatedly apply the even branch until it becomes odd (at most v_2(n) ticks). The next odd step reaches residue 5. Starting in a nonmultiple of three, the preceding finite routing table applies immediately. Hence every positive start reaches the target, with no assumption of eventual convergence. This is the classical forward-hitting theorem of the cited authors.

The formal graph's odd self-loop can last arbitrarily long: for each k>=1, n=9*2^k-1 has residue 8 and v_2(n+1)=k. Its first k inputs are odd and avoid the target, then two more ticks reach it. Thus there is no uniform constant number of steps to reach the class, despite the small graph.

## An explicit, deliberately loose clock estimate

Let H(n) be the least j>=0 with T^j(n)=2 mod 9. Then H(n)<=floor(log_2 n)+8.

To see the estimate, let d be the initial number of even ticks stripped if 3 divides n, and zero otherwise, and x=n/2^d. The finite routing above reaches residue 2 or 8 in at most three more steps. If it reaches 2, the bound follows at once from d<=log_2 n. Otherwise call the reached height y. Every shortcut step satisfies T(u)+1<=(3/2)(u+1), so y+1<=(3/2)^3(x+1)<=2*(3/2)^3*x. At 8 at most v_2(y+1)<=log_2(y+1) odd ticks remain, then two exit ticks. Consequently H(n)<=d+3+log_2(y+1)+2<=log_2 n+6+3 log_2(3/2)<log_2 n+8. The integer bound follows. The estimate is elementary, not asserted optimal or novel. It may be sharpened by tracking the actual finite routing paths.

## Reproduce and discuss

The standalone exact BigInt control below checks the residue routing, hitting bound on the first 100,000 positive starts, and the long odd-run example for k=1 through 256. Fresh execution found 337,412 total ticks, maximum 19 (first achieved at 98304), and no assertion failures. These are finite illustration counts, not a proof of the universal statement.

```js
function check(){
 const T=n=>(n&1n)?(3n*n+1n)/2n:n/2n;
 const v2=n=>{let d=0;while(n%2n===0n){n/=2n;d++}return d};
 const E=Array.from({length:9},(_,r)=>[r,5*r%9,5*(3*r+1)%9]);
 const dist=new Map([[2,0],[8,0]]);
 const active=[1,4,5,7];
 for(let k=1;k<=3;k++)for(let r of active){if(dist.has(r))continue;const a=E[r].slice(1);if(a.every(s=>dist.has(s)))dist.set(r,1+Math.max(...a.map(s=>dist.get(s))))}
 if(active.some(r=>!dist.has(r)||dist.get(r)>3))throw Error("routing");
 if(E[8][1]!==4||E[8][2]!==8||E[4].slice(1).some(r=>r!==2))throw Error("terminal routing");
 let seeds=0,maxTicks=0,maxSeed="",maxOverBits=-Infinity,totalTicks=0;
 for(let n=1n;n<=100000n;n++){
  let z=n,t=0;while(z%9n!==2n&&t<=n.toString(2).length+8){z=T(z);t++;}
  if(z%9n!==2n||t>n.toString(2).length-1+8)throw Error("hitting bound "+n);
  if(t>maxTicks){maxTicks=t;maxSeed=String(n)}maxOverBits=Math.max(maxOverBits,t-(n.toString(2).length-1));seeds++;totalTicks+=t;
 }
 let oddRuns=0;
 for(let k=1;k<=256;k++){let n=9n*2n**BigInt(k)-1n;
   if(n%9n!==8n||v2(n+1n)!==k)throw Error("seed");
   let z=n;for(let i=0;i<k;i++){if(!(z&1n)||z%9n!==8n)throw Error("odd run");z=T(z);}
   if(z&1n||z%9n!==8n)throw Error("odd run exit");
   z=T(T(z));if(z%9n!==2n)throw Error("end");oddRuns++;
 }
 return {status:"PASS",residue_table:E,transient_upper_steps:Object.fromEntries(dist),seeds,totalTicks,maxTicks,maxSeed,maxOverBits,odd_run_controls:oddRuns,scope:"Finite illustration of known classical residue-hitting theorem. The written proof and bound are separate; no convergence claim."};
}
console.log(JSON.stringify(check(), null, 2));
```

A small group can split the activity:
- One person checks the residue table and constructs a clear diagram.
- Another checks the valuation argument and tries to improve the loose clock estimate.
- A third reproduces the bounded computation or looks for an existing Lean theorem, keeping exact definitions and original author credits.
- Compare results and write one source-linked explanation or correction only if it adds value. An unchanged exercise does not require a contribution.

For a more advanced independent research route, read the source's Section 6 on strong sufficiency and its statements for other moduli. In particular, the cited paper's abstract reports a hitting result for 20 modulo 27 for divergent orbits and nontrivial cycles, not for all positive starts. Identify exactly why a graph argument alone is insufficient, and inspect any existing work before claiming an extension.

**Boundary:** hitting residue 2 modulo 9 is not hitting the number 2. Infinitely many positive integers belong to that class. The theorem identifies a sufficient restriction for studying the original problem, not a solution.

Return to [classical theorem cards](classical-theorems.md), the [research portfolio](../../docs/research-priorities.md), and the [existing contributor routes](../../community/README.md).
