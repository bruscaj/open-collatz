# REL-21 — Seven-step capture and the B1 reduction

**By Open-Collatz contributors** (original manuscript byline). [Pinned citation: Periodic forcing of the shortcut Collatz map (2026), B1-complement theorem](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/papers/periodic_forcing/paper.tex); section locator thm:b1-complement. This is credit for the documented written result, not an inferred byline for individual Lean declarations. See the [structured formalization links](../formalization-links.md) for separately scoped artifacts, attribution and correspondence.

**Plain-language result.** For the fixed forcing word `(0,0,1,-1,0,1,-1)`, the global capture question has been reduced to a single explicit complementary family of starting states. That complementary capture proposition remains open.

**Canonical record:** [REL-21 in claims.json](../../claims.json). This is a reading and contribution view of that record, not an additional theorem or independent evidence record.

## Exact formal statement

In [B1FinalObligation.lean](../../lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean), in namespace `Collatz.SevenStepCertificate`:

```lean
def B1FinalObligation : Prop :=
  ∀ t, 0 < t → ¬ B1SelfCertified t → Captured (.p1,6*t)
```

The theorem `global_capture_iff_final_obligation` has type

```lean
(∀ p z, 0 < z → Captured (p,z)) ↔ B1FinalObligation
```

This is an equivalence in normalized coordinates. A positive B1 parameter t launches at normalized height 6t in phase one, corresponding to physical height 6t−1. The separately named theorem `global_safe_physical_capture_of_final_obligation` proves the transfer to safe physical states **conditional on** the complementary proposition. See the [proof blueprint](../../docs/blueprints/seven-step-capture.md) for the entry reduction and induction. Do not confuse this statement with unconditional capture.

## Evidence and limits

| Evidence | Source and scope |
| --- | --- |
| Written argument | [Manuscript frontier](../../papers/periodic_forcing/tex/frontier.tex) |
| Formal theorem | [Pinned Lean source at 06e8d93](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) |
| Recorded declaration and axioms | [Pinned inventory](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inventory.json), entry `Collatz.SevenStepCertificate.global_capture_iff_final_obligation`; records propext, Quot.sound, Classical.choice |
| Exact arithmetic support | [B1 entry checker](../../certificates/frontier/b1_entry/verify_b1_entry.py), [repayment checker](../../certificates/frontier/b1_repayment/verify.py) |
| Human review | No independent human review record for REL-21 in the inspected catalogue revision. |
| Unresolved | Universal capture on the complement of the five guards. No implication to ordinary Collatz convergence is established. |

The pinned frontier toolchain is Lean 4.24.0. The saved inventory is historical evidence, not a fresh build performed for this page. For clean replay and inventory comparison use the [existing Lean verification instructions](../../lean/README.md#reproduce-the-checks). The separate development updates in the public paper are not automatically included in this pinned formal theorem.

## Learn the reduction mechanism

The [common-futures topic](../topics/common-futures.md) derives an existing whole-ray example and distinguishes a legal smaller-partner rule from a complete cover. The example is a reduction, not a proof of the remaining proposition.

## Contribute

- Review the exact statement and proof, including the coordinate translation and direction of the physical implication. Report scope and revision using [independent review #22](https://github.com/bruscaj/open-collatz/issues/22).
- Compare the named formal declaration to the manuscript and catalogue wording. This is statement mapping, not a request to prove a duplicate theorem; coordinate under [formalization #23](https://github.com/bruscaj/open-collatz/issues/23).
- Investigate the actual missing proposition: [seven-step capture dossier](../../research/investigations/seven-step-capture.md) and [issue #7](https://github.com/bruscaj/open-collatz/issues/7).

Before starting, inspect linked issues, current PRs and source revisions. These are contribution routes, not active reservations or a declaration that a reviewer is available.
