# Choir interoperability pilot — offline wire integration

**Status: experimental; native task serialization/intake passed, all five known proofs replayed locally, kernel acceptance blocked by host sandbox support.** The [2026-12-02 rehearsal](../NATIVE_REHEARSAL_20261202.md) records builds at 4.24.0 and 4.27.0, exact frozen types, historical transitive axiom sets, native workspace generation, and the strict Landlock failure. There are no live tasks or accepted Choir contributions. This pilot extends the [canonical research-state draft](../README.md) and the [isolated Lean benchmark](../lean/README.md). The existing volunteer queue and production projects remain unchanged. The five tasks reproduce established mathematics, not new Collatz conjectures.

## Upstream sources and trust boundary

Use [Choir at `75bc39e40c55542d445653356778c21ada4a66ff`](https://github.com/Weber-GeoML/Choir/tree/75bc39e40c55542d445653356778c21ada4a66ff), Apache-2.0. At this revision [protocol](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/gate/protocol.py) is 9; the task wire version is 1 (these are distinct). Reuse the actual [TaskRecord](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/gate/state/task_record.py), [serializer](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/orchestrator/tasks/serialize.py) and [intake parser](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/gate/state/intake.py), rather than implementing another YAML protocol. The local adapter extracts the eight needed upstream files from the exact Git commit into a temporary directory and invokes the pure serializer/parser in an isolated Python interpreter. It never calls `create_task_issue`, `gh`, a scheduler or a merge API. A trusted local Choir checkout and installed Python 3.11+, Pydantic >=2.6 and PyYAML >=6.0 are required for that optional step. The rest of the prototype remains standard-library-only. No upstream source is vendored by this patch; review Choir's lockfile/dependencies before installing.

An isolated interpreter and pinned sources are not an OS sandbox. Only use trusted code/dependencies; do not run third-party builds in an environment with secrets or privileged credentials. No production overlay is installed. Read the upstream [setup guidance](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/docs/agents/orchestrator-setup.md) before any live scratch-repository installation; the generated workflow set is more than a copy of Choir's own `.github/workflows`.

## Distinguish historical source from the task pin

The historical proof/inventory pin remains `06e8d93207411941a134d4dbc3608b48d49e7f8a`, Lean 4.24.0. A task must instead pin the separate scratch repository's **actual initial commit**, containing the five intended proof placeholders and the agreed shared definitions. The adapter verifies the immutable historical inventory and source, regenerates the expected scratch baseline and compares every generated scratch file and the original licence against the given scratch Git commit. It refuses the known production repositories, missing or abbreviated commits, a reused historical pin, the source checkout as a scratch checkout, and altered frozen files. It does not verify remote existence, extra scratch files or the deployed workflow/branch-protection policy; these require a separate maintainer check. It is intentionally initial-seed-only. After proofs land, reuse Choir's repinning/lifecycle tools; do not reset the scratch state or republish tasks from this initial adapter.

## Dependency mapping

Choir's `deps` are positive GitHub issue numbers; canonical task IDs are not those numbers. The adapter emits a wire record only for an unmapped task whose prerequisite issue IDs were supplied. Already mapped tasks do not generate another issue. An issue mapping is not readiness, a completed proof, a reservation, or evidence that the issue actually exists. Choir owns live availability and leases. The manual ledger is scoped to one scratch repo, full initial commit and toolchain to avoid reuse across benchmark arms. The operator must check actual issue bodies, exact targets, dependencies, scope and non-duplication before manually recording a mapping.

| Initial stage | Draft records | Remaining inputs |
| --- | --- | --- |
| No mapping | run-add, target-invariant | Issue IDs for both |
| Roots mapped | reaches-prepend, reaches-tail | Actual issue IDs for the two derived nodes |
| Derived nodes mapped | coalescence | Actual issue ID for the final target |

`native_record` is a draft in-memory representation; `native_body` is present only after upstream serialization and parse succeed. `publication_enabled` is always false. No automatic task selection or closure is introduced. All tasks share `Pilot.lean` for the initial experiment; conflicts between contributors on this file, repinning behavior and review effort are benchmark observations, not an assumption of conflict-free merges.

## Important verification incompatibility

Choir's [check policy](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/gate/checks.py) explicitly states that the Lean-specific `statement-equiv` check is advisory, while the kernel comparator [requires Lean 4.27 or newer](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/gate/verify/comparator.py). Below that floor, the comparator [workflow](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/templates/workflows/verify-comparator.yml) intentionally finishes green without running the audit. The source calls the template unvalidated on a live project. A green rollup is not sufficient for Open Collatz. Even on newer versions require the actual comparator `match` outcome, not merely a successful job; not-applicable/not-run and tool failures are not proof evidence.

The scratch generator offers an explicit experimental Lean 4.27.0 port, with unchanged `Pilot.lean`, unchanged theorem targets/hashes, and separate scratch-toolchain metadata. Both benchmark variants now emit the same `lakefile.toml`; the previous `lakefile.lean` caused the actual native comparator CLI to fail before generating a workspace. The [matching comparator tag](https://github.com/leanprover/comparator/blob/v4.27.0/lean-toolchain) and matching exporter build separately and the five closed known answers build, but kernel-comparator acceptance is still **not demonstrated**. At v4.27.0 the template's combined exporter build target is absent, and the comparator hardcodes `--best-effort`; this host has no usable Landlock. See the [captured failures and next host prerequisite](../NATIVE_REHEARSAL_20261202.md#native-choir-gaps-found-by-execution). LeanArchitect's original 4.24.0 overlay and production sources remain on their pins. Select a common toolchain for all comparative arms only after the native acceptance checks pass; do not weaken them to obtain a green job.

The adapter emits a manual-review policy and a proposed `.choir/verify.toml` with whitelist and block policies, not an installed config. The upstream config is read from protected base. Require a clean rebuild, statement immutability, exact statement-equivalence evidence, axiom honesty, no new sorries, actual comparator match (or a separately reviewed equivalent exact-statement audit for the old toolchain), and a target-specific transitive axiom audit. Use the generated `#print axioms` probe in a maintainer-authored file outside the worker-controlled tree with a clean trusted build of the tested merge revision. Require a successful command and a named target result with no `sorryAx` or unapproved axioms; the allowed baseline set is `propext`, `Quot.sound`, `Classical.choice`. The probe is not a statement-equivalence check. The upstream [trust report](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/gate/verify/trust_report_cli.py) is informational; inspect its contents and do not infer closure from exit code alone. Require maintainer diff and mathematical review. No acceptance code is introduced.

Before live fork PRs, review the actual generated workflows, sandbox enforcement, credential exposure, required checks, and third-party dependency pins; the inspected comparator workflow builds landrun from `main`, and uses tag-based dependency/action references. Treat these as deployment review items. Do not execute a worker-controlled workflow with secrets or privileged permissions, and do not enable automatic merge.

## Reproduce the dry run

From a real checkout containing this draft, using a new directory outside the source checkout:

```sh
python3 -m unittest discover -s scripts/research_state -v
python3 scripts/research_state/lean_bridge.py --checkout . benchmark --out /tmp/oc-choir-historical
python3 scripts/research_state/lean_bridge.py --checkout . --experimental-lean-427 benchmark --out /tmp/oc-choir-experimental
```

Review the generated files. Build and audit each intended baseline in a trusted disposable environment; no build is performed by either Python generator. Select a common toolchain for all experimental arms. Prepare a separate scratch Git repository, commit the baseline and the reviewed Choir overlay, and record its full initial commit. Keep the baseline files byte-identical. Set `SCRATCH` to the chosen path and `SCRATCH_REPO` to the intended owner/name of that separate repository (not the historical repository). Do not create an actual remote without permission.

```sh
PIN=$(git -C "$SCRATCH" rev-parse HEAD)
python3 scripts/research_state/choir_bridge.py --source-checkout . \
  --scratch-checkout "$SCRATCH" --scratch-repo "$SCRATCH_REPO" \
  --scratch-commit "$PIN"
# Optional: add --choir-checkout /path/to/trusted/Choir to render and parse native bodies.
# To exercise the real wrapper, use the same interpreter with installed dependencies:
OC_CHOIR_CHECKOUT=/path/to/trusted/Choir python3 -m unittest discover -s scripts/research_state -v
```

A ledger supplied with `--issue-map` must contain exactly `schema` (integer 1), `project_ref` (the exact repo, commit and toolchain fields emitted in the initial preview), and `issues` (object mapping task IDs to unique positive issue numbers). An empty `issues` object is valid. Copy the actual numbers only after checking real issue records; do not use the synthetic numbers in the smoke receipt. Draft rendering does not publish anything, even with an issue ledger and Choir checkout. Use the actual native Choir publication API separately only after explicit authorization, an approved scratch setup, and completed preflight checks.

## Test evidence and limits

- Default regression suite: **60 passed, one optional full-checkout native-wrapper test skipped** (61 discovered). Includes scratch file tampering, scoped ledger mismatches, wrong source/commit, unsafe paths, dependency binding, duplicate IDs, blocked comparator, and separate experimental toolchain checks. Full pinned Git reader tested with synthetic Git history, not a complete Open Collatz clone.
- [Native wire smoke receipt](native-wire-smoke.json): the exact upstream `task_record.py`, `intake.py`, `serialize.py` files were reconstructed from connector reads and matched the three recorded Git blob SHA-1s. Executed them in an isolated scratch Python package with empty package initializers, Python/Pydantic/PyYAML versions recorded in the receipt. All five native task bodies round-tripped, including the dependency arrays, and four malformed records were rejected. Synthetic issue numbers and repo/commit values are clearly marked, not real tasks. This is stronger than a hand-written schema mock but does not exercise full checkout extraction, upstream package initialization, deployment, GitHub actions, claim arbitration or proof gates.
- Against the hash-verified historical `Physical.lean` bytes, both scratch toolchain choices produce byte-identical `Pilot.lean` (SHA-256 `70f161ac49a547752a8caa2e440164f4290b9a8e147b1e285302b29c75648569`) and identical five task metadata records. No Lean/Lake executable is available here and direct GitHub DNS fails; neither build nor comparator was run.
- At the original local smoke checkpoint, no source publication or manifest refresh had occurred. Full repository CI, real contributor trial, live Choir task issues, acceptance, merge, and external service activation remain separate gates.

## Next gates

1. In a real clone run pinned inventory replay, both scratch generators, and the optional native checkout test. Build the historical benchmark and candidate port, execute actual statement and axiom checks, and choose a single toolchain for the comparison. Run the LeanArchitect JSON extraction separately.
2. Review native overlay/CI/security in a disposable repo. With explicit consent, run adversarial PR fixtures: altered statement, changed shared definition, hidden `sorryAx`, missing/skipped comparator and valid proof. Test conflicting claims, release/expiry and safe repinning. No live participant before these gates.
3. Implement the equivalent Open Proof Network native admission/assembly adapter against the identical theorem specification; inspect actual API and verification contracts rather than guess the wire format. Then compare the three arms using common metrics and reference-access rules.

This repository draft remains disabled. Before integration, require the existing CI gates, native framework preflight, and maintainer review. Publishing a draft PR is not permission to activate Choir or publish tasks.
