# Verification and provenance

Source snapshot: December 6, 2026, pinned revision `633b9cc6155bb1e59dfc4795d7ef9d27bb7b6476`. The two proof notes are editorially adapted from the original CE96–99 and CE100–105 notes (private coordination paragraphs removed; mathematical scope retained). Source proof blob identifiers: `5908370c838bca08977dbfd34db33d954def4707`, `4a8fa307573b8f7883befa92d3046732f5acd3c6`. Internal result identifiers CE, CCA, IG and CSP preserve credit to related research, not a claim of independently established priority. No private chat transcripts, coordination logs, or unrelated archive files included. Material ChatGPT assistance; human authorship/byline and reuse review outstanding.

## Reproduce finite controls

From this directory:

```sh
node verify_ce96_99.js
node verify_ce100_104.js
```

The exact JavaScript files are copied byte-for-byte from the pinned source. Both function bodies were freshly executed in a JavaScript runtime at migration; all assertions passed. The Node command in a public checkout and repository-wide CI were not run in this session.

| Control | CE96–99 | CE100–104 |
| --- | ---: | ---: |
| Legal inverse source occurrences | 63,514 | 40,040 |
| Counted collision comparisons | 14,180 | 3,082 |
| Constructed window/phase witnesses | 540 | 108 |
| Ordinary clock ticks | — | 250,000 |
| Bounded-run clock words | — | 31,580 |
| Valuation transitions | — | 50,058 |
| Constructed deep resonances | — | 51 |
| Constructed adjacent-deep pairs | — | 6 |

Source script blob IDs: `4fd592c664d4ab49ef37c3ca205874db185400d3` and `7e1eea7226c8bfd5d5bcd97fa82b3a62c064edb2`. The broad short-even collision subsets have zero pairs; a separate explicit gap-four finite example and its common-suffix extension are nonvacuous. The large-a geometric branch was not tested nonvacuously. These finite examples enter the known basin; none is evidence of an actual exceptional component. The CE105 cap transfer is analytic, not a numerical test.

## Review gates

Written proofs are not independently refereed or Lean-checked. No new globally unconditional component exponent, actual joint-infinity exclusion, accepted claim-registry entry, or worldwide novelty claim. External manuscript compression statements, the precise published Diophantine input, credit and reuse should be checked before accepted status or integration. Coordinate the shared manifest and investigation index with the other pending public drafts.

## Continuation: CE106–114

Two additional written notes were adapted from the same pinned source revision, proof blobs `8ce0156dc03316644d7c76c6e5d58bc989c94351` and `e384a64a7e701d257313efd00975dad3f80f401c`. Private sprint coordination was removed; mathematical hypotheses, countercontrols, literature and related BA/CCA/IG result credits retained. The isolated-zero realization overlaps independently obtained CCA25 and IG109 results; it is corroboration, not an additional novelty count.

Run from this directory:

```sh
node verify_ce106_110.js
node verify_ce111_114.js
```

Byte-identical source script blobs: `9aa4ac719c0d05e05b23c4a8f5c626e4e94f9588`, `07ffeb655e36da0c5b8fdfc5dcdc65d55ea4f415`. Fresh exact JavaScript function-body replays passed:

| Control | Count |
| --- | ---: |
| Word valuations | 65,519 |
| Decoder comparisons (8,171 sources) | 3,911 |
| Prefix-dominance pairs | 8,438 |
| Opposite-parity first-merger pairs | 967 |
| Explicit finite optimality families | 290 |
| Higher-grade exclusions | 1,160 |
| Finite sheet layers | 1,500 |
| Mixed-adic overlap / larger-strand exit checks (each) | 934 |
| Three-tick transitions | 33,048 |
| Grade-two return identities | 12,960 |
| Grade-one finite recurrence families | 100 |
| Lifted blocks / literal ticks | 596 / 13,684 |

No actual divergent sheet was observed. The finite families do not establish all-depth optimality, and the finite carry tables are not the infinite-tail proof. The CE107 logarithmic endpoint is conditional on L; CE111–114 use the elementary phase packing argument. The public Node invocation, full CI, independent proof review, Lean and byline/reuse gates remain outstanding. The source notes and public draft are not an exhaustive prior-art audit.
