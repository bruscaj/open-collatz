# Phase-two shrink starter

Issue #3 asks for the phase-two all-shrink identity. The declaration
`Collatz.SevenStepCertificate.phase_two_shrink_lap` states that, for each natural
`q`, seven normalized steps take `(.p2, 128*q+19)` to `(.p2, q+1)`. The proof
checks all seven transitions with exact arithmetic. This is a local proof by the
assistant, not an OpenRouter-generated result or a proof of global capture.

From `lean/frontier`, use pinned Lean 4.24.0 and run `lake build`; the new module
prints its own transitive axiom report. A focused check is
`lake env lean Collatz/SevenStepCertificate/PhaseTwoShrink.lean` after the
basic module is built. The focused check printed `[propext, Quot.sound]`; the full frontier build passed
with 36 jobs. The existing frontier axiom audit passed for 4,368 theorems,
and the frontier adversarial check passed. The updated frontier inventory matched
all 625 named source declarations and audited 5,298 theorem constants, including
the new module. The clean four-project Lean verification passed with both pinned toolchains.
The three unchanged project inventories match their saved records, and every
previous frontier declaration is unchanged. The saved frontier inventory was
refreshed from that run. Independent human review remains outstanding.
Independent human review remains outstanding.
