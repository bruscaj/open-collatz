# Stopping times, descent and orbit minima

**Library reading pilot, 11 December 2026.** Classical positive-integer Collatz only. Editorial synthesis based on the existing theorem cards, source-linked literature and public research records at main revision afffcb459fb6db6be4065d8844cdac3f3240a8ec. New source checks are stated below. This is not a new theorem, full proof audit, current record claim or independent human review. Material AI assistance used.

## The question

How far down must a Collatz orbit travel, and how long does it take? The conjecture would follow if every integer greater than 1 eventually fell strictly below its starting value. Results about almost all starts are substantial, but they are not that universal statement.

[Classical dynamics](classical-dynamics.md) introduces the ordinary and shortcut maps. Here use the shortcut map T: halve an even integer, and replace an odd integer n by (3n+1)/2. Let M(n) be the minimum over the entire orbit, including time zero. For positive integers this minimum exists. It is also the ordinary orbit minimum, since the extra ordinary odd-step values exceed their inputs.

## Four quantities that are not interchangeable

For n > 1, use positive shortcut time k except that the minimum includes time zero. An unattained stopping event has time infinity.

| Quantity | Definition | What it answers |
| --- | --- | --- |
| Coefficient stopping time | First k with 3^g < 2^k, where g counts odd inputs up to k | When the multiplicative part first contracts |
| First descent | First k with T^k(n) < n | When the actual orbit first falls below its launch |
| Total stopping time | First visit to 1 (including time zero for n=1) | How long convergence takes, if it occurs |
| Orbit minimum M(n) | Minimum of all T^k(n), k >= 0 | How low the orbit ever gets |

For a fixed legal parity word, T^k(n)=(A n+B)/D with A=3^g, D=2^k and B nonnegative. Thus actual descent implies coefficient contraction, but not conversely at an arbitrary endpoint. At the first coefficient crossing the additive offset still needs to be controlled; this is the separate first-crossing question associated with Terras. The conjecture that first crossing coincides with first descent does not by itself force a crossing to exist.

Example: 7 → 11 → 17 → 26 → 13 → 20 → 10 → 5 → 8. At tick 7 the coefficient is 81/128 and the height is 5; at tick 8 the coefficient is 243/256 and the height is 8. First descent and first coefficient crossing both occur at tick 7, while the next endpoint illustrates why contraction and height are different. This example follows the [existing laboratory](../literature/stopping-time-lab.md), which attributes it to Rozier and Terracol. No interaction is needed to follow the example.

Universal first descent for all n>1 is equivalent to convergence by strong induction: a smaller positive integer already has a route to 1. Density-one first descent cannot be used in that induction, since the smaller landing value could be exceptional.

## Exact finite information and its limit

Every length-k shortcut input-parity word selects one residue class modulo 2^k. To see the lifting mechanism, take a class at precision j. Its two lifts differ by 2^j at launch; at time j their images differ by the odd integer 3^g. The lifts therefore give opposite next parities. This proves the finite bijection inductively, with the empty word as base. See [Terras and Everett in the theorem cards](../literature/classical-theorems.md#finite-first-descent-and-parity-coding--terras-and-everett) and Korec's Lemma 1 for the established classical result.

In a full residue block, word counts are exact. For example, among the 16 words of length 4, three have coefficient at least one at every prefix, five have coefficient at least one at the endpoint, and two crossed earlier but later recovered. These are finite residue counts, not an independence assertion for the infinite orbit of a particular integer. The [laboratory](../literature/stopping-time-lab.md) gives the dynamic program and actual-height thresholds on parity rays.

There is no uniform inference from a very small survivor fraction of a huge complete residue block to absence of surviving small positive starts. A complete residue calculation and a bound on an incomplete prefix of the integers are distinct mathematical tasks.

## Density and orbit minima

Natural density measures the fraction of integers up to X in a set as X tends to infinity. Logarithmic density weights each integer n by 1/n, normalized by the harmonic sum up to X. A natural-density-one conclusion implies a logarithmic-density-one conclusion, but the converse is not automatic.

The following are selected landmarks, not an assertion that all later improvements have been verified or covered. The [theorem cards](../literature/classical-theorems.md) remain the maintained statement-level source within Open Collatz.

| Source | Mathematical scope | Limit to retain |
| --- | --- | --- |
| Terras (1976) and Everett (1977) | First descent holds on a set of natural density one; exact finite parity coding supports finite counts. | Does not eliminate individual non-descending starts. The primary Terras/Everett articles were not re-audited in this pass; Korec corroborates the attribution. |
| [Korec, Theorem 1 (1994)](https://dml.cz/handle/10338.dmlcz/133225) | For every fixed c > log(3)/log(4), M(n) < n^c on a natural-density-one set. | No fixed bounded target, endpoint equality or universal convergence. Theorem page inspected on 11 December 2026; proof not fully audited. |
| [Tao, Theorem 1.3 (2022)](https://doi.org/10.1017/fmp.2022.8) | For each function f tending to infinity, M(n) < f(n) on a logarithmic-density-one set. | The exceptional set can depend on f; no universal or fixed absolute threshold is asserted by this theorem. Published statement inspected on 11 December 2026. |
| [Inselmann, arXiv:2402.03276](https://arxiv.org/abs/2402.03276) | Author manuscript reports M(n) <= n^epsilon for every fixed epsilon>0 for natural-density-almost every n, using a logarithmic-time trajectory approximation. | Manuscript statement inspected on 11 December 2026; version-of-record status and full proof not independently audited here. Do not identify this with arbitrary diverging thresholds in logarithmic density. |
| [Applegate–Lagarias (2003)](https://arxiv.org/abs/math/0103054) | Infinitely many convergent starts have total stopping time greater than 6.14316 log n, in shortcut steps (natural logarithm). | A lower bound for a family of convergent starts, not an upper bound for all starts. Existing card records abstract-level inspection, not numerical replay. |

The fixed-power and arbitrary-diverging-threshold results compare different thresholds and different measures. Neither implies the other merely by ordering their publication dates. See [current external work](../literature/current-work.md) for versioned newer reports and assessment tasks; do not treat the table as the latest bound leaderboard.

A particularly difficult step in proving stronger statements is controlling the distribution after a trajectory segment: a set of typical launches is not automatically a typical set of landing values. Tao's first-passage and transport arguments address this issue in a specific logarithmic measure; an attempted composition must prove the corresponding transport property rather than assume fresh independent samples.

## What remains open and where to investigate

| Question or investigation | Next useful mathematical check |
| --- | --- |
| Universal first descent and total convergence | Find an argument controlling all remaining starts; distinguish a finite verification range, almost-all estimate and universal proof. |
| First coefficient crossing versus actual descent | Read the scoped [local draft and exact checker](../../certificates/research_migration/classical_first_descent/README.md), which claims equality when a first crossing occurs by tick 4096. Check hypotheses, envelope and finite replay against the original literature. No new acceptance or novelty is claimed here. |
| Stronger orbit-minimum estimates | Compare the measure, thresholds, exceptional sets and proof dependencies of published results and newer reports in [current work](../literature/current-work.md). Check source versions before claiming a frontier improvement. |
| Exceptional components | Read the [ordinary-component logical baselines](../../research/programs/ordinary-components/LOGIC_AND_BASELINES.md) and [target catalogue](../../research/programs/ordinary-components/LEADERBOARD.md). Every nontrivial full-component minimum has no first descent, so the exceptional representative set has natural density zero by Terras/Everett. Density zero does not imply a finite number of components: infinitely many sparse representatives of two types are consistent with that bound alone. This is a logical limitation, not a construction of Collatz counterexamples. |
| Total stopping-time growth | Check the exact clock, lower bound and computational evidence in [the existing first-contribution review](https://github.com/bruscaj/open-collatz/issues/122). Check current activity before choosing work; a linked issue is not an assignment. |

## Sources, evidence and contribution

- [Established result landscape](../literature/results.md) and [annotated bibliography](../literature/bibliography.md): broader historical context and references.
- [Classical theorem cards](../literature/classical-theorems.md): statement-level evidence and source boundaries. [Stopping-time laboratory](../literature/stopping-time-lab.md): finite exact computations and additional literature.
- [Current external work](../literature/current-work.md): recent reports, corrections and review leads, not accepted local claims.
- [Research priorities](../../docs/research-priorities.md) and [open questions](../../docs/open-questions.md): select a bounded mathematical review or investigation; [community review](../../community/review.md) explains what counts as evidence.

This guide is an editorial crosswalk, not a second claim registry or proof source. If a source changes or a mathematical statement is corrected, update the authoritative card or record first, then update this guide and its public reading view. Useful contributions include better source correspondence, a proof-step audit, a corrected example, an obstruction to a proposed inference, or a comparison between exact statements. No interactive tool, Lean installation or PR is required simply to read.
