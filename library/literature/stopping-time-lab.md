# Stopping-time laboratory: exact finite probabilities and actual orbit heights

**Independent classical learning and review activity.** Original mathematical credit: Riho Terras, C. J. Everett, Jeffrey C. Lagarias, Olivier Rozier and Claude Terracol, and the later research cited below. This is a fresh exact-arithmetic illustration and original explanatory reconstruction of classical techniques, not a new stopping-time theorem or a computational record. Material AI assistance used. No independent human or Lean review claimed.

## 1. Three clocks, and a fourth possible mistake

For the shortcut map T, let g_j(n) count the odd inputs among its first j ticks. Put A_j=3^g_j, D_j=2^j and B_j the nonnegative integer affine offset. The coefficient stopping time tau(n) is the first positive j with A_j<D_j; the actual first descent chi(n) is the first positive j with T^j(n)<n; the total stopping time is the first visit to 1. Empty stopping sets have time infinity. Exclude n=1 when discussing equality of first descent and coefficient stopping. Since T^j(n)=(A_j n+B_j)/D_j, tau<=chi. Terras's coefficient stopping-time conjecture asserts equality for n>=2, and does not assert either is finite everywhere.

A fourth event is that the coefficient is below one at one given time, which need not be the first such time. For the orbit beginning at 7, the first seven ticks reach 5 and the eighth reaches 8. At seven ticks the coefficient is 81/128, and at eight it is 243/256. So tau=chi=7, but the endpoint at tick eight is above 7 despite its coefficient being below one. This is the standard example in [Rozier–Terracol v5](https://arxiv.org/html/2502.00948v5), Definition 1.1 and the introduction. (The journal version is [Discrete Mathematics 349 (2026), 115167](https://doi.org/10.1016/j.disc.2026.115167).) An endpoint anomaly after descent is not a counterexample to Terras.

## 2. Exact word counts, without independence assumptions on an integer orbit

The classical finite parity bijection can be derived by lifting: each word of length j has one residue class modulo 2^j, and its two lifts have images at time j that differ by 3^g_j, an odd integer. Thus the lifts realize the two possible next input parities. For a uniform complete residue block modulo 2^k, every length-k word has probability 2^(-k), exactly. This says nothing about independence of infinitely many steps on a specified positive integer.

Let S_j(g) count length-j words with g odd bits for which 3^g_i>=2^i at every prefix i<=j. Start S_0(0)=1; out-of-range values are zero. Then

    S_j(g) = 1_(3^g>=2^j) [ S_(j-1)(g) + S_(j-1)(g-1) ].

Write V_j=sum_g S_j(g). There are 2V_(j-1)-V_j words whose first coefficient crossing is at j. The endpoint-only count E_j is sum_(3^g>=2^j) binomial(j,g). In general V_j<E_j; a path may cross below the line and subsequently rise. Both counts can be evaluated exactly in O(k^2) arithmetic operations through depth k; the complexity does not count the increasing bit length as constant.

For j>=1 write t=ceil(j log(2)/log(3)); t can instead be computed with exact powers. Then binomial(j,t)/j <= V_j <= E_j. For the lower bound take any word with exactly t odd bits. Its total log coefficient is positive, since 3^t>2^j. Cyclically rotate it at a minimum of the partial log sums; all rotated prefixes are nonnegative (including the wrapped portion, using positivity of the total). Thus each cyclic rotation class has a surviving word, and has at most j members. This argument does not count arbitrary rotations as independent. Stirling's formula and the geometrically decreasing upper binomial tail at t/j tending to log_3(2)>1/2 give

    log_2(V_j/2^j) = -[1-H_2(log_3 2)] j + O(log j),

where H_2 is binary entropy. The rate is approximately 0.05004447. The upper bound already implies density-one finite first descent: for a fixed horizon, at most finitely many integers in the crossed parity classes fail the actual drop threshold, as below. Then send the fixed horizon to infinity. Do not interchange this argument with an assertion about every integer or with a short incomplete block of residues. See [Terras 1976](https://doi.org/10.4064/aa-30-3-241-252), [Everett 1977](https://doi.org/10.1016/0001-8708(77)90087-1), [Lagarias 1985](https://doi.org/10.2307/2322189), and the [Terras lecture notes](https://w3.impa.br/~goncalves/collatznotesv7.pdf) for this classical framework. The original Terras article's publisher download failed in this review; the theorem identification follows the later primary literature and the lecture notes.

| Horizon j | Surviving all prefixes / 2^j (rounded) | Endpoint-only / 2^j (rounded) |
| ---: | ---: | ---: |
| 1 | 5.000000e-1 | 5.000000e-1 |
| 2 | 2.500000e-1 | 2.500000e-1 |
| 4 | 1.875000e-1 | 3.125000e-1 |
| 5 | 1.250000e-1 | 1.875000e-1 |
| 7 | 1.015625e-1 | 2.265625e-1 |
| 8 | 7.421875e-2 | 1.445312e-1 |
| 10 | 6.250000e-2 | 1.718750e-1 |
| 12 | 5.517578e-2 | 1.938477e-1 |
| 16 | 3.225708e-2 | 1.050568e-1 |
| 24 | 1.708156e-2 | 7.579482e-2 |
| 32 | 9.626961e-3 | 5.509208e-2 |
| 64 | 1.493065e-3 | 1.638288e-2 |
| 128 | 6.977800e-5 | 1.687093e-3 |
| 256 | 3.276022e-7 | 1.273371e-5 |
| 512 | 1.615297e-11 | 9.824513e-10 |
| 1024 | 1.153740e-19 | 1.393819e-17 |

The counts themselves are exact integers in the replay, including at 1024 ticks. Displayed fractions use decimal logarithms only for rendering.

## 3. Exact actual first-descent counting on an arithmetic ray

On a fixed parity ray n=r+2^k q with 1<=r<=2^k and q>=0, the prefix offsets are computed by B_0=0, B_(j+1)=B_j for an even input and 3B_j+2^j for an odd input. For any prefix with A_j<D_j the actual nondecrease condition is

    n <= floor(B_j/(D_j-A_j)).

For other prefixes there is no restriction. Consequently the entire finite-horizon actual-survival set in the ray is exactly the part below the minimum of these bounds (or the whole ray if there is no crossing). To count in a positive interval [L,U], put Y=min(U, all finite bounds), L'=max(L,2); the number is max(0, floor((Y-r)/2^k)-ceil((L'-r)/2^k)+1). For positive integers L'>=2, the allowable q are automatically nonnegative. This is a convenient finite implementation of the classical affine-cylinder threshold, not a claim that the actual survivors equal the coefficient survivors at all horizons. At the first crossing the same comparison decides all eligible seeds by testing the least eligible positive representative; see the explicit historical credit in De Jesús, v4 Remark 3.

The finite replay checks every one of the 65,536 length-16 rays and each prefix in three consecutive blocks of 65,536 integers. Except for seed 1, all seeds are included in the actual descent comparison.

| Block | Coefficient-surviving starts | Actual-surviving starts | Coefficient below one but height >= seed at final tick |
| --- | ---: | ---: | ---: |
| 1–65536 | 2114 | 2114 | 1 |
| 65537–131072 | 2114 | 2114 | 0 |
| 131073–196608 | 2114 | 2114 | 0 |

There were 190,265 eligible first crossings by tick 16, none failing descent. That is a finite control, not the much stronger all-seed theorem from later work. In the first block there is one endpoint anomaly even though the first-descent and coefficient-survivor counts agree. This is why endpoint statistics alone are not first-passage statistics.

## 4. Reproduce a published small census and read the current frontier

Rozier and Terracol's Theorem 1.3 reports 593 paradoxical finite sequences with starts at most 4614 (550 distinct starts), and excludes further starts in a much larger tested range up to about 2.8e19. The paper derives Collatz if there are no other such sequences. The larger verification is NOT replayed here. We independently iterate every n=3,...,10000 until its first 1 (all pass a 10,000-tick cap). A later 1–2 cycle cannot yield another anomaly for n>2. We count each distinct pair (n,j) with A_j<D_j but T^j(n)>=n. The calculation matches 593 sequences, 550 starts, maximum start 4614 and longest length 92, with 21 near-cycle pairs of the form T^j(n)=n+1. It detects no discrepancy of first coefficient crossing and actual first descent in the tested range. This is small reproduction of the published census, not a new record.

| Source | Exact scope and evidence to review |
| --- | --- |
| [Rozier–Terracol 2026, published paper](https://doi.org/10.1016/j.disc.2026.115167), [author v5](https://arxiv.org/html/2502.00948v5) | Definition 1.1, Theorem 1.3, Sections 2–5, Appendix B; distinguishes general paradoxical sequences and first-crossing failures, and studies finite counts and near-cycles. Full huge-range evidence not reproduced. |
| Elias De Jesús, [v4, revised 25 November 2026](https://hexagonmath.org/pdf/2611.00459v4) | Theorem 8 reports exclusion of first-crossing failures with <=81 maximal odd runs; Corollary 9 restricts possible failures to the least eligible seed. Reported necessary lower bounds 10,439,860,591 shortcut ticks and 6,586,818,670 odd inputs. Dependencies include the Rozier–Terracol verification and Rhin's logarithmic estimate. The manuscript reports Franklin Loeb Jr.'s independent review of the numerical rows and splitting lemmas, and acknowledges AI assistance. We inspected the statement and dependency remarks, not the full proof or its verification suite. |
| Hiroyuki Nashida, [preprint DOI](https://doi.org/10.5281/zenodo.22986641), [r7 pinned formal-artifact README](https://github.com/harappa/collatz-terras-bound-improvement/blob/84de3b5dda58f6b8f37bebb9d96f488bdb7f813d/README.md), revision 28 September 2026 | Theorem 1.1 reports improved coefficient-survival counts for starts <=2^(alpha K), 1/2<alpha<=0.659; at alpha=0.6 the reported exponent improvement is 2.46e-11. Theorem 1.2 concerns actual first descent in the shortcut clock; Corollary 1.3 counts starts that never fall below themselves, including 1, not arbitrary nonconvergent starts. The README explicitly retains Bugeaud's Theorem 1 for g=1 as hypothesis `Thm1G1 8` in `Collatz.M1.m1_main_thm1`, `CollatzND.m1_sigma_thm1` and the related explicit statements. The named hypothesis is not discharged by an axiom report. Source and formal correspondence/build not independently audited. |

The smaller range N=2^(alpha K) is not a complete residue block at precision K. At precision floor(alpha K), counting complete parity blocks yields the conventional Terras-type exponent alpha*(1-c), where c is the entropy rate; gaining a strict improvement requires genuinely stronger control. Merely counting all surviving words of length K cannot prove such a gain. This is a credible independent research area, but it is not an unexplored question.

## 5. Reproduce and collaborate

Save as a standalone Node.js script (Node 18+); no dependencies. The exact BigInt calculation was run before drafting. Documentation CI does not execute the inline script.

```js
function replay(){
 const step=x=>x%2n? (3n*x+1n)/2n:x/2n;
 const max=1024,P3=[1n],P2=[1n];for(let i=1;i<=max;i++){P3.push(P3.at(-1)*3n);P2.push(P2.at(-1)*2n)}
 let S=[1n],B=[1n],counts=[{k:0,survivors:"1",endpoint:"1",crossings:"0"}],ballotChecks=0;
 for(let k=1;k<=max;k++){let s=Array(k+1).fill(0n),b=Array(k+1).fill(0n),t=0;while(P3[t]<P2[k])t++;
   for(let g=0;g<=k;g++){b[g]=(B[g]??0n)+(B[g-1]??0n);if(g>=t)s[g]=(S[g]??0n)+(S[g-1]??0n)}
   let v=s.reduce((a,b)=>a+b,0n),u=b.slice(t).reduce((a,b)=>a+b,0n),old=S.reduce((a,b)=>a+b,0n);
   if(v>u||BigInt(k)*v<b[t]||v>2n*old||b.reduce((a,b)=>a+b,0n)!==P2[k])throw Error("count");
   ballotChecks++;counts.push({k,survivors:String(v),endpoint:String(u),crossings:String(2n*old-v)});S=s;B=b;
 }
 let H=16,D=P2[H],words=new Set,rows=0,affineChecks=0,liftChecks=0,actualCount=[0,0,0],coefCount=[0,0,0],endCount=[0,0,0],paradoxes=[0,0,0],firstCrossings=0,firstCrossFailures=0,surv=Array(H+1).fill(0);
 for(let r=1n;r<=D;r++){
   let z=r,A=1n,B=0n,w="",lim=null,first=0,firstB=null,firstA=null,aff=[];
   for(let j=1;j<=H;j++){let odd=z%2n;w+=String(odd);if(odd){A*=3n;B=3n*B+P2[j-1]}z=step(z);
      if(P2[j]*z!==A*r+B)throw Error("affine");affineChecks++;
      if(A<P2[j]){let t=B/(P2[j]-A);if(!first){first=j;firstB=B;firstA=A}lim=lim===null||t<lim?t:lim;}
      aff.push([A,B,first,lim]);if(!first)surv[j]++;
   }
   if(words.has(w))throw Error("parity collision");words.add(w);rows++;
   for(let q=0;q<3;q++){let n=r+BigInt(q)*D,x=n,hasDrop=false,coefficientCross=false;
     for(let j=1;j<=H;j++){if(String(x%2n)!==w[j-1])throw Error("lift parity");x=step(x);
       let [a,b,c,l]=aff[j-1];if(P2[j]*x!==a*n+b)throw Error("lift affine");hasDrop||=x<n;coefficientCross||=a<P2[j];if(coefficientCross!==Boolean(c)||(!hasDrop)!==(l===null||n<=l))throw Error("first descent ray");liftChecks++;
     }
     if(n>1n){if(!hasDrop)actualCount[q]++;if(!coefficientCross)coefCount[q]++;if(A>=D)endCount[q]++;if(A<D&&x>=n)paradoxes[q]++;if(first){firstCrossings++;if((firstA*n+firstB)/P2[first]>=n)firstCrossFailures++;}}
   }
 }
 if(words.size!==Number(D))throw Error("coverage");
 for(let j=1;j<=H;j++)if(BigInt(surv[j])!==BigInt(counts[j].survivors)*P2[H-j])throw Error("dp mismatch");
 let paradoxCount=0,seedCount=0,largest=0,longest=0,steps=0,nearCycles=0,nearSeeds=0,fullCrossFailures=0;
 for(let n=3n;n<=10000n;n++){let x=n,a=1n,d=1n,j=0,has=false,near=false,firstC=0,firstD=0;
   while(x!==1n){if(x%2n)a*=3n;d*=2n;x=step(x);j++;steps++;if(j>10000)throw Error("cap");if(a<d&&!firstC)firstC=j;if(x<n&&!firstD)firstD=j;if(a<d&&x>=n){paradoxCount++;has=true;longest=Math.max(longest,j)}if(x===n+1n){nearCycles++;near=true}}
   if(firstC!==firstD)fullCrossFailures++;if(has){seedCount++;largest=Number(n)}if(near)nearSeeds++;
 }
 if(paradoxCount!==593||seedCount!==550||largest!==4614||nearSeeds!==21)throw Error("published small-range comparison");
 return {status:"PASS",dp_checks:ballotChecks,dp:counts.filter(r=>[1,2,4,5,7,8,10,12,16,24,32,64,128,256,512,1024].includes(r.k)),parity_rays:rows,affine_checks:affineChecks,lift_prefix_checks:liftChecks,three_blocks:{coefficient_survivors:coefCount,actual_survivors:actualCount,endpoint_nondecrease_coefficients:endCount,paradoxical_at_horizon:paradoxes,first_crossings:firstCrossings,first_cross_failures:firstCrossFailures},small_range:{seeds:9998,steps,paradoxical_sequences:paradoxCount,paradoxical_starts:seedCount,largest_start:largest,longest_length:longest,near_cycle_pairs:nearCycles,near_cycle_starts:nearSeeds,first_crossing_failures:fullCrossFailures},scope:"Exact finite parity DP and three dyadic blocks through 16 ticks; separate finite paradoxical census up to 10000. No universal first-crossing proof or reproduction of the published huge range."}
}
console.log(JSON.stringify(replay(),null,2));
```

Possible activities include deriving a few parity rays by hand, implementing an independent DP, explaining the endpoint-vs-first-passage distinction, reproducing a small published census, or auditing one source lemma and named formal hypothesis. More advanced contributors may study incomplete residue block counts and the prior-art bounds rather than extending the same census indefinitely. No participant assigned, no novelty implied, no new formalization required. See [pilot #26](https://github.com/bruscaj/open-collatz/issues/26), [classical theorem cards](classical-theorems.md), [the result landscape](results.md), and [current work](current-work.md).
