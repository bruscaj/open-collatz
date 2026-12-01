# Visualization QA sprints 3–4: structure rather than orbit pictures

Baseline: PR #88 sprint 2 checkpoint 852c4fdaab99055ffdf8e469ec0655e6e2727f47. These are scoped draft prototypes, not deployed changes or independent human usability trials.

## Sprint 3 — classical trajectories: remove a redundant picture

A side-by-side line plot of ordinary and shortcut clocks is mostly a comparison of one path with its compressed representation. Its exact statistics are retained under a disclosure; the old line chart is removed. The canonical Library experiment now asks where several trajectories meet. Up to eight distinct positive 18-digit seeds, one map per experiment (ordinary or shortcut), and at most 1,000 ticks per trace stopping at 1. Report exact first descent/peak/stopping data, every pair's earliest observed common value with both launch clocks and the number of subsequent common ticks observed. Terminal-only intersection and no observed intersection have explicit different meanings.

For one selected pair the only plot is a small clock-aligned branch/trunk diagram: lanes are seed identities rather than heights, horizontal time is relative to the meeting, and shared trunk length is the jointly observed suffix. The exact state inspector uses the same relative clock. CSV is editable only by copying it elsewhere, and contains actual integer heights and launch indices with explicit alignment. No additional graph of dozens of overlapped trajectories.

Known reproducible example: 27 and 97 first meet at 94 after 6 and 13 ordinary steps, respectively, with 105 further jointly observed steps. 27 and 31 meet at 31 (ticks 5 and 0). A seed 1 against seed 2 shares only 1. The example remains readable without JavaScript.

Critic: this is still bounded finite exploration, not a novel theorem or a global classifier. Pairwise shared-tail counts do not by themselves show an infinite basin result. A timeline with a long common tail can visually compress short prefixes; exact clocks and table remain primary. The CSV and pairwise table may be more valuable than the diagram; if actual task trials favor the table, remove the diagram. No claims of research novelty.

## Sprint 4 — parity-cylinder refinement

The stronger mathematical tool is a symbolic family explorer: a finite input parity prefix determines one residue modulo 2^k in the signed shortcut model, with a fixed periodic impulse word and launch phase. It supports inverse lookup (residue to word), exact per-step affine images, exact endpoint-minus-start formula and multiplicative slope. Choose either next parity to refine the cylinder, or remove a bit to coarsen. The visible local split shows exactly two possible child classes rather than an exponential tree of decorations.

Algorithm: for a depth-j prefix, write the endpoint as a*q+b where a is odd. Splitting q=2Q+l gives exactly one lift l in {0,1} for each next parity. The updated coefficient is a or 3a, and the constant is the shortcut update of b+a*l plus the current impulse. Start with modulus 1, residue 0, a=1, b=0. A second affine replay of the final cylinder uses a single common q and checks parity and endpoint consistency. This is a direct implementation of the existing finite lift mathematics, not a new formal proof. All arithmetic is BigInt. Depth is capped at 24; the model is explicitly signed. At the default impulse word (1,0,-1), phase 0, prefix 110 resolves to 8q+5 with trajectory 12q+9,18q+14,9q+6. The exact change is q+1.

Critic: a person seeking an affine family should not need to look at random dots or thousands of residues. The split itself and the per-step symbolic table are the visualization. A slope below one does not imply all starts decrease; a signed class is not automatically positive/safe; finite prefix realization does not settle arbitrary infinite words. Do not add a 2-adic circle here until a concrete task requires it. Later candidate: exact comparison of two affine cylinders and checking common-future endpoint identities, reusing existing source-pinned certificates rather than duplicating their trust boundaries.

## Verification

Scoped browser tests exercise both tools at 320 px, keyboard navigation of shared clocks, invalid input, terminal meeting, CSV, residue reversal, and exact examples. The parity checker includes independent signed iteration over every residue through depth seven for every supplied word and every launch phase, at q=-3,0,5; tests enforce the finite bijection and both lift children. Additional execution at checkpoint 5cc55edfff396767aa2169f99c49cb87b5747dd6: evaluated the actual pure JavaScript modules in an isolated JS runtime. Independent direct signed iteration verified 5,621 cylinders through depth eight across all 11 model/phase choices, 16,863 affine trajectory evaluations, and 2,805 child splits. Independent exhaustive pairwise intersection search verified 4,950 distinct ordinary seed pairs from 1–100 using a 150-update bound. All passed. Default children are 1100: 16q+5 → 9q+4, and 1101: 16q+13 → 27q+24 (including the next impulse +1). This is a computational QA check, not a formal proof. Full browser CI and visual/human review remain gates. The PR remains a draft; coordinate with #84 before merging any overlapping navigation files.

## Next

Test actual research tasks rather than counting controls: reproduce the 27/97 merger and extract selected data; derive the 110 cylinder and predict both children; verify a different phase and signed trajectory; decide whether each graphic beats its corresponding table. Then investigate a source-pinned affine certificate inspector and inverse-branch view only if these tools satisfy their acceptance criteria. Continue broader navigation/typography and contribution-path audits without unnecessary new dashboards.

## Sprint 5 — visual critic follow-up

The original full-tail diagram compressed important pre-merger behavior whenever the common suffix was long. Replace it with a directed local graph of actual integer states, up to three ticks either side of the selected shared value, with a single common path. Keep the full clock inspector separately. The local graph uses bounded width rather than scaling by total tail length, with horizontal scrolling on narrow screens and full exact values in inspector/CSV. This is a concrete visual mutation, not another chart. Include the map, maximum tick bound, both seeds and clock origin in the CSV itself; previously copied data depended on surrounding page context. Add arithmetic and browser regression fixtures. Visual and final browser validation still outstanding.

## Sprint 6 — homepage information architecture

User critique: the individual experiments should not be the first or most prominent thing on the home page. Remove the hero experiment CTA and direct experiment links from the home pathway grid. Preserve the original Library, Research and Community cards; add one peer Exploration card. At desktop width use a balanced two-by-two grid; narrow screens use the existing stacked layout. The modulo circle remains the identity element. A small static Exploration index organizes the existing tools by mathematical question, links to relevant reading, and reuses their existing canonical fragments instead of duplicating any computation. No top-navigation expansion at this checkpoint. Add desktop/mobile and no-JavaScript discovery regressions. Actual visual and user testing remain gates.

## Sprint 7 — residue atlas and exact finite descent

Add a complete bounded atlas at depths 1–8 to the existing parity lab. A cell is a residue class, not a seed. Reorder by residue or parity word, and color by exact descent or endpoint slope. Clicking a tile resolves its family; compatible prefixes are outlined. A small connected parent/child diagram replaces an isolated pair of next-bit controls. The atlas does not replace the exact formula or state table.

For n=Mq+r>0, restrict q>=0 (q>=1 when r=0). Each exact affine iterate A_j q+B_j is below n precisely when (A_j-M)q+(B_j-r)<0. Over integer q this is an initial interval, terminal ray, all or none. Union over j=1..k gives at most two disjoint intervals; merge overlapping or adjacent rays. Classify all/some/none without sampling. In the signed forced model this is a descent statement, not a positivity/capture guarantee. Endpoint slope is displayed separately. Limit the atlas to 256 cells; use native buttons, keyboard movement and explicit labels/counts. No graph of every integer or unbounded tree.

Tests compare interval membership to independent direct signed iteration and probe interval boundaries; add narrow-screen selection and keyboard regression. Keep the homepage unchanged. Browser and human visual acceptance remain pending.

Independent execution of the actual atlas and parity modules: all 5,610 cylinders at depths 1–8 for 11 model/phase combinations, 39,272 direct-iteration parameter probes including interval boundaries and large q; all matched. For the unforced depth-two atlas, r=1 is mixed: n=4q+1 descends after two shortcut ticks exactly for q>=1 (n=1 is an exception), although its endpoint coefficient contracts. Corrected the regression fixture accordingly. At depth five and phase zero: classical 27 all / 1 some / 4 none; (1,0,-1) 26 / 2 / 4; seven-phase 27 / 1 / 4. These are exact cylinder counts, not universal convergence claims.
