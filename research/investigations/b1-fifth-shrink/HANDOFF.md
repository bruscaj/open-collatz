# B1 fifth-shrink research handoff

## Target and baseline

This is a bounded subtask of [issue #7](https://github.com/bruscaj/open-collatz/issues/7):
determine whether finite pure-dyadic, fixed-clock, integer-affine smaller-B1
rows can finish the residue `19 mod128` left outside the original five
guards. The model is the fixed seven-step forcing system, with full phased
meetings and induction on the original positive B1 parameter.

The mathematical baseline is `18740962bd1271908032a4235423c2481181e234`.
The comparison contribution is [PR #143](https://github.com/bruscaj/open-collatz/pull/143)
at `569dc6a19aa805390220b23525d7336dcde2d5d8`. On 2026-12-13 a live overlap check found
that open B1 PR and no issue-7 comments; this package does not modify or
supersede its table. The current repository sources also contain the
earlier global bounded-clock and sparse-shrink arguments.

The audited Lean inputs match source commit
`95219feb8b01462a13f2939a88ad86f99bc3a1c3`. Main
`1c75546430da2ade8ebf325e34f0db8c886a9642` was then reconciled on the same
research branch. That main update changes only six documentation/manifest
files; all 37 audited frontier Lean source hashes and all three recorded
configuration hashes remained identical. The 825 prior public records were
compared again after reconciliation. These checks are recorded in the native
receipt; they do not claim a second native build.

## Outcome

**Written obstruction with exact checks.** Every eligible row finishing at
source clock `k` on an input `t` satisfies
`k>=v2(500337t+589213)+2`. A finite bank cannot cover all sufficiently large
inputs in the class. The proof explicitly permits eventual positive
domains and signed intercepts; it excludes only pure-dyadic source strides,
integer-affine partners, and fixed clocks with strict original-rank descent.

The result also includes an exact normal form after the fifth shrink and
two constructive scope checks: a mixed-stride merger at clocks `(7,7)` and
a later pure-dyadic merger at clocks `(33,12)`. No noncapture, ordinary
Collatz convergence, global seven-step capture, or optimal-clock claim is
made. No new claim ID or status promotion is requested.

## Files and reproducible evidence

| File | Purpose |
| --- | --- |
| [PROOF.md](PROOF.md) | Complete written arbitrary-clock argument and exact successor state |
| [check_dyadic_shadow.py](check_dyadic_shadow.py) | Independent exact arithmetic and affine replay |
| [dyadic-shadow-verification.json](dyadic-shadow-verification.json) | Reproducible output, source pins and checker SHA-256 |
| [README.md](README.md) | Scope, sources, credit and next task |
| [Independent audit](audit/INDEPENDENT_AUDIT.md) | Separate AI audit, source pins and reproducible controls |
| [Native frontier receipt](lean-frontier-verification.json) | Clean integrated build, exact Lean source hashes, declarations and axioms |

The standalone checker passed in normal and optimized Python. It audits
131,974 partner words at clocks eight through seventeen, exact fifth-shrink
instances with valuations seven through forty, protected prefixes through
clock 100 and both constructive whole-ray witnesses. Python optimization
does not disable its checks because it raises explicit exceptions rather
than relying on `assert`.

The separately implemented agent audit found no mathematical flaw. Its
checker and receipt are in `audit/`; it tests 10,000 positive inputs and
16,384 formal words, including the zero-clock partner at source clock
fourteen. It uses no imports from the main checker or project implementation.
Independent human review has not occurred. Both checkers are registered in
the existing temporary-copy research replay runner; its full invocation is
`python3 scripts/verify_research_drafts.py`.

## Integration and outstanding gates

One local integration workspace contains the coherent deliverable. The
mixed-stride module is integrated and passed a fresh native Lean 4.24.0
frontier verification. The exact commands, run on a temporary copy without
ambient build products or Lean search paths, were:

```sh
lake env lean --version
lake build
lake env lean -DwarningAsError=true FrontierAdversarial.lean
lake env lean -DwarningAsError=true Audit.lean
lake env lean -DwarningAsError=true Inventory.lean
```

The audit covered 33 modules, 630 named public theorems and 5,321 complete
theorem/helper axiom closures. All 825 prior public records were compared
and preserved; the six additions have the statements and axiom dependencies
in the linked receipt. The other three projects' source hashes matched their
accepted records; those projects were not rebuilt. The saved inventory's
historical step transcripts were retained and explicitly annotated.

Both standalone Python commands passed under optimization. All 38 registered
research replays passed with receipt comparisons, and all six existing
scope-selection regression tests passed. Final repository gates use:

```sh
python3 scripts/refresh_manifest.py
python3 scripts/verify.py --mode quick
python3 scripts/scoped_ci.py docs
```

Publication, upstream CI, acceptance and independent human review remain
separate from this local evidence. The Lean component does not formalize the
written obstruction.

No existing guards, rank definitions, or theorem statements are to be weakened.
Issue #7 remains open. No full release reproduction or independent kernel
run is asserted by the Python evidence.

## Next review and credit

Human mathematical review should check the pure-dyadic slope classification,
the two ternary-valuation exclusions, the four-shrink translation bounds,
and the finite parity refinement that permits rational evaluation. A useful
next theorem would handle the seven exact fifth-shrink phase families with
valuation-dependent clocks or a proved mixed-stride cover.

The project sources and PR #143 retain their existing credit. OpenAI
ChatGPT/Codex assisted proof development, code, formalization and agent
cross-checks; no human verification or new agreed human byline is invented.
See the [README](README.md#sources-overlap-and-credit) for exact sources and
the unresolved curated-attribution boundary.
