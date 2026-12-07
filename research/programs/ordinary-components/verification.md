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

## Third migration: CCA01–12 source proofs

Source revision: `bb56fa8e3ab08f53213f6a5a2214703680668f43`. Original source blob identifiers:

- `CCA01_CCA05_STRUCTURAL_BRIDGES_AND_LIMITS.md`: `21c9d53de4d187abeb5f837352794647eda6a5ea`
- `CCA06_FORBIDDEN_LANGUAGE_ENDPOINT.md`: `dbf1e43a06f4d040d3e3aa2fe7f4a22cbdf668b3`
- `CCA08_CCA11_PAIRED_INVERSE_PROTECTION.md`: `ed2e983db59b89db2fbacc56de737356fa73f023`
- `CCA12_FREQUENCY_POLYTOPE_AND_COMPACTNESS.md`: `8d1d11aa8039975f371aaed65a5c7050dc148242`
- `verify_cca08_10.js`: `1e5760463ae7f8900e01865a090af9d9e166fc31`
- `verify_cca12_frequency.js`: `83932fbf53b613dc0b9579dae71dbee29c4f3e70`

The four mathematical notes were editorially adapted to remove private coordination links and preserve scope and credit, including the later CT43 recurrence antecedent and OCM32 compactness result. The CCA06 source version overlaps the earlier public reconstruction. No new result is counted twice. External manuscript statements (including BC, PD and Weaver's gap-four prior art) retain reported/conditional status; published Diophantine specializations remain subject to exact source review.

Fresh execution of the two byte-identical source scripts in an exact JavaScript runtime (output captured locally; public Node checkout/CI not run):

| Control | Result |
| --- | ---: |
| Odd seeds through 8,192 / ticks | 4,096 / 242,178 |
| Maximum odd departures / extra guard | 96 / 97 |
| Signed reference route checks | 24,194 |
| Matched splits / off-cycle splits | 954 / 930 |
| Anchor-side cases / small-source arrivals | 350 / 6 |
| CRT exposed endpoints / finite inverse checks | 216 / 60,036 |
| Credited Paper179 merger replay ticks | 1,360 |
| All-start census / ticks / distinct visited targets | 8,192 / 452,045 / 13,026 |
| Tested small gap-four pairs / all-arrival protected prefixes | 110 / 96 |
| Mixed triple systems / decisive | 64 / 39 |
| Joint-infinite feasible systems / zero-switch feasible / positive-switch forced nonvacuously | 25 / 16 / 9 |

All assertions passed. The four inclusion-minimal nonvacuous positive-switch families were CCD+CDD, CDD+DCC, CCD+DDC, DCC+DDC. This graph calculation concerns abstract ordered type words only. Finite gap-four protection is not evidence that the two roots lie in independent full components; the exact finite census cannot prove the asymptotic CCA10 theorem.

The original CCA01–07 historical receipt (blob `0cda0d3b9e957cc8533ebe7a7061fdab0325f883`) records 640 CRT pairs, 12,800 protected forward ticks, 11,442 one-run inverse endpoint tests, 1,675 unit-lift routes and 8,350 replay ticks. Those particular diagnostics were not freshly rerun; no original standalone CCA01–05 checker was present in the pinned source. CCA06 finite classification is freshly covered by the frequency checker. Written proofs, dependency and attribution review, Lean and full public CI remain open.


## Fourth migration: CCA13–20

Pinned source revision `bb56fa8e3ab08f53213f6a5a2214703680668f43`. Original proof blobs `4bdcc23f518459d5bd9f60a1d8eb4e1310641029` and `6f8a20710ac957411a173c043c5bc398fa1e5de9`; source checkers `2b80c3a0cf7b00c63446e239d2fb8c94fea657b7` and `3d35dda1a37a27200e0a4d5ed1d4a1083c4db58a`. Proof notes are editorially adapted for public navigation, attribution and explicit dependency scope. The original scripts are preserved byte-for-byte.

Fresh JavaScript execution of both original source scripts passed:

| Control | Count or result |
| --- | --- |
| Completed ordinary starts | 16,384 |
| Uncached shortcut ticks | 52,179 |
| Each of phase-equivariance, dyadic and ternary identity checks | 16,384 |
| Natural dyadic / ternary TV checks | 13 / 13 |
| Harmonic TV checks | 6 |
| Line-vector / quotient-distribution checks | 2,798 / 19,586 |
| Sharp-block / joint-variation checks | 496 / 400 |
| Auxiliary-map equivariance / tail / low-hit controls | 4,096 / 8,292 / 1,243 |
| Root-window cases / inverse witnesses / clock-gap checks | 36 / 306 / 270 |
| Witness replay ticks | 176,822 |
| Age-protected witnesses / replay ticks | 147 / 30,588 |
| First-crossing clock levels / simultaneous witnesses | 41 / 123 |
| Full finite-quotient coverage controls | 7 of 8 (p=23: 20 of 23 residues) |
| Rational-approximation resonance checks | 4,138 |
| Finite inverse nodes / sheet layers | 4,710 / 144 |
| Counted collision controls / all-odd-run congruences | 52 / 63 |
| Rational periodic-prefix controls / ticks | 25 / 1,075 |

The incomplete finite quotient control is retained, not discarded. Auxiliary divergence, rational approximation clocks and finite minimum-grade sheets are not ordinary exceptional components or actual all-depth divergent sheets. CCA13's logarithmic statement uses Tao; natural tightness, balanced coalescence and positive lower density are separately named assumptions (NT, BC, PD). CCA17's L and Q_q compression bounds are reported/written inputs, not independently certified here. CCA18–20 retain the inherited BA226/CC61/JV1/MP framework and quantitative rotation input where used. The later CCA25/CE112/IG109 exclusion of actual virtual 110 does not invalidate the earlier relaxed scalar obstruction. Independent mathematical review, precise external-statement checks, public Node/CI and Lean remain outstanding.


## Fifth migration: CCA21–32

Source revision `bb56fa8e3ab08f53213f6a5a2214703680668f43`. Original proof blobs `4622801803e79d846987ea512d71c94da5d455a4`, `ca9b0806f5827a183fd18603ee4f828c82581a88`, `19035c72e205b71d0cf44a7f720333ba17cfb48c`. Exact original script blobs `7689b0267b0a5072ba6a5e6999ec4868e7e46e1a`, `ab08d85b5658db35f48ad927699826c5e45ad3ed`, `d8a8ab5f357b6d3889e643c5c8637014a36cde2c`. Editorial proof adaptations remove private operational references, retain source dependencies and explicit successor corrections, and link overlapping public drafts.

All three source scripts passed fresh JavaScript execution:

| Control | Count or result |
| --- | --- |
| CCA21 finite target trees / vertices / sheets | 11 / 7,525 / 187 |
| Exact defect / dominance checks | 310 / 310 |
| Excess-grade checks | 3,061 |
| Virtual profile / digit-alphabet cases | 10 / 39 |
| Finite fractional feasibility at length 7 | 49,605 words |
| Recursive finite inverse guards | 39,387,382 nodes; no new exclusions among fully feasible words |
| CCA25 affine-offset checks / ticks | 7,888 / 25,496 |
| Finite forward grade/singleton checks | 150,693 |
| Length-6 fractional-feasible / forward-surviving words | 11,813 / 51 |
| Rational correction profiles / alphabet checks | 15 / 18 |
| Finite grade-lift block / merger checks | 72 / 24 |
| CCA29 five-clock inverse tests / adjacent path replays | 2,000 / 4,000 |
| Pruned 25/10 certificate DP cells | 2,922,896 |
| Unit residues modulo 3^11 | 118,098; all passed |
| Short-block / offset / grade checks | 560 / 1,488 / 5,544 |
| Three-zero rows / grade-loss controls | 680 / 85 |
| Pure three-zero finite rational profiles / ticks | 22 / 3,542 |

The CCA21–24 guard scan's three adjacency-only exclusions were already impossible under full fractional feasibility; it gave no extra exclusions at the tested precision. Preserve this negative result. Later CCA25 excludes actual eventual virtual 110, so the CCA23 conditional count and gap3/5 obligation do not constitute a nonempty actual supply bank. CCA28's large-even-budget envelope is a relaxation superseded by CCA29–32 for the stated nested families, not an unrestricted subpower count. CE112/IG109 independently overlap CCA25; CE116–117 supplies stronger complementary threshold/three-zero restrictions. CCA30 rechecks the inherited finite 25/10 certificate; its all-time deductions are written arguments. All-phase amplitude claims, external literature comparisons, independent review, Lean, and public Node/CI remain review gates. No observed exceptional component.


## Sixth migration: CCA33–40 (pinned CCA01–40 sequence complete)

Pinned source revision `bb56fa8e3ab08f53213f6a5a2214703680668f43`; source proof blobs `406be39202a2a93b174161153c9e64fe5b1ba708` and `a9f82a46b9a53f3b3a9390b33f847549341e402e`; original checker blobs `1486d7f2df8dd03dd39a6e72708136f39a31690c` and `cbf7ce0fe030d7c0774a2ef042dd8b3e9d87d34b`. Editorial proof adaptations remove operational references and preserve dependencies and complementary credit, including CE122–127, IG104–112, and Applegate–Lagarias (2003). The two checkers are unchanged.

Fresh JavaScript execution of both original scripts passed:

| Control | Count |
| --- | ---: |
| Exact offset transitions / physical ticks | 2,500 / 7,895 |
| Formal periodic correction profiles | 21 |
| Reciprocal hazard / ghost recurrence identities (each) | 14,338 |
| Endpoint identities | 1,534 |
| Variable certificate padding cases | 482 |
| Depth-3/4 double-zero local fibres | 512 |
| Old-candidate controls / equal-count short mergers | 6,141 / 751 |
| Incoming ternary words / replay ticks | 2,047 / 27,651 |
| CRT product rows / residue-cell occurrences | 175 / 216,832 |
| Protected finite counted pairs / replay ticks | 1,962 / 40,880 |
| Rotation lower-bound rows | 11 |

The source receipts `dbd326a6121648ab6c534e158040630e3c766afe` and `fb3874f3976766fbd1d19bc15b0030378b8d0e29` preserve the original accounting. The 14/29 Applegate–Lagarias certificate is a published computer-assisted input, not independently rebuilt; padding tests check the transfer arithmetic only. CCA39b is analytic. The protected finite pairs and local maximal-grade controls do not prove all-depth membership or actual independent component labels. CE122–127 and CCA33–35 overlap; record independent arguments rather than double-counted discoveries. No K02, unrestricted count or formal-certification claim. Later CCA41–44 is outside the pinned sequence. Independent proof, source and attribution review and hosted CI remain gates.


## Seventh migration: CCA41–44 and catalogue v1.10

Pinned source revision `26ffcdf2f555db299b0e0e667603a9ea86cffd7a`. Source proof blob `1e3e102b94ca5e764ed6010645331ccce77d538e`; original exact checker blob `de611e6bbf9b063cec7bb4023f7b5923ae1fe4a6`. Updated source catalogue blob `5ab70245544501230ec11af8f4d4b5ec6b65a5ca`, index blob `0a0f37a1153f91e3d2204a62141bbae22810ba98`, coverage blob `b94bf2d0a7e5e6a6be10075be57f224d5fb8b934`, evidence blob `548cbfd67cfd6e65eb493e5379dae521ec9a75a1`. Five target/coverage records changed in the source, and all 139 IDs and coverage dispositions were preserved. Both original snapshot provenance and updated provenance remain recorded in JSON metadata. Public editorial changes remove private operational coordination while retaining mathematical assumptions, related work and limitations.

Exact original checker replay passed:

| Control | Count |
| --- | ---: |
| Paired residue traces | 98,256 |
| Affine lift checks | 1,081,344 |
| Matching blocks | 272,816 |
| Forced shadow bits | 106,672 |
| Equal-grade valuation blocks | 87,658 |
| Rational-weight branch checks | 98,256 |
| Fused state observations | 22,032 |

These are finite affine, LTE and rational-weight identity checks. They do not independently establish the analytic critical-entropy tail or actual all-time exceptional components. The outgoing-clock result controls only the stated rank/floor sector and elementary-envelope exceptional count. Short compulsory multi-odd collision incidence and larger subpower caps remain open. Independent proof, source and attribution review, Lean and hosted CI remain gates.
