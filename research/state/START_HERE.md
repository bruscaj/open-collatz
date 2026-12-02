# First native framework session

**Small starting point.** Use native framework workflows before investing in a custom planner, allocation engine, dashboard or scheduler. This is a maintainer rehearsal on established mathematics, not recruitment, an open problem claim or deployment. Keep existing proof projects and toolchains unchanged. The advanced research-state and allocation prototypes are optional, not prerequisites for participation.

**2026-12-02 checkpoint:** [local native rehearsal and receipts](NATIVE_REHEARSAL_20261202.md). All five known answers build at 4.24.0 and 4.27.0 with the frozen types and historical axiom sets. Choir's native workspaces now generate, but its kernel gate is blocked by unavailable Landlock on this host; no accepted Choir contribution is claimed. OPN's tutorial passes the native offline local pregate, with explicit limits on Git diff enforcement and hosted isolation. Finish the host prerequisite and rejection controls before creating a real framework task. The small public pilot remains independent of this optional experiment.

## Choir: one scratch project, one task

Prerequisites: local Git, authenticated GitHub CLI, Python, uv and elan/Lean. Use the [pinned Choir setup and playbooks](https://github.com/Weber-GeoML/Choir/tree/75bc39e40c55542d445653356778c21ada4a66ff/docs/agents). Select a new private scratch repository name explicitly; never use the production Open Collatz repository as the bootstrap target. Install the exact upstream Choir checkout, not a hand-copied overlay.

From this source checkout, with historical commit 06e8d93207411941a134d4dbc3608b48d49e7f8a present in its Git history:

```sh
seed="$(mktemp -d)/common-futures"
python3 scripts/research_state/lean_bridge.py --checkout . benchmark --experimental-lean-427 --out "$seed"
(cd "$seed" && lake build)
```

This existing generator preserves the source licence, definitions and five exact historical printed statements. It intentionally includes five placeholders; successful elaboration is not a proof. The experimental scratch pin is Lean 4.27.0 because Choir's comparator requires at least 4.27 and an exact supported tag. See [the benchmark](lean/README.md), [five-theorem blueprint](lean/common-futures-blueprint.md), and [observed replay](NATIVE_REHEARSAL_20261202.md). The benchmark now uses `lakefile.toml`, which Choir's native comparator requires. Its v4.27.0 comparator and exporter must be built separately; a strict Landlock probe must succeed before running that tagged comparator, whose `--best-effort` fallback is unacceptable here.

After the scratch build succeeds, create a local seed commit. Include only source/configuration/credit files, never generated .lake files or secrets.

```sh
printf '.lake/\n__pycache__/\n' > "$seed/.gitignore"
git -C "$seed" init -b main
git -C "$seed" add .gitignore Pilot.lean lakefile.toml lean-toolchain pilot.json README.md UPSTREAM-LICENSE
git -C "$seed" commit -m "Frozen known-answer reproduction seed"
```

Run upstream [new-project.sh](https://github.com/Weber-GeoML/Choir/blob/75bc39e40c55542d445653356778c21ada4a66ff/scripts/new-project.sh) with `--from "file://$seed"` and your explicitly chosen new scratch owner/name. This creates a real private GitHub repository; the maintainer must authorize that command. Do not use `--public`. For an existing scratch repository resume instead of bootstrapping again. Inspect generated workflows, comparator support, branch protection and credentials boundaries. Before publishing tasks, set the scratch project's native `.choir/project.toml` [automation] merge = "manual" in a maintainer-reviewed commit. Do not start a continuous orchestrator loop or grant merge overrides. Native project setup and the worker's own join procedure belong to Choir's playbooks.

After the owner has reviewed that setup, the first task is `Collatz.Physical.run_add`, with no unfinished mathematical prerequisites in the five-target plan. Use the native CLI (fill in the actual scratch repo and current protected-base commit, not the historical source commit):

```sh
choir orch --repo "$SCRATCH_REPO" --prover lean4 create-task \
  --title "Reproduce run_add (known-answer starter)" \
  --target-file Pilot.lean --target-decl Collatz.Physical.run_add \
  --commit "$SCRATCH_BASE_COMMIT" --toolchain leanprover/lean4:v4.27.0 \
  --type prove --prose "Known existing mathematical result. Preserve statement; close only run_add. Original proof at 06e8d93 lean/inverse/Collatz/Physical.lean; credit Open-Collatz contributors."
```

Use Choir's native join, claim, submission and review steps for one consenting worker. Check actual required workflow outcomes and named kernel comparator match, source fidelity and target-specific transitive axioms. Remaining scratch placeholders are not solved. No auto-merge. A successful native gate and scoped maintainer review are the exit criterion, not a green aggregate with skipped checks. Test a controlled weakened-statement or open-hole variant only in the isolated rehearsal. Do not merge it. The source code is public, so this measures reproducibility, not proof discovery. Add the second independent target only when the first round has been understood.

## Open Proof Network

Use the native [quick start](https://openproofnetwork.org/docs/quick-start/) and [pinned tutorial gate](opn/README.md). First establish tutorial precheck (off-ledger) or the upstream local pregate. A local pregate is not hosted sandbox acceptance. An actual token or identity requires the participant's own consent, contributor certificate and licence acceptance; do not create an identity or claim in somebody else's name. No external Open Collatz target is proposed until the maintainer has a scoped exact theorem, reviewed source and permitted publication. The tutorial's Lean 4.33.1 pin differs from the Choir starter: do not silently treat the environments as matched.

## LEVER

Read the [paper](https://arxiv.org/abs/2610.11862v1) before deciding how to integrate it. LEVER is adaptive cost-aware AND/OR proof search, not a native task queue. The authors' exact Appendix D Lean file has now [compiled unchanged, with its type and axioms recorded](lever/rehearsal-20261202/README.md); that result checks the theoretical lemma only. An official runnable search implementation and a separate software licence have not been confirmed through the paper and first-author links. Obtain that official entrypoint before planning a reproduction on fixed small targets with the same source access, budgets and verification rules. Charge failed attempts and guidance costs. Keep experimental search theory outside the public contribution workflow until measured useful. Do not claim the existing hypothetical portfolio optimizer implements LEVER.

**Status:** local known-answer replay and bounded native local checks; full Choir acceptance and a contributor trial remain pending. No real Choir project, lease, worker PR, external OPN submission, identity or new mathematical result is created by this document. Start with one operator; measure whether a second contributor is actually useful. Existing ordinary GitHub and independent-result routes remain available.
