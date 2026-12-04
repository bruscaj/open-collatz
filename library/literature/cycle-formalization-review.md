# Classical cycle formalizations — external review guide

**Source-linked reference guide, 3 December 2026.** These are independently maintained formalizations, not Open Collatz proofs. The external project's [papers page](https://collatz-lab.org/papers/) records original papers, releases, reported kernel checks, errata and limitations. We inspected the tagged READMEs and resolved their tags to the exact commits below; we did not execute any external build, inspect every declaration, or independently audit the original papers. Credit the original mathematical authors and the external formalization project separately. The project records AI assistance. Use its actual attribution and reuse terms before incorporating code; this guide contains no imported external code.

## Five classical reference routes

| Original mathematical source | Pinned external artifact and statement locator | Reported coverage and useful review target |
| --- | --- | --- |
| J. C. Lagarias, [The set of rational cycles for the 3x+1 problem](https://doi.org/10.4064/aa-56-1-33-53), Acta Arith. 56 (1990), 33–53 | [v1.5, Lagarias README](https://github.com/ericmerle3789/one-obstruction-three-faces-lean/blob/b4df411b35d160ac0e41fdc6f3098af4403a0b67/lagarias1990/README.md); statement and axiom file map in that README | Reports 60 frozen statements / 61 proofs including rational-cycle correspondences and tables. Named hypotheses for particular versions of Theorems 3.1 and 3.2 remain visible (prime number theorem and Baker–Fel'dman input). Theorems 3.3 and 4.3 and other listed parts are outside scope. Check exact correspondence before linking a declaration. |
| L. Halbeisen and N. Hungerbühler, *Optimal bounds for the length of rational Collatz cycles*, Acta Arith. 78 (1997), 227–239; [external source card](https://collatz-lab.org/papers/) | [v1.7, HH1997 README](https://github.com/ericmerle3789/one-obstruction-three-faces-lean/blob/20788eec7e121ff935a8d6be27625518f15994b6/hh1997/README.md); `Labo/HH1997c_Enonces.lean`, `remark1_large` | Reports 71 proved frozen statements, including the later proof of the large-length Remark 1 bound. The scope includes a particular historical finite calculation; it is not a fresh contemporary integer verification range or exclusion of every cycle. Inspect the dated correction and the stated omissions. |
| R. P. Steiner, *A theorem on the Syracuse problem*, Congressus Numerantium 20 (1978), 553–559; [external source card](https://collatz-lab.org/papers/) | [v1.5, logs23 README](https://github.com/ericmerle3789/one-obstruction-three-faces-lean/blob/b4df411b35d160ac0e41fdc6f3098af4403a0b67/logs23/README.md); `steiner_cycle_nh`, `steiner_cycle_int_nh` | Reports the classical circuit-cycle result without the formerly named Rhin premise, using a different explicit logarithmic bound. A circuit is the specified one-run shape, not an arbitrary cycle. Check the exact definitions and the dependency chain; do not treat this as global cycle exclusion. |
| B. G. Seifert, [On the arithmetic of cycles for the Collatz–Hasse ('Syracuse') conjectures](https://doi.org/10.1016/0012-365X(88)90121-5), Discrete Math. 68 (1988), 293–298 | [v1.6, Seifert README](https://github.com/ericmerle3789/one-obstruction-three-faces-lean/blob/610ed6bfb4d80c44332f893546e27981048a710e/seifert1988/README.md); table of corrected statements, `printed_e_reverse`, `free_essential`, `thm1b_single` | Reports arithmetic exponent-vector criteria and checks of printed slips. Reverse-word convention and the nonrepetition requirement matter; examples for the minus-one map must not be asserted for the positive classical map. Check the repaired statement against the original convention. |
| T. Brox, [Collatz cycles with few descents](https://doi.org/10.4064/aa-92-2-181-188), Acta Arith. 92 (2000), 181–188 | [v1.9, Brox README](https://github.com/ericmerle3789/one-obstruction-three-faces-lean/blob/5bfc1fda8317320f9c2ce79a0767db7a941f751e/brox2000/README.md); `Brox2000/BroxZ_Enonces.lean`, `thm11_Z`, `cor12_Z` | Reports finite-number theorems for cycles on integers with few specified descending odd entries, and an explicit finite upper threshold in the proof. Finiteness is not nonexistence; the signed domain and positive special case are distinguished. The README identifies the exact commands and dependencies. |

The project reports Lean 4.34.0 / Mathlib v4.34.0 and standard-axiom checks for these packages. Treat that as its own reported evidence, not our fresh verification. Some of the supporting files contain unused open markers; the reported audit concerns the actual declaration closure. All five projects have their own proof/source mapping; use that work rather than recreate the formalizations by default.

For Simons–de Weger-style estimates, see [v1.8, sdw2005 README](https://github.com/ericmerle3789/one-obstruction-three-faces-lean/blob/03b58a580982ff5ca77c3db1f2598dab7143c142/sdw2005/README.md). This is a different supporting bound, not a formalization of all of Simons–de Weger or Hercher's 91-minima exclusion. The project's November 8 commentary reports checking the correction and iteration of part of Hercher's argument, not all underlying assumptions. See the [corrected cycle reading card](cycles-and-computation.md).

## Why correction records matter

The external site identifies [an errata note](https://doi.org/10.5281/zenodo.23535498) for two classical papers and an [October correction to its own conditional preprint](https://doi.org/10.5281/zenodo.23496480). These are references to read, not independent confirmation of every correction. In particular, the website explicitly withdraws an unrestricted interpretation of its cycle-exclusion theorem: its large-return-time hypothesis H3, combined with its verification hypothesis H2, is equivalent to the desired exclusion. Its noncircular small-return-time statement retains named assumptions. A kernel accepting an implication cannot make its premises true. The source has made this limitation visible. Preserve the correction when citing the work, and never summarize it as an unconditional exclusion.

## A worked exercise: a rational cycle need not be an integer cycle

Use the shortcut map on rationals of odd denominator, where parity means the numerator's parity after reduction. For a binary word w=(e_0,...,e_(L-1)) let K=sum e_i. Compose the affine branches without imposing parity at first. The resulting affine function is (3^K x+B)/2^L, where B starts at zero and updates by B->3^e B+e*2^i at position i. Its unique fixed point is x=B/(2^L-3^K). The denominator is odd, so this is in the declared domain.

In fact the parity itinerary is legal: the closure identity modulo two forces the first numerator parity to be e_0, since B=e_0 mod 2. After taking that legal first branch the new point is fixed by the rotated affine composition, and the same argument applies to its next bit. Iteration proves the entire word is realized. The word length is the least return time if the word is primitive (not a repetition), since a shorter return would repeat the parity itinerary. Cyclic rotations describe the same primitive cycle. This is the standard rational parity-word correspondence; see the original Lagarias and Halbeisen–Hungerbühler papers. It is not a new theorem of Open Collatz.

For a separate odd-only signed-map illustration, take the map (3x-1)/2^v2(3x-1) on positive odd x. The two-cycle 5,7 has chronological gap word (1,2) from 5, and (2,1) from 7. With chronological gaps a,b, the closing equation is (2^(a+b)-9)x=-(3+2^a). Swapping the gaps therefore swaps the base point, not necessarily the underlying cycle. This illustrates why the printed reverse convention in the Seifert reference matters, and why the minus-one example is not an ordinary positive Collatz counterexample.

Fresh exact enumeration of all 8,190 binary words through length 12 checked 90,114 literal branch guards and 8,032 rotation correspondences for 747 primitive rational cycles. The counts below separate positive and negative rational cycles (integer ones included in those columns), and zero.

| Shortcut length | Positive rational cycles | Negative rational cycles | Zero | Positive integer cycles | Negative integer cycles |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | 1 | 1 | 0 | 1 |
| 2 | 1 | 0 | 0 | 1 | 0 |
| 3 | 1 | 1 | 0 | 0 | 1 |
| 4 | 2 | 1 | 0 | 0 | 0 |
| 5 | 5 | 1 | 0 | 0 | 0 |
| 6 | 6 | 3 | 0 | 0 | 0 |
| 7 | 14 | 4 | 0 | 0 | 0 |
| 8 | 26 | 4 | 0 | 0 | 0 |
| 9 | 42 | 14 | 0 | 0 | 0 |
| 10 | 82 | 17 | 0 | 0 | 0 |
| 11 | 135 | 51 | 0 | 0 | 1 |
| 12 | 271 | 64 | 0 | 0 | 0 |

This bounded example checks all words in the stated finite clock range, not all positive integer starts or cycles of unbounded length. Exact rational arithmetic only. Run the standalone Node.js code below; no dependencies.

```js
function cycleReplay(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a};
 function primitive(w){return !Array.from({length:w.length-1},(_,i)=>i+1).some(d=>w.length%d===0&&w===w.slice(0,d).repeat(w.length/d))}
 function rotations(w){return Array.from({length:w.length},(_,i)=>w.slice(i)+w.slice(0,i))}
 function closure(w){let A=1n,B=0n,D=1n;for(let b of w){let g=b==="1"?3n:1n;B=g*B+(b==="1"?D:0n);A*=g;D*=2n;}let n=B,q=D-A;if(q<0n){n=-n;q=-q}let c=gcd(n,q);return [n/c,q/c]}
 let rows=[],all=0,checks=0,primitiveCount=0,rotationsChecked=0,positiveInt=0,negativeInt=0;
 for(let L=1;L<=12;L++){
  let row={length:L,positive_rational:0,negative_rational:0,zero:0,positive_integer:0,negative_integer:0};
  for(let i=0;i<2**L;i++){let w=i.toString(2).padStart(L,"0"),[n,q]=closure(w);if(!(q&1n))throw Error("denominator");let x=n,states=[];
   for(let b of w){states.push(x);let odd=Boolean(x&1n);if(odd!==(b==="1"))throw Error("guard");let s=odd?3n*x+q:x;if(s%2n)throw Error("integer numerator");x=s/2n;checks++}if(x!==n)throw Error("closure");all++;
   if(!primitive(w)||rotations(w).some(v=>v<w))continue;primitiveCount++;if(new Set(states.map(String)).size!==L)throw Error("primitive period");
   for(let j=0;j<L;j++){let [p,d]=closure(w.slice(j)+w.slice(0,j));if(p*q!==states[j]*d)throw Error("rotation");rotationsChecked++;}
   if(n>0n){row.positive_rational++;if(q===1n){row.positive_integer++;positiveInt++}}else if(n<0n){row.negative_rational++;if(q===1n){row.negative_integer++;negativeInt++}}else row.zero++;
  }rows.push(row);
 }
 function oddOnly(x,eps){let y=3n*x+eps,k=0;while(!(y&1n)){y/=2n;k++}return [y,k]}
 let [z,k]=oddOnly(5n,-1n),[v,l]=oddOnly(z,-1n);if(z!==7n||v!==5n||k!==1||l!==2)throw Error("mirror example");
 if(positiveInt!==1||negativeInt!==3)throw Error("short integer cycles");
 return {status:"PASS",words:all,branch_guard_checks:checks,primitive_cycles:primitiveCount,rotation_checks:rotationsChecked,positive_integer_cycles:positiveInt,negative_integer_cycles:negativeInt,rows,scope:"All binary words through 12 shortcut ticks, including zero and negative rational points with odd denominators. No unbounded cycle exclusion or external Lean build."}
}
console.log(JSON.stringify(cycleReplay(),null,2));
```

## Suggested independent activities

A reader can check the word formula or draw one rational cycle; a programmer can implement the enumeration independently or explore signed maps; a mathematician can compare a named source theorem's clock and assumptions; a formalization reviewer can compare one original statement with a pinned declaration and its axiom report. If using an external audit queue (including the [Collatz Conjecture Challenge](https://ccchallenge.org/)), check its current status first and coordinate through that project's own process. A completed exercise need not be a PR. No partnership or assignment is implied.

Use the existing [formalization-link intake](../formalization-links.md) for a scoped mapping and [pilot #26](https://github.com/bruscaj/open-collatz/issues/26) to find voluntary complementary roles. Credit original mathematics and the actual formalization author(s), and keep reference-only, reproduced, correspondence-reviewed and human-reviewed evidence separate. This guide is original editorial exposition with AI assistance; no new external proof build or theorem correspondence acceptance is claimed.
