# Classical Collatz dynamics

Start here if you are new to the mathematics. This page is a short reading guide, not a survey of all established results.

## Two maps, two clocks

On positive integers define the ordinary map

$$
C(n)=\begin{cases}n/2 & n\text{ even},\\ 3n+1 & n\text{ odd}.\end{cases}
$$

The Collatz conjecture asks whether every positive integer reaches 1 after finitely many iterations of $C$. The known cycle is $1\to4\to2\to1$. The conjecture remains open.

The shortcut map is

$$
T(n)=\begin{cases}n/2 & n\text{ even},\\ (3n+1)/2 & n\text{ odd}.\end{cases}
$$

An even shortcut step is one ordinary step; an odd shortcut step combines two ordinary steps. Indeed, $3n+1$ is even when $n$ is odd. Thus the two maps have equivalent eventual reachability of 1, but not identical step counts. The shortcut cycle is $1\to2\to1$.

## Explore an orbit

Starting at 3, the ordinary trajectory until its first visit to 1 is

`3 → 10 → 5 → 16 → 8 → 4 → 2 → 1`.

The shortcut trajectory is

`3 → 5 → 8 → 4 → 2 → 1`.

The first descent below the initial value occurs after six ordinary steps and four shortcut steps. In particular, clock conventions matter even for elementary examples.

Try another initial value using the [existing browser explorer](https://opencollatz.com/contribute.html#first-orbit). Compare the first descent and first visit to 1. This is an educational exercise, not a request to submit redundant research.

## What can we investigate?

| Question | Why it matters |
| --- | --- |
| Do all positive orbits reach 1? | The main conjecture. |
| Can a positive orbit diverge, or enter another cycle? | Excluding both would establish convergence. |
| Can we bound the first descent? | A universal first-descent result for every n greater than 1 would yield convergence by strong induction. |
| Which starts share a future? | Common futures and inverse trees expose arithmetic structure. |

For prior research, see [the existing source guide](../../docs/research-directions.md#classical-3n--1-dynamics). In particular, its discussion of almost-all behavior, stopping-time conjectures, and bounded verification gives examples of useful results that are not universal capture theorems. The [Lagarias survey](https://arxiv.org/abs/2111.02635) is an introduction to the classical problem and variants. Use original sources for exact theorem statements.

For a coherent next reading, see [stopping times, descent and orbit minima](stopping-times-and-descent.md), which separates the known density results from open universal descent and total stopping questions. The browser exercise above is optional.

## Connections within Open Collatz

- [Periodic forcing](../../docs/general/periodic-forcing.md) uses a prescribed phase and impulse schedule. Do not identify its clock, safe domain or capture target with the ordinary map.
- [Syracuse potentials and admissible words](../../docs/general/related-problems.md) concern related classical questions; the [paper index](../../papers/README.md) records their separate scopes.
- [Research directions](../../docs/research-directions.md) lists open starting points, and [Community](../../community/README.md) describes ways to contribute a source, review, formalization or investigation.

This is an editorial introduction based on the existing source guide and elementary derivations. The example arithmetic was checked during preparation; no new Lean proof or independent human review is claimed. Corrections and improved explanations are welcome.

## Draft research packages for review

- [First coefficient crossing](../../certificates/research_migration/classical_first_descent/README.md): bounded-horizon descent, not a universal stopping-time bound.
- [Inverse-word algebra](../../certificates/research_migration/inverse_word_algebra/README.md): guarded reverse actions and proof-equivalent closure targets.
