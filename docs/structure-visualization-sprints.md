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

Scoped browser tests exercise both tools at 320 px, keyboard navigation of shared clocks, invalid input, terminal meeting, CSV, residue reversal, and exact examples. The parity checker includes independent signed iteration over every residue through depth seven for every supplied word and every launch phase, at q=-3,0,5; tests enforce the finite bijection and both lift children. Full browser CI and visual/human review remain gates. The PR remains a draft; coordinate with #84 before merging any overlapping navigation files.

## Next

Test actual research tasks rather than counting controls: reproduce the 27/97 merger and extract selected data; derive the 110 cylinder and predict both children; verify a different phase and signed trajectory; decide whether each graphic beats its corresponding table. Then investigate a source-pinned affine certificate inspector and inverse-branch view only if these tools satisfy their acceptance criteria. Continue broader navigation/typography and contribution-path audits without unnecessary new dashboards.
