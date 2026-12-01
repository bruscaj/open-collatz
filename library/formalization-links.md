# Mathematical results and formalization links

**Pilot metadata, not a new claim registry or verification gate for mathematical truth.** The [claim catalogue](../claims.json) owns local claim scope and evidence status; external mathematics remains cited at its original source. The [Lean inventories](../lean/README.md) and pinned receipts own evidence of historical checks. The [link fixture](formalization-links.json) models relationships without replacing those records. No fresh proof build, authorship adjudication, independent review or external execution is performed by this pilot.

## Contribution routes

Use the [formalized-result form](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml) for new formal mathematics or a new formalization of known mathematics. Use the [formalization-link form](https://github.com/bruscaj/open-collatz/issues/new?template=formalization-link.yml) to cite a public formalization someone already wrote. Linking a possible correspondence is valuable even without a new proof, build, or complete assessment. Cite the original theorem and existing proof separately. The submitter's mapping credit is neither mathematical nor formalization authorship. See the [authorship policy](../community/reuse-and-credit.md#authorship-and-contribution-credit) and [attribution record](../community/attribution-record.md).

## Three related objects

| Object | Identity and content |
| --- | --- |
| Mathematical result reference | Existing REL ID or locally scoped external reference; pinned manuscript/publication locator, original ordered byline and citation. |
| Formal artifact reference | Locally scoped ID; exact repository, full commit, path and named declaration; toolchain, credit, licence and existing proof-evidence reference. |
| Correspondence link | Pair of result and artifact references; coverage, exact scope, limits, assessment source, mapper credit and AI disclosure. |

A result can link to many artifacts and an artifact can link to many results. IDs are local to this versioned file, not global theorem identifiers. A revised source requires a new pinned reference and re-assessment; never assume equivalence across revisions. Deduplicate only exact pinned declaration references, not similar theorem names or statements. External IDs describe references, not automatic claim registration. The fixture is small; partition by program or external reference only after assessing actual needs. Do not duplicate the claim catalogue or copy entire external projects.

Credit is structured independently on results, artifacts and links. A documented byline requires a public source or agreed public confirmation. Project-level-only credit explicitly does not identify individual authors; unrecorded credit uses an empty names list and no invented basis. Original result bylines must be documented for new curated records; a public reference with incomplete formalizer credit can remain a transparent source-linked reference. Preserve the source's terms and correct credit when evidence becomes available.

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

## Validate and reuse

Run the dependency-free metadata checks from the repository root:

```sh
python3 scripts/test_formalization_links.py
python3 scripts/formalization_links.py library/formalization-links.json --claims claims.json
```

The validator checks closed field sets, IDs, lexical source pins, credit provenance shape, duplicate relationships, coverage/assessment consistency and presence of receipt and axioms for claimed historical or reproduced proofs. It rejects sorryAx in those proof statuses. It does not fetch sources, establish authorship, authenticate receipts, check an axiom allowlist, elaborate Lean, prove an implication or authorize publication. The CLI prints metadata status only. The existing release verifier runs these checks without changing mathematical evidence requirements.

For the [research-state pilot #85](https://github.com/bruscaj/open-collatz/pull/85), consume the result and artifact references as distinct typed objects and correspondence links as non-closure edges. Do not overload the existing single optional formal_source field or translate supporting/partial/unassessed links into source-mapped proof reductions. Keep this initial schema read-only and versioned; reconcile cross-campaign identity and source supersession before enabling external imports. Choir/OPN exporters and the website should preserve both credit records and the scope/assessment axes. Their production integration is deferred, not implemented in this PR.

## Read-only discovery projection

Generate a portable view with [formalization_frontier.py](../scripts/formalization_frontier.py):

```sh
python3 scripts/formalization_frontier.py library/formalization-links.json --claims claims.json
```

The output preserves every result, original citation and ordered byline, pinned artifact, separate proof credit, coverage, assessment, limits, mapper credit and AI disclosure. Suggestions are per relationship: assess correspondence, inspect relevance, inspect an open statement, inspect existing evidence, inspect a documented limit or review exact scope. A result with no indexed artifact suggests searching for existing references, not asserting that no formalization exists. Even a fully matching historical proof is not automatically a new proof run or a claim acceptance. Canonical JSON input hashes distinguish previews; they are not proof receipts.

After combining the research-state pilot (#85) with this draft, the same tool can explicitly associate a campaign obligation with a related result:

```sh
python3 scripts/formalization_frontier.py library/formalization-links.json --claims claims.json \
  --campaign research/state/pilots/rel03.json --bind REL-03=formalize-prefix
```

The optional adapter imports the existing campaign validator, requires an explicit result/obligation binding and a matching canonical claim reference in the obligation or its statement evidence, rejects withdrawn obligations and preserves the exact proposed statement and acceptance criterion. It hashes the loaded campaign, does not change the campaign, and does not infer theorem identity, readiness, priority, reservations or closure. Without #85 installed, campaign mode fails explicitly. The branch-independent unit tests exercise the projection and the validated-campaign interface with a synthetic validator. A joint-checkout test against the actual #85 validator remains required before treating the combined integration as verified. No live queue is activated.

The website companion #84 can display the existing pilot references and scope limits without JavaScript. Publication waits until the source forms and records are merged. A displayed candidate is not a ready task; contributors check live issues, existing declarations and overlap.

### Catalogue-wide discovery and publication

The same projection now adds a compact `claim_frontier` covering every ID in the input canonical claim catalogue, in catalogue order. Each row has one navigation category: linked (structured correspondence links exist), named-only (named Lean declarations in the claim entry but no structured correspondence links), or record-only (neither kind of index entry). Counts are metadata counts, not numbers of theorems, proof coverage scores, novelty claims or task priorities. A record-only item can describe extensive historical checked mathematics or an aggregate research register. Always read the exact recorded coverage, evidence status and limitations from the same canonical claim revision; do not parse prose into a proof verdict. External references remain separate in the structured result rows. A result reference without a link does not count as a linked result.

At the inspected input revision: 55 canonical records, 2 linked, 13 named-only, 40 record-only, and 166 declaration-name occurrences (not deduplicated theorems). These are generated metadata counts, not durable constants. All rows are explicitly nonclaimable. The existing website snapshot publisher reads the claim catalogue and formalization-link data at one immutable commit and validates the projection before replacing its saved snapshot. The claim registry is not copied into a second source of truth. The publisher retains its existing optimistic blob-SHA write and permission boundaries; invalid or unavailable inputs leave the previous snapshot untouched. No snapshot is published from this draft. The companion site uses the derived view, with source version and the existing static examples as fallback. Current overlap/readiness still requires the research-state and coordination process.

### Shared references and conditional research impact

The discovery projection now exposes `reference_reuse`, with two deliberately separate axes: repeated declaration names from canonical records, and multiple result links to the very same repository/commit/path/declaration artifact. Names alone do not establish source identity; shared pinned artifacts establish co-reference, not logical dependency or statement equivalence. A new fixture maps the existing O3′ headline and optimization companion to the same `ExternalO3OptimizationChallenge.computableDyadicApproximation` declaration at b5dcda3404b14b43e1985c2e31219ce811e46881. Its source digest matches the historical package receipt, and the frozen target register names it. Each link is partial relative to its broader result. Both cite the published collective package byline and original Polson–Sokolov problem; individual formalization credit is not inferred. The artifact is recorded as reference-only with a linked historical package receipt, not an independently extracted theorem-level axiom audit or fresh replay. The fixture now contains four result references, four artifacts and five correspondence links. The earlier two-result site preview remains a versioned historical subset. Canonical IDs such as REL-O3-H1, REL-EXT-O3PRIME, DRAFT-* and UPDATE-* may now be structured references when they occur in the supplied registry; this does not confer proof status or automatic registration.

After integrating the research-state pilot (#85), run:

```sh
python3 scripts/dependency_discovery.py research/state/pilots/rel21.json --claims claims.json
```

The optional tool first calls the existing campaign validator, then forward-chains only explicit source-mapped reductions under an initially empty or user-supplied hypothetical set of statements (`--assume STATEMENT`). A route requires every premise; alternative routes can derive the same conclusion. For each distinct nonwithdrawn research/formalization obligation statement, it reports the additional statements and roots that would become conditionally reachable if the statement were supplied, plus activated routes and deterministic witnesses. Directly assumed roots are separate from derived roots. Candidate and rejected reductions never participate. Review and replay tasks do not become hypothetical proof facts. There is no estimate of difficulty, probability, proof acceptance, ranking or task readiness. The script is a small-graph scenario analyzer, not a mathematical oracle. The tests cover multiple premises, alternatives, shared prerequisites, excluded routes, duplicate assumptions, and same-name artifacts at different revisions. Full combined integration and real allocation remain gated.

### Resource-aware planning

See the [allocation pilot](../community/allocation.md) for exact bounded portfolio optimization over the same source-mapped closure rules. It compares explicitly supplied hypothetical costs and root weights without treating unpriced tasks as free or candidate routes as established. A new combined-interface regression uses the actual pinned REL-03 and REL-21 campaigns; after #85 is integrated, it uses the current local validator and fixtures. This does not change the standalone discovery data format or published task authority.

### Integrated source candidate

The consolidated draft #87 includes #85 and #86. The local model and both real campaign fixtures are installed in this candidate; the combined-interface test is now required rather than optional. Earlier notes about separate drafts and a transitional sparse checkout describe the historical development sequence. The proof registry, original source pins and approval boundaries are unchanged. Full release and native external gate verification remain separate from these metadata checks.
