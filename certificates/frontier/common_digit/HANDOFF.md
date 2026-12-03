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
- This handoff, the perturbation-distance source index, the existing full/all
  verifier's normal and optimized replay hooks, and the generated public manifest.

**Checks and finite coverage.** Python standard library only. The normal and
optimized commands below reproduce the full deterministic receipt:

```sh
python3 certificates/frontier/common_digit/verify.py --check certificates/frontier/common_digit/verification.json
python3 -O certificates/frontier/common_digit/verify.py --check certificates/frontier/common_digit/verification.json
python3 scripts/refresh_manifest.py
python3 scripts/scoped_ci.py docs
git diff --check
```

Both commands passed locally with the same complete saved receipt. The
mathematical check covers 74,250 vector children, 222,750 whole affine arm
replays, 334,125 one-step covariance entries, and three hostile controls. The
multi-step check covers 4,158 vector cylinders through depth six, 12,474 whole
affine arm replays, 1,782 accumulated covariance entries and 594 spread
identities. These are the new checker's stated finite scopes, not a replay of
the historical NPR-01 receipt. The proof supplies the general formulas.

No Lean source, theorem inventory, claim catalogue, manuscript, website,
volunteer service or participant data is changed. No new Lean or full manuscript
build is claimed. Hosted CI and human review are separate from local checks;
the PR must record the actual candidate and observed hosted status.

**Next step.** Use one named triple and the actual shared-cylinder law to compare
exact finite-horizon joint fusion propagation with state aggregation or
certified truncation. Record state construction, memory, solving and checking
costs along with a certified interval. The exact depth-six baseline here does
not establish that a numerical solver improves total work, and no agent
distribution benefit is claimed.

**Credit and AI use.** This reconstructs NPR-01 from the existing public work
under Jake S. Brusca's direction. Original project and cited-source attribution
are preserved. ChatGPT derived and wrote the public reconstruction, finite
checker, finite-time corollaries and source sweep. The physical checker was
written separately from the normalized formula and deliberately corrupted for
the rejection test; that implementation separation is not independent human
review. The parent's source review checked the child/covariance derivation.

**Human review requested.** Check the common-cylinder conditioning, positive
cutoffs, physical/normalized conversion and finite-time martingale argument.
No reviewer is recorded as having supplied that independent human review.
