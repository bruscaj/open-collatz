# Finite union certificate dynamics: mortality and population potentials

**Status:** Public draft for mathematical and attribution review; not an accepted curated result. Project-level credit: Open-Collatz contributors (collection). Result-specific authorship and contribution credit remain subject to confirmation before merge. Material AI assistance was used in proof development, synthesis and computation; no independent human acceptance or new Lean proof is asserted. Proposed reuse follows the [project policy](../../../community/reuse-and-credit.md), subject to confirmation of rights and byline before curated inclusion.

This is a mathematical theorem about finite nondeterministic transition relations. It does not establish that any actual fixed periodic Collatz forcing admits the required universal interface.

## 1. Global mortality

Let K have n finite types. For each of finitely many letters u, R_u(i) is a subset of K and R_u(S) is the union of R_u(i) over i in S. Use one fixed iid probability law p_u>0 on all letters. A word kills K if its composite set image is empty. This is equivalent to nonnegative Boolean matrix / NFA mortality; individual singleton extinction is not the same as global mortality.

Suppose supplied positive integer weights f_i satisfy the counted row inequalities

    sum_u p_u sum_(j in R_u(i)) f_j <= f_i.

Call i a deficit if its inequality is strict. Call distinct a,b overlapping if a common finite word takes their singleton images to sets with a common element. A type is a diamond if one letter gives two distinct overlapping children. Form the ordinary directed graph of one-child reachability.

**Theorem.** Under the supplied row condition, K is mortal iff every type reaches a deficit or diamond (allowing a length-zero path). If mortal, a killing word exists of length at most (n+binom(n,2))*sum_i f_i. The graph decision is polynomial in the explicit finite relation representation and exact rational law/weights. The length bound is pseudo-polynomial in numerical integer weights, not a polynomial-in-bit-length shortest-word guarantee.

## 2. Proof

Compute overlap by backward reachability from the diagonal in the synchronized pair graph: an edge from (a,b) to (x,y) requires the SAME letter with x in R_u(a), y in R_u(b). Unordered pairs suffice. Mark deficits and diamonds; close the marked set backwards under one-child edges.

For W(S)=sum_(i in S) f_i, union subadditivity and the row condition make W(S_t) a nonnegative supermartingale. If a population contains a deficit, the next expected mass strictly drops. If a population contains a diamond, following the splitting letter and a common-word overlap witness has positive probability. At the first merging of distinct lineages the counted mass is reduced strictly by positive weight. If an earlier merger already occurred, that provides the same loss. All other steps are nonincreasing in conditional expectation. A path to a deficit/diamond has at most n-1 edges, splitting takes at most one step, and the shortest pair witness has at most binom(n,2) off-diagonal steps. So each singleton has strict expected mass decrease within L=n+binom(n,2) steps; padding to L preserves strict expected decrease. This reasoning is about expected loss, not pathwise nonincrease.

By union subadditivity the expected mass of any nonempty S after L steps is strictly less than W(S); hence some word of length L lowers its integer mass by at least one. Repeat at most sum_i f_i times. Concatenate the selected finite blocks to obtain a single fixed killing word.

For necessity, if some type i does not reach a mark, all its descendants stay in the unmarked subsystem, all their rows are critical, and no two distinct paths from i under the same word can merge (first divergence followed by first remerger would create a reachable diamond). Its weighted population mass is then an exact martingale: no counted mass is lost to union collisions and row expectations are equal. It is bounded by sum_i f_i and has expectation f_i>0. If K had a killing word, independent trials on disjoint blocks would eventually kill every current subset almost surely, and bounded convergence would force the expectation to zero, a contradiction.

This proof handles only a supplied row-subcritical law and sound set union. Synthesizing such a law, incorporating incompatible module seams and proving actual arithmetic coverage are separate questions.

## 3. Beyond counted linear weights

For a fixed full-support iid law, finite union systems satisfy the equivalences: global mortality; finite mean extinction time from every subset; a nonnegative monotone potential Phi(empty)=0 with E Phi(R_u(S))<=Phi(S)-1 for every nonempty S. Mortality gives a geometric block tail by repeating trials of a killing word. The expected hitting time itself obeys the first-step equation and monotonicity via a common random stream. Conversely the potential inequality telescopes up to the extinction time and bounds its expectation by Phi(S).

Moreover, a complete finite representation is nonnegative coverage potentials. Under the shared stream, tau_S=max_(i in S) tau_i, where tau_i is the extinction time from singleton i. Put T_t={i:tau_i>t}. Summing tail probabilities yields

    E tau_S = sum_(nonempty T subset K) w_T 1_{T intersects S},
    w_T = sum_(t>=0) Pr(T_t=T) >=0.

The coefficients are finite under mortality; this is an exact representation, not a polynomial-size promise. A chosen finite support gives linear inequalities for the coefficients, but the full population domain may be exponential. Shared randomness is essential; no independent sibling approximation is used.

Example with two types a,b and four equally probable letters:
A:(ab,empty), B:(empty,ab), C:(a,a), D:(ab,a), where each pair lists the children of a,b. Every individual generator is nonmortal, yet CB kills K. The counted mean M=[[3/4,1/2],[3/4,1/4]] has (2,1)M-(2,1)=(1/4,1/4), ruling out positive f with Mf<=f for THIS law. However Phi(empty)=0, Phi(a)=12, Phi(b)=11, Phi(ab)=16 satisfies the exact first-step equation. Equivalently Phi=5*1_a+4*1_b+7*1_(S nonempty). A different letter law or macro alphabet is not excluded by the dual argument.

## 4. Reproduction, prior art and limits

Run node verify.mjs (Node.js 18+, no packages). The graph algorithm is independently compared to powerset BFS over the complete two-type/three-letter and three-type/two-letter unit-weight row-subcritical banks. A second census covers all two-type/three-letter banks and the two-type strict linear criterion. The written arguments prove the abstract results; the census is regression evidence.

This is within the established literature on NFA and nonnegative matrix mortality. See A. Ryzhikov, On shortest products for nonnegative matrix mortality, arXiv:2405.19622, https://doi.org/10.1007/978-3-031-72621-7_8; The Complexity of Reachability Problems in Strongly Connected Finite Automata, MFCS 2025, https://doi.org/10.4230/LIPIcs.MFCS.2025.62; and Kiefer–Mascle, https://arxiv.org/abs/1808.00940, for unambiguous automata. The targeted literature check establishes relevant prior art, not priority of the restricted weighted criterion. No broad novelty claim is made.

For Collatz use, each type must soundly represent its entire arithmetic guard, phase, original rank, and retained companions; two obligations may be deduplicated only if their semantics justify it. A fixed word killing an abstract sample or unsound residue interface is not an all-seed certificate. No physical all-seed interface, fixed forcing existence theorem, Lean verification or independent human review is claimed.
