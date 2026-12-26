# Classical first-level mixing rate

**Status:** Independent-source research question and finite reproduction. AI assistance: source reading, derivation, code and exact computation. No independent human review, Lean proof, novelty or world-record claim. [Coordination issue #102](https://github.com/bruscaj/open-collatz/issues/102).

## Original question and convention

Aleksandar Petojević and Shunya Tamura, [Coalescence of orbits, natural density of invariant sets and primes for Collatz-type maps](https://arxiv.org/html/2611.39424v1), arXiv:2611.39424v1, submitted 29 November 2026, Sections 9.1–9.4, Appendix A.1 and **Problem 14.1**. The paper asks for the rate of decay of the standard-map first-level distance, including whether it is exponentially small. The paper reports that the distance tends to zero by a later coalescence argument. The following is a finite independent reproduction and extension, not a proof audit of that limiting argument.

For a parity subset S of {1,...,n} with q elements m_0>...>m_(q-1), let X_S=sum_j 3^j 2^(m_j), as in (9.8). Conditional on q, S is uniform among binom(n,q) subsets. Let t(n,q) be the total variation distance of the law of X_S modulo 3^(q+1) from its translate by 3^q. The reported distance D_n^(1) averages t(n,q) over q with binomial(n,1/2) weights. This is the shortcut-clock fixed-cardinality law, not the geometric-valuation distribution used in odd-only Syracuse mixing.

With C=binom(n,q), M=3^q, define N(c,d) as the count with residue c+Md, c in [0,M), d in {0,1,2}. The integer slice contribution is A(n,q)=sum_c(max_d N(c,d)-min_d N(c,d)). The source's Appendix A.1 establishes the count formula 2^n D_n^(1)=sum_q A(n,q). Our enumeration directly chooses descending subset positions rather than using the append recursion. A separate literal oracle uses the append recurrence and computes both squared masses and cyclic histogram variation for all 45 slices through n=8. The large run sorts exact keys 3c+d. The arithmetic is exact: X_S<=2*3^n-2^(n+1), keys<3^(n+1), squared counts<=binom(n,floor(n/2))^2; these are safely representable as integers through n=26. Energy products are formed in BigInt.

## Reproduction

Run from the repository root with Node.js 18 or later:

```sh
node certificates/independent_frontier/first_level_mixing/verify.mjs --quick
node certificates/independent_frontier/first_level_mixing/verify.mjs --full
```

Compare outputs with [quick.json](../../certificates/independent_frontier/first_level_mixing/quick.json) and [receipt.json](../../certificates/independent_frontier/first_level_mixing/receipt.json). The quick runner covers n=12 plus the small oracle. Full/all verification adds the complete n=12,14,16,18,20,22,24,26 table; memory is bounded by one fixed-cardinality slice (at n=26 the largest Float64Array contains 10,400,600 entries, about 83 MB of raw keys, excluding sort overhead). No external data or packages. CI scope is unchanged; the new checker will use the existing full workflow.

| n | exact numerator 2^n D_n^(1) | source status |
| --- | ---: | --- |
| 12 | 1383 | Table 3 matched |
| 14 | 5118 | Table 3 matched |
| 16 | 18945 | Table 3 matched |
| 18 | 70227 | Table 3 matched |
| 20 | 260286 | Table 3 matched |
| 22 | 965955 | Table 3 matched |
| 24 | 3585706 | Table 3 matched |
| 26 | 13325369 | independently computed extension; no record claim |

The extension at n=26 evaluates 67,108,864 words, with D_26=13325369/67108864. All eight horizons total 89,477,120 enumerated words, in addition to small oracle controls. The exact slice counts and squared masses are in the receipt. The full replay was executed in the drafting environment; hosted verification on the committed Node.js file and mathematical review remain outstanding.

## A bounded analytic sprint

Let E_top(n,q) be the top-level energy in Proposition 9.5. The receipt uses exact numerator M(3 sum_(c,d)N(c,d)^2-sum_c(sum_d N(c,d))^2) and denominator C^2. Each slice satisfies the finite inequality 3 A(n,q)^2 <= 2 times that numerator. Thus the source's bound gives D_n <= E[sqrt(min(1,E_top(n,Q_n)))], and Cauchy–Schwarz bounds this by the square root of the binomial-weighted truncated energy. This is a convenient consequence of the source, not a new mixing theorem.

A sufficient condition for exponential decay is: for some fixed epsilon>0, uniformly for |q-n/2|<=epsilon*n, prove E_top(n,q)<=K exp(-c n) with c>0. The remaining binomial probability is at most 2 exp(-2 epsilon^2 n) by Hoeffding, so truncation proves exponential decay of D_n. A weighted bound on exceptional slices would suffice instead. This strong central-window condition has **not** been proved or shown necessary. At q=n the energy is 2*3^n; the untruncated binomial mean diverges, exactly as the source notes. Do not infer a rate from finite values or assume every slice mixes.

Candidate next work:
- derive a rigorous collision-excess estimate at q=floor(n/2), then move toward a window; compare direct signed histogram cancellation if the L2 bound is lossy;
- use independent source review of sum-conditioned Fourier pairing; preserve the distinction between fixed-cardinality binary words and iid geometric division gaps;
- compare the relevant prior standard-map work of Leen (identified in the preprint's references) before asserting any improvement.

Acceptance: a proved bound, proved obstruction, source correspondence or independent exact replay of a named slice. A finite extension alone does not solve Problem 14.1, does not establish a new universal decay bound, and does not prove density-one convergence to 1. Invite collaborators to use the existing issue and #22 for review, #23 for formal reference; no participant or external author is assigned.

## Sparse-tail subproblem

See [Sparse omissions in the first-level mixing distance](classical-first-level-mixing-tail.md) for a written collision proof: an explicit conditional lower bound for all omission counts and exact parent occupancy formulas for at most three omissions. Its Python controls independently check exact slices against the existing receipt. It treats a far binomial tail, not the central-window bound or the averaged exponential decay question.
