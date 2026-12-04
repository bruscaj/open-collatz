# Collatz questions and research directions

Open Collatz welcomes work on the classical conjecture, related maps, and tools for studying them. The questions below are starting points, not a claim that each is new or that this project has a proof. Check the linked literature and current work before asserting novelty. Suggest another question or a whole [research program](propose-program.md).

Read the [independent literature overview](../library/literature/README.md), [result landscape](../library/literature/results.md) and [current-work review queue](../library/literature/current-work.md) before deciding whether a question is new. These are not limited to the project's existing active research.

## Classical 3n + 1 dynamics

For a positive integer n, let C(n) = n/2 if n is even and C(n) = 3n + 1 if n is odd. The **Collatz conjecture** asks whether every positive integer eventually reaches 1 under iteration. [Lagarias's overview](https://arxiv.org/abs/2111.02635) surveys this question and its generalizations.

For formalization, [Formal Conjectures' pinned statement](https://github.com/google-deepmind/formal-conjectures/blob/d0fda0934a9d758a213534fe0c14936c4386f777/FormalConjectures/Wikipedia/CollatzConjecture.lean) defines this ordinary map on natural numbers and quantifies over positive inputs. It is an open proposition with `sorry`, not a Lean proof. Compare definitions and toolchains before reusing it.

- **Cycles and divergence.** Can one exclude nontrivial positive cycles or divergent trajectories? Either question is a part of the full conjecture, not a substitute for the other. A first task might be to reproduce a published cycle bound and state exactly which cycles it covers.
- **Almost-all behavior and exceptions.** Can one strengthen a precisely stated density or orbit-minimum result? [Tao's theorem](https://doi.org/10.1017/fmp.2022.8) concerns almost all starting values in logarithmic density and orbit minima below an arbitrary function tending to infinity; it does not show that every orbit reaches 1. Specify the density, quantifiers, and map before comparing results.
- **Stopping times and computation.** Study the distribution of first descent or total stopping times, or independently reproduce a published bounded verification. Define the clock and cutoff: checking finitely many inputs is not a proof for all positive integers.
- **Coefficient stopping time.** For the shortcut map T(n) = (3n + 1)/2 for odd n and n/2 for even n, compare the first step at which T's orbit drops below its initial value with the first step at which the product of its multiplicative factors drops below 1. Terras's conjecture asks whether the two stopping times agree for every n ≥ 2; the possible infinite-time case must be handled in an exact formulation. See [Rozier and Terracol, Definition 1.2 and the following discussion](https://arxiv.org/html/2502.00948v5), and [De Jesús's Hexagon record](https://hexagonmath.org/2611.00459v4) for a recent manuscript reporting partial bounds. The latter is a source to examine, not a result independently verified by this project.
- **Inverse trees and arithmetic structure.** Study predecessors of 1 or a named target, congruence restrictions, or growth estimates. The exact map and allowed domain matter, as does whether a bound is proved or experimentally observed.

## Other Collatz-type systems

Generalized affine maps, 3n + k variants, accelerated maps, and fixed periodically forced systems can have very different cycles and domains. Choose and define one map, domain, iteration convention, and target before posing a question. A useful first contribution could compare a particular variant with a cited result, prove a small lemma, or supply reproducible examples. Do not assume a result for one map transfers to another.

For one concrete example, take T₅(n) = (5n + 1)/2 for odd positive n and n/2 for even n. Does any positive integer have an orbit tending to infinity? [Lagarias's survey](https://arxiv.org/abs/2111.02635) lists this as an open question and contrasts it with stochastic predictions; a heuristic is not a proof of an individual divergent trajectory. This reference gives a starting point, not a guarantee that no more recent work exists. A small task is to compare its conventions with another source and check the latest literature.

Our current [research programs](general/README.md) include periodic forcing and classical Syracuse-related work. The [existing task catalogue](open-questions.md) is deeper on those programs; it is not the boundary of the project's scope. Use the [question form](https://github.com/bruscaj/open-collatz/issues/new?template=research-question.yml) for a question or the [program proposal form](https://github.com/bruscaj/open-collatz/issues/new?template=research-program.yml) for a coordinated direction.

## Ways to help

Contributions include finding sources, making a precise definition, checking a small example, reviewing a proof, reporting a counterexample or obstruction, building a reproducible computation, and formalizing a scoped statement. An unexplored direction can start with a question and a source; it does not need a finished paper. Follow the [contributor guide](../.github/CONTRIBUTING.md) for evidence and submission standards.
