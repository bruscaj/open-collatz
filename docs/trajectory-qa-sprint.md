# Visualization QA sprint 1: two-clock trajectory workbench

Baseline: website branch gh-pages at 87dc16ae5c5310036fc154d17890bd103c8447f8. This is a source-level audit, not a live browser or human usability study.

## Finding

The Research page's previous canvas offered three fixed seeds, only an optional seed+1 comparison, and exactly 28 ticks. It presented no explicit phase at the inspected state, no arbitrary pair of starts, and no common-future detection. It could not answer the adjacent research question about two-clock mergers. It also used Number arithmetic, acceptable for the fixed small examples but not for general user inputs.

## Change and acceptance

Replace only that figure with a finite two-trajectory workbench for the existing signed shortcut/impulse model. Positive decimal starts (up to 18 digits), independent launch phases 0–6, bounded windows of 28/70/140/280 ticks. Exact BigInt updates and comparison of (height, phase). The meeting minimizes the larger clock, then total ticks, then A's clock; it is an observed witness, not a claim about all future times. Both launch-clock and meeting-aligned views, signed logarithmic or linear heights, and a keyboard-operable exact state inspector. Default reproduces the physical form of the documented common-future example (113 and 95, both phase 1; 182 at clocks 28 and 7) with a 70-tick window to expose the subsequent common tail. A missing observed meeting is not a proof of separation. No backend or added dependencies. Keep the wheel unchanged.

## Verification

New scoped Playwright arithmetic, mobile interaction and no-JavaScript tests. The existing site workflow covers these in Chromium and focused WebKit (test names include "orbit explorer"). Browser validation and refreshed bundled snapshot remain release gates. Check overlap with website PR #84; it also edits research.html but this patch is isolated to the study figure and its script reference.

## Next sprints

1. Classical orbit explorer: replace redundant ordinary/shortcut chart as the primary interaction with meaningful multi-seed comparison (shared tails, first descent, normalized/log scale, exact inspection). Retain educational clock comparison as an optional view.
2. Finite parity and residue families: determine whether an exact affine branch explorer is useful and how to avoid conflating residue representatives with a well-defined quotient map.
3. Real browser and human task review, including mobile plot readability, accessibility, discovery of research tools, and whether the tools save a researcher time. Remove low-value controls rather than add more.
