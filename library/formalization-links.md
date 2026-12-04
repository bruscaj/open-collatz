# Mathematical results and formalization links

**Reference-link intake, not a new claim registry or verification gate for mathematical truth.** The [claim catalogue](../claims.json) owns local claim scope and evidence status; external mathematics remains cited at its original source. The [Lean inventories](../lean/README.md) and pinned receipts own evidence of historical checks. Record a proposed relationship in the issue or existing result page; it does not replace those records. No fresh proof build, authorship adjudication, independent review or external execution is performed by the examples below.

## Contribution routes

Use the [formalized-result form](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml) for new formal mathematics or a new formalization of known mathematics. Use the [formalization-link form](https://github.com/bruscaj/open-collatz/issues/new?template=formalization-link.yml) to cite a public formalization someone already wrote. Linking a possible correspondence is valuable even without a new proof, build, or complete assessment. Cite the original theorem and existing proof separately. The submitter's mapping credit is neither mathematical nor formalization authorship. See the [authorship policy](../community/reuse-and-credit.md#authorship-and-contribution-credit) and [attribution record](../community/attribution-record.md).

## Three related objects

| Object | Identity and content |
| --- | --- |
| Mathematical result reference | Existing REL ID or locally scoped external reference; pinned manuscript/publication locator, original ordered byline and citation. |
| Formal artifact reference | Locally scoped ID; exact repository, full commit, path and named declaration; toolchain, credit, licence and existing proof-evidence reference. |
| Correspondence link | Pair of result and artifact references; coverage, exact scope, limits, assessment source, mapper credit and AI disclosure. |

A result can link to many artifacts and an artifact can link to many results. Use existing claim IDs where applicable and pinned external citations otherwise; do not create global theorem identifiers. A revised source requires a new pinned reference and re-assessment; never assume equivalence across revisions. Deduplicate only exact pinned declaration references, not similar theorem names or statements. External IDs describe references, not automatic claim registration. Do not duplicate the claim catalogue or copy entire external projects.

Credit is structured independently on results, artifacts and links. A documented byline requires a public source or agreed public confirmation. Project-level-only credit explicitly does not identify individual authors; unrecorded credit is stated explicitly without an invented basis. Original result bylines must be documented for new curated records; a public reference with incomplete formalizer credit can remain a transparent source-linked reference. Preserve the source's terms and correct credit when evidence becomes available.

## Coverage and independent evidence axes

| Coverage | Meaning |
| --- | --- |
| equivalent | Same mathematical target, with exact models, hypotheses and conclusions matched. |
| stronger | Formal statement implies the mathematical target, with any translation or implication identified. |
| partial | A specified component or direction, not the entire target. |
| supporting | A useful lemma for a proof, not the full result. |
| related | Connection without an asserted implication. |
| unassessed | Correspondence not checked. |

These are directional relationships, not levels of trust. A formal statement with holes can correspond exactly without proving anything. Keep artifact proof status (reference-only, open-statement, historical-inventory, reproduced), correspondence assessment (unassessed, source-inspected, review-recorded) and independent human review separate. A review-recorded reference needs an actual scoped report; it does not automatically establish independent human review. Never derive theorem acceptance, claim closure or task completion from a relationship alone. A fresh build needs the corresponding verification process, not merely a metadata field.

## Initial source-inspected examples

| Result | Artifact | Coverage and scope |
| --- | --- | --- |
| [REL-03](results/REL-03.md) | [signed_parity_lift](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inverse/Collatz/Admissibility.lean) | Supporting: positive odd dyadic lift multiplier, not the full residue bijection or exact power of three. |
| [REL-21](results/REL-21.md) | [global_capture_iff_final_obligation](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) | Partial relative to the physical-language manuscript theorem; exact normalized equivalence with the remaining obligation. |
| REL-21 | [global_safe_physical_capture_of_final_obligation](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) | Partial: conditional physical transfer; not unconditional capture or the converse on its own. |

The pinned manuscript identifies the collective original byline. Individual formalization authors were not established from the inspected source and inventory, so they are left unrecorded rather than inferred. Historical receipts at the exact source revision record the named declarations and axioms. No new mathematical result or fresh proof check is claimed.

## Independent classical cycle references

The [cycle formalization review guide](literature/cycle-formalization-review.md) identifies five existing source-linked packages, exact artifact revisions, their reported scopes and correction history. They are reference leads, not accepted statement mappings or new local formal coverage. Review the source's named hypotheses and any errata before linking individual declarations. No code import is needed.

## Record a proposed link

Use the existing result page or linked issue. Record the original mathematical byline and exact source; the formal artifact's repository, full revision, path, declaration and documented credit; proposed relationship and precise limits; any existing evidence with its source revision; who assessed the relationship and what they checked, including AI use. Distinguish a citation-only reference from a fresh build, statement correspondence review and independent human review. See the [attribution record](../community/attribution-record.md) and [review guide](../community/review.md). No automatic coverage, task allocation, external execution or proof-acceptance system is required for this intake.
