# Verification and review status

Run from repository root:

```sh
node research/programs/ordinary-components/verify.js
```

The checker body was executed in a JavaScript runtime during migration, with exact BigInt arithmetic for inverse routes and collisions; the finite graph checks use Boolean reachability. Observed output:

```json
{
  "forbidden_subsets": 64,
  "decisive_subsets": 39,
  "minimal_portfolios": [
    "CCD,DCD",
    "CDC,CDD",
    "CDC,DDC",
    "DCC,DCD"
  ],
  "odd_multiple_of_three_roots": 1001,
  "short_inverse_path_checks": 10010,
  "adjacent_collision_checks": 1001
}
```

This covers all 64 subsets of the six mixed triples, all legal inverse paths through four steps for the sampled roots q arising from positive odd multiples of three y=3,9,...,6003, and the prescribed five-step inverse routes and three-step adjacent collisions. It is not an exhaustive check of all roots, all phases, or all divergent components. The universal assertions depend on the written arguments, not on extrapolation. The repository Node command, full release gate, independent human review, Lean formalization, and independent priority audit are pending. No positive nontrivial cycle or divergent component is observed.

The first integration is intentionally a review-only public draft. It does not alter the canonical claim registry, paper, website, or accepted formalization inventory. Overlap checked against existing public migration drafts, notably #91, #92, #94, #104–106; those remain untouched. The local IDs here are source-research labels and should be mapped to the canonical claim system only after review. Credit and private source revision identifiers are in [the program](README.md); no inaccessible dependency is needed for the written arguments.

Next: independent reconstruction and mathematical review of the phase packing/amplitude arguments, then register scoped claims, and separately migrate the broader configuration leaderboard and compatible capacity results. Refresh release manifest after reconciling any concurrently merged public draft.


## Second migration: complete target catalogue (v1.9)

Pinned source revision: `bb56fa8e3ab08f53213f6a5a2214703680668f43`. Original source blob identifiers:

- `LEADERBOARD.md`: `15ffdd439b6390b39fe5ba82b1f643926fa298bc`
- `TARGET_INDEX.json`: `1dfb11da963e5eebd45ce7b41b164943532c8c62`
- `COVERAGE_MATRIX.json`: `14c3516c416140ad84102d5dc8198cf4d06f5a39`
- `EVIDENCE.md`: `6502743bf7bcabc067705e5608c713ce99d79e61`
- `LOGIC_AND_BASELINES.md`: `089088d53847816d12c089997d06e846753beed1`
- `CCA07_COVERAGE_IMPLICATIONS_AND_LIMITS.md`: `ccd49f812c52aa05416b278a9133873e7b29823e`

All 139 Markdown target rows, JSON target records and JSON coverage records are unchanged in substance and ordering from the source. The JSON metadata identifies the original blob pins rather than implying byte identity of the edited public Markdown. Evidence and logical/implication notes are editorially adapted: private coordination logs and inaccessible links removed or replaced with source locators, external literature links retained, overlapping results and unimported source proof notes explicitly qualified. The catalogue status is a snapshot, not a new external source audit, independent proof audit or completed-theorem count. No claim-registry, paper or website promotion.

A standalone structural checker is supplied: `node verify_catalogue.js`. It validates the one-to-one 139-row/index/coverage correspondence, 12 axes, status of K02 and local navigation; it cannot certify any mathematical argument or external result. The migration executes its function body and checks the complete public payload manifest. Public checkout invocation/CI, Lean, independent mathematical and attribution/reuse review remain gates.
