# Collatz Counterexample Structure — ordinary component configurations

**Principal ordinary-Collatz research direction; results and evidence retain their draft/review scope.** Study the constraints on any hypothetical counterexamples to the positive-integer Collatz conjecture. No exceptional positive component is known at this snapshot. This is not a result about periodic forcing or a claim that the conjecture has been resolved. Program visibility does not activate a volunteer team or change the existing public pilot.

[Research target catalogue](LEADERBOARD.md) · [Logical baselines](LOGIC_AND_BASELINES.md) · [Evidence and source locators](EVIDENCE.md) · [Program coordination proposal #115](https://github.com/bruscaj/open-collatz/issues/115)

## Question and definitions

Use the shortcut map T(n)=n/2 for even n and T(n)=(3n+1)/2 for odd n, on positive integers. Two numbers are in the same full component if their forward iterates meet, allowing unequal clocks. Each component has a least positive integer, its full minimum. A component is cyclic if it contains a periodic orbit, and divergent otherwise (its forward rays tend to infinity). Exclude the known component containing 1 when counting cyclic components.

Let C and D be the numbers (possibly infinite) of nontrivial cyclic and divergent full components. The immediate structural target, called K02 or C15 in the source research, is **not (C is infinite and D is infinite)**. This is strictly weaker as a target than proving C=D=0; even finite C and D would not settle the conjecture. Neither K02 nor an improved unrestricted component-count bound is established by this package.

When there are infinitely many exceptional components, list their minima in increasing order and record their types as a binary C/D word. This word is not the parity history of a Collatz trajectory. Inside a divergent component one may instead study synchronous phases (equal-clock merger classes), and the binary word of successive minimum-amplitude phases. Those are two different mathematical objects.

## First reviewable package

| Local research ID | Result or task | Evidence and scope |
| --- | --- | --- |
| CCA-baseline | Every exceptional full minimum is 3 or 7 modulo 12; the resulting gap is at least four | Elementary written proof; not a claim of novelty |
| CCA06 | Finite eventual forbidden-word portfolios have an exact strongly connected component criterion; four minimal sufficient mixed-triple pairs | Written proof and exact finite control; abstract words only |
| CCA21/29 | A hypothetical divergent component has a proper minimum-amplitude phase line; its virtual word never contains 0000 | Reconstructed written argument; exact local arithmetic controls only; independent review and Lean pending |
| CCA29-pair | Every run of two or three virtual even steps before an odd step supplies a gap-one, three-clock equal-amplitude merger | Reconstructed written argument; not a component-count theorem |

Read the [self-contained arguments](proofs.md) and [verification record](verification.md). These local source IDs are research-draft labels, not accepted entries in the canonical claim registry.

## Research portfolio

These axes deliberately separate arithmetic restrictions from logical receivers. A meaningful new theorem need not improve a counting exponent, but its actual scope and relevance to component configurations should be explicit.

| Axis | Useful next target | Remaining obstruction |
| --- | --- | --- |
| Representative counts | Strictly improve a same-scope established bound; then subpower or logarithmic counts | A restricted population or finite launch count is not the full component count |
| Gaps and local clusters | Exclude a genuine recurring fixed-distance pair or mixed local motif | Sparsity alone does not make every gap grow |
| Cross-type separation | Control cyclic/divergent pairs in sliding relative-height windows | Need actual cross-component arithmetic, not disjointness alone |
| Ordered types and frequencies | Prove an eventual exclusion of a mixed triple, or an independent run-frequency constraint | A symbolic implication does not prove that a Collatz type word obeys it |
| Basin density and scale recurrence | Relate full minima, true phases, and accessible physical vertices | Basin mass is not forward-phase coverage |
| Virtual dynamics | Extend the 0000 exclusion; identify selected collision sources with a controlled rank or clock | A virtual word is not necessarily realized by a physical ray |
| Witness/connector capacity | Produce and count compulsory actual cross-type witnesses with matching normalization | Existing scoped supply and capacity estimates do not yet compose |
| Cardinality | Exclude simultaneous infinity, then pursue finiteness or stronger targets | No unconditional K02 theorem |

## First contributor tasks

Begin wherever the mathematics is interesting. The proposed bounded shared trial in [#115](https://github.com/bruscaj/open-collatz/issues/115) starts with DY08 (review CCA21/29's universal no-0000 restriction for the virtual minimum-amplitude word). An [AI-assisted review checkpoint](https://github.com/bruscaj/open-collatz/issues/115#issuecomment-7494700517) records a rederivation and exact bounded-word residue control; independent human review and Lean formalization remain pending. The next useful output is an independent, source-pinned proof review or a precise gap/correction, not another finite test presented as a universal theorem.

Other candidate investigations are GP04/MX03 (an actual fixed-distance restriction on full-component minima), OS03 (an arithmetic exclusion for the ordered C/D type word), and CP03/CP04 (matching selected distinct-label witness supply and capacity). These are distinct targets, not automatic consequences of the virtual-word restriction. No coordinator or review capacity is asserted; the [program proposal process](../../../community/propose-program.md) governs any coordinated trial.

The existing tasks remain available independently:

1. Review the amplitude construction and inverse dominance, especially the uniform phase-packing estimate and the quantifiers in the virtual exclusion.
2. Reimplement the short inverse-route calculation and test the forbidden-word graph independently. Finite tests cannot establish the all-depth theorem.
3. Seek an arithmetic condition forcing one of the mixed-triple exclusions for the actual ordered component word. Alternatively show a scoped countermodel to a proposed sufficient condition.
4. Find a true selected collision population upper bound at the same rank and normalization as a compulsory witness lower bound. Do not count arbitrary finite candidates as distinct components.

## Provenance and limits

This is an editorial reconstruction of the December 6, 2026 internal ordinary-Collatz research, particularly the component-configuration coordination and component-count work. Source revision identifiers for maintainer traceability: bb56fa8e3ab08f53213f6a5a2214703680668f43 (CCA06, CCA21, CCA29); 34d33687a28ef08d01733a3d9f05a48944043786 (parallel component-count direction). Earlier phase-packing and correction work (BA226/CC61/MP3) and parallel connector and inverse-gain lanes (CE111–114, IG109–112) are credited in the source research. No claim of independent priority is made. ChatGPT assisted in the source research, reconstruction, and checker; human authorship/byline and independent review have not been adjudicated. The public arguments below stand on their own without private links.

The wider literature and independent research remain essential: see the [public literature library](../../../library/literature/README.md) and [research priorities](../../../docs/research-priorities.md). This direction complements, rather than replaces, independent mathematical work or the existing forced-map program.

## Full target catalogue (second migration)

The December 6 v1.10 registry now preserves all 139 target families across 12 axes and their exact pinned evidence/status rows (v1.9 archived provenance and five v1.10 updates). Read the [target catalogue](LEADERBOARD.md), [logic and baseline arguments](LOGIC_AND_BASELINES.md), [implication and limit audit](CCA07_COVERAGE_IMPLICATIONS_AND_LIMITS.md), [evidence register](EVIDENCE.md), [target index](TARGET_INDEX.json) and [coverage matrix](COVERAGE_MATRIX.json). These are research-navigation and dependency resources, not 139 completed theorems. Statuses are historical and not independently revalidated. Source references that remain unavailable publicly are explicitly marked or recorded as provenance locators, not represented as accepted proofs. Related connector proofs CE96–127 are in [Open Collatz PR #110](https://github.com/bruscaj/open-collatz/pull/110).

Next migration candidates: later inverse-gain, proof-strategy and component-count source notes and exact checkers, critical resolvent and inverse-gain estimates, mixed-adic corridors and selected-witness capacity, and restricted cycle/profile counts. Keep mathematical scope and exact source pins. Do not equate source-level evidence with independently checked or formalized mathematics.

## Early proof packages (CCA01–12)

The following source notes are now included as review drafts, alongside the original public reconstruction and CCA07 audit. Their source claims and external dependencies remain subject to mathematical review.

| Package | Scope |
| --- | --- |
| [CCA01–05: structural bridges and limits](CCA01_CCA05_STRUCTURAL_BRIDGES_AND_LIMITS.md) | Uniform sparsity consequences, transformed-scale switches, arbitrary-word numerical countermodels, one-run inverse screens and uniform seed recurrence. |
| [CCA06: forbidden-language endpoint](CCA06_FORBIDDEN_LANGUAGE_ENDPOINT.md) | Complete finite-SCC criterion; corroborates the earlier public reconstruction. |
| [CCA08–11: paired inverse protection](CCA08_CCA11_PAIRED_INVERSE_PROTECTION.md) | Gap-four CRT families, matched+extra inverse guards, all-arrival protection of an exposed finite prefix and a credited known merger cylinder. Not a proof of distinct full components. |
| [CCA12: frequency polytope and compactness](CCA12_FREQUENCY_POLYTOPE_AND_COMPACTNESS.md) | Exact local-frequency and eventual-ban logical endpoints; abstract words, not actual component types. OCM32 is credited, with its full source proof still pending migration. |

Run `node verify_cca08_10.js`, `node verify_cca12_frequency.js` and `node verify_catalogue.js`. The first two are original exact finite checkers; the last validates research navigation and target consistency. None is a formal proof of the all-scale claims. The CCA01–05 finite diagnostics are recorded as historical evidence; there was no separate original checker file in the pinned source.


## Phase density, accessible-phase witnesses, and collision obligations (CCA13–20)

The next two source notes are included as review drafts.

| Package | Scope and dependency boundary |
| --- | --- |
| [CCA13–16: phase density and accessibility](CCA13_CCA16_PHASE_DENSITY_AND_ACCESSIBILITY.md) | Logarithmic forward-phase escape (using published Tao); conditional joint phase-distribution and fixed-quotient bounds; the density-to-future-phase-supply obstruction. |
| [CCA17–20: calibrated phase witnesses and collisions](CCA17_CCA20_CALIBRATED_PHASE_WITNESSES_AND_COLLISIONS.md) | Calibrate phase caps to their assumed packing bounds; construct actual inverse-clock witnesses and fixed-quotient recurrence; obtain conditional minimum-sheet collision obligations under cyclic shadowing. |

Run `node verify_cca13_16.js` and `node verify_cca17_20.js`. Their finite checks cover the known ordinary cycle and finite inverse trees, plus clearly marked auxiliary models and rational-approximation clocks. They do not exhibit an exceptional ordinary component, establish an external analytic premise, or verify the all-scale conclusions. CCA16's older cap is recalibrated in CCA17 under the stronger reported compression assumptions. The periodic-110 scalar model of CCA20 is only a relaxed obstruction; actual eventual virtual 110 is excluded by later source results (CCA25/CE112/IG109). Keep the density, true-phase accessibility and counted-collision populations separate.


## Virtual correction, forward-grade rigidity and universal grammar (CCA21–32)

| Package | Scope and dependency boundary |
| --- | --- |
| [CCA21–24: virtual correction and digit rigidity](CCA21_CCA24_VIRTUAL_CORRECTION_AND_DIGIT_RIGIDITY.md) | Elementary phase-packing and amplitude foundation, correction majorant, restricted physical realization, conditional rational-digit and mixed-cycle charges. The specific eventual virtual-110 supplier is vacuous under the later CCA25 result. |
| [CCA25–28: forward-grade and virtual-word rigidity](CCA25_CCA28_FORWARD_GRADE_AND_VIRTUAL_WORD_RIGIDITY.md) | Actual isolated-zero tail realization with at least two intervening odds; restricted onset/full-minimum counting; multi-zero high-run digit reduction and uniform descriptor envelope. CE112/IG109 independently overlap; the large-zero-budget relaxation is superseded at actual-sheet scope by CCA29–32. |
| [CCA29–32: universal virtual grammar and collision age](CCA29_CCA32_UNIVERSAL_VIRTUAL_GRAMMAR_AND_COLLISION_AGE.md) | Universal no-0000 and adjacent counted-pair results, uniform backward grade and young-birth bounds, high-run two-zero threshold, restricted three-zero arithmetic and nested subpower envelope. CCA29 overlaps the earlier public reconstruction. The inherited 25/10 pruned inverse certificate is rechecked, not new. CE117 closes the earlier actual high-run three-zero ambiguity at its stated scope. |

Run `node verify_cca21_24.js`, `node verify_cca25_28.js` and `node verify_cca29_32.js`. All original checkers remain byte-identical to the pinned source. Finite inverse trees, formal profiles, finite positive lifts and residue tests are not observed exceptional components or independent all-time proofs. Virtual-word constraints are not restrictions on the ordered full-component C/D word. The exact no-four-zero result does not establish convergence or K02. See [connector-geometry draft #110](https://github.com/bruscaj/open-collatz/pull/110) for independent companion arguments and stronger overlapping thresholds.


## Reciprocal occupation, strand lifetimes and collision flux (CCA33–40)

| Package | Scope and dependency boundary |
| --- | --- |
| [CCA33–36: short-run realization and reciprocal occupation](CCA33_CCA36_RECIPROCAL_OCCUPATION_AND_SHORT_RUNS.md) | Bounded-W isolated-zero realization, actual occupation and fast-sector bounds, compulsory return-versus-phase supply and the floor-safe transfer of a published inverse certificate. CE122–127 overlaps; the published 14/29 certificate is an input, not a new computation. |
| [CCA37–40: mixed-adic strand lifetimes and collision flux](CCA37_CCA40_MIXED_ADIC_STRAND_LIFETIMES_AND_COLLISION_FLUX.md) | Future-floor-conditioned CRT count, uniform short entire-strand bounds, subpower-cap return/exit witnesses including CCA39b, and exact local double-zero flux with finite-sieve obstruction. Incoming birth/exit ages do not bound outgoing merger clocks. |

Run `node verify_cca33_36.js` and `node verify_cca37_40.js`. These verify exact finite offsets, formal profiles, scalar identities, CRT arithmetic and finite counted pairs, not actual exceptional components or all-depth minimum-sheet membership. The complete pinned CCA01–40 sequence is now represented by public review notes and scoped evidence. CCA41–44 is transferred separately below, together with the five evidence-row updates to catalogue v1.10. No new theorem-status promotion.


## Critical entropy and outgoing merger clocks (CCA41–44)

[CCA41–44: critical-entropy paired affinity and outgoing clocks](CCA41_CCA44_CRITICAL_ENTROPY_PAIRED_AFFINITY_AND_OUTGOING_CLOCKS.md) derives a two-arm biased-affinity estimate, a finite integer terminal-count transfer, and a restricted actual whole-minimum-sheet outgoing merger bound. At comparable or polylogarithmic rank caps, outside arbitrary log-power exceptions relative to the elementary packing envelope, outgoing counted mergers have clock O((loglog M)^3). This is not an all-label theorem, a bound on the remaining short-merger bank, or a result at CCA39b's larger subpower cap. The biased translated-measure common part is exactly the balanced-fused cylinders, not ordinary integer density. The finite checker validates algebra with rational weights, not the irrational critical entropy asymptotic estimate. Run `node verify_cca41_44.js` from this directory.

Source catalogue v1.10 (revision `26ffcdf2f555db299b0e0e667603a9ea86cffd7a`) updates evidence for MX12, SC10, DY11, CP03 and CP04; all 139 stable target IDs and qualitative dispositions are unchanged. The CCA01–44 source sequence is now represented by public review notes and scoped evidence. No K02 or accepted-claim promotion.
