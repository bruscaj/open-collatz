# Mathematical library

The collective library is the maintained reading layer of Open Collatz: definitions, examples, known results, open gaps and links to evidence. It is not a separate copy of the research papers or formal proofs. This first index points to existing public sources; topic pages will be consolidated incrementally.

## Independent literature and established mathematics

[Start with the literature overview](literature/README.md) · [Result landscape](literature/results.md) · [Annotated bibliography](literature/bibliography.md) · [Current external work](literature/current-work.md). The literature includes work by independent authors, separate from Open Collatz's own contributions. The [coverage plan](literature/coverage.md) tracks remaining areas and source review.

## Formal mathematics

[Browse formal mathematics](formal-mathematics.md) by mathematical subject, Lean project, declaration inventory and source-pinned assurance. The formal library is both a resource for verifying existing arguments and a foundation for new research. It includes independently maintained projects rather than one importable package. Learn how to develop a new lemma, extend a formal result or contribute an existing proof from your own repository.

Explore [formalization relationships and references](formalization-links.md) to find existing proof references and inspect their exact coverage, credit and limits. A missing index link is not a missing theorem.

## Start reading

The subject map below is a navigation layer, not a theorem hierarchy or a claim of comprehensive coverage. Classical and independent reading routes come first. Some subjects still link directly to existing literature sections or research records; consolidate them only where a genuine reading gap is identified. The stopping-time/descent guide is the first knowledge-first pilot. Existing specialist programs and historical source paths remain available.

| Topic | Source |
| --- | --- |
| Classical Collatz and Syracuse dynamics | [Start with classical dynamics](topics/classical-dynamics.md), [research directions and literature](../docs/research-directions.md) |
| Stopping times, descent and orbit minima | [Question-oriented reading guide](topics/stopping-times-and-descent.md), [classical theorem cards](literature/classical-theorems.md) |
| Density and exceptional sets | [Descent and density](topics/stopping-times-and-descent.md#density-and-orbit-minima), [published result landscape](literature/results.md#descent-density-and-orbit-minima), [current external work](literature/current-work.md) |
| Cycles and verified computation | [Literature guide](literature/cycles-and-computation.md), [result landscape](literature/results.md#cycles-and-computation) |
| Classical inverse trees and sufficient sets | [Theorem cards](literature/classical-theorems.md), [inverse frontier review](literature/inverse-frontier-review.md) |
| Counterexample components and basin structure | [From orbit theorems to component populations](topics/component-populations.md), [ordinary-component program](../research/programs/ordinary-components/README.md), [target catalogue](../research/programs/ordinary-components/LEADERBOARD.md) |
| Symbolic and other dynamical spaces | [Independent reading guide](literature/other-systems.md), [finite parity words](topics/finite-parity-words.md) |
| Generalized and polynomial maps | [Independent model comparison](literature/polynomial-and-generalized.md) |
| Periodically forced dynamics | [Program guide](../docs/general/periodic-forcing.md) |
| Finite parity words and affine dynamics | [Read the worked topic](topics/finite-parity-words.md), [REL-03](results/REL-03.md) |
| Perturbation distance and trajectory fusion | [Track and mathematics](../docs/tracks/perturbation-distance.md) |
| Common futures and basin algebra | [Read the worked two-clock example](topics/common-futures.md), [track and mathematics](../docs/tracks/basin-algebra.md) |
| Inverse dynamics and pressure | [Track and mathematics](../docs/tracks/inverse-dynamics.md) |
| Forcing words and synchronization | [Track and mathematics](../docs/tracks/forcing-words.md) |
| Finite-information potentials and admissible words | [Research papers](../papers/README.md) and [related problems](../docs/general/related-problems.md) |
| First coefficient crossing and actual first descent | [Draft proof and replay](../certificates/research_migration/classical_first_descent/README.md) |
| Inverse words and certificate algebra | [Draft proof and replay](../certificates/research_migration/inverse_word_algebra/README.md) |
| Finite union certificate dynamics | [Draft proof and replay](../certificates/research_migration/finite_union_mortality/README.md) |
| Exact positive inverse fibers and forcing-word recovery | [Draft proof and replay](../certificates/research_migration/inverse_fiber_theory/README.md) |
| Finite affine-menu rank criterion | [Draft proof and replay](../certificates/research_migration/affine_rank_criterion/README.md) |
| One-step robust inverse-potential ceiling | [Draft proof and replay](../certificates/research_migration/robust_inverse_potential_ceiling/README.md) |
| Whole-ray uniform mergers, finite compiler and precision limits | [Draft proof and replay](../certificates/research_migration/whole_ray_partner_compiler/README.md) |
| Limits on predicting the two known forced basins from low bits | [Draft proof and replay](../certificates/research_migration/low_bit_basin_prediction/README.md) |

## Follow a result

Two result pages illustrate different contribution routes:

- [REL-03 — finite parity words and affine branches](results/REL-03.md): partial formal coverage and a bounded candidate for a reusable Lean lemma.
- [REL-21 — seven-step capture and the B1 reduction](results/REL-21.md): an existing formal equivalence, its open hypothesis, and statement-review opportunities.

Use the [claim catalogue](../claims.json) for result-specific evidence and limits, the [formalization guide](../docs/formalization/README.md) for Lean coverage, and the [reproduction guide](../docs/reproduce.md) for checks and receipts. A finite check, a written argument, a conditional theorem and a Lean-checked statement have different scopes. Human review is recorded separately.

For an open question or ongoing investigation, use [Research](../research/README.md). To correct, formalize, review or consolidate a result, use [Community](../community/README.md).

## Independent references

Relevant published mathematics and independently maintained proofs may be recorded as short source-linked references in the appropriate existing topic or result page. Preserve the original byline and exact citation, state the mathematical scope and actual evidence, and distinguish a reference from a new verification or adoption into the project. Use the [submission routes](../community/submissions.md) and [triage workflow](../community/review.md#triage-an-independent-submission). The original source remains canonical; do not create duplicate claims merely to list it.

## How the library grows

Start with a coherent topic page, not a record for every sentence. Give exact conventions, worked examples, claim IDs and sources, known obstructions and open questions. Prefer a stable claim ID and references over copying a theorem or proof into several pages. When improving a topic, follow the [synthesis protocol](../community/synthesis.md). Retain source history and attribution. No claim changes status merely because it appears here.
