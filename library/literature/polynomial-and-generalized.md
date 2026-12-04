# Polynomial Collatz systems, generalized arithmetic maps, and their boundaries

This independent reading route is based on source statements, not on the project's own conjectures. Version-of-record metadata and named preprint theorem locations are distinguished. No complete independent proof audit or Lean verification is claimed. The finite example below was newly computed for exposition, not taken as evidence of a general theorem.

## 1. The polynomial model is not an integer model with a change of notation

For a polynomial f in F_2[x], define P_0(f)=f/x when f(0)=0 and P_0(f)=(x+1)f+1 otherwise. Define P_1 by replacing the nonzero-constant branch by ((x+1)f+1)/x. We count first arrival at 1, allowing time zero at f=1; the zero polynomial is excluded from arrival-at-1 claims.

Hicks, Mullen, Yucas and Zavislak, [A polynomial analogue of the 3n+1 problem](https://doi.org/10.1080/00029890.2008.11920572), American Mathematical Monthly 115 (2008), 615–622, established finite total stopping for every nonzero polynomial. Alon, Behajaina and Paran's [preprint introduction](https://arxiv.org/abs/2401.03210v1) reports their quadratic degree bound. The original 2008 full proof was not inspected in this pass.

Gil Alon, Angelot Behajaina and Elad Paran, [On the stopping time of the Collatz map in F_2[x]](https://doi.org/10.1016/j.ffa.2024.102473), Finite Fields and Their Applications 99 (2024), 102473. Theorem 1.1 of their [preprint v1](https://arxiv.org/abs/2401.03210v1), p. 1, improves the worst-case degree exponent to 3/2 for the unaccelerated map. Their work also studies long arithmetic progressions in stopping-time sequences. The theorem page and publication record were checked; full proof and arithmetic-progressions theorem not audited. For constant f=1 use our time-zero convention; no bound for the zero polynomial's arrival at 1 is claimed.

Manuel Inselmann, [On the average stopping time of the Collatz map in F_2[x], v2](https://arxiv.org/html/2401.12781v2), 15 August 2025, Theorem 1.1. For a uniform degree-d polynomial, the mean number of P_1 steps divided by d tends to 2; in the P_0 clock it tends to 3. This is an arXiv manuscript statement, with publication status not established by this reading pass. Its proof uses the substitution x->x+1 and a Laurent-series lift before controlling typical stopping times; the paper also obtains the O(d^(3/2)) bound by a different route. The proof has not been independently checked.

### Exact clock comparison

An elementary check in this model explains the two average constants. Until reaching 1, a P_1 even step decreases degree by exactly one and an odd step preserves degree (the leading term of (x+1)f cannot cancel with the constant correction). Thus a trajectory from degree d to 1 has precisely d even steps, and if its P_1 length is t_1, it has t_1-d odd steps. Each odd P_1 tick corresponds to two P_0 ticks, giving t_0=2t_1-d. This identity also holds at 1 under the time-zero convention. No analogous exact even-count identity is known merely from the bit length of an integer Collatz input; carries and multiplication change that analysis.

### Worked finite census, not a proof of the limit

Represent f by its binary coefficient word, with addition XOR and multiplication by x a left shift. Enumerated all 65,534 degree-1 through degree-15 polynomials, separately iterating P_0 and P_1 to 1 and checking degree and clock conversion; all completed within the finite test's 10,000-step cap. Selected exact totals:

| Degree d | Number of polynomials | Mean P_1 steps (exact ratio) | Mean P_1 / d (rounded) | Maximum P_1 | Maximum P_0 |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 2 | 3 / 2 | 1.500000 | 2 | 3 |
| 2 | 4 | 12 / 4 | 1.500000 | 4 | 6 |
| 4 | 16 | 102 / 16 | 1.593750 | 9 | 14 |
| 6 | 64 | 654 / 64 | 1.703125 | 15 | 24 |
| 8 | 256 | 3578 / 256 | 1.747070 | 21 | 34 |
| 10 | 1024 | 18326 / 1024 | 1.789648 | 29 | 48 |
| 12 | 4096 | 89614 / 4096 | 1.823201 | 35 | 58 |
| 14 | 16384 | 423850 / 16384 | 1.847839 | 43 | 72 |
| 15 | 32768 | 912978 / 32768 | 1.857458 | 48 | 81 |

To reproduce the finite illustration, use the following standalone code in Node.js (BigInt):

```js
function polynomialCensus(){
 let data=[],seeds=0,clockChecks=0;const deg=f=>f.toString(2).length-1;
 function ordinary(f){return (f&1n)?((f<<1n)^f^1n):f>>1n}
 function accelerated(f){return (f&1n)?(((f<<1n)^f^1n)>>1n):f>>1n}
 for(let d=1;d<=15;d++){let count=2**d,sum0=0,sum1=0,max0=0,max1=0;
 for(let f=1n<<BigInt(d);f<1n<<BigInt(d+1);f++){
  let g=f,t0=0,t1=0,even=0,odd=0;
  while(g!==1n){g=ordinary(g);t0++;if(t0>10000)throw Error("finite ordinary control did not terminate")}
  g=f;
  while(g!==1n){let wasOdd=Boolean(g&1n),next=accelerated(g);if(deg(next)!==deg(g)-(wasOdd?0:1))throw Error("degree");wasOdd?odd++:even++;g=next;t1++;if(t1>10000)throw Error("finite accelerated control did not terminate")}
  if(even!==d||t0!==t1+odd||t0!==2*t1-d)throw Error("clock conversion");clockChecks++;
  sum0+=t0;sum1+=t1;max0=Math.max(max0,t0);max1=Math.max(max1,t1);seeds++;
 }
 data.push({degree:d,count,sum_ordinary:sum0,sum_accelerated:sum1,max_ordinary:max0,max_accelerated:max1,mean_ordinary:sum0/count,mean_accelerated:sum1/count});}
 return {seeds,clockChecks,data};
}
console.log(JSON.stringify(polynomialCensus(), null, 2));
```

This is illustrative arithmetic executed in the reading pass, not an independent replay of the papers' proofs or a registered local theorem. The sample average is not used to establish the asymptotic limit or worst-case degree exponent.

## 2. Other coefficient rings and completions

Angelot Behajaina and Elad Paran, [The Collatz problem in F_p[x] and F_p[[x]]](https://doi.org/10.1016/j.ffa.2023.102265), Finite Fields and Their Applications 91 (2023), 102265, extends polynomial periodicity to prime fields. Their subsequent [The Collatz map analogue in polynomial rings and in completions](https://doi.org/10.1016/j.disc.2024.114273), Discrete Mathematics 348 (2025), 114273, [arXiv v2](https://arxiv.org/html/2312.00390v2), studies a commutative nonzero coefficient ring R. The rule subtracts the constant coefficient on the multiplying branch, so that branch is divisible by x.

Three distinct results from the latter preprint, read at their theorem locations:

| Source | Statement and scope |
| --- | --- |
| Theorem 1.1 | All polynomial orbits for their rule are eventually periodic when R has positive characteristic. In characteristic zero their classification of cycles is not a claim of eventual periodicity. |
| Theorem 1.2 | For finite R of cardinality q, an eventually periodic formal power series has exactly the rational form u/(1+xv), for polynomials u,v over R. The paper also counts exact-period cycles. |
| Theorem 1.4 | The unshortened classical map on Z_2 has a cycle-count formula different from the shortcut map's binary-necklace formula. |

The same paper gives a contrasting example over Z[x]: every two steps send x+k+1 to x+k+2. This rules out eventual periodicity of x+1 in that polynomial model. It is not an example of a divergent positive integer orbit. The characteristic distinction, and the difference between polynomials and completions, matter.

For the count formula of Theorem 1.2, put A_0=2, A_1=1 and A_j=A_(j-1)+(q-1)A_(j-2). Their exact period-n cycle count is (1/n) sum_(d|n) mu(d) A_(n/d), where mu is the Möbius function. This is the integer recurrence for the sum of the powers of the two characteristic roots appearing in the paper. For their Theorem 1.4 the same expression uses q=2 on Z_2 in the ordinary clock. The shortcut Z_2 count instead uses 2^(n/d) in the sum. These counts do not count positive-integer cycles. Source statement inspection only; full proof and final-version correspondence await review.

## 3. Generalized almost-bounded-orbit theorem

Felipe Gonçalves, Rachel Greenfeld and Jose Madrid, [Generalized Collatz Maps with Almost Bounded Orbits](https://doi.org/10.1512/iumj.2025.74.60034), Indiana University Mathematics Journal 74(1) (2025), 1–46. The source below is [arXiv v2](https://arxiv.org/abs/2111.06170v2), dated 20 November 2022. Definition 1.2 and Theorem 1.3 were inspected on the actual preprint p. 3, and the published bibliographic record confirmed.

Fix integers p,q>=2 and an integer offset r(j) for each nonzero residue j modulo p. Use the ordinary map C(n)=n/p on multiples of p, and C(n)=qn+r(j) on the other residues. Require qj+r(j)>=1, and in the theorem also:

- gcd(p,q)=1;
- q < p^(p/(p-1));
- qj+r(j) is divisible by p for each nonzero residue j.

Let S be the accelerated map on inputs not divisible by p, dividing each multiplying-branch output by its maximal power of p. Here p need not be prime, and the exponent of p is a divisibility count. Theorem 1.3 gives almost-bounded orbit minima for both clocks: given any diverging positive integer threshold function f, the sets with minima greater than f(n) have zero logarithmic density (for S restrict to its declared domain). For each desired error fraction the theorem gives a fixed bound containing the minima of almost that proportion of inputs in harmonic weighting, for sufficiently large sampling windows. Classical Collatz is the p=2,q=3,r(1)=1 instance.

The exact arithmetic conditions distinguish this theorem from an arbitrary generalized map. For example p=3,q=4 and offsets r(1)=2,r(2)=1 meet the three conditions; p=2,q=5 fails the gain restriction. Neither these illustrations nor the general theorem establish global convergence. No independent proof check or formalization is asserted. Follow the source's first-passage and Fourier arguments rather than using a heuristic negative mean logarithmic gain as a proof.

## 4. Generalized maps as independent algebraic and ergodic research

Keith R. Matthews and Anthony M. Watts, [A generalization of Hasse's generalization of the Syracuse algorithm](https://doi.org/10.4064/aa-43-2-167-175), Acta Arithmetica 43 (1984), 167–175, studies affine branches indexed by residue classes. Keith R. Matthews, [Some Borel measures associated with the generalized Collatz mapping](https://doi.org/10.4064/cm-63-2-191-202), Colloquium Mathematicum 63 (1992), 191–202, constructs invariant ergodic measures on the profinite completion for a specified family; the link between these and individual integer congruence frequencies is described as heuristic in the abstract. The publisher records were checked, and exact map and hypotheses need full theorem reading.

Stefan Kohl, [Algorithms for a class of infinite permutation groups](https://doi.org/10.1016/j.jsc.2007.12.001), Journal of Symbolic Computation 43 (2008), 545–581, develops computational group/monoid methods for residue-class-wise affine maps on the integers. The [GAP RCWA package](https://www.gap-system.org/Packages/rcwa.html) is a natural independent software lead. Do not identify every affine group element with a physically legal Collatz word or import a new dependency without scope and license review.

## 5. Open directions and reference boundaries

These topics warrant their own reading and contribution routes even without a local proof program: sharpening worst-case polynomial stopping bounds; comparing mean stopping-time theorems in exact clocks; enumerating cycles over different rings and completions; extending almost-bounded-orbit estimates under precise parameter assumptions; and understanding when residue-class affine algebra or invariant measures transfer to positive-integer trajectories. Do not assert novelty of these questions or convert them into new local claims without reviewing the original literature.

Return to [other systems](other-systems.md), [the result landscape](results.md), and [bibliography](bibliography.md). 
