# Your first contribution

Pick one task and leave a note on its issue about the part you want to check. Jake S. Brusca is the initial triage contact. Use the [pilot thread](https://github.com/bruscaj/open-collatz/issues/26) for setup questions and feedback. Estimates below assume you already have the relevant tools installed.

## Reproduce one exact recurrence case

**About 15–30 minutes.** The existing checker provides a baseline, so an independent implementation of even one case is useful. In the repo root, use Python 3.10 or later:

```sh
python3 -c "import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())"
```

Expect `12166` exact transition cases in the public baseline. Choose one phase and a negative offset or arm swap. Derive the two physical updates independently and compare them with the recurrence. Report the inputs, outputs, and any discrepancy. [Issue #5](https://github.com/bruscaj/open-collatz/issues/5)

## Review one basin-algebra merger

**About 30–60 minutes.** With Python 3.10 or later, run `python3 certificates/frontier/basin_frontier/two_clock.py` from the repo root for the published exact replay. At parameter lift `v = 0`, the target example uses B1 parameters `t = 19` and `u = 16`. The normalized common state has height `183` in phase one, reached after 28 and 7 steps respectively. Review the affine identities for all lifts `v ≥ 0`, including parity guards, the common phase, and the strict inequality `u < t`. Submit a short independent derivation or pinpoint a gap. [Issue #4](https://github.com/bruscaj/open-collatz/issues/4)

## Formalize a seven-step Lean identity

**About 1–2 hours if you know Lean.** In phase two, the positive cylinder `z = 128q + 19` follows seven shrink steps to `q + 1` in phase two. For `q = 0`, the trace is `19 → 10 → 5 → 3 → 2 → 1 → 1 → 1`. Use the Lean 4.24.0 project in `lean/frontier`. Start with `cd lean/frontier && lake build` and check the existing declarations. Submit the exact matching declaration if it already exists, or a small lemma with the build result and the output of `#print axioms` for that declaration. [Issue #3](https://github.com/bruscaj/open-collatz/issues/3)

The [review guide](review.md) explains what to record. If you use an agent, the [AI contributor guide](ai-contributors.md) has a prompt for working through one task.
