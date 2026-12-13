# Formal mathematics

Open Collatz develops a cumulative body of mathematics: precise definitions, reusable lemmas and theorems, and research questions with explicit assumptions. Lean is a way to **develop** mathematics as well as verify written arguments. A formal theorem can become an input to further research instead of being only an artifact accompanying a paper.

This is the reading and contribution map for the existing Lean projects, not a new theorem database or a single importable library. [Library](README.md) gives mathematical explanations; [Research](../research/README.md) gives questions and programs. The [claim catalogue](../claims.json) records connections between written claims and evidence; project inventories record exact declarations. They serve different purposes. Many declarations are supporting mathematics rather than individual claim records.

## Start contributing

| Your starting point | A useful contribution |
| --- | --- |
| I want to develop new mathematics in Lean | Choose a question or formulate a new one. State the model, definitions, exact proposition and hypotheses. Build a small reusable lemma or proof route; discuss it before a large integration. [Research](../research/README.md), [formalization issue #23](https://github.com/bruscaj/open-collatz/issues/23). |
| I want to formalize existing mathematics | Read the written claim and existing declarations; find an exact statement correspondence or a specific unproved step. [Formalization guide](../docs/formalization/README.md), [REL-03 example](results/REL-03.md#one-bounded-formalization-candidate). |
| I have an independent Lean theorem or library | Keep your repository. Submit one precise, source-pinned result; choose registration, independent checking, integration or collaboration. [Submit a formalized result](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml), [submission policy](../community/submissions.md). |
| I want to improve shared formal foundations | Identify a downstream use or duplicate definition/proof; propose an interface, compatibility theorem, better module boundary or reusable lemma. [Formalization #23](https://github.com/bruscaj/open-collatz/issues/23), [module organization #24](https://github.com/bruscaj/open-collatz/issues/24). |
| I do not use Lean | Written arguments, exact computations, counterexamples, source reviews and research questions remain welcome. [Community](../community/README.md). |

A formal-first investigation can begin with a definition or a conjecture stated in Lean. An unproved proposition, a challenge hole and a proof with unresolved assumptions are not a proved theorem. They can be useful research records when explicitly labeled. Use the ordinary research-question route for preliminary work, not a completed-proof claim. No contributor is obliged to write Lean before participating.

## Browse the formal mathematics

These are existing public projects, grouped by mathematical subject. The toolchain pins and independent project boundaries are intentional. The four legacy projects share a declaration inventory and use their original Lean 4.19.0 or 4.24.0 versions; the nine external-problem packages use Lean 4.35.0 with the dependencies specified in their own lockfiles. The latter packages have separate inventories and receipts. A named declaration can be reused only after checking the model, type, assumptions, imports and version compatibility.

### Signed dynamics, inverse counts and capture

| Project | Mathematical use | Exact entry points |
| --- | --- | --- |
| [inverse](../lean/inverse/) | Signed physical dynamics, admissibility, affine lifts, inverse counts and conditional seven-step capture. | [Legacy declaration inventory](../lean/inventory.json), [model and reproduction guide](../lean/README.md), [admissibility source](../lean/inverse/Collatz/Admissibility.lean). |
| [perturbed](../lean/perturbed/) | Periodic forcing, finite certificates and dynamical identities; see the exact types. | [Legacy declaration inventory](../lean/inventory.json), [scope and pinned build guide](../lean/README.md). |
| [sprint](../lean/sprint/) | Smaller separately pinned supporting project. | [Legacy declaration inventory](../lean/inventory.json), [scope and pinned build guide](../lean/README.md). |
| [frontier](../lean/frontier/) | Guarded reductions, repayment and precise remaining seven-step capture obligations. | [Legacy declaration inventory](../lean/inventory.json), [REL-21](results/REL-21.md), [B1 source](../lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean). |

The legacy inventory records 839 named public source theorems across the four projects in the current source candidate. That is a source-declaration count, not a count of distinct mathematical advances or complete paper-level proofs. The full audit also covers private and generated theorem declarations. See the source guide for the counting convention and the [bounded starter integration](../verification/agent_trials/starter-integration/README.md) for the separately scoped normalized and signed shrink declarations. The [typed coordinate bridge](../verification/agent_trials/starter-integration/coordinate-bridge.md) transports positive normalized trajectories, unequal-clock meetings and capture statements to the signed API, with exact domain conditions.

### Classical Syracuse finite-information potentials

| Project | Reusable mathematics | Exact declarations and assurance |
| --- | --- | --- |
| [Depth one](../lean/external_analysis/README.md) | Literal odd-seed density, infimum, nonattainment and enclosure at depth one. | [Inventory](../lean/external_analysis/inventory.json), [pinned receipts](../verification/external_analysis/README.md). |
| [Finite-depth population](../lean/external_population/README.md) | Dyadic cylinders, finite window weights and literal density for each fixed finite depth and arbitrary real corrections. | [Inventory](../lean/external_population/inventory.json), [pinned receipts](../verification/external_population/README.md). |
| [Inverse-depth rate](../lean/external_rate/README.md) | Positive lower and shrinking upper rate bounds, marker and cyclic normalization lemmas. | [Inventory](../lean/external_rate/inventory.json), [pinned receipts](../verification/external_rate/README.md). |
| [Finite optimization](../lean/external_optimization/README.md) | Strict-cycle deletion, finite graph optimization and computable brackets. | [Inventory](../lean/external_optimization/inventory.json), [pinned receipts](../verification/external_optimization/README.md). |

These four packages provide source-pinned results for the precise run-length-only information class of the O3′ investigation. They do not prove ordinary Collatz convergence, a general full-pair result, an exact closed form at every depth, or a sharp asymptotic constant. Read the [research context](../docs/general/related-problems.md) and exact source models before reuse.

### Ordered words, prefix constraints, bridges and pressure

| Project | Reusable mathematics | Exact declarations and assurance |
| --- | --- | --- |
| [Abstract prefix/depth](../lean/external_problems/README.md) | Integer profile and endpoint transports with explicit hypotheses; not a proof of the logarithmic-slope application. | [Inventory](../lean/external_problems/inventory.json), [pinned receipts](../verification/external_prefix/README.md). |
| [Finite bridge](../lean/external_bridge/README.md) | Actual logarithmic slope, strict rungs, finite word and reward transports, maximum. | [Inventory](../lean/external_bridge/inventory.json), [pinned receipts](../verification/external_bridge/README.md). |
| [Unrestricted all-length counts](../lean/external_unrestricted/README.md) | Nonconvergence of the specified all-length, fixed-reference count at c=1. Not a rung-only M4 refutation. | [Inventory](../lean/external_unrestricted/inventory.json), [pinned receipts](../verification/external_unrestricted/README.md). |
| [Critical-space support](../lean/external_critical/README.md) | Compact rooted-law and finite/infinite sector support, with conditional results and explicit topology. | [Inventory](../lean/external_critical/inventory.json), [pinned receipts](../verification/external_critical/README.md). |
| [Pressure support](../lean/external_pressure/README.md) | Finite word dictionaries, phase pressure, compact-tilt convergence, transports and integrated lower brackets. | [Inventory](../lean/external_pressure/inventory.json), [target map](../lean/external_pressure/target_map.json), [pinned receipts](../verification/external_pressure/README.md). |

These results provide reusable ingredients and exact obstructions, not complete solutions of M4/R8/R9. Do not combine target counts from packages that copy foundations as if all declarations were disjoint. Historical receipts identify the exact checked source; read the receipt rather than inferring assurance from a package title or a challenge specification.

## Follow a theorem into research

Two existing examples show why formal mathematics matters beyond verification:

- [Finite parity words (REL-03)](results/REL-03.md): `Collatz.Physical.signed_parity_lift` is an existing signed affine lift with a positive odd multiplier. The written finite parity correspondence has wider scope. One bounded candidate is prefix input-parity preservation; it may be derived from the lift or matched to an existing declaration. The full residue bijection is a separate target. [Mathematical derivation](topics/finite-parity-words.md).
- [Seven-step capture (REL-21)](results/REL-21.md): `Collatz.SevenStepCertificate.global_capture_iff_final_obligation` reduces normalized global capture to `B1FinalObligation`. That proposition is open. The proved equivalence is a reusable research reduction, not a proof of the conjecture. [Investigation](../research/investigations/seven-step-capture.md).

These are examples of choosing an interface or a specific gap, not assigned or guaranteed-unclaimed tasks. Check the exact declarations and active issues/PRs first. For a theorem missing from the reading catalogue, a precise mapping to its source and inventory is useful even if no code changes.

## Build reusable foundations

When proposing a maintained formal contribution, explain which later question or theorem it supports. Prefer a small precise definition, lemma, compatibility statement or interface over a new parallel implementation. Search existing declarations first. If a similar definition has a different domain, clock, phase convention, normalization or information class, prove the necessary correspondence before claiming reuse. A theorem may have a useful independent formulation without any new paper.

The projects are not currently one unified Lean package. Integration must preserve original toolchain/source pins and proof receipts, avoid silent changes to definitions or theorem types, and follow the applicable audit and dependency policy. Shared infrastructure may be developed incrementally when a real downstream use and compatible version exist. Do not import challenge holes or use unapproved axioms. Keep independent authors' repositories external by default; register or integrate only after the relevant review and author agreement.

## How to read the evidence

A definition or formal conjecture states a precise object or question. A checked proof establishes its elaborated proposition under its actual hypotheses and permitted dependencies. Statement correspondence, transitive axioms, reproducible builds and any required independent replay are separate from human mathematical review and novelty assessment. A successful build alone does not certify the advertised interpretation.

Use the [formalization guide](../docs/formalization/README.md) for task selection and [reproduction guide](../docs/reproduce.md) for the project's assurance procedures. The [review policy](../community/review.md) and [submission policy](../community/submissions.md) explain registration, review, credit and integration. External code is untrusted and is not executed automatically.

The Collatz conjecture remains open.
