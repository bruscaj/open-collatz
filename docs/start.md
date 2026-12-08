# Your first contribution

Choose a [contribution route](../community/README.md#find-a-first-contribution) or try an educational example below. For coordinated research contributions, pick one non-overlapping task and leave a note on its issue about the part you want to check; private learning or a source-only report does not need a public reservation. Jake S. Brusca is the initial triage contact. Use the [pilot thread](https://github.com/bruscaj/open-collatz/issues/26) for setup questions and feedback. Estimates below assume you already have the relevant tools installed.

For a broader selection, browse the [independent literature and mathematical activities](https://opencollatz.com/literature.html#activities) or the [source library](../library/literature/README.md). The examples below are optional learning and review routes, not a requirement to work on the founding forcing program. Before submitting a change, use the [smallest appropriate preflight check](reproduce.md#choose-the-smallest-useful-check-for-your-contribution); a full release-suite setup is not necessary for reading, discussion or a first bounded investigation.

## Try the classical map in your browser

Start at 7. For an odd value, multiply by 3 and add 1. For an even value, divide by 2. Predict the next two values, then check your answer in the [interactive exercise](https://opencollatz.com/contribute.html#first-orbit). This example uses the classical map. The paired recurrence below studies a different, periodically forced map.

## Find a useful reference

Choose a question in the [research catalogue](open-questions.md), or a claim in a paper, and look for a source that supplies background, a related result, or an earlier approach. Check whether it is already cited. Share a stable link, the exact section or theorem, and a short note on how its assumptions and scope compare. If you cannot inspect the source, say so. You can suggest it in an issue or add it in a small PR; the [citation guidance](../.github/CONTRIBUTING.md#find-and-check-sources) has the details. No coding or Lean setup is needed.

## Check a classical stopping-time example

For the shortcut map T(n) = (3n + 1)/2 on odd n and n/2 on even n, start at 3. The first four steps are `3 → 5 → 8 → 4 → 2`; the first value below 3 appears at step 4. The products of the multiplicative factors at steps 1 through 4 are `3/2`, `9/4`, `9/8`, and `9/16`, so the first product below 1 also occurs at step 4. Try another starting value and record both clocks and your arithmetic. This example illustrates [Terras's coefficient stopping-time question](research-directions.md#classical-3n--1-dynamics); checking examples does not prove it for all inputs.

## Reproduce one exact recurrence case

**Existing exercise / historical baseline.** Issue #5's direct-physical replay and corruption controls are included in [integrated PR #30](https://github.com/bruscaj/open-collatz/pull/30), preserving [component #32](https://github.com/bruscaj/open-collatz/pull/32). Inspect that work before proposing a distinct review. An unchanged replay is useful for learning, not a required submission.

**About 15–30 minutes.** Derive one case or inspect one existing corruption control. For optional reproduction of the historical baseline, use Python 3.10+ in a separate checkout of `bc757b01e18151e5c9705d54b478d9c2c0b62f3d` (see the [worktree instructions](quickstarts/first-task.md#choose-one-check)):

```sh
python3 -c "import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())"
```

Expect `12166` exact transition cases in the public baseline. Choose one phase and a negative offset or arm swap. Derive the two physical updates independently and compare them with the recurrence. For a concrete case, use the seven-phase schedule in the checker, phase 0, exponent 1, offset −2, and parity 0. Both multipliers are 3. The same-exponent formula gives twice the next offset as 3 × (−2) = −6, so the predicted next state is (1, 1, −3). Check that prediction independently. If useful and distinct, share the inputs, derivation, exact source revision and any discrepancy on the existing review thread; an educational replay can stay local. Questions about getting started belong in the pilot thread. [Issue #5](https://github.com/bruscaj/open-collatz/issues/5)

## Review one basin-algebra merger

**Existing exercise / review example.** Issue #4's replay is included in [integrated PR #30](https://github.com/bruscaj/open-collatz/pull/30), preserving [component #31](https://github.com/bruscaj/open-collatz/pull/31). Review one stated obligation rather than duplicate the replay.

**About 30–60 minutes.** With Python 3.10 or later, run `python3 certificates/frontier/basin_frontier/two_clock.py` from the repo root for the published exact replay. It prints a long JSON report; check `"status": "PASS"` and `"minimum_queries_compared": 19200` near the end. That bounded check is not a universal completeness proof. At parameter lift `v = 0`, the target example uses B1 parameters `t = 19` and `u = 16`. The normalized common state has height `183` in phase one, reached after 28 and 7 steps respectively. The report encodes affine families as `[coefficient, intercept]`: find the example with source intercept `19`, partner intercept `16`, and endpoint intercept `183`. Its separate `t` and `u` fields are large sampled parameters, not the `v = 0` values. Review the affine identities for all lifts `v ≥ 0`, including parity guards, the common phase, and the strict inequality `u < t`. Submit a short independent derivation or pinpoint a gap. [Issue #4](https://github.com/bruscaj/open-collatz/issues/4)

## Formalize a seven-step Lean identity

**Historical starter, not an unclaimed proof task.** Related [PR #30](https://github.com/bruscaj/open-collatz/pull/30) and [PR #33](https://github.com/bruscaj/open-collatz/pull/33) address this identity. Use it as a learning or explicitly coordinated review example. For a documented partial-formalization gap, see [REL-03](../library/results/REL-03.md).

**About 1–2 hours if you know Lean.** In phase two, the positive cylinder `z = 128q + 19` follows seven shrink steps to `q + 1` in phase two. For `q = 0`, the trace is `19 → 10 → 5 → 3 → 2 → 1 → 1 → 1`. Install Lean using [elan](https://lean-lang.org/install/), then open a new terminal and run `cd lean/frontier`, `lean --version`, and `lake --version`. The project pins Lean 4.24.0; elan selects it in that directory and may download it on first use. Run `lake build` and check the existing declarations. For review, inspect the exact declaration in #30 and its signed counterpart in #33; a source-only report is useful without a build. Optional reproduction must use the actual reviewed revision and report the build and `#print axioms` outcome. Do not create another proof merely because the draft is absent from main. [Issue #3](https://github.com/bruscaj/open-collatz/issues/3)

The [review guide](review.md) explains what to record. If you use an agent, the [AI contributor guide](ai-contributors.md) has a prompt for working through one task.

To share work underway, comment on its open issue with a first line beginning **Attempt:** followed by the case you are checking. Include an evidence link or command when available. The site surfaces recent public attempt notes with their author and date.
