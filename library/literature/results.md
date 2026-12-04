# Established results and the research frontier

Editorial overview, initial pass 3 December 2026. Citation handles below identify sources in the [bibliography](bibliography.md). The established layer principally refers to published mathematics; newer claims are separately tracked in [current work](current-work.md). This is not an independent proof reconstruction. Some sources are bibliographic leads only; consult their exact statements.

For source-specific statements and evidence boundaries, read the [classical theorem cards](classical-theorems.md), [cycles and computation](cycles-and-computation.md), [other systems](other-systems.md), and [polynomial and generalized maps](polynomial-and-generalized.md).

## Definitions and logical structure

The ordinary positive-integer map C sends even n to n/2 and odd n to 3n+1. Its shortcut map T combines an odd operation with the next forced halving. The Syracuse map U sends an odd n to (3n+1)/2^v2(3n+1). Use the correct step count: one Syracuse step can contain many ordinary or shortcut steps. All three have equivalent eventual reachability of 1 on their corresponding positive domains, but different time statistics.

For n>1, first descent is the first positive time with value below n. Total stopping is the first visit to 1. Coefficient stopping in the shortcut clock is the first time that the product 3^g/2^k is <1, where g counts odd inputs in k ticks. The additive remainder is nonnegative, so coefficient stopping cannot be later than actual descent; equality is a further question.

A deterministic positive orbit either repeats a state (then becomes periodic) or eventually exceeds every fixed bound (each finite set can only be visited finitely often). Consequently ruling out nontrivial positive cycles and divergent orbits would prove convergence. Alternatively, first descent for every n>1 implies convergence by strong induction. Neither a finite search nor an almost-all theorem establishes this universal descent.

## Descent, density and orbit minima

Natural density of A is the limit of #A∩[1,X]/X, where it exists. Logarithmic density weights n by 1/n and normalizes by log X. Natural-density-one implies logarithmic-density-one; the converse need not hold.

| Milestone | Precisely what the result contributes | What remains |
| --- | --- | --- |
| Terras (1976), Everett (1977) | Finite first descent for a natural-density-one set; finite parity words are controlled by dyadic residues. | Exceptional starts need not be excluded. |
| Korec (1994) | For every theta>log(3)/log(4), natural-density-almost every positive n reaches below n^theta. | A fixed bounded target or universal capture. |
| Tao (2022) | For every f(n)→∞, logarithmic-density-almost every n has an orbit minimum <f(n). | The theorem does not force minimum 1 or settle individual starts. |
| Applegate–Lagarias (2003) | Infinitely many convergent starts require >6.14316 log n shortcut steps to reach 1. | No universal upper stopping-time estimate. |

Primary citations: terras1976, everett1977, korec1994, tao2022, applegate-lagarias2003-time. Recent work on natural-density descent and quantitative transport is important: see [current work](current-work.md) rather than regarding the historical timeline as a claim of the latest record. Inselmann's arXiv record reports descent below every fixed positive power in natural density; further 2026 manuscripts report stronger thresholds or quantitative controls. Their exact versions, proof status, and equivalence with formal statements must be checked.

The central difficulty in composing typical-source bounds is transport: the landing population after a block is neither an independent uniform sample nor an arbitrary fresh start. A useful reading task is to trace exactly how a cited first-passage theorem treats the source measure at subsequent stages.

The [stopping-time laboratory](stopping-time-lab.md) gives exact first-passage counts and a small reproduction of Rozier–Terracol's published anomaly census, with the newer De Jesús and Nashida claims distinguished by scope and source dependencies.

## Inverse trees and arithmetic structure

A shortcut target y always has the even predecessor 2y, and has an odd predecessor (2y−1)/3 precisely when y≡2 mod 3. At fixed depth a legal branch corresponds to congruence classes. Distinguish fixed-depth preimage counts, cumulative predecessors, and first-hit counts. Inverse growth is a lower bound on an accessible set, not a universal coverage theorem.

Krasikov–Lagarias (2003) prove a computationally assisted lower bound X^0.84 on predecessors of each fixed positive target not divisible by 3 for sufficiently large X, with the threshold depending on the target. The predecessor set of 1 is therefore large in this sense but need not have density one from this result alone. See their work together with Crandall, the two 1995 density-bound papers and Wirsching's monograph. The exponent is not a statement about an arbitrary periodically forced map.

Monks (2006) proves that every infinite positive arithmetic progression is sufficient: every orbit shares a future with some orbit from that progression. The four Monks authors (2013) develop stronger sufficient sets and modular graph results. A common future need not be at the same time, and sufficiency is not the statement that an orbit visits every progression. In particular, proving convergence on a sufficient set would suffice; constructing such a convergent set is still nontrivial.

Applegate–Lagarias's semigroup result (2006) characterizes the multiplicative semigroup generated by inverse ratios and 2. Algebraic products are not necessarily consecutively legal moves, so this is not a substitute for actual inverse certificates.

## Cycles and computation

For a shortcut word of k steps with g odd operations, the affine return has the form T^k(n)=(3^g n+c)/2^k. A cycle of this branch requires (2^k−3^g)n=c, along with the complete parity guards and integer positivity. A rational solution is not necessarily an integer cycle, and the branch equation alone is not a cycle proof.

Simons and de Weger (2005) excluded nontrivial m-cycles for m≤68 in that work; m is the number of local minima. Hercher (2023) reports exclusion through m=91; the journal links a [June 14, 2026 correction](https://cs.uwaterloo.ca/journals/JIS/VOL26/Hercher/corrigendum.pdf) repairing part of the proof of Theorem 21. Use the corrected version and its dependencies, not the number in isolation. These m bounds are not bounds on the number of ordinary, shortcut or odd steps. Knight (2026) studies a special high-cycle family, not every cycle. Review primary cycle formulae and exact inequalities before integrating new lower bounds.

Barina (2025) reports computational verification through the published limit 2^71. On 3 December 2026 the [live project](https://pcbarina.fit.vut.cz/) reported verification of starts below 2075·2^60, slightly above 2^71. This is a dated project report, not a local rerun; the live range changes. A counterexample orbit could start above the tested bound. If every seed below a threshold converges, then every member of a hypothetical nontrivial positive cycle exceeds that verified region; additional arithmetic inequalities can then bound its length. Do not conflate a lower bound on hypothetical cycle length with verified seed coverage.

## Other dynamical spaces

The shortcut map on Z_2 is conjugate to the one-sided 2-adic shift via the parity coding (Bernstein–Lagarias, 1996). Consequently finite parity strings correspond bijectively to residues mod 2^k. The Haar-measure viewpoint explains exact parity statistics on complete residues. It does not classify the countable positive-integer subset or guarantee an arbitrary infinite parity string has a positive integer realizer.

Bernstein (1994) and López–Stoll's preprint study noniterative and rational-periodicity formulations. Rational 2-adic eventual periodicity is stronger/different in domain; do not infer positive-integer capture from the topological conjugacy alone.

Chamberland (1996) develops a real extension; Letherman, Schleicher and Wood (1999) study holomorphic dynamics. New real and complex periodic points are possible. Convergence or basin properties for a continuous extension transfer to positive integers only when the chosen interpolation agrees at integers and the assertion actually controls those integer orbits. Geometry, density of embeddings and coarse limiting distributions do not themselves force capture.

Berg–Meinardus and Neklyudov provide routes through functional equations and operator theory. Check exact function spaces and whether implications are conditional; an operator reformulation need not simplify the arithmetic problem.

## Probability and statistics

In a uniformly sampled residue mod 2^k, all k-bit parity words have equal probability. With independent fair branch choices the mean shortcut log gain is (1/2)log3−log2<0; this predicts a typical descent clock near 2 log n/log(4/3). Extending the finite-residue calculation indefinitely along an individual deterministic integer is unjustified. Lagarias–Weiss and Kontorovich–Lagarias analyze stochastic models, and their rigorous model predictions should be distinguished from conjectures about integer orbits.

Lagarias–Soundararajan (2006) proves approximate Benford behavior for most starts in finite initial segments. This is a statistical distribution result, not an assertion about all infinite trajectories. Inselmann's stopping-time preprint uses the logarithmic time scale; its unconditional lower and conditional upper/equality statements are distinct.

## Generalizations and computability

For residue-class maps (a_r n+b_r)/d, integrality, positivity, coprimality and growth assumptions must be stated before transferring conclusions. The 5n+1 problem differs in typical drift. The Gonçalves–Greenfeld–Madrid 2025 paper extends almost-bounded-orbit methods in logarithmic density to an explicitly restricted class; the preprint theorem's conditions are recorded in the detailed reading page. Polynomial analogues have their own algebraic termination and periodicity theory (Matthews–Leigh; Behajaina–Paran; Inselmann). Higher-dimensional, signed, rational and real variants are separate domains.

Conway and Kurtz–Simon establish computational barriers for generalized problems; Pi^0_2-completeness of a family decision problem does not imply undecidability of the single Collatz conjecture. Yolcu–Aaronson–Heule (2023) encode integer iteration as string rewriting, give a proof-equivalent termination problem, prove a restriction on a previous interpretation method and establish weakenings. Neither a proof-format barrier nor a successful weakening settles the original statement.

## Unsolved questions and useful contributions

These directions are not new conjectures attributed to Open Collatz. They are research and reading targets independent of the project's own work:
- pointwise first descent and exclusion of divergent trajectories;
- exclusion of nontrivial positive cycles (separate from rational cycles);
- precise exceptional-set counts and natural versus logarithmic-density transfer, including review of newer manuscripts;
- sharper inverse counts, sufficient sets and a proof of full coverage;
- stopping-time laws and exact computation reproducibility;
- rational 2-adic periodicity, transfer from other dynamical spaces, and model-specific variants;
- verified theorem correspondence, reused Lean lemmas, and targeted negative results for termination approaches.

For each question record a primary citation, exact clock/domain and existing progress before opening a new investigation. Research can be done entirely on classical mathematics, without adopting periodic forcing or any Open Collatz-developed technique.
