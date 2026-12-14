# Literature coverage and editorial standards

**Purpose:** avoid founder-topic bias. Build an independent-first, cumulative reading and theorem-reference layer, while keeping the existing local claim catalogue and source evidence. A new entrant should be able to learn or research classical Collatz without reading the project's periodic-forcing paper. The current 85 entries and leads cover multiple thematic areas, not a count of locally verified results.

## Coverage audit and next batches

| Area | Current coverage | Next evidence-based sprint |
| --- | --- | --- |
| Surveys / historical foundations | Selected anchors and external bibliography volumes | Crosswalk remaining historical references to primary versions; identify corrected/superseded items. |
| Density, first descent, stopping time | Published milestones and current manuscript watch | Full theorem-level reading of Terras, Everett, Korec, Tao; explicit recent natural-density comparison and independent reviewers. |
| Inverse trees, arithmetic, sufficient sets | Major early and later references | Build theorem cards for distinct lower bounds and quantifiers; map Monks formalizations and exact CRT/parity lemmas. |
| Cycles and computation | Published bounds, 2026 corrigendum, live verification | Reconcile m, odd and total lengths; verify corrected bounds and distinguish source replays from finite records. |
| p-adic, symbolic, real, complex, functional analysis | Initial literature anchors | Expand rational periodicity, continuous/holomorphic variants, functional-equation and spectral methods; identify transfer gaps. |
| Probability and asymptotics | Core model papers | Add stopping-time large deviations and inverse random-walk methods with measure and clock annotations. |
| Generalized, signed, polynomial and higher-dimensional systems; rewriting | Introductory independent sources | Expand model-specific theorems, computational complexity, and termination/weakenings without claiming transfer to the classical map. |
| Independent formal mathematics | External references and link process | Work from ccchallenge's existing catalogue and audits; avoid claiming or duplicating external results. |
| Recent research | Review queue, not accepted claims | Survey 2010–present systematically via MathSciNet/ZbMATH where available, arXiv, publishers and author repositories; record unavailable sources and version status. |

## Curation rules

1. A bibliography entry identifies a source. A result record identifies a precise theorem within a source. The locally maintained [claim catalogue](../../claims.json) indexes project statements and their evidence; the literature index must not duplicate it with artificial local claims.
2. For every detailed external result card include exact theorem/section, ordered original authors, immutable citation or version, domain and clock, quantifiers, mathematical dependencies, limits, and separately the source publication status, formalization status, and local review status. Use original prose summaries rather than copying papers or abstracts. Link open sources; paywalled or inaccessible material is a review blocker, not a reason to invent a proof.
3. Preserve published results that do not support our current strategies, including negative results and counterexamples. No citation count or project-origin preference is a proof of value or truth. An independent result remains independent; cite it directly and retain its byline.
4. A reference can be accepted as bibliographically accurate before theorem-level verification. A preprint can be indexed with explicit review status; never automatically promote an author-reported kernel check to our own evidence or to independent human acceptance. Keep corrections and conflicting reports visible.
5. Do not import another catalogue, copyrighted PDF, code or data without compatible terms. Use links by default; obtain permission and record licensing when incorporating external material. See [reuse and credit](../../community/reuse-and-credit.md).
6. New research questions should be linked to prior literature; identify overlap with external programs first. Use the existing review and contribution workflow rather than a second task system.

## Metrics and recurring priorities

Measure coverage by distinct theorem families, precise statements, original source links, independent research routes, and reviewed correspondences, not the count of new files or the proportion of founder results. Each literature sprint should cover at least one independent topic not motivated by a current local conjecture. Maintain a visible gap list. The goal is substantial, balanced coverage across all areas, not equal numbers of papers regardless of significance. The independent bibliography and current-work queue are a growing selection; cite the larger external indexes while filling gaps. A future website/library navigation pass should expose this reading layer alongside local research with clearly distinguished status and source, not imply that all the literature is part of our verified Lean library.

## Statement-reading checkpoint — 3 December 2026

Three deeper reading pages are now linked from the literature hub. Primary statement pages were inspected for Korec, Monks and Krasikov–Lagarias; Tao's published theorem and both pages of Hercher's correction were inspected. Other items retain the explicit abstract/bibliographic status, including the failed Terras PDF retrieval. Four additional references were added, and the Behajaina–Paran entry was updated to its 2025 published version. These are not exhaustive bibliography or proof audits. Next: exact statement locators and model translations for the remaining historical and generalized sources, a systematic historical source inventory, and a separate primary-source review of current natural-density manuscripts.

## Generalized and polynomial systems checkpoint

The [new detailed reading page](polynomial-and-generalized.md) gives precise model definitions and theorems from the inspected Alon–Behajaina–Paran preprint v1, Inselmann v2, Behajaina–Paran v2, and Gonçalves–Greenfeld–Madrid v2 (publication record 2025 confirmed). New links include the earlier polynomial papers and independent generalized-map/ergodic/group theory. The degree-1–15 finite polynomial illustration was newly executed and clock identities checked for 65,534 inputs. No primary proof audit or new independent review is claimed. Five new references; maintain prior identifiers when a preprint gains a published version. Next: primary theorem reading of Matthews–Watts and later RCWA, probability/statistics, rationality/periodicity and independent formalization correspondence.

The [public-value priority policy](../../docs/research-priorities.md) separates editorial coverage from proof-frontier selection and participation. The catalogue and external review routes should serve new contributors as well as current specialists.

## Symbolic dynamics checkpoint — 7 December 2026

The existing [other dynamical systems reading cards](other-systems.md) now identify the primary statement locations for Bernstein–Lagarias (1996, Section 1) and Laarhoven–de Weger (preprint v1, Theorems 2.1 and 3.1), explicitly distinguish inverse conjugacy orientations, and explain why exact finite graph paths do not imply positive-integer convergence. An exact independent BigInt comparison agreed on 8,190 vertices and 16,380 edges through modulus 2^12; the included Python example was subsequently executed and agreed. No new reference ID, research claim, human review or formalization was added. The bibliography has 76 unique reference IDs; its stale count of 68 was corrected. Next: primary theorem reading for the generalized affine and ergodic literature, then reconcile recent leads with their source versions; avoid automatic promotion.

## Source watch reconciliation — 8 December 2026

The initial 76-reference inventory is expanded by nine entries in the December review queue, including one blocked secondary lead. See [current work](current-work.md) for exact source versions, a scoped finite replay and access limits. Review remains separate from bibliographic incorporation; no new claim status or site publication is asserted. Reviewable source candidate: [PR 133](https://github.com/bruscaj/open-collatz/pull/133); overlap with [PR 134](https://github.com/bruscaj/open-collatz/pull/134) consolidated without discarding its source history.
