# Reproduction and verification

Run the commands below from the repository root. This guide preserves the scope and source-pinned receipts for the existing releases; see the [project README](../README.md) for the broader research program.

GitHub dependency alerts cover the default branch. A separate weekly [website dependency audit](../.github/workflows/site-dependency-audit.yml) checks the `gh-pages` npm lockfile and the documented vendored PDF.js package for high or critical npm advisories. The workflow can also be dispatched manually. It does not automatically update dependencies or prove the site secure; when updating PDF.js, update the audit pin alongside the website's vendor record.

## Reproduce

GitHub Actions selects the verification scope from the complete PR diff. Changes
limited to known Markdown paths run the manifest and local documentation link
checks. Changes to the periodic-forcing manuscript source also rebuild and compare the
committed PDF. Changes to mathematical inputs, scripts, or CI, as well as an
uncertain diff, use the full suite. Pushes to `main` and manual dispatches also
run the full suite. The required `evidence` check reports the selected scope
and confirms that every selected job passed.

### Preserve the committed checkout bytes

`MANIFEST.json` checks file bytes, including line endings. The repository's
`.gitattributes` sets `* -text` to preserve the committed bytes on checkout and
check-in, including the existing CSV evidence that uses CRLF. This uses Git's
[documented no-conversion attribute](https://git-scm.com/docs/gitattributes#_text);
you do not need to change your global `core.autocrlf` setting. Preserve each
file's existing line endings when editing, and save Markdown and Python text
as UTF-8.

An older checkout may already contain converted line endings. Preserve your
edits and untracked reports, then create a fresh clone or a separate worktree
at a revision containing the attributes rule. Keep the old workspace until
your work is safely carried over. Run the documentation check on the fresh,
unchanged checkout before editing or refreshing its manifest. A new manifest
must describe intentional source changes; it must not hide checkout conversion.

### Native Windows contributor checks

Install Git, [Python](https://docs.python.org/3/using/windows.html) 3.10 or later,
Node.js 18 or later for the quick checks, and [elan](https://github.com/leanprover/elan)
for the four legacy Lean projects. From a clean repository root in PowerShell:

```powershell
py -3 --version
py -3 scripts/scoped_ci.py docs
py -3 scripts/verify.py --mode quick
elan toolchain install leanprover/lean4:v4.19.0
elan toolchain install leanprover/lean4:v4.24.0
py -3 lean/verify.py --check-inventory lean/inventory.json --output build/lean-verification.json
py -3 scripts/scoped_ci.py docs
git status --short
```

Use `python` instead of `py -3` if that command selects your Python 3.10+
installation. These commands do not require `make` or a `python3` alias. For
an intended documentation change, follow the staging and manifest-refresh
steps below using `py -3 scripts/refresh_manifest.py` and
`py -3 scripts/scoped_ci.py docs`.

The `windows-contributor` job in [the verification workflow](../.github/workflows/verify.yml)
is required for the full CI scope. It checks an unchanged checkout's manifest
and documentation, runs the existing 18 quick checks, builds and audits all
four legacy Lean projects with official pinned Lean 4.19.0 and 4.24.0, and
checks manifest cleanliness after writing the report. Use the required job's
actual outcome and preserved report for the exact tested revision; a source
inspection or a Linux run alone does not establish that the Windows path passed.
The Windows job does not cover the large C++ censuses, TeX builds, or the
separate external proof-assurance packages. Those retain their own commands,
required jobs and source-pinned receipts.

### Keep generated reports outside the payload

Write local Lean verification reports to `build/lean-verification.json`.
The existing `build/` exclusion keeps generated reports out of Git and the
public payload manifest. An older root-level `lean-verification.json` is an
unexpected payload file and blocks both checking and manifest refresh.
Preserve it under an unused name before continuing. For example, in PowerShell:

```powershell
New-Item -ItemType Directory -Path build -Force | Out-Null
if (Test-Path -LiteralPath build/lean-verification.previous.json) {
    throw "Choose an unused destination name to preserve both reports."
}
Move-Item -LiteralPath lean-verification.json -Destination build/lean-verification.previous.json
```

This example keeps the old report separately from the next run's output.
Keep unrelated or private files outside the checkout rather than adding new
manifest exclusions. If a workspace contains other work you need to preserve,
use a fresh clone or worktree for the unchanged-source check.

### Choose the smallest useful check for your contribution

A first contribution does not require a full research-suite installation. Reading,
discussion, a source-linked review, or reporting a precise obstruction may need
no code or PR. Use the [contribution routes](../community/README.md#find-a-first-contribution)
and [independent activities](https://opencollatz.com/literature.html#activities)
to find a task that fits your interests and available tools.

| Contribution | Useful local preflight |
| --- | --- |
| A Markdown explanation or citation | Inspect the source and scope. If making a PR, stage the intended files, refresh the manifest, and run the documentation check below. |
| An exact arithmetic checker | Run the task's named command on its recorded source revision. Report bounds, assumptions, exact output, and a failing-case control where applicable. |
| A Lean lemma | Use the affected project's pinned toolchain and a targeted build; identify the exact declaration, its statement and axiom output. See the [Lean guide](../lean/README.md#reproduce-the-checks). |
| A website change | Work on a branch based on `gh-pages`; use its [browser regression instructions](https://github.com/bruscaj/open-collatz/blob/gh-pages/README.md#browser-regression-checks). |

For a documentation-only source PR in a clean, scoped working tree, stage the
intended additions/edits (including new Markdown files), then run:

```sh
python3 scripts/refresh_manifest.py
python3 scripts/scoped_ci.py docs
```

The documentation checker inspects tracked Markdown paths and the exact payload
manifest. Inspect the staged diff and include the refreshed manifest in the
commit; do not include unrelated generated files or private material. For a
new checker or changed mathematical file, run its specific command first; use
`make check` as a wider local smoke check when feasible. Do not use Python's
`-O` mode unless that particular check explicitly supports it.

### What a hosted check means

- The complete PR diff, not just its title or newest commit, selects the hosted
  scope. A stale or uncertain base can conservatively trigger the full suite.
  Start on current main and reconcile your own branch when necessary; do not
  overwrite other contributors' history.
- A first-time fork contributor may see a workflow awaiting maintainer approval.
  This is a normal security boundary, not a judgment about the mathematics.
  Maintainers inspect untrusted changes before permitting execution; never
  share credentials or private data to get a workflow running.
- A green release gate means its selected jobs passed. It does **not** imply
  that every newly added checker was executed. If a checker should become
  maintained evidence, identify its exact command, a deterministic result
  or receipt, negative controls as appropriate, and where it will be invoked
  by the relevant verification entry point. Keep the change in scope and
  agree on integration with the reviewer.
- For a draft PR, record which checks ran, which did not, and what remains
  unresolved. Do not promise an independent human review or treat a finite
  computation or Lean build as verification of a broader mathematical claim.

### CI efficiency baseline (7 December 2026)

The [independent affine-root checker PR's full run](https://github.com/bruscaj/open-collatz/actions/runs/47961192759)
used about 131 summed job-minutes (12 successful executed jobs), while the
[governance documentation run](https://github.com/bruscaj/open-collatz/actions/runs/47966802928)
used about 0.33 summed job-minutes (three successful executed jobs). These are
observed execution durations from GitHub job timestamps, excluding skipped jobs;
they are not billing estimates. The original release verifier did not explicitly
invoke the three new affine-root review scripts at that PR revision. The
[starter-proof full run](https://github.com/bruscaj/open-collatz/actions/runs/47033996856)
used about 124.5 summed job-minutes.

This motivates a future scoped-check design audit: enumerate each evidence
package's complete inputs, shared scripts and dependency closure; make the
appropriate new checker invocation explicit; test changed paths, unknown
inputs, stale bases, failed checks and hostile scope-selection cases. Measure
the resulting runner work against full reproduction before proposing changes
to required gates. Until those checks and review are complete, keep the existing
conservative full-suite behavior and all required assurance gates.

**Scope correctness guard.** The ordinary-components catalogue checker reads
`LEADERBOARD.md` and other Markdown within its replay directory. A Markdown
change there is not purely editorial for verification purposes. The research
replay runner declares its complete copied input directories and rejects an
unregistered directory; scope selection conservatively sends every change in
those registered directories through the existing full suite. The documentation
link check still includes those files. Run `python3 scripts/test_scoped_ci.py`
for the scope/gate regression controls, also executed before the hosted plan.
This is a correction to a known input-boundary gap, not a new cheaper scope or
an exhaustive dependency audit. CI executes PR-head code; these controls catch
accidental scope regressions, not a malicious rewrite of the workflow or checker.
Maintain source inspection and the existing first-time contributor approval.

### Draft research replay — batch 1A

Full/all verification compares the exact scoped Node.js checkers (Node.js 18+, no external packages) with committed JSON receipts. These checks do not replace mathematical and attribution review.

- [First coefficient crossing and actual first descent](../certificates/research_migration/classical_first_descent/README.md): `node certificates/research_migration/classical_first_descent/verify.mjs`.
- [Inverse words and certificate algebra](../certificates/research_migration/inverse_word_algebra/README.md): `node certificates/research_migration/inverse_word_algebra/verify.mjs`.
- [Finite union certificate dynamics](../certificates/research_migration/finite_union_mortality/README.md): `node certificates/research_migration/finite_union_mortality/verify.mjs`.

### Draft research replay — batch 1B

Additional exact scoped checkers, included in full/all verification (Node.js 18+, no external packages):

- [Exact positive inverse fibers and forcing-word recovery](../certificates/research_migration/inverse_fiber_theory/README.md): `node certificates/research_migration/inverse_fiber_theory/verify.mjs`.
- [Finite affine-menu rank criterion](../certificates/research_migration/affine_rank_criterion/README.md): `node certificates/research_migration/affine_rank_criterion/verify.mjs`.
- [One-step robust inverse-potential ceiling](../certificates/research_migration/robust_inverse_potential_ceiling/README.md): `node certificates/research_migration/robust_inverse_potential_ceiling/verify.mjs`.

### Draft research replay — batch 2

Additional exact scoped checkers, included in full/all verification (Node.js 18+, no external packages):

- [Whole-ray uniform mergers, finite compiler and precision limits](../certificates/research_migration/whole_ray_partner_compiler/README.md): `node certificates/research_migration/whole_ray_partner_compiler/verify.mjs`.
- [Limits on predicting the two known forced basins from low bits](../certificates/research_migration/low_bit_basin_prediction/README.md): `node certificates/research_migration/low_bit_basin_prediction/verify.mjs`.

### Inverse-depth rate CI: cold dependency caches

The required `external-rate` job retains the full eleven-target verifier and
the unmodified full hostile-control harness. A successful cache download is
not guaranteed. The earlier successful run
[46551843875](https://github.com/bruscaj/open-collatz/actions/runs/46551843875)
downloaded 2,071 Mathlib cache files and built the clean project in about 30
seconds. In the cancelled attempt of
[46554982546](https://github.com/bruscaj/open-collatz/actions/runs/46554982546),
no cache files were downloaded, the clean build took about 1,405 seconds,
the positive full assurance gates passed, and the 60-minute job budget expired
during hostile fixtures. The required aggregate gate did not accept the
incomplete run.

The workflow now budgets 120 minutes and prepares the locked Mathlib module
targets listed in `lean/external_rate/cache-imports.txt` in the job's dependency
checkout. This uses Lake's standard explicit module targets. The existing
verifier and mutation harness copy the pinned dependencies into separate
temporary trees; they continue to compile all owned proof sources afresh.
There is no new persistent or cross-PR cache, no changed compiler or dependency
pin, and no reused owned proof output. The dependency preparation step fails
if it produces root-project proof artifacts. Full source checks, proof-closure
replay, frozen-statement comparison, axiom audits, and negative controls remain
mandatory. An absent or failed dependency preparation still fails the job.

The hostile-control step reports elapsed time and the latest command-log
filename/size every 60 seconds while preserving the subprocess exit status.
Artifacts include the workflow attempt number so a rerun does not overwrite a
previous partial receipt. The checked source/tree receipt remains authoritative.
Do not treat a progress message, a prepared dependency cache, or a partial
artifact as a passed verification gate. Measure a real cold-cache CI run before
applying the optimization to other packages; several other full jobs have a
60-minute budget, while the pressure job already allows 120 minutes.



Run commands from this repository's root. Requirements are Python 3.10 or later, Node.js 18 or later for the rational-shadow checker, a C++17 compiler for the exhaustive impulse censuses, Lean via elan with both pinned versions for formal checks, and a working TeX installation with `latexmk`, Latin Modern, AMS, geometry, microtype, graphicx, placeins, hyperref, cleveref, booktabs, and enumitem for the paper. Mathematical verification uses the Python standard library and does not download mathematical data. Building the paper uses the committed figure PDFs.

```sh
# Exact small and worked-example checks, stored-shard validation,
# both seven-step reconstructions, rational geometry, and hostile inputs.
# This does NOT rerun every large census.
python3 scripts/verify.py --mode quick

# Also regenerate all 1,271,626 inverse formulas, the complete six-impulse
# census, and two complete eight-impulse implementations.
python3 scripts/verify.py --mode full

# Also build/audit every Lean project and compile the manuscript from scratch.
python3 scripts/verify.py --mode all --report /tmp/collatz-verification.json

# Individual components:
python3 lean/verify.py --check-inventory lean/inventory.json
python3 scripts/build_paper.py

# Optional: regenerate all eight figures (separate plotting dependencies).
python3 -m pip install -r requirements-figures.txt
python3 scripts/render_figures.py
```

Install the toolchains, if needed, with `elan toolchain install leanprover/lean4:v4.19.0` and `elan toolchain install leanprover/lean4:v4.24.0`. For installations without elan, the verification runner accepts `--toolchain-419 /path/to/lean-4.19.0` and `--toolchain-424 /path/to/lean-4.24.0`.

Full reproduction checks **2,416,542** rooted six-impulse words and **2,383,451,629** rooted eight-impulse words. These are rooted representations, not distinct cyclic words. Exact acceleration makes the scans practical on a conventional machine, but runtime varies. The runner uses at most four workers; `--workers 1` reduces concurrency. A failed tool, unresolved trajectory, missing partition, overflow, or mismatched certificate fails the run. Assertion-based checks refuse Python optimization mode.

The eight-impulse quick checker validates every stored local witness and partition, including fields an earlier checker failed to validate. **Attaining witnesses and histogram consistency alone do not establish the universal upper bounds**; use full reproduction and the manuscript's exhaustive reduction. The independent arithmetic checkers are not described as Lean certificates.

## Figures and their interpretation

The paper contains eight reproducible figures: phase-indexed integer cycles, the eight affine return branches, a binary basin atlas and exact zoom, a finite-ensemble synchronization example, complex basin views, the real separator, three launch-phase sheets, and the seven-step merger.

Integer samples are labeled by exact finite replay. Complex raster colors are floating-point observations with an explicit magnitude guard and iteration limit; guard hits and budget exhaustion stay separately unresolved. The five attractors and the highlighted phase-dependent launch have independent rational certificates. The figure generator is not used to accept a mathematical proof.

`papers/periodic_forcing/figures/figure_inputs.json` records domains, budgets, exact input summaries, numerical class counts, and raster digests. The optional plotting versions are pinned in `requirements-figures.txt` and require Python 3.11 or later (tested with Python 3.12.14). Repeated rendering in that environment produced identical bytes for all eight PDFs and the input JSON. Different plotting libraries, fonts, or platform math libraries may produce different bytes or boundary pixels without changing the exact certificates.

## Layout and integrity

The project-wide overview is `paper.pdf`, built from `paper.tex` with `make paper` as described in [its build guide](../papers/overview/README.md). The separate periodic-forcing manuscript and its main source live in `papers/periodic_forcing/`, with program sections and figures alongside it and shared registers in `tex/`; rebuild it with `make periodic-forcing`. `lean/` contains pinned projects and the theorem inventory. `certificates/` contains exact data, checkers, and independent replays. `scripts/` supplies the unified entry points. `MANIFEST.json` lists every released file except itself with its size and SHA-256 hash. Hashes detect mismatches; they do not establish mathematical correctness. In `--mode all`, the release verifier rebuilds the periodic-forcing manuscript with a fixed source timestamp and requires it to match `papers/periodic_forcing/paper.pdf` byte for byte. The overview has its own clean-build and source-marker check and is not covered by that byte comparison.

The workflow in `.github/workflows/verify.yml` runs the all-mode command when this payload is placed at a GitHub repository root. The quick/all gates also run85 assurance metadata/hash/coverage mutations in normal and optimized Python, preserving the earlier regression checks; these are separate from the Lean proof hostile controls. Each result is traceable through [claims.json](../claims.json), and material release changes belong in [CHANGELOG.md](../CHANGELOG.md). The README and manuscript identify the author and describe ChatGPT’s assistance.

The [depth-one O3′ analytic package](../lean/external_analysis/README.md) has 14 frozen target proofs and an exhaustive 397-declaration audit. Its separate mandatory `external-analysis-h1` CI job performs source-bound replay, frozen comparison and hostile fixtures. Full checker results passed at `8524770` ([receipts](../verification/external_analysis/README.md)); later documentation/metadata heads require their own regression; legacy `--mode all` covers the legacy projects and all manuscripts, while the external proof jobs supply their own mandatory gates. The separate general-depth packages supply the literal density theorem, rate and computable infimum brackets.

The [finite-depth population library](../lean/external_population/README.md) supplies all22 frozen density/source-model proofs for arbitrary fixed positive depth and unrestricted real corrections. Its [written reconstruction](../lean/external_population/GENERAL_DENSITY_PROOF.md) explains the exact cylinders and both finite-tail transfers. The separate mandatory `external-population` job must pass full replay/comparison and hostile fixtures; local source build/axiom checks alone are lower assurance. This establishes the density foundation, with rate assurance and higher-depth optimization handled separately.

The population package passed full source-bound replay, frozen comparison, all six bundled checker modes and nine hostile controls at `8746e08` ([exact receipts](../verification/external_population/README.md)). All four required jobs passed there. New documentation/metadata heads remain subject to their own CI.

The [inverse-depth rate package](../lean/external_rate/README.md) proves all eleven required frozen statements, with a [self-contained reconstruction](../lean/external_rate/RATE_PROOF.md). At `1406f1a`, its fifth mandatory CI job passed all 765 theorem/helper closures, fresh source-bound replay, frozen comparison, six checker modes and ten hostile controls ([exact receipts](../verification/external_rate/README.md)). Finite optimization source proofs are now included separately, with their source-pinned full assurance at b5dcda3. The optional stronger liminf remains unproved.

All four pre-rate mandatory jobs also passed at `5775d77` (run `46100033792`), including all 43 legacy checks. This historical pass excludes the newly added rate package and subsequent manuscript changes.

The rate package passed its full independent gates at `1406f1a` in run `46101939355`: all 11 frozen statements, 765 theorem/helper closures, six checker modes in replay and comparison, and ten hostile controls. [Exact receipts and logs](../verification/external_rate/README.md) preserve this source pin. All five mandatory jobs passed there, including all 43 legacy checks. The paper records the successful rate and optimization snapshots separately. Later metadata heads require their own regression.

The [finite source bridge](../lean/external_bridge/README.md) now supplies all 25 frozen finite word/rung/reward/count proofs and a [self-contained reconstruction](../lean/external_bridge/FINITE_BRIDGE_PROOF.md). At5369dc97, all25 statements and357 theorem/helper closures passed full replay/comparison, six checker modes at both stages and13 hostile controls (run 46105619785, all six mandatory jobs passed). [Exact receipts](../verification/external_bridge/README.md) preserve that source pin. This foundation establishes no M4/R8/R9 pressure, entropy or differentiability result.

The [finite optimization package](../lean/external_optimization/README.md) adds all 15 required source proofs for the literal truncated graph, weighted cycle deletion, explicit actual-infimum sandwich and total computable dyadic approximation. Its [written reconstruction](../lean/external_optimization/OPTIMIZATION_PROOF.md) includes the executable program's correctness argument and precise prior attribution. At b5dcda3, the seventh mandatory job passed full replay/comparator/checker gates and 18 hostile controls, including three actual semantic rejections. [Complete source-pinned receipts](../verification/external_optimization/README.md) distinguish those results from ordinary compilation.

The [all-length fixed-reference distinction](../lean/external_unrestricted/README.md) is separate from intended rung-only M4. At c=1 its normalized count has liminf zero and limsup at least log10(2)/8, so the all-length fixed-B_r limit fails. All 23 frozen source proofs and 504 theorem/helper audits are included with a [self-contained argument](../lean/external_unrestricted/ARGUMENT.md). At source739a4f5, the eighth mandatory assurance job passed full replay/comparison, six checker modes in both stages, the positive full rerun and21 controls; all eight jobs passed ([exact receipts](../verification/external_unrestricted/README.md)). Later heads require their own regression. This does not settle the rung entropy, pressure or R9 questions.


The [critical-space support package](../lean/external_critical/README.md) adds12 exact supporting statements on the compactified configuration space and finite rooted laws, with a [self-contained argument](../lean/external_critical/ARGUMENT.md). Its21owned modules contain391declarations (12targets and379helpers), with32canonical model-origin entries including8opaque null values. At source `f6311a6`, all nine mandatory jobs and45regressions passed. The critical package passed full replay, trusted comparison, all six checker modes in both stages, its positive full rerun and18controls ([exact original archives](../verification/external_critical/README.md)). That historical pass is pinned to its exact source/tree; later heads require their own regression. This supplies no critical Gibbs law, full C01–C08, R8 regularity, M4/R9 resolution or numerical certificate. Earlier eight-job receipts certify their exact historical heads.


The [word and analytic pressure helper package](../lean/external_pressure/README.md) provides30finite WORD and34analytic targets with a [self-contained derivation](../lean/external_pressure/ARGUMENT.md). Its64owned modules contain1357declarations and77model-origin entries, including17opaque null values whose historical metadata is retained separately. All ten jobs passed at d1d641c/run46158942911. The pressure package passed complete source-bound replay, trusted comparison, six checker modes in both stages, a positive full rerun and22controls. [All ten original artifacts and the inspection](../verification/external_pressure/README.md) are preserved with API digests and exact source/tree binding. Later heads require their own regression. This does not complete canonical48, baseline/infinite-tilt bounds, entropy/Legendre, critical regularity, effective programs, the certified table or M4/R8/R9.
