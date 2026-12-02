# Local framework rehearsal — 2026-12-02

This is evidence for the optional experimental branch. The small public pilot can use the ordinary GitHub contribution and review route independently. These runs reproduce known mathematics; they do not establish a new Collatz result, independent proof discovery, a deployed framework, or a successful contributor trial.

## What advanced

The five common-futures theorems now have a complete local known-answer replay under both Lean 4.24.0 and the experimental 4.27.0 pin. The initial generated `Pilot.lean` still hashes to `70f161ac49a547752a8caa2e440164f4290b9a8e147b1e285302b29c75648569`. All five theorem statements and both shared definitions are unchanged. The final file has no placeholders, its five named transitive axiom sets match the historical inventory, and Lean checks each declaration against the frozen printed type.

The benchmark generator now emits `lakefile.toml`. This fixes a demonstrated interoperability failure: Choir's actual local comparator CLI exited 2 because it requires `lakefile.toml` at the protected base. Its native workspace generator now succeeds for every target. The generated mathematical payload is byte-identical to the earlier seed; the documentation overlay still uses its existing LeanArchitect `lakefile.lean` and historical pin.

**Choir proof acceptance remains blocked.** The host's strict Landlock probe fails with ABI v0. The official comparator at v4.27.0 hardcodes `--best-effort`, which can run without the required restrictions on this host. That fallback was not executed. Each native workspace run explicitly reported `not-run`; none is a comparator `match` or a full PR-gate result.

The Open Proof Network tutorial has passed the actual native local pregate on an exported graph snapshot. The run is unsigned, uses `runner: local`, and has no graph commit because the documented `--no-diff` mode was used. Its immutable statement/header, kernel replay, axiom, hazard, witness and dependency checks ran; Git diff enforcement and the hosted sandbox did not. See the OPN receipt below for the controls and assembly run.

## Immutable inputs

| Component | Pin used | Role |
| --- | --- | --- |
| Open Collatz source | [`06e8d93207411941a134d4dbc3608b48d49e7f8a`](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inverse/Collatz/Physical.lean) | Historical definitions, statements, proof bodies and attribution |
| Choir | [`75bc39e40c55542d445653356778c21ada4a66ff`](https://github.com/Weber-GeoML/Choir/tree/75bc39e40c55542d445653356778c21ada4a66ff) | Native serializer/intake, statement helper, trust probe and comparator workspace CLI |
| Comparator v4.27.0 | [`6c40ab4fd9cf81328877464bd49392e3f03be06c`](https://github.com/leanprover/comparator/tree/6c40ab4fd9cf81328877464bd49392e3f03be06c) | Built successfully; not invoked on proof candidates |
| lean4export v4.27.0 | [`590dec59d93ab6becdf16fdd8aee5abbb99cb856`](https://github.com/leanprover/lean4export/tree/590dec59d93ab6becdf16fdd8aee5abbb99cb856) | Built separately because it is not a target in comparator v4.27.0 |
| landrun v0.2.0 | [`e5fae4e87c180791cb61ad109b46c8514a1447e5`](https://github.com/Zouuup/landrun/tree/e5fae4e87c180791cb61ad109b46c8514a1447e5) | Official amd64 release binary, digest checked; strict prerequisite probe failed |
| OPN graph | [`b360f3b604378fd7362ce96bd1838a5383c40fb5`](https://github.com/thisisanameforsure/open_proof_network_graph/tree/b360f3b604378fd7362ce96bd1838a5383c40fb5) | Current tutorial snapshot at inspection; distinct from the older wire-spike pin |
| OPN network | [`029533477f5ee7027443934bd2b0cf9609a3f947`](https://github.com/thisisanameforsure/open_proof_network/tree/029533477f5ee7027443934bd2b0cf9609a3f947) | Exact tooling commit named by that tutorial's gate-spec |

The official Lean release archives were checked against the SHA-256 digests in GitHub's release metadata before extraction. Lean 4.27.0: `056e2dc8564fc064a801e69f3eb18c044b9b546bc8b0e5a2c00247f8a1cb8ce6`; Lean 4.33.1: `890afd185370f85666025b883914ab4f4b339136f8c96167b69cfb62aecaf235`. The landrun amd64 release digest was `2738aa171a83246d98a24ef8afa756512b1f013b6ca7dcc95313276f8d41a8d6`. No production toolchain was changed.

## Common-futures results

The historical proof bodies were read and reused, adding introductions for the benchmark's explicit `∀` binders. This is a known-answer baseline with source access, not a blind solving result. Proofs were filled one at a time in local commits, in dependency order.

| Target | Placeholders after fill | Transitive axioms at 4.24.0 and 4.27.0 | Choir source helper |
| --- | ---: | --- | --- |
| `Collatz.Physical.run_add` | 4 | `propext` | unchanged |
| `Collatz.Physical.target_invariant` | 3 | none | unchanged |
| `Collatz.Physical.reaches_prepend` | 2 | `propext` | unchanged |
| `Collatz.Physical.reaches_tail` | 1 | `propext`, `Quot.sound` | unchanged |
| `Collatz.Physical.coalescence` | 0 | `propext`, `Quot.sound` | unchanged |

The initial scaffold's five trust rows each contained `sorryAx`. After the final fill no selected theorem depended on `sorryAx`. A deliberately weakened `run_add : True` was reported `changed` by Choir's source immutability helper. That is a source-level rejection, not a kernel-comparator or native PR rejection. The Lean frozen-type checks bind each exact historical type to its named theorem; they do not substitute for the missing independent comparator replay.

The [Choir receipt](choir/rehearsal-20261202/receipt.json), [captured transcript](choir/rehearsal-20261202/transcript.txt), and [known-answer patch](choir/rehearsal-20261202/known-answer.patch) preserve the inputs and observations. The patch applies only to a freshly generated benchmark, outside the source repository. Keep its historical source attribution and `UPSTREAM-LICENSE`.

For replay, let `CHOIR` name the exact pinned upstream checkout and `TOOLS` the directory holding the official extracted Lean release. Python needs Choir's Pydantic/PyYAML dependencies. These settings select the same native modules and standalone Lean executable used by the receipt; no GitHub authentication is needed for the explicit local CLI.

```sh
export PYTHONPATH="$CHOIR${PYTHONPATH:+:$PYTHONPATH}"
export PATH="$TOOLS/lean-4.27.0-linux/bin:$PATH"
lean --version
# Inside a newly generated benchmark; PATCH is the absolute known-answer.patch path:
printf '70f161ac49a547752a8caa2e440164f4290b9a8e147b1e285302b29c75648569  Pilot.lean\n' | sha256sum -c -
git apply --unidiff-zero "$PATCH"
lake build
```

The zero-context patch is guarded by the exact input hash; it changes only the five proof placeholders. Copy `frozen-types.lean.txt` into that scratch directory as `FrozenTypes.lean`, then run `lake env lean FrozenTypes.lean`. For a historical replay, generate the baseline without `--experimental-lean-427` and select the official 4.24.0 binary directory instead. Each native comparator workspace is generated from explicit base/head commits as recorded below; generating one does not run the comparator.

## Hosted starter check and one-off workflow retirement

The [hosted starter run 46988451312](https://github.com/bruscaj/open-collatz/actions/runs/46988451312/job/143848530256) succeeded on exact head `a122e57dfa285736c33f8b2d95de7da0778cd509`, exercising the TOML benchmark generator under Lean 4.27.0 and pinned Choir `75bc39e40c55542d445653356778c21ada4a66ff`. Its logged receipt reports `run_add` changing from `sorryAx` to `propext`, the original statement `unchanged`, the weakened control `changed`, and four placeholders remaining. It explicitly records `full_native_pr_gate_run: false` and `live_task_created: false`. The [earlier starter run 46725149539](https://github.com/bruscaj/open-collatz/actions/runs/46725149539) also succeeded on `becdcb0f09317fb8cafc796442085bebea5f34f0`; neither run establishes full native acceptance.

The prior PR handoff called for retiring the active trigger after inspecting its verdict. With the new generator's hosted result now observed, the one-off `.github/workflows/framework-starter-smoke.yml` is removed. Its byte-identical [inert workflow example](lean/starter-workflow-example.yml) remains available for an explicitly authorized scratch replay. The required release-verification and site-snapshot workflows are unchanged. On this parent head, [site snapshot run 46988450859](https://github.com/bruscaj/open-collatz/actions/runs/46988450859) completed with its test job successful and its publication job skipped.

## Native Choir gaps found by execution

1. **Lake configuration.** Before the fix, `python -m gate.verify.comparator_cli --base-sha HEAD --head-sha HEAD --target-file Pilot.lean --target-decl Collatz.Physical.run_add --workspace-dir <fresh-dir>` failed with `fatal: path 'lakefile.toml' does not exist in 'HEAD'`, exit 2. After the fix the same native CLI materialized five applicable workspaces, with base configuration and sources read from immutable local Git commits. Without `--comparator-bin`, its expected outcome is `not-run`, exit 0. This outcome is not acceptance.
2. **Exporter installation.** Choir's [workflow template](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/templates/workflows/verify-comparator.yml) runs `lake build lean4export comparator`. At the official comparator v4.27.0 tag this fails `unknown target lean4export`. Separate `lake build comparator` and `lake build` in the matching official exporter checkout both succeeded. At this older tag the binaries must be discoverable on `PATH`; do not assume newer `COMPARATOR_*` environment-variable support.
3. **Enforced sandbox.** `landrun --rox / -- /usr/bin/true` failed before running its payload: `kernel supports Landlock ABI v0, but filesystem restrictions needs ABI v1`. The [tagged comparator source](https://github.com/leanprover/comparator/blob/6c40ab4fd9cf81328877464bd49392e3f03be06c/Main.lean) includes `--best-effort` in every sandbox command. A successful proof comparison after falling back to an unrestricted process would not satisfy the intended trust boundary. It was not attempted.

The next concrete step is a fresh unprivileged Linux host where a strict Landlock probe succeeds and a forbidden-write control fails. Install the exact comparator and exporter pins separately, keep their binaries and the verified landrun on `PATH`, and use the unmodified native explicit CLI with `--comparator-bin`. Require an actual `match` for a valid candidate and actual rejection of a weakened statement, an unfinished target and a changed shared definition. Use fresh comparator workspaces and retain complete output. Do not enable a live task or count this arm as accepted before those results exist. A later Choir repository, task, lease, worker PR and review cycle still needs its own explicit setup and consenting participant.

## Open Proof Network: native local evidence

The [pinned contributor guide](https://github.com/thisisanameforsure/open_proof_network_graph/blob/b360f3b604378fd7362ce96bd1838a5383c40fb5/AGENTS.md) defines the tutorial's exact statement and the local pregate's scope. The [pinned pregate entrypoint](https://github.com/thisisanameforsure/open_proof_network/blob/029533477f5ee7027443934bd2b0cf9609a3f947/gate/pregate.sh) uses ordinary local compilation; the hosted sandbox is a separate stage. The tutorial's pin is Lean 4.33.1, with no Mathlib.

Automatic approval review stopped the initial checkout-based pregate attempt because it flagged possible disclosure of locally authored proof data or metadata through optional HTTPS cache access. The [audited cache reader](https://github.com/thisisanameforsure/open_proof_network/blob/029533477f5ee7027443934bd2b0cf9609a3f947/gate/opn_gate/objectstore.py) is read-only and cannot upload, but that blocked route was not retried. Instead, the graph was exported at its exact commit without Git metadata, its gate-spec, statement and metadata bytes were checked against the snapshot, and the documented native `--no-diff` mode was used. [Native cache selection](https://github.com/thisisanameforsure/open_proof_network/blob/029533477f5ee7027443934bd2b0cf9609a3f947/gate/opn_gate/cache.py) returns before any network request when no graph commit is available. Dependency resolution used offline mode and the exact preinstalled toolchain; no hosted endpoint, token, claim, identity or service was activated.

For that invocation both `ELAN_HOME` and `OPN_ELAN_HOME` must name the isolated installation: the latter locates the executable, while the former locates its toolchains. An initial local step-1 failure exposed this distinction; setting both resolved it.

```sh
ELAN_HOME="$TOOLS/elan" OPN_ELAN_HOME="$TOOLS/elan" \
OPN_NETWORK_COMMIT=029533477f5ee7027443934bd2b0cf9609a3f947 \
UV_OFFLINE=1 UV_NO_DEV=1 \
"$NETWORK/gate/pregate.sh" --graph "$EXPORTED_GRAPH" \
  --target tutorial --node tutorial-and-swap --no-diff --out "$OUT" \
  --model "GPT-6 Astra Pro" --harness codex-cli
```

The [OPN receipt](opn/rehearsal-20261202/receipt.json) and captured native verdicts distinguish the positive proof, rejection controls and labelled-hole assembly. Every attestation is unsigned and local. With `--no-diff`, step 2 still checks the recorded statement hash, proof header/signature, node layout and allowed Lean commands; it does **not** check the submitted Git path diff. No authoritative merge, ledger credit, new live child node or target closure follows from these files. The tutorial is different mathematics and a different toolchain from common-futures, so its success is not an apples-to-apples framework benchmark.

| Native input | Outcome | What the native gate actually established |
| --- | --- | --- |
| Exact tutorial header; `intro p q hpq; exact ⟨hpq.right, hpq.left⟩` | pass, exit 0; steps 1, 2 and 4–8 passed | The complete tutorial proof passes the local checks, including fresh kernel replay |
| Weakened theorem `OpnProp.and_swap : True` | fail, exit 1, step 2, `proof-not-statement` | A compiling proof of a different statement is refused before replay |
| Original tutorial left as `sorry` | fail, exit 1, step 5, `axiom-not-allowed` | Compilation/replay alone does not close the task; the transitive `sorryAx` is rejected |
| Same exact parent with labelled `right : q` and `left : p` holes and `exact ⟨right, left⟩` assembly | pass, exit 0; step 4 explicitly reports `artifact-partial`, holes `right`, `left` | The parent follows from two recognized obligations; the holes are still open and the parent is not a completed proof |

The first positive run's kernel/metaprogram stage took 123.7 seconds including initial helper preparation. The later controls took approximately 0.7 seconds (header rejection), 69.1 seconds (unfinished-proof rejection), and 76.6 seconds (partial assembly). These are local setup/check times, not comparable framework throughput or contributor effort measurements. No paid model/API service was used for these checks.

## LEVER: exact official appendix replay

The [official v1 source archive](https://arxiv.org/src/2610.11862v1) includes `code/Lemma1.lean`, the 8,991-byte original file behind [Appendix D, Listing 6](https://arxiv.org/html/2610.11862v1#LST6). Its bytes match the HTML code download. The unchanged file compiled with the existing Lean 4.33.1 runtime; a separate import inspection reports `Lever.lemma1_exact_values`, `Lever.backup_sound` and `Lever.backup_le` depend exactly on `propext` and `Quot.sound`, with no `sorryAx`. The theorem assumes a rank-acyclic graph with natural-number edge costs and a value function satisfying the AND/OR backup equations; it characterizes exact least solution costs and absence of solutions.

The [preserved listing, attribution, commands and receipt](lever/rehearsal-20261202/README.md) identify authors Nihal Jain, Shuangjie Yao, Begum Cicekdag, Zhuo Zhang and Suman Jana, exact source hashes, printed type, captured outputs and the paper's CC BY 4.0 notice. No separate software licence is inferred. This is a replay of the authors' theoretical lemma, not the adaptive search algorithm or the paper's benchmark results. A bounded check of the exact paper and first-author links still did not confirm an official runnable search release. That release and its licence remain the next prerequisite for algorithm reproduction; no substitute search implementation was written.

## Next contribution experiment

First finish the missing Choir host checks. Then use one operator to rehearse a complete five-task record through each candidate route before inviting a second participant. The trial should answer whether a participant's result becomes an exact, reviewable contribution with acceptable effort. It should not reward framework count or generated task count.

| Item | Predeclared trial rule |
| --- | --- |
| Baseline | Ordinary GitHub issue/branch/PR, the same five frozen statements, and an explicit dependency checklist |
| Candidate arms | Native Choir with manual merge; native OPN only after exact common-futures target admission, witness and statement-fidelity review |
| Environment | One reviewed scratch Lean pin across comparative arms; production pins remain historical. Rebuild the five known answers on that common pin before the trial |
| Source access | Historical solutions available to every arm and participant; record access and any reused proof text consistently |
| Effort cap | At most two operator hours of initial setup per arm; first participant session at most 30 minutes on one prerequisite-free target; record unresolved setup rather than extending the cap silently |
| Work sequence | `run_add` and `target_invariant`; then `reaches_prepend` and `reaches_tail`; then `coalescence`. Start with one contributor; add a second only after the first lifecycle is understood |
| Acceptance | Exact target and unchanged shared definitions; clean relevant build; named transitive axiom audit with no `sorryAx`; actual native gate outcome; scoped maintainer review and credit with participant consent |
| Hostile controls | Weakened target, unfinished proof, changed shared definition, and an undeclared dependency; no accepted hostile control |
| Effort recorded | Setup minutes, worker active minutes, failed attempts, duplicate/conflicting work, reviewer minutes, CPU/wall time and any explicitly approved model cost; include failures and guidance |
| Review cap | Use 30 maintainer minutes per five-theorem round as an initial stop-and-reassess threshold, not a claimed measured benefit |
| Useful outcome | A reproducible accepted contribution and its review trail, or a precise rejection/postmortem with preserved work; no throughput claim from a single rehearsal |

The present run establishes a known-answer baseline and finds concrete integration gaps. A comparative result still requires the same benchmark, comparable participants and access rules, full native acceptance semantics, and measured effort. Recruitment for the small public pilot need not wait for this optional experiment.

## Local validation

`OC_CHOIR_CHECKOUT=<exact-pinned-checkout> python3 -m unittest discover -s scripts/research_state -v` passed all 68 tests, including the real five-task serializer/intake round trip. The benchmark built with the new TOML configuration at both 4.24.0 and 4.27.0. Every preserved receipt labels helper checks, native workspace generation, native local pregate and unrun gates separately.

`make check` passed with the 944-file manifest and the repository quick-verification scope. The known-answer patch was reapplied to a clean frozen input and reproduced the recorded final source SHA-256. Saved OPN verdicts agree with their exact unsigned attestations and cache receipts. The final evidence-only recording was followed by a manifest refresh and byte/hash check.

The later LEVER evidence and one-off workflow cleanup passed `python3 scripts/scoped_ci.py docs` with the refreshed 955-file manifest, relative documentation links, and `git diff --check`. The archived Lean source and inspection files were checked byte-for-byte against the replayed originals, and all archived SHA-256 entries matched. The inert starter example and required verification workflows retained their parent bytes. This follow-up did not change the executable mathematical implementation or rerun the full mathematical suite.
