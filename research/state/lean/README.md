# Lean bridge and isolated reproduction benchmark

**Status:** experimental known-answer replay completed locally at Lean 4.24.0 and 4.27.0; no new mathematical theorem. The [2026-12-02 receipt](../NATIVE_REHEARSAL_20261202.md) records all five frozen-type checks, zero final placeholders and the historical transitive axiom sets. Full native Choir acceptance and a comparative contributor trial remain pending. This is an extension of the [research-state pilot](../README.md), not another claim registry or a scheduler. Do not publish these tasks as unsolved Open Collatz mathematics.

## Inputs and separation of concerns

- Historical assurance: [inventory at 06e8d93](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inventory.json), Git blob `dc794b934e8323ded51bfb42b8faf64871a4c911`. The existing [verifier](../../../lean/verify.py) records checked theorem types and transitive axiom lists for four historical projects. It does not record a complete proof dependency graph.
- [Selected inventory excerpt](inventory_excerpt.json): exact selected fields for 13 named theorems from the inverse and frontier projects, not the whole inventory. The copied fields were compared with the connector-returned selected records using deterministic sorted-key JSON and a 64-bit codepoint fingerprint (5242 codepoints, `92cc853cbb020396`); this is a transcription check, not cryptographic authentication. The full pinned Git inventory and source SHA-256 checks are stronger; the dated rehearsal ran them through the generator from a real clone.
- [Benchmark plan](common_futures.json) and [generated declaration blueprint](common-futures-blueprint.md): five established common-futures lemmas in [Physical.lean](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inverse/Collatz/Physical.lean). The five selected source references among these lemmas form a three-layer graph. These are proof-source references, not inferred logical sufficiency sets or elaborated dependency edges. The generator rejects changes to the source pin, mismatched source lines, inconsistent selected references, forward dependencies and tasks outside the root closure.
- [REL-03](../pilots/rel03.json) and [REL-21](../pilots/rel21.json): all four historical theorem references now resolve to selected exact inventory statements, source paths, versions and axiom lists. A conditional theorem is not proof of its premise. `B1FinalObligation` is a proposition definition and is not a proved theorem entry; the proposed REL-03 prefix-preservation signature remains informal. No automated acceptance or closure is introduced.

The historical inventory contains 825 named public source theorems (110 inverse, 624 frontier, 86 perturbed, 5 sprint). The public project's pinned baseline and current main were inspected through GitHub; main was `f8c41af77471fd6af2b8ab4fe9b2f42a9f83f502`. Standing issue [#23](https://github.com/bruscaj/open-collatz/issues/23) was open with no comments at inspection. The historical name scan returned 59 parity/lift/residue/related matches but is not a semantic search; do not mark REL-03 ready. The five known theorems instead test infrastructure without duplicating unsolved research.

## Run the bridge

From a checkout with the two prototype patches applied (Python 3.10+, Git):

```sh
python3 -m unittest discover -s scripts/research_state -v
python3 scripts/research_state/lean_bridge.py report
python3 scripts/research_state/lean_bridge.py report --format markdown
python3 scripts/research_state/lean_bridge.py --checkout . report
```

The first report works with only the selected cached excerpt. The `--checkout` report requires the full immutable source commit to be available in local Git history. It compares the exact inventory blob, project metadata, each selected declaration record, each referenced source SHA-256 and source line at the pin; no working-tree substitutions. The report still states `fresh_lean_build: false` and `native_adapter_tested: false`.

## Two distinct scratch workspaces

Use new directories outside the repository. The generator does not install anything, run Lake, access the network, publish files or edit the source project. It copies the pinned upstream licence into the scratch project.

```sh
python3 scripts/research_state/lean_bridge.py --checkout . benchmark --out /tmp/oc-common-futures-benchmark
python3 scripts/research_state/lean_bridge.py --checkout . blueprint --out /tmp/oc-common-futures-blueprint
```

**Benchmark:** a standalone Std-only Lake project using `lakefile.toml`, with the original namespace and exact `run` and `Reaches` definitions extracted from the pinned file. The TOML configuration is required by Choir's native comparator; it builds under both tested pins and changes no Lean text. The five historical printed theorem types are frozen, each with one intentional `sorry` placeholder, only in this scratch directory. It imports no solved Open Collatz modules. `pilot.json` records the exact printed types, hashes, axiom references and dependencies. Run `lake build` with Lean 4.24.0 first to check that each fresh scaffold elaborates. A build containing placeholders is not proof acceptance. A fresh closed proof, exact statement comparison, allowed transitive axiom audit, proof-diff review and the actual selected framework's native gate are all required. The source proof is public; use identical reference-access rules across experimental arms. This measures coordination/reproduction, not independent mathematical discovery. A later controlled study can use unseen variants with explicit consent and an agreed protocol.

**Blueprint:** a separate documentation overlay of the original *proved* `Physical.lean` file; inserts `import Architect` and seven `@[blueprint]` annotations (two definitions, five theorems). No explicit dependency override is inserted, so a successful LeanArchitect extraction can be compared with the source-inspected graph. It does not change the pinned production project or historical proof inventory. [LeanArchitect at b33b65f](https://github.com/hanwenzhu/LeanArchitect/tree/b33b65f8623a5315d47e95970015cb69c45548e8) is Apache-2.0 and pins Lean 4.24.0, unlike current main (4.37.0-rc1 at inspection). Its [Lake configuration](https://github.com/hanwenzhu/LeanArchitect/blob/b33b65f8623a5315d47e95970015cb69c45548e8/lakefile.lean) defines `:blueprintJson` and `:blueprint`; its batteries and Cli dependencies reference v4.24.0. This is source-level compatibility, not a demonstrated build. In the isolated trusted workspace only, review dependencies and generated lockfile, then run:

```sh
lake update
lake build
lake build :blueprintJson
lake build :blueprint
```

Inspect `.lake/build/blueprint` for actual declarations, statement/proof dependencies and readiness markers. The selected proof references need not equal the complete elaborated graph. Record missing or additional edges and their provenance. No source migration or dependency upgrade on main is justified by this experiment alone.

## Earlier verification checkpoint (superseded where the dated receipt records execution)

- The prior sprint's 17 tests and 18 bridge tests pass locally (35 total). The bridge's full pinned-Git reader is exercised using a synthetic repository; that test does not verify the real public commit.
- The exact public `Physical.lean` bytes reconstructed from the GitHub connector match both its historical SHA-256 (`eec783e5f87f1ba8418ad85997cd44c6f6f92443fad36add61c6776c65f1b770`) and its Git blob (`8693accec74e0a534994a6e3cf50b6a848e07e52`). Against those bytes the Python generators confirm five proof references, five intentional benchmark placeholders, seven documentation annotations and preservation of all original source text in the overlay when the added import and tags are removed.
- No Lean or Lake is installed in the current runtime and local GitHub DNS resolution failed. The full public Git checkout, pinned Git inventory replay, external dependency installation, elaboration, LeanArchitect extraction, trust-gate execution and contributor trial are pending. The patch does not contain the scratch Lean files, intentional placeholders, full inventory copy or generated Lake outputs.

## Sprint 3 update and subsequent rehearsal

See the [native Choir wire pilot](../choir/README.md). Choir's kernel comparator requires Lean >=4.27; the scratch generator supports explicit `--experimental-lean-427` for the benchmark only. The historical 4.24.0 mathematical payload and documentation overlay remain unchanged. The experimental scaffold has identical Lean text and theorem targets. The [subsequent rehearsal](../NATIVE_REHEARSAL_20261202.md) built the known answers at both pins and fixed only the benchmark Lake format. A kernel-comparator verdict is still blocked by the host's Landlock support. Choose one toolchain for all comparative arms only after full native checks.

## Next implementation gate

1. The benchmark has now been generated from the actual clone, built with all five known answers, and checked against the frozen types at both tested pins. Repeat those checks for a new experimental pin or seed. Build the still-unexecuted documentation overlay and inspect its real JSON output. Fix compatibility issues in scratch, not in the historical Lean tree.
2. Use the *same* benchmark definition, exact theorem targets and reference-access rules for the GitHub-only, Choir and Open Proof Network trials. Record each framework's native task IDs separately. Do not enable the existing volunteer queue or two schedulers on the same work.
3. Inspect the native Choir task builder and trust gate; use its own task parser and publication controls, not a locally imitated gate. For Open Proof Network, validate actual target/assembly admission, fidelity, revision and failure-artifact semantics in an isolated test service if available. Neither arm is ready for live publication. Record explicit consent and maintainer authorization before running a contributor trial.
4. Compare accepted proofs, statement fidelity, duplicate attempts, contributor setup, review minutes, compute consumption and reusable failed work; no throughput claim until we have actual comparable measurements.

Run the existing manifest and verification gates on a real checkout before a merge. The prototype is intended for draft-PR review; no live framework or proof-work publication is authorized by it.
