# Research review index — integrated public packages

**Editorial integration only; not an accepted-theorem registry.** This page connects review packages across the existing research, library and certificate structure. The original [open questions](../docs/open-questions.md), [claims catalogue](../claims.json), [program index](programs/README.md), [investigation index](investigations/README.md) and [literature library](../library/literature/README.md) retain their roles. Mathematical evidence, contributor credit and independent review remain result-specific. The source integration (#112), additive follow-up (#114) and navigation (#117) are merged on main; the source-pinned website catalogue (#116) is published. Inclusion is not evidence of an accepted theorem, active staffing, independent human review, authorship or license clearance. The [project maintenance ledger](../docs/project-admin-progress.md) records operational priorities separately.

## Integrated source packages

All source heads are immutable public PR revisions. The stacked first three PRs are integrated through the head of #94. Their original review discussions remain available; changes after the pinned heads require a fresh comparison.

| Research area | Entry point | Original PR | Exact source head |
| --- | --- | --- | --- |
| First descent, inverse words, finite unions | [First descent](../certificates/research_migration/classical_first_descent/README.md), [inverse words](../certificates/research_migration/inverse_word_algebra/README.md), [finite union](../certificates/research_migration/finite_union_mortality/README.md) | [#91](https://github.com/bruscaj/open-collatz/pull/91) | `fe8c85ce7dc2c5af2c25997c3aab40c069f8aa9f` |
| Inverse fibers, affine ranks, potential limits | [Inverse fibers](../certificates/research_migration/inverse_fiber_theory/README.md), [rank criterion](../certificates/research_migration/affine_rank_criterion/README.md), [potential ceiling](../certificates/research_migration/robust_inverse_potential_ceiling/README.md) | [#92](https://github.com/bruscaj/open-collatz/pull/92) | `331079f80c77fa4578b3b1aa96e03131785862ee` |
| Whole-ray mergers and low-bit prediction | [Compiler](../certificates/research_migration/whole_ray_partner_compiler/README.md), [prediction](../certificates/research_migration/low_bit_basin_prediction/README.md) | [#94](https://github.com/bruscaj/open-collatz/pull/94) | `8cbf0b0b3c87203c2c85dced596f8b77fc1625e5` |
| Classical inverse growth | [KL spectrum and limiting rate](investigations/classical-kl-spectrum.md) | [#97](https://github.com/bruscaj/open-collatz/pull/97) | `ef706cdfc4a748201f6f465dcc65d897bd7d71cf` |
| Independent frontier | [First-level mixing](investigations/classical-first-level-mixing.md) | [#103](https://github.com/bruscaj/open-collatz/pull/103) | `accada7170c768daa63cd935d2b9d3823a436c4c` |
| Geometric observation | [Logarithmic chords](investigations/logarithmic-chords/README.md) | [#104](https://github.com/bruscaj/open-collatz/pull/104) | `b6b21ca20ed6709d866341aaaf44865ce4ea0b18` |
| Invariant-label repairs | [Three-level reduction](investigations/shifted-component-repair/README.md) | [#105](https://github.com/bruscaj/open-collatz/pull/105) | `f820247d81596a70536e2d7dcfe889d39b257f60` |
| Restricted repair-bank obstruction | [Mixed-residue no-go](investigations/finite-repair-bank-obstruction/README.md) | [#106](https://github.com/bruscaj/open-collatz/pull/106) | `9129f1d491b76f091adca17f05bbc05f7cda839a` |
| Ordinary component configurations | [CCA01–44, 139 targets](programs/ordinary-components/README.md) | [#109](https://github.com/bruscaj/open-collatz/pull/109) | `bce6e91ee8d6404855b494ae94f680fd5d949f5f` |
| Controlled inverse capacity | [CE96–127, plus CE128–133 dependency supplement](investigations/controlled-inverse-capacity/README.md) | [#110](https://github.com/bruscaj/open-collatz/pull/110) | `02e915b70817607d53925882bc656dbe8bd4f357` |
| Inverse-gain selection and common terminals | [IG104–112, IG117–137](investigations/inverse-gain-collision-banks/README.md) | [#111](https://github.com/bruscaj/open-collatz/pull/111) | `91451102234c62409d979cb5900a38ca873b223f` |

## Shared terminology and overlap crosswalk

Use each proof's local hypotheses and notation; this crosswalk is not a license to replace a selector or clock.

| Shared concept or result | Starting point | Related scope / distinct proof |
| --- | --- | --- |
| Ordinary shortcut map, full component versus synchronous phase | [CCA programme and definitions](programs/ordinary-components/README.md) | A full component permits unequal arrival clocks; synchronous phase uses equal-clock coalescence. A counted merger additionally requires matched odd counts at a common clock. |
| Corrected amplitude, true phase minimum, grade and minimum sheet | [CCA21–24](programs/ordinary-components/CCA21_CCA24_VIRTUAL_CORRECTION_AND_DIGIT_RIGIDITY.md) | CE111–114, IG104 and IG117 rederive or consume the foundation; future correction is defined for divergent components, not cyclic cores. |
| Separated-zero realization and eventual 110 exclusion | [CCA25–28](programs/ordinary-components/CCA25_CCA28_FORWARD_GRADE_AND_VIRTUAL_WORD_RIGIDITY.md) | Independent CE112 and IG109 arguments; [IG110–111](investigations/inverse-gain-collision-banks/separated-zero-realization.md) add exact sheet populations and finite guarded reserve. Credit distinct proof developments, do not count the exclusion three times. |
| Universal no-0000 and adjacent counted collisions | [CCA29–32](programs/ordinary-components/CCA29_CCA32_UNIVERSAL_VIRTUAL_GRAMMAR_AND_COLLISION_AGE.md) | CE signed-carry refinements; IG104 no100 on a retained physical strand is a different statement. |
| Calibrated phase cap and reciprocal occupation | [CCA17–20](programs/ordinary-components/CCA17_CCA20_CALIBRATED_PHASE_WITNESSES_AND_COLLISIONS.md), [CCA33–36](programs/ordinary-components/CCA33_CCA36_RECIPROCAL_OCCUPATION_AND_SHORT_RUNS.md) | CE105 independent cap correction, CE122–127 occupation/moment estimates, IG106 and IG118 selected-label consumers. Actual true-phase supply is not reduced cyclic residue coverage. |
| Incoming strand lifetime versus outgoing merger clock | [CCA37–40](programs/ordinary-components/CCA37_CCA40_MIXED_ADIC_STRAND_LIFETIMES_AND_COLLISION_FLUX.md), [CCA41–44](programs/ordinary-components/CCA41_CCA44_CRITICAL_ENTROPY_PAIRED_AFFINITY_AND_OUTGOING_CLOCKS.md) | IG132–135 extends the biased affine affinity to matched grade histories, conditional common-terminal reconstruction. Short-bank and large-cap complements remain open. |
| Finite certificates versus global optimality | [IG132–137](investigations/inverse-gain-collision-banks/matched-affinity-and-common-terminal.md) | CCA40/CE109 finite controls do not imply all-depth sheet membership; IG136 preserves that negative endpoint even with a common target. |

For target-level scope and dependencies, use [the CCA evidence register](programs/ordinary-components/EVIDENCE.md), [CE verification](investigations/controlled-inverse-capacity/verification.md) and [IG verification](investigations/inverse-gain-collision-banks/verification.md). Shared results retain source-specific proofs and credit; this is a navigation crosswalk, not an extra claim registry.

## Reproduce and review

Run from the repository root:

```sh
python3 scripts/verify_research_drafts.py
python3 scripts/scoped_ci.py docs
python3 scripts/verify.py --mode all --report /tmp/open-collatz-release.json
```

The integrated runner preserves the original #91–94 and #103 checks, and adds explicit replay of the separately migrated executable inquiry/checker packages. Inline historical KL code in #97 has not been promoted into an executable release check. Missing historical source checkers are recorded, not silently replaced by a weaker check. Finite tests and release CI are not mathematical proof review.

Before merging or curating a result, record exact source/base, required workflow success on the integrated candidate, resolved review threads, scope review, [attribution/reuse record](../community/attribution-record.md), and remaining proof gaps. Result-specific bylines and independent human review remain pending unless documented separately. The [CE128–133 source note](investigations/controlled-inverse-capacity/protected-record-bridges.md), added from source revision `73dd8ff203d9a0a58db00d0656223b8d7ed488b5`, now supplies the inherited floor-sensitive dependency of IG127–137. Original ME1/JV1 and other inherited dependencies retain their scopes; independent review remains outstanding. IG01–14 and IG113–116 source recovery is incomplete. No open target is promoted. Website publication must follow the reviewed source snapshot, not the draft heads.

The merged integration preserves the original source histories rather than overwriting parallel drafts. Exact source heads above remain historical review pins. New additions and missing dependencies require separately scoped source review and verification. Broad migration is deferred during public-project stabilization; this index remains the source-specific crosswalk, not a migration quota or task queue.


## Follow-up review (stacked on the integrated candidate)

Historical review scope: this additive follow-up is now merged; retain the original heading for stable links.

[IG138–149: pruned isolation, signed-shadow limits and dual-deficit switches](investigations/inverse-gain-collision-banks/README.md#pruned-unit-isolation-signed-shadow-limits-and-dual-deficit-switches-ig138149) is a distinct additive migration, source revision `176f57b4a6ad57bb7283e56ad6f3afde85b3ad5b`. It depends on the IG134–135 and CE128–133 entries above and does not change the eleven original source pins. IG144 refines IG139, IG145 shares IG140, and CE142/144/CCA45–46 remain externally inherited, not newly verified. Two additional exact checker replays are registered. The additive follow-up is merged via #114. Review the newer CCA/CE/CSP source dependencies, confirm attribution/reuse, and pin any new replay or independent review to the exact inspected revision. No new claim registry or theorem promotion.
