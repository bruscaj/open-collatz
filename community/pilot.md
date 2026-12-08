# First contributor pilot

A small pilot should establish that the new organization helps actual people. Do not start broad recruitment yet. These are test scenarios and candidate task specifications; no tasks have been reserved, no volunteers have consented, and no user testing is claimed.

For the current source/website cutover, evidence gates and first-round records, use the [pilot release checklist](pilot-release.md). The [announcement draft](pilot-announcement.md) is for a limited invitation after that checklist passes. The scenarios below remain the candidate exercises, rather than a new task queue.

Use the [public-value portfolio](../docs/research-priorities.md) to balance the trial. Invite voluntary choice among independent classical reading/review, reproducible computation, symbolic/polynomial exploration, formalization, and existing specialist work. The legacy forced-map scenarios below remain useful tests but should not dominate the first round. Ask whether participants found the activity interesting or enjoyable and would choose to continue, separately from measured friction and reviewed mathematical outputs. No pilot commitments or partnerships are created here.

## Optional shared research focus

Invite interested participants to discuss [current focus candidates](../docs/research-priorities.md#current-focus-candidates--worked-planning-example), explain which next mathematical step they find promising, suggest alternatives, or volunteer for an optional role. Do not force a vote or use enthusiasm as proof evidence. If there is a consenting coordinator and review capacity, use the [focus decision record](../docs/research-priorities.md#small-focus-decision-record) in #26 or the corresponding existing issue. Otherwise continue with independent exploration. A successful pilot may include an enjoyable session with no public output, as well as a bounded frontier investigation. Ask whether the choice process helped people pursue questions they cared about.

## Independent starter choices

Participants can try the [modulo-9 hitting exercise](../library/literature/modular-orbit-hitting.md), [classical inverse certificate laboratory](../library/literature/inverse-certificate-lab.md), [source-specific frontier reading targets](../library/literature/inverse-frontier-review.md), or a [polynomial example](../library/literature/polynomial-and-generalized.md). These are proposed activities, not claimed novel results, reserved tasks or participant assignments. Ask in [pilot #26](https://github.com/bruscaj/open-collatz/issues/26) if you want a reviewer or partner. Source-only independent contributions can use [the existing intake](submissions.md).

For classical cycle and formalization interests, the [external cycle review guide](../library/literature/cycle-formalization-review.md) gives a rational-cycle exercise and five source-linked independent review routes. Choose a short activity or one precise statement to compare; do not start a duplicate formalization before checking the existing project's own audit process.

For symbolic or automated reasoning interests, try the [mixed-base rewriting lab](../library/literature/rewriting-certificate-lab.md): a small arithmetic exercise, exact certificate replay and optional advanced review roles.

For probability, number theory or experimentation interests, the [stopping-time lab](../library/literature/stopping-time-lab.md) compares exact parity counts and actual trajectories, reproduces a small published census and gives independent review tasks.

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

The historical #3–5 starters are included in the single [integrated review candidate #30](https://github.com/bruscaj/open-collatz/pull/30), with #31–33 preserved as components. Do not offer duplicate implementation. For a first classical review, inspect current #122–123 and the live starter-issue filter. Check capacity and activity before offering tasks; #26 is the coordination route.

## Intake dry run: an existing result

To test what the intake requires, use our own existing REL-21 as a **mock external submission**, not an actual external contribution.

- Statement: normalized global capture is equivalent to `B1FinalObligation` for the specified seven-step map.
- Source: [pinned public commit](https://github.com/bruscaj/open-collatz/tree/06e8d93207411941a134d4dbc3608b48d49e7f8a); `lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean`, declaration `Collatz.SevenStepCertificate.global_capture_iff_final_obligation`.
- Toolchain: Lean 4.24.0; [frontier pin](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/frontier/lean-toolchain).
- Reproduction: see [Lean guide](../lean/README.md#reproduce-the-checks), including the clean inventory audit. The [pinned inventory](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inventory.json) records propext, Quot.sound, Classical.choice for that declaration. Source and stored inventory were inspected for this dry run; no fresh Lean execution took place.
- Attribution and reuse: existing Open-Collatz contributors, with AI assistance disclosed in project sources; see [reuse and credit](reuse-and-credit.md).
- Limits: not unconditional capture, not ordinary Collatz convergence, not independent human acceptance. See the [result page](../library/results/REL-21.md).

In this dry run the hypothetical author requests source-linked listing only, with no independent replay, integration or collaboration request. The issue would still need triage before registration. The fields can be populated from existing public artifacts. Next, test a genuinely independent submission with author consent, a reviewed source revision and a safe verification environment. This mock intake establishes neither independent authorship nor the success of the external verification workflow.

## Three-route source-level walkthrough (2026-12-02)

Inspection baseline: integrated draft [66a146b](https://github.com/bruscaj/open-collatz/commit/66a146bc30c3b7aff4d70d64a37a19b04131dac9). These are local mock inputs and editorial dispositions, not posted issues, external contributors, a UI rendering test, or independent human review. The mathematical examples are known or internal. Use the three proposed forms after the source release, and the manual [triage workflow](review.md#triage-an-independent-submission). No actual source publication, task reservation, or external execution was performed.

| Route | Representative input | Correct disposition |
| --- | --- | --- |
| Written argument without prior publication | For the unforced shortcut map, for integer k >= 1, n=4k+1 maps to 6k+2 and then 3k+1, strictly below n. Supply derivation in the issue; identify it as an elementary known identity, not a novel result. Hypothetical author credit and discussion-only scope, not a real author record. | Initial inquiry; point to classical/parity material. No DOI or external repository required. Do not invent an author or claim novelty; no curated entry from this mock. |
| Formal-result intake | Existing normalized REL-21 equivalence at 06e8d93207411941a134d4dbc3608b48d49e7f8a: `Collatz.SevenStepCertificate.global_capture_iff_final_obligation`, frontier Lean 4.24.0. Historical inventory records propext, Quot.sound, Classical.choice. Cite the original collective byline and exact scope; individual formalizer not established. Listing only, no fresh build. | Link existing REL-21; do not open a duplicate theorem task. Historical evidence only; conditional physical transfer and original Collatz convergence are not established by this equivalence. |
| Existing formalization link | At the same pinned revision, `Collatz.Physical.signed_parity_lift` in `lean/inverse/Collatz/Admissibility.lean`, Lean 4.24.0, shows a positive odd multiplier for shifts by 2^k q. Compare to REL-03's finite parity-word correspondence; source inspection only, unknown individual formalizer. | Supporting, not equivalent; refer to existing [REL-03](../library/results/REL-03.md) and [relationship guide](../library/formalization-links.md). No fresh Lean replay or new proof. |

Observed design gaps: the original independent-result form asked for a publication/version even for first public work; it now accepts an inline initial statement. The previous policy lacked a concrete disposition and destination for an external reference; use the existing topic/result page and a linked triage record, with no new catalogue. Discussion or listing alone does not authorize incorporation or execution. Formal-result intake now explicitly distinguishes historical receipts from fresh checks.

Negative controls for the maintainer walkthrough:
- A positive reply to a proposed reference is not proof verification, even if the artifact's name matches.
- A build report with sorryAx, a weaker theorem type or no exact source pin cannot establish the advertised checked theorem. Record the narrower supported statement or the missing evidence.
- Unknown credit or reuse terms can remain an inquiry or accurate citation to public material, not an invented byline or permission to copy; unresolved new bylines block curated inclusion.
- A contributor selecting no action gets inquiry only. Listing does not request integration, review or collaboration; do not reserve resources.
- A duplicate shrink-lap submission should be linked to the integrated #30 review, retaining the original #33 scope and credit, not turned into another proof PR.

For a real consenting trial: one ordinary contributor fills one route; a maintainer responds using the triage record; perform only the agreed checks; if accepted, review a small source patch, then record its exact revision and disposition. Capture actual setup/time, missing fields, corrections and reviewer effort. The mock walkthrough does not satisfy the roadmap's actual participant or human-review exit gates.
