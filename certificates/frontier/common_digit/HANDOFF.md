# Common-digit reconstruction handoff

**Issue and subtask.** [#17](https://github.com/bruscaj/open-collatz/issues/17):
derive both children of a three-arm common binary cylinder, state their parity
conditions and demonstrate dependence between arms. The standing research issue
remains open.

**Source.** Public main
`0780cf9a9cd01d9fe9e4f4f36a460a2a1ad93df7`, verified as the live main revision
before creating this isolated workspace. Inputs are the normalized model in
the [pair proof](../paired_recurrence/PROOF.md#1-exact-normalized-pair-chain) and
the NPR-01 entry of the
[public register](../../../tex/perturbation_basin_register.tex). The open PR
inventory and issue #17 comments were inspected before starting: no matching
common-digit contribution was present; PR #32 covers the distinct pair replay.

**Outcome.** Public reconstruction with an exact finite replay. The historical
NPR-01 result was already stated; its archived derivation/checker was not
included in the release. This contribution makes the elementary argument and
an independently written checker available using only public inputs. It does
not relabel the result as new or replace historical receipt counts.

**Result.** For any finite number of positive odd affine slopes, integer
intercepts, a shared source parameter and a common periodic binary schedule,
there are exactly two vector children. The written derivation specifies each
positive cutoff, physical phase and clock. Conditional on the uniform fresh
source digit, the growth covariance is `sigma*sigma^T/4`. Accumulated growth
covariance is the expected sum of these predictable matrices; pairwise
mean-square growth spread equals the expected number of unequal-intercept-parity
ticks. A concrete three-arm example has full-rank covariance after two ticks,
with determinant `1/16`, although each conditional one-step matrix has rank one.

**Changed files.**

- [PROOF.md](PROOF.md): derivation, examples, finite-time identities and scope.
- [verify.py](verify.py) and [verification.json](verification.json): independent
  signed-physical whole-ray replay, joint-law and prefix checks, and corruption
  controls that remain active under optimized Python.
- [LITERATURE_AND_NEXT_STEPS.md](LITERATURE_AND_NEXT_STEPS.md): source sweep,
  model distinctions and a conditional numerical boundary-value follow-up.
- [QUOTIENT_BENCHMARK.md](QUOTIENT_BENCHMARK.md),
  [quotient_benchmark.py](quotient_benchmark.py) and
  [quotient_verification.json](quotient_verification.json): exact first-arm
  quotient, full projected-law comparisons through depth fourteen, physical
  controls and a streamed fusion-only comparator.
- [quotient_timing_observations.json](quotient_timing_observations.json):
  separate local timing/allocation observations; not a deterministic gate.
- [GROWTH_SUMMARIES.md](GROWTH_SUMMARIES.md),
  [growth_summary_check.py](growth_summary_check.py) and
  [growth_summary_verification.json](growth_summary_verification.json):
  recoverable covariance and exact distance to a diagonal binomial law;
  finite observable checks reuse the existing dynamics.
- This handoff, the perturbation-distance source index, the existing full/all
  verifier's normal and optimized replay hooks, and the generated public manifest.

**Checks and finite coverage.** Python standard library only. The normal and
optimized commands below reproduce the full deterministic receipt:

```sh
python3 certificates/frontier/common_digit/verify.py --check certificates/frontier/common_digit/verification.json
python3 -O certificates/frontier/common_digit/verify.py --check certificates/frontier/common_digit/verification.json
python3 certificates/frontier/common_digit/quotient_benchmark.py --check certificates/frontier/common_digit/quotient_verification.json
python3 -O certificates/frontier/common_digit/quotient_benchmark.py --check certificates/frontier/common_digit/quotient_verification.json
python3 certificates/frontier/common_digit/growth_summary_check.py --check certificates/frontier/common_digit/growth_summary_verification.json
python3 -O certificates/frontier/common_digit/growth_summary_check.py --check certificates/frontier/common_digit/growth_summary_verification.json
python3 scripts/refresh_manifest.py
python3 scripts/scoped_ci.py docs
git diff --check
```

All six certificate commands passed locally against their complete saved receipts. The
mathematical check covers 74,250 vector children, 222,750 whole affine arm
replays, 334,125 one-step covariance entries, and three hostile controls. The
multi-step check covers 4,158 vector cylinders through depth six, 12,474 whole
affine arm replays, 1,782 accumulated covariance entries and 594 spread
identities. These are the new checker's stated finite scopes, not a replay of
the historical NPR-01 receipt. The proof supplies the general formulas.

The quotient follow-up reproduces exact fusion probability `205/2048` at
fourteen ticks and the entire projected state law at every preceding depth.
Its 6,114 states compare with 15,700 complete-state classes. It is nevertheless
slower in the local observations. A streaming integer-affine DFS computes the
same fusion event with fifteen stack entries and much less traced allocation.
Thus only exact retained-layer compression is demonstrated, not a task-level
speed or memory advantage. See the benchmark for counts, costs and controls.

The growth-summary follow-up corrects an overbroad limitation in the first
quotient report: absolute counts are discarded, but relative differences and
the known binomial marginals suffice for covariance. The quotient also gives
the exact total-variation distance to the fully synchronized binomial law:
`6915/8192` at fourteen ticks, so that approximation is still poor here. Equal
counts alone are not persistent and cannot replace the full-fusion stopping
condition. The new checks compare 45 binomial marginals, 135 covariance entries,
135 occupation identities and fifteen exact TV values through the same depth.
No timing advantage or independent dynamics implementation is claimed for them.

No Lean source, theorem inventory, claim catalogue, manuscript, website,
volunteer service or participant data is changed. No new Lean or full manuscript
build is claimed. Hosted CI and human review are separate from local checks;
the PR must record the actual candidate and observed hosted status.

**Next step.** Seek an effective joint tail/truncation bound or a further exact
state reduction that improves the attainable horizon under a stated resource
budget. The existing written pair argument already implies almost-sure fusion
for the named triple, and its tail order extends by a union bound; its constants
are not practical numerical cutoffs. Compare any proposed approximation with
the measured integer baselines, including streaming. No numerical-solver or
agent-distribution benefit is yet established.

**Credit and AI use.** This reconstructs NPR-01 from the existing public work
under Jake S. Brusca's direction. Original project and cited-source attribution
are preserved. ChatGPT derived and wrote the public reconstruction, finite
checker, finite-time corollaries, quotient benchmark and source sweep. The physical checker was
written separately from the normalized formula and deliberately corrupted for
the rejection test; that implementation separation is not independent human
review. The parent's source review checked the child/covariance derivation.

**Human review requested.** Check the common-cylinder conditioning, positive
cutoffs, physical/normalized conversion and finite-time martingale argument.
No reviewer is recorded as having supplied that independent human review.
