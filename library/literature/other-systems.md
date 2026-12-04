# Independent results in other dynamical systems

These are source-linked reading cards, not local claim records. Statements are restated in our notation and should be checked against the cited versions before use. Source-statement inspection is not a full proof audit, independently reproduced computation, or a Lean verification. No source papers or scans are redistributed.

This reading route is intentionally not organized around periodic forcing. A successful theorem about a different ring, symbolic system, or generalized affine function does not imply ordinary positive-integer convergence without a precise transfer theorem.

## 2-adic conjugacy — Daniel J. Bernstein and Jeffrey C. Lagarias

[The 3x+1 conjugacy map](https://doi.org/10.4153/CJM-1996-060-x), Canadian Journal of Mathematics 48 (1996), 1154–1169. Primary abstract inspected.

On the 2-adic integers let T be the shortcut map and S the binary shift, removing the lowest bit. The paper's conjugacy Phi satisfies Phi S Phi^(-1)=T; its reductions modulo 2^n are permutations. The abstract reports that their permutation order is 2^(n-4) for n>=6. This order concerns Phi_n, not the Collatz graph's cycles. Finite parity coding gives a natural symbolic representation, but the positive-integer subset remains a special countable subset of this space.

## Residue graphs — Thijs Laarhoven and Benne de Weger

[The Collatz conjecture and De Bruijn graphs](https://doi.org/10.1016/j.indag.2013.03.003), Indagationes Mathematicae 24 (2013), 971–983; publisher abstract checked.

Their graph using congruence classes modulo 2^n is isomorphic to the binary De Bruijn graph; the infinite 2-adic version gives the conjugacy above. The finite graph uses possible transitions between residue classes; it is not a deterministic map obtained by ignoring higher bits. Graph reachability therefore does not establish existence of one positive integer realizing an infinite path.

## Computational barriers — Stuart A. Kurtz and Janos Simon

[The undecidability of the generalized Collatz problem](https://doi.org/10.1007/978-3-540-72504-6_49), TAMC 2007, 542–553; publisher abstract inspected.

The authors show Pi^0_2-completeness for their specified generalized decision problem. This is a classification of a family of instances; it says nothing by itself about the truth or provability of the single fixed classical map. Review the actual generalization and reduction before using it as a limitation on a proposed algorithm.

## String rewriting — Emre Yolcu, Scott Aaronson and Marijn J. H. Heule

[An automated approach to the Collatz conjecture](https://doi.org/10.1007/s10817-022-09658-8), Journal of Automated Reasoning 67 (2023), Article 15; published abstract inspected.

They construct a mixed binary/ternary string-rewriting system whose termination is equivalent to Collatz convergence. They also prove that a particular earlier unary rewriting system cannot have a natural matrix-interpretation termination proof, including dependency pairs. Automated proofs of several weakened problems are established, but the original conjecture is not. The barrier is restricted to the specified proof method and representation; it is not a universal impossibility of ranking functions.

## Polynomial analogues — Gil Alon, Angelot Behajaina and Elad Paran

[On the stopping time of the Collatz map in F_2[x]](https://doi.org/10.1016/j.ffa.2024.102473), Finite Fields and Their Applications 99 (2024), Article 102473; preprint [arXiv:2401.03210](https://arxiv.org/abs/2401.03210). Published bibliographic metadata and abstract inspected.

For the polynomial map of that paper the authors improve the general stopping-time upper bound to order degree^(3/2). They also exhibit arbitrarily long arithmetic progressions in certain sequences of stopping times. No corresponding integer bound follows.

Angelot Behajaina and Elad Paran, [The Collatz map analogue in polynomial rings and in completions](https://doi.org/10.1016/j.disc.2024.114273), Discrete Mathematics 348 (2025), Article 114273. The published abstract states eventual periodicity of polynomials for their map over commutative rings of positive characteristic. It additionally describes eventually periodic formal power series and cycle counts over finite coefficient rings. This is eventual periodicity in the named algebraic domain, not reachability of 1 for arbitrary positive integers or arbitrary ring maps.

## Generalized almost-bounded orbits

Felipe Gonçalves, Rachel Greenfeld and Jose Madrid, [arXiv:2111.06170](https://arxiv.org/abs/2111.06170): the author abstract reports a generalization of Tao's result to a parameter-restricted family. Do not extend it to arbitrary multipliers or replace its measure by natural density. The full arithmetic hypotheses and current publication version still require statement inspection. See [current work](current-work.md) for related 2026 manuscript leads.

## Review tasks not dictated by local research

Reconstruct the exact congruence-graph definition and the Phi orientation; compare the finite graph and the positive integer realization constraint. Read the actual polynomial-map definitions and compare their termination arguments with integer arguments, without assuming equivalence. Recover the full generalized-map parameter conditions and rewriting theorem statements in their final versions. Identify existing external formalization artifacts before proposing new proof-assistant work. 
