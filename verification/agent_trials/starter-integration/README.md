# Bounded starter integration

This note records a local review candidate combining the existing starter contributions for issues [#3](https://github.com/bruscaj/open-collatz/issues/3), [#4](https://github.com/bruscaj/open-collatz/issues/4), and [#5](https://github.com/bruscaj/open-collatz/issues/5). Its source base is `0780cf9a9cd01d9fe9e4f4f36a460a2a1ad93df7`. Local merge commits retain that base and all four component histories. This record does not authorize publication, merge the public proof PRs, or establish independent human review.

## Component sources and separate scope

| Contribution | Exact published source | Retained result |
| --- | --- | --- |
| [#30](https://github.com/bruscaj/open-collatz/pull/30) | `5641a17344417ff6e2c6affa587ba84408cdd114` | The normalized `Nat` seven-step identity in `Collatz.SevenStepCertificate.phase_two_shrink_lap`. |
| [#31](https://github.com/bruscaj/open-collatz/pull/31) | `9ef9d4b2f6fed06babd31049b53b6ca22290444f` | Independent signed affine replay of two specified unequal-clock rays. |
| [#32](https://github.com/bruscaj/open-collatz/pull/32) | `143086e16b4819b3d7293947bff6cf2f9d8cb7fe` | Direct physical replay of paired transitions, explicit comparisons that survive optimized Python, corruption controls, and full/all suite wiring. |
| [#33](https://github.com/bruscaj/open-collatz/pull/33) | `5a84de2d538692905ef36d1877da8bf6f7e03b44` | The signed `Int` identity and safety of every forward iterate in `FamilyCoverTheory.phase_two_all_shrink_lap`. |

The two proof source files and the arithmetic checker payloads are byte-identical to these component revisions. The integration combines their registrations and verifier changes; it regenerates the saved inventory and manifest rather than choosing one conflicting generated record.

The [normalized theorem](../../../lean/frontier/Collatz/SevenStepCertificate/PhaseTwoShrink.lean) states, for every natural `q`,

```lean
Collatz.SevenStepCertificate.run (.p2, 128*q+19) 7 = (.p2, q+1)
```

The [signed theorem](../../../lean/frontier/FamilyCoverTheory.lean) states, for every integer `q` with `0 ≤ q`,

```lean
FamilyCoverTheory.run (.p2, 128*q+18) 7 = (.p2, q) ∧
  ∀ k, FamilyCoverTheory.Safe (FamilyCoverTheory.run (.p2, 128*q+18) k)
```

The coordinate relation is `n = z - 1 + height(phase)`, with height one at phases three and six and zero elsewhere. At local candidate `0c291176ec5ce18a2b3746db5b9a28dfe8201c86`, this correspondence was a source-level comparison: `Collatz.SevenStepCertificate.run_faithful` reaches its own `physicalRun`, not `FamilyCoverTheory.run`. The subsequent [typed bridge](coordinate-bridge.md) proves the cross-namespace positive/safe domain, iterate, unequal-clock meeting and capture correspondences, and checks transfer of the signed shrink theorem into the normalized API. Preserve both contributions' scope and credit. Neither establishes repeated-lap capture or unconditional global capture, and neither proves the ordinary Collatz conjecture.

The two-clock replay propagates both whole affine rays for integer parameters `v ≥ 0` in signed coordinates, checks constant parity and safety, and verifies their meeting endpoints and positive parameter gaps. The original B1 rank gap is `8*(t-u)`. It does not establish capture of every smaller partner or completeness of a search. The paired replay performs 31 comparisons, including repeated cases and an early-stop arm-swap search. It compares the canonical destination `(phase, exponent, offset)` with `tr(...)[0]`; it is not exhaustive coverage of all affine states or a check of every auxiliary coefficient returned by `tr`.

## Local evidence and reproduction

At local candidate `0c291176ec5ce18a2b3746db5b9a28dfe8201c86`, the canonical clean four-project verifier passed on the combined proof sources. Its output regenerated the changed frontier inventory: 33 mathematical modules, 626 named public source theorems, and 5,314 theorem constants including private and generated declarations. Across all four legacy projects, the totals are 52 mathematical modules and 827 named public source theorems. Both added declarations exactly match their respective published statements and axiom closures `[propext, Quot.sound]`.

All 624 prior frontier declarations retain their statements, axiom dependencies, and source files; only 34 recorded source line locations moved. All verifier comparison fields in the three unchanged projects match their saved records. Their full historical records and the top-level external-package metadata are retained unchanged. The external-package metadata is historical evidence, not a new execution of those packages. Current overview counts were updated; source-pinned historical counts were preserved.

The combined #31 checker passed under normal and optimized Python, with every JSON output field matching its preserved `two_clock_verification.json`. The #32 replay passed under both modes; its existing comparator-corruption and physical-update-corruption tests also passed under both modes. The full/all suite retains the normal replay, optimized replay, and optimized hostile-control calls. The original #30 [historical receipt](../lean-starter/README.md) is unchanged.

Reproduce the Lean check using the existing [four-project verifier](../../../lean/README.md#reproduce-the-checks), with the pinned Lean 4.19.0 and 4.24.0 distributions:

```sh
python3 lean/verify.py \
  --toolchain-419 /path/to/lean-4.19.0-linux \
  --toolchain-424 /path/to/lean-4.24.0-linux \
  --check-inventory lean/inventory.json \
  --output /path/to/lean-verification.json
python3 certificates/frontier/basin_frontier/two_clock.py
python3 -O certificates/frontier/basin_frontier/two_clock.py
python3 certificates/frontier/paired_recurrence/independent_transition_check.py
python3 -O certificates/frontier/paired_recurrence/independent_transition_check.py
python3 certificates/frontier/paired_recurrence/test_independent_transition_check.py
python3 -O certificates/frontier/paired_recurrence/test_independent_transition_check.py
python3 scripts/verify.py --mode quick
python3 scripts/scoped_ci.py docs
```

The two-clock JSON output must match every field of the saved receipt, not merely exit successfully. Use `git rev-parse HEAD` to identify the candidate being checked and retain its generated reports separately. Build caches, raw transcripts, and generated Lean binaries are not part of this contribution.

## Credit and remaining acceptance

The original contribution disclosures remain authoritative. #30 records an assistant-written local formalization, not an OpenRouter result. #31 and #33 record Codex (GPT-6) work under Jake S. Brusca's direction. #32 retains that original disclosure and separately credits ChatGPT's repair of the physical replay, optimized-Python false pass, and rejection controls. This local combination, source comparison, inventory reconciliation, and scope review were ChatGPT-assisted. These disclosures do not establish independent human mathematical review or a new authorship agreement.

The four published component heads passed their own hosted verification. Those historical runs do not verify a later combined candidate. The local candidate has no hosted CI result of its own. Preserve the existing required full and external-package checks for any eventual public candidate; the legacy verifier does not replace the separate package gates or an independent Lean kernel checker.

Independent human review is requested for the exact two theorem statements and their source interpretation, the signed affine rays and original-rank decrease, and the paired checker's bounded coverage and independence. Maintainer acceptance and the publication scope remain unresolved. In particular, the earlier [#33 coordination record](https://github.com/bruscaj/open-collatz/pull/33#issuecomment-7355380406) deferred public integration of the signed API until a concrete downstream use; assembling both results locally does not reverse that decision. Keep the source-pinned historical counts and original contribution records intact.

The coordinate-bridge follow-up supplies a concrete proposed use of the signed API, with a kernel-checked transfer example. Its current source counts, validation and remaining acceptance are recorded in the [focused handoff](coordinate-bridge.md). It does not record a maintainer decision to merge the signed theorem or an independent human review.
