# First contributor pilot

A small pilot should establish that the new organization helps actual people. Do not start broad recruitment yet. These are test scenarios and candidate task specifications; no tasks have been reserved, no volunteers have consented, and no user testing is claimed.

## User journeys

| Persona | Try this | Observe |
| --- | --- | --- |
| Curious reader | Start at [classical dynamics](../library/topics/classical-dynamics.md), compute an orbit and locate an open question. | Can they distinguish ordinary and shortcut clocks? |
| Returning researcher | Read the [capture investigation](../research/investigations/seven-step-capture.md) without reading the paper first. | Can they state the exact remaining proposition and find its proof source? |
| Lean contributor | Open [REL-21](../library/results/REL-21.md), find the exact declaration and pinned axioms. | Do they avoid reproving an existing theorem? |
| Independent reviewer | Compare the normalized equivalence to the physical-language summary and state the direction and conditions of each implication. | Does the resulting review have a precise scope, source revision and outcome? |
| Motivated Collatz investigator | Start at [Research](../research/README.md), choose a classical or variant question, find relevant existing work, and identify one useful next investigation or source comparison. | Can they pursue their own question without adopting the forcing program or learning Lean? |
| Independent author | Prepare a [formalized-result submission](submissions.md) without relocating their project; request listing only, or another optional route. | Can they supply a precise statement and immutable proof source, understand that listing is not verification, and avoid unwanted commitments? |
| Mathematical reader | Read the [common-futures topic](../library/topics/common-futures.md) and explain why a smaller B1 partner suffices only conditionally. | Can they distinguish matching phase, a whole-ray reduction, and a total induction cover? |
| Library editor | Read the [finite parity topic](../library/topics/finite-parity-words.md) and its linked result; identify a missing definition, incorrect inference or unnecessary duplication. | Can they explain the distinction between the odd multiplier and the exact multiplier, and propose a source-linked improvement? |

Use [existing contributor pilot #26](https://github.com/bruscaj/open-collatz/issues/26) to coordinate a small consenting trial when the draft is reviewed. Track completion, time spent finding the task, setup/coordination friction, review burden and integration outcome. Do not turn the exercises into research spam.

## Candidate bounded tasks

These are proposed candidates, not a second issue queue. Inspect current comments, declarations and PRs before marking any ready under the [existing task checklist](../docs/agent-task-checklist.md).

| Parent | Deliverable | Acceptance and limits |
| --- | --- | --- |
| [#23](https://github.com/bruscaj/open-collatz/issues/23) | Map REL-21's normalized equivalence to the formal declaration and distinguish the conditional physical transfer. | Source-pinned declaration, exact statement, correspondence or specific mismatch; no new proof needed. |
| [#23](https://github.com/bruscaj/open-collatz/issues/23) | [REL-03 prefix-preservation candidate](../library/results/REL-03.md#one-bounded-formalization-candidate): use the existing odd-multiplier lift to preserve all input parities before L. | Locate an equivalent declaration or prove the exact small lemma, with build/audit; do not claim the full parity bijection. Written derivation and name-based inventory scan are available; comprehensive overlap and readiness confirmation still required. |
| [#22](https://github.com/bruscaj/open-collatz/issues/22) | Independently review the guarded-versus-complementary induction interface. | A scoped human review of the actual proof and hypotheses, or a precise concern. Do not count AI review as independent human review. |
| [#7](https://github.com/bruscaj/open-collatz/issues/7) | Check the completeness and clarity of the new investigation summary against the public blueprint. | A source-linked correction, or a report identifying exactly what remains unproved; no claim of capture. |

The existing shrink-lap starter #3 has overlapping PRs #30 and #33 in the inspected baseline. Do not offer it as unclaimed work. The recurrence and two-clock starters also have related open PRs. Check fresh activity before recruiting.

## Intake dry run: an existing result

To test what the intake requires, use our own existing REL-21 as a **mock external submission**, not an actual external contribution.

- Statement: normalized global capture is equivalent to `B1FinalObligation` for the specified seven-step map.
- Source: [pinned public commit](https://github.com/bruscaj/open-collatz/tree/06e8d93207411941a134d4dbc3608b48d49e7f8a); `lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean`, declaration `Collatz.SevenStepCertificate.global_capture_iff_final_obligation`.
- Toolchain: Lean 4.24.0; [frontier pin](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/frontier/lean-toolchain).
- Reproduction: see [Lean guide](../lean/README.md#reproduce-the-checks), including the clean inventory audit. The [pinned inventory](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inventory.json) records propext, Quot.sound, Classical.choice for that declaration. Source and stored inventory were inspected for this dry run; no fresh Lean execution took place.
- Attribution and reuse: existing Open-Collatz contributors, with AI assistance disclosed in project sources; see [reuse and credit](reuse-and-credit.md).
- Limits: not unconditional capture, not ordinary Collatz convergence, not independent human acceptance. See the [result page](../library/results/REL-21.md).

In this dry run the hypothetical author requests source-linked listing only, with no independent replay, integration or collaboration request. The issue would still need triage before registration. The fields can be populated from existing public artifacts. Next, test a genuinely independent submission with author consent, a reviewed source revision and a safe verification environment. This mock intake establishes neither independent authorship nor the success of the external verification workflow.
