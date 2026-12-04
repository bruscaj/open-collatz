# Cycle bounds and computational evidence

These are source-linked reading cards, not local claim records. Statements are restated in our notation and should be checked against the cited versions before use. Source-statement inspection is not a full proof audit, independently reproduced computation, or a Lean verification. No source papers or scans are redistributed.

Use the shortcut clock T and a positive hypothetical nontrivial cycle. Distinguish its total shortcut length L, its count K of odd inputs, its number m of increasing runs (local minima), and its minimum value a. In the ordinary clock the cycle length is L+K. The number of odd inputs is the length in the odd-to-odd Syracuse clock. A bound on any one quantity is not automatically a bound on the others with the same numerical value.

## A common exact identity

Writing the cycle equations at each step and multiplying gives
`2^L / 3^K = product_(odd inputs x) (1+1/(3x))`.
Consequently 0 < L log 2 - K log 3 <= K/(3a), by log(1+t)<=t. This short elementary derivation explains why both lower bounds on cycle minima and rational approximations to log(3)/log(2) are relevant. It is not itself a new numerical cycle exclusion.

## Increasing-run bounds — Simons–de Weger and Hercher

**Sources:** J. L. Simons and B. M. M. de Weger, Acta Arith. 117 (2005), 51–70 ([DOI](https://doi.org/10.4064/aa117-1-3)); Christian Hercher, Journal of Integer Sequences 26 (2023), Article 23.3.5 ([article and code](https://cs.uwaterloo.ca/journals/JIS/VOL26/Hercher/hercher5.html)).

The latter paper's headline excludes m<=91 in the setting of its proof and verification assumptions. Its journal landing page links a [two-page corrigendum dated June 14, 2026](https://cs.uwaterloo.ca/journals/JIS/VOL26/Hercher/corrigendum.pdf). The correction identifies a mistaken inequality derivation in the proof of Theorem 21 on p. 14 and replaces that part of the argument. Both correction pages were inspected on December 3, 2026; it is not a withdrawal of the headline result. We have not rederived the corrected proof, its auxiliary lemmas, or its computational input.

The published m>=92 result should be distinguished from the bound on K and from the verified starting range; review all three using the original definitions. The same journal page supplies C++ programs for Corollaries 19 and 29 and a SageMath notebook. These are external evidence sources, not a completed reproduction by Open Collatz. Do not reuse uncorrected Theorem 21 as a premise without the correction.

## Finite convergence verification — David Barina

**Source:** [Improved verification limit for the convergence of the Collatz conjecture](https://doi.org/10.1007/s11227-025-07337-0), Journal of Supercomputing 81 (2025), Article 810; publisher abstract inspected.

The published range is through the 2^71 threshold. The [live project report](https://pcbarina.fit.vut.cz/) accessed December 3, 2026 states that all starts strictly below 2075*2^60 have been verified. These are two distinct dated evidence records. No local reexecution of the complete distributed search is claimed. The same site identifies source code and work-unit coverage; to independently audit a range, check the implementation's reductions and the contiguous completed work-unit records, not a maximum observed trajectory.

A correctly verified first-descent certificate for every n in a finite interval, together with induction from lower verified starts, suffices for convergence in the interval. It does not certify arbitrary larger starts. For a hypothetical disjoint positive cycle its minimum cannot be in the verified interval; combine this fact with the exact product identity and additional Diophantine bounds. No new cycle-length record is asserted here.

## External classical formalizations and a worked cycle example

[Classical cycle formalization review guide](cycle-formalization-review.md) links five independently maintained proof packages at pinned revisions, separates named assumptions and omitted results, and gives a reproducible short rational-cycle experiment. No external build or new independent proof acceptance is claimed.

## Independent reproduction targets

- Establish the complete clock and m/K/L convention for the cited cycle articles; do not conflate their headline numbers.
- Inspect corrected Theorem 21, auxiliary inequalities, and the exact programs' input domains.
- Map the numerical verified range required in each cycle theorem to the dated verified bound in the computation paper.
- Select a bounded verification subrange for independent code replay and compare exact coverage, not timing or path records alone.

See [bibliography](bibliography.md) and [classical theorem cards](classical-theorems.md). No external code or paper copies are bundled.
