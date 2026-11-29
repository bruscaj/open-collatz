# Proof blueprint for seven-step capture

The target is capture of all safe phased states for the fixed forcing word `(0,0,1,-1,0,1,-1)`. A B1 launch with parameter `t > 0` has normalized height `6t` in phase one, corresponding to physical height `6t − 1`. Common futures require equality of both height and phase.

| Step | Evidence and dependency |
| --- | --- |
| B1 capture suffices for all positive normalized states. | Lean proves the entry reduction in [`B1Entry.lean`](../../lean/frontier/Collatz/SevenStepCertificate/B1Entry.lean) as `global_capture_of_b1_alone`. |
| A B1 launch satisfying any of the five guards either is captured or shares a future with a strictly smaller positive B1 parameter. | Lean proves this in [`B1FinalObligation.lean`](../../lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) as `b1_self_certified_progress`. The same file defines `B1SelfCertified`, the exact union of guards. |
| Capture every positive B1 launch outside the five guards. | **Open.** This is `B1FinalObligation` in the same file. Pick one explicit subfamily from [issue #7](https://github.com/bruscaj/perturbed_collatz/issues/7). |
| Combine the two B1 cases by strong induction on the original parameter. | Lean proves `full_b1_of_final_obligation` using the guarded step and the open complement as a hypothesis. |
| Transfer the global normalized result to safe physical states. | Lean proves `global_safe_physical_capture_of_final_obligation` in the same file. The normalized equivalence is `global_capture_iff_final_obligation`, also indexed as REL-21 in [claims.json](../../claims.json). |

A proposed new guard should state the complete source domain, preserve the fixed forcing word, and supply both clocks and the common phased endpoint. Report the part of the exact complement it covers and compare the smaller parameter with the original launch. See the [worked examples](../../certificates/frontier/basin_frontier/PROOF.md) and [repayment issue #15](https://github.com/bruscaj/perturbed_collatz/issues/15).

The phase-two and other sufficient criteria provide parallel routes, described in the [capture track](../tracks/seven-step.md).
