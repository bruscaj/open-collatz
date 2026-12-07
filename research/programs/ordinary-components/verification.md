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
