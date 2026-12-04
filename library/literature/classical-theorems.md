# Classical theorem reference cards

These are source-linked reading cards, not local claim records. Statements are restated in our notation and should be checked against the cited versions before use. Source-statement inspection is not a full proof audit, independently reproduced computation, or a Lean verification. No source papers or scans are redistributed.

Write T(n)=n/2 for even n and (3n+1)/2 for odd n, and C for the ordinary, unshortened map. Let M(n)=min_{j>=0} T^j(n), also equal to the ordinary orbit minimum (the extra inserted odd-step outputs exceed their preceding inputs). Define a first descent only for n>1 and a positive time. Natural density means unweighted counting density; logarithmic density means the harmonic-weighted limit. References use the original authors' names.

## Finite first descent and parity coding — Terras and Everett

**Source:** R. Terras, Acta Arith. 30 (1976), 241–252 ([publisher DOI](https://doi.org/10.4064/aa-30-3-241-252)); C. J. Everett, Adv. Math. 25 (1977), 42–45 ([DOI](https://doi.org/10.1016/0001-8708(77)90087-1)). Korec (1994), p. 85–86, explicitly attributes the finite stopping density-one result to both, and calls the finite parity equivalence Terras's Periodicity Theorem 2.1.

**Statement:** The first-descent set has natural density one. Independently of that limiting result, each binary input-parity word of length k is attained on exactly one residue class modulo 2^k for the shortcut map. The fixed-length coding is an exact counting tool, not a probabilistic independence assumption about one infinite orbit.

**Review:** Statement corroborated by Korec's primary paper and the historical bibliography. Direct retrieval of Terras's original PDF was unsuccessful in this pass. Verify precise versions of the finite stopping-time distributions, and Everett's original indexing, before using further statements. These are not proofs of finite total stopping time for all starts.

For an exact finite counting exercise and a comparison with newer stopping-time work, see the [stopping-time laboratory](stopping-time-lab.md). It keeps coefficient stopping, actual first descent, and later endpoint anomalies separate.

## Power descent — Ivan Korec

**Source:** [A density estimate for the 3x+1 problem](https://dml.cz/handle/10338.dmlcz/133225), Mathematica Slovaca 44 (1994), 85–89, Theorem 1 (p. 85) and Lemma 1 (p. 86). Primary theorem page inspected on 3 December 2026.

**Statement:** For each real c>log(3)/log(4), the set of n>=1 with M(n)<n^c has natural density one.

**Proof-reading route:** Theorem 1 uses exact finite parity classes, a binomial concentration estimate and control of the accumulated affine remainder over a logarithmic-length block. The threshold is about 0.79248125. At the endpoint c=log_4 3 this source does not assert the same result. A fixed bounded target is not obtained.

**Review:** Exact theorem and map inspected; full proof not independently replayed. The digitized DML copy has its own use restrictions; link, do not mirror it.

## Almost bounded orbit minima — Terence Tao

**Source:** [Almost all orbits of the Collatz map attain almost bounded values](https://doi.org/10.1017/fmp.2022.8), Forum of Mathematics, Pi 10 (2022), e12; Theorems 1.3 and 1.6. Published version inspected.

**Statement:** For each real-valued f on the positive integers with f(n)→+∞, the set of n with M(n)<f(n) has logarithmic density one. Theorem 1.6 gives the corresponding odd-input Syracuse formulation.

**Proof-reading route:** Follow the first-passage stabilization reduction, then the distribution of iterated Syracuse offsets modulo powers of three, fine-scale mixing, and Fourier decay. A typical-source estimate cannot simply be reapplied to an arbitrary landing set. The exceptional set can depend on f; no absolute bounded minimum or natural-density conclusion is asserted by Theorem 1.3.

**Review:** Published theorem and proof structure inspected; no local proof or formalization review.

## Large total stopping times — David Applegate and Jeffrey C. Lagarias

**Source:** [Lower bounds for the total stopping time of 3X+1 iterates](https://arxiv.org/abs/math/0103054), Mathematics of Computation 72 (2003), 1035–1049.

**Statement:** Infinitely many positive n both reach 1 and require more than 6.14316 log n shortcut iterations to do so (log denotes natural logarithm). The result uses substantial computation. It does not assert an upper bound or that every n converges.

**Review:** Author preprint abstract inspected; numerical certificate not replayed.

## Logarithmic trajectory approximation — Manuel Inselmann

**Source:** [arXiv:2402.03276](https://arxiv.org/abs/2402.03276), latest version shown at lookup; preprint, version-of-record status not established here.

**Reported statement:** For every fixed epsilon>0, a natural-density-one set of starts obeys
`(sqrt(3)/2)^k n^(1-epsilon) <= T^k(n) <= (sqrt(3)/2)^k n^(1+epsilon)`
through integer k<=2 log(n)/log(4/3). In particular each fixed positive power threshold is attained for almost all starts in natural density. The paper also reports a lower bound for the averaged total stopping time; its equality result is conditional on a uniform logarithmic upper bound on stopping times.

**Review:** Author abstract and exact quantifier scope inspected; no independent proof check. Do not collapse this result and Tao's: power thresholds in natural density and arbitrary diverging thresholds in logarithmic density are distinct conclusions. See [current work](current-work.md) for newer reports.

## Predecessor growth — Ilia Krasikov and Jeffrey C. Lagarias

**Source:** [arXiv:math/0205002v1](https://arxiv.org/abs/math/0205002v1), Theorem 6.1 (preprint p. 16, Table 2), published Acta Arith. 109 (2003), 237–258 ([DOI](https://doi.org/10.4064/aa109-3-4)). The theorem page inspected.

**Statement:** For every fixed positive a with 3 not dividing a there exists X0(a) such that, for X>=X0(a), the number of positive n<=X having a in their shortcut orbit is at least X^0.84. The source obtains it through Theorem 2.2 and a positive feasible solution for the ternary-precision-11 difference-inequality linear program with lambda=1.7922310; computational credit for the new table entries goes to David Applegate.

**Review:** Theorem and computational input identified, not reproduced. The exponent is a lower count, not density one, a first-hit estimate, or uniform in a. A multiple-of-three target has only repeated-doubling ancestors, so the unit-residue hypothesis matters.

For recent independent developments beyond the 2003 published bound, see [frontier review targets](inverse-frontier-review.md). The [small certificate laboratory](inverse-certificate-lab.md) is a self-contained experiment, not a claim of a new record.

## Arithmetic-progression sufficiency — Kenneth M. Monks

**Source:** [The sufficiency of arithmetic progressions for the 3x+1 conjecture](https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf), Proc. AMS 134 (2006), 2861–2872; Theorem 1.1, Corollaries 1.2–1.3, author manuscript p. 2 inspected.

**Statement:** For each infinite positive arithmetic progression P and every positive x, there exist y in P and nonnegative j,k with T^j(x)=T^k(y). Proving convergence on all of P would suffice to prove classical Collatz. The same sufficient-set reduction applies separately to the absence of divergent orbits and to the exclusion of nontrivial cycles.

**Review:** Primary statement checked, not full proof. This is not forward visitation of P from every x. The [external formalization project](https://github.com/tcosmo/Monks2006_lean) is a candidate correspondence only.

## Strong sufficient sets — Keenan Monks, Kenneth G. Monks, Kenneth M. Monks, Maria Monks

**Source:** [arXiv:1204.3904](https://arxiv.org/abs/1204.3904), published Discrete Mathematics 313 (2013), 468–489, [DOI](https://doi.org/10.1016/j.disc.2012.11.019).

**Statement anchors from the abstract:** Sufficient sets can have arbitrarily small asymptotic density. Every positive shortcut orbit visits the residue 2 modulo 9; every nontrivial cycle and divergent orbit visits 20 modulo 27. The paper also describes modular graph symmetries and folds.

**Review:** Abstract-level statement inspection, not theorem numbering or proof audit. These forward-visit examples are stronger than common-future sufficiency for those specific sets. They do not extend to every residue class.

## A worked collaborative example

[Every orbit hits 2 modulo 9](modular-orbit-hitting.md) reconstructs Corollary 5.8 of the four Monks authors' preprint using a nine-vertex graph and an elementary valuation argument. Includes a loose clock bound, exact finite experiment, and optional proof/formalization tasks. It does not prove universal capture.

## A separation to retain

An exact finite parity cylinder, a typical-source descent theorem, an inverse lower count, an orbit-equivalence reduction, and a proof of convergence on a sufficient set are five different mathematical objects. No implication from the first four to universal convergence is established just by placing them together. For the complete landscape see [results](results.md).
