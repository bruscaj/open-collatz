# Open Collatz

**A collaborative, open-source research project on the Collatz conjecture and related discrete dynamics.**

Open Collatz brings together mathematicians, hobbyists, programmers, and AI researchers to develop ideas, test them, review arguments, and turn useful results into reusable mathematics. We welcome work on the original conjecture, Collatz-type variants, and the theory connecting them. Periodically perturbed Collatz dynamics are our first research program; the project’s scope extends to any open Collatz-type problem.

Our long-term goal is a public body of research that anyone can inspect, reproduce, extend, and help formalize in Lean. Progress includes a new lemma, a counterexample, a carefully documented failed approach, a better experiment, or an independent review. **The Collatz conjecture and the central capture questions in our first program remain open.**

[Explore the project site](https://bruscaj.github.io/open-collatz/) · [Find a first task](docs/start.md) · [Read the contributor guide](.github/CONTRIBUTING.md) · [Join the discussion](https://github.com/bruscaj/open-collatz/discussions)

## Research goals and contributions

We are building four connected parts of the project.

| Area | What we want to build | Where to begin |
| --- | --- | --- |
| Open problem attempts | Precise questions, partial results, obstructions, and reproducible attempts that others can continue | [Problem catalogue](docs/open-questions.md) and [attempts](docs/problems/README.md) |
| Theory and studies | Reusable ideas about trajectories, perturbation distance, basin algebra, inverse dynamics, and related Collatz systems | [Theory guide](docs/theory/README.md) and [research roadmap](docs/roadmap.md) |
| Experiments and evidence | Exact checkers, finite certificates, and clearly bounded numerical explorations | [First tasks](docs/start.md) and [reproduction commands](#reproduce) |
| Formalization and review | Lean proofs of the mathematical results, manageable proof modules, and independent human review | [Lean progress](docs/formalization/README.md) and [review guide](docs/review.md) |

The [documentation hub](docs/README.md) connects these areas. The [standing work](docs/README.md#standing-work) tracks ongoing formalization, module organization, and review. New directions are welcome through an issue that states the question, relevant prior work, and a checkable first step.

## Find your way in

- **Mathematicians:** review an argument, contribute a lemma, identify a missing hypothesis, or propose a problem in the [research catalogue](docs/open-questions.md).
- **Hobbyists and curious newcomers:** start with [a small reproducible task](docs/start.md), explore an example, or improve an explanation. You do not need a proof of a major conjecture to contribute.
- **Programmers and Lean contributors:** improve a checker, reproduce a result, or formalize a precisely scoped statement in the [formalization guide](docs/formalization/README.md).
- **AI researchers and agent users:** use the [AI contributor guide](docs/ai-contributors.md) and [agent instructions](AGENTS.md) to investigate one scoped task, preserve the evidence, and submit work for review. Disclose AI assistance and verify generated claims.

Choose an [open issue](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen), check for existing attempts, and follow the [contribution workflow](.github/CONTRIBUTING.md#from-a-research-question-to-a-pull-request). Small pull requests and draft attempts are welcome. GitHub issues track work, discussions host questions, and pull requests carry reviewable changes.

## What counts as progress

Every contribution should state its assumptions, evidence, and remaining limits. Conjectures, written arguments, finite exact checks, numerical observations, and Lean-checked statements have different scopes. We record human review separately and identify the exact declarations covered by formal proofs. A checked special case or supporting lemma does not certify a broader claim.

**Formalizing the mathematical results in Lean is a project-wide goal.** Useful ideas and written arguments can enter the public record before formalization when their status is explicit. Passing CI checks reproducibility within its selected scope; mathematical review still needs people. See the [evidence requirements](.github/CONTRIBUTING.md#record-the-evidence), [Lean coverage](#lean-coverage), and [source-linked claims](claims.json).

## Current research and papers

The [paper library](https://bruscaj.github.io/open-collatz/papers.html) provides the manuscripts and reading interface. The first program studies the shortcut Collatz map with fixed periodic integer impulses and an explicit forcing phase, with dynamics continuing through zero. Other current work examines classical Syracuse potentials and admissible Collatz words. Each paper and claim retains its own hypotheses and proof status.

**Public research draft, updated 29 November 2026 (original snapshot 26 November).** Read [*Periodic forcing of the shortcut Collatz map* (PDF)](paper.pdf), [its TeX source](paper.tex), or the [claim-to-evidence map](claims.json). **Authors: Open-Collatz contributors.** [Jake S. Brusca](https://github.com/bruscaj) founded the project. OpenAI’s ChatGPT assisted with proof ideas, writing, code, Lean proofs, and review. See [reuse and credit](docs/reuse-and-credit.md) and [citation metadata](CITATION.cff).

The sections below document the current release and its verification boundaries. The [roadmap](docs/roadmap.md) and [open questions](docs/open-questions.md) connect this existing work to next steps.

## The current seven-step result

Every safe phased state is captured **if and only if** each positive B1 launch outside five explicit guards is captured. Here B1 means starting at physical height `6t−1` in phase one. The Lean proof verifies the equivalence, including a whole progression outside the guards. Proving capture on that complement remains open. [The exact Lean theorem](lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) · [Manuscript section](tex/frontier.tex)

Almost every B1 parameter in each fixed progression merges with its smaller neighbor. The parameters for which the argument gives no merger still matter for universal capture. A separate theorem puts an ancestor of each target inside every sufficiently large interval of fixed relative width. The release also includes regular-domain entry, signed phase comparisons, an alternative phase-two criterion, complete two-clock examples, and the independently replayable proof supplements. [Research update and evidence](certificates/frontier/README.md)

## Perturbation distance and basin algebra

The PDF now includes a ledger-based register of perturbation-design, perturbation-population, basin-algebra, nearby-trajectory, and related perturbed-word results, with each result ID, claim, evidence type, and remaining limit. The register distinguishes symbolic histories, selected inverse trees, typical-target statements, and actual positive-integer basin claims, and preserves Lean status where the ledger reports it (including PERT-02). Full derivations and private checker sources are not bundled; these summaries do not establish all-seed capture.

## Research update

The PDF now includes a separate update with the latest B1 residual and two-stage A3/N03 reductions, followed by scoped candidate results from several unmerged development drafts. The update distinguishes results with a Lean-checked counterpart in the development project from results with no Lean proof. The newer Lean source modules, draft checkers, and complete source papers are not included in this public repository; only the mathematical statements, evidence tier, and limitations are recorded here.

The bounded-grow inverse sieve, many-cycle schedule constructions, schedule-uniform descent, and B1 first-meeting law have **no Lean proof reported** for those draft packages. The two-stage W reductions and B1 screen equivalence have Lean-checked counterparts in a separate development project, but cannot be replayed from this repository. Capture of every complementary obligation remains open. Adjacent scaled-mirror research is screened out because no transfer to this physical map is established. The separate external-problem papers are unchanged. See [the manuscript update](tex/research_updates.tex) and [updated claim map](claims.json).


## Full research ledger digest

The PDF now appends claim/evidence/limit summaries for the remaining in-scope theory entries in the current research ledger. Taken together with the focused perturbation and basin register and the open-PR update, the PDF indexes every ledger result except two external-question candidates and two artifact-recovery records, which are explicitly identified as out of scope or non-theory. The digest preserves the ledger's evidence labels and does not independently verify every proof or rerun every archived checker.

## Results and limits

The [external-problem research register](papers/external_problems/README.md)
now includes candidate answers to Polson–Sokolov **M4, R8, R9 and O3′**.
The M4/R8/R9 analytic claims remain draft candidates without complete headline
Lean proofs or human expert refereeing. The O3′ results below have source-pinned
independent machine-checker assurance. Exact finite source-model checks and five abstract integer
supporting lemmas are included. M4's unrestricted and rung formulations are
tracked separately; none is advertised here as a solved open problem.
The [depth-one Syracuse paper](papers/finite_information_lyapunov/README.md)
has complete h=1 proofs of density, exact infimum and nonattainment in a separate
Lean package with source-pinned full-checker receipts. At every finite depth, a total computable scheme determines the infimum by
certified rational brackets, and the infima tend to zero at order 1/h. These
answer the three stated O3′ requests in this algorithmic sense for the exact
run-length-only class; general-depth closed formulas and sharp constants are
separate questions.
The [near-extremal entropy draft](papers/arithmetic_bridge_pressure/README.md)
gives the proposed rung entropy argument behind R9; its main asymptotic argument remains without end-to-end formalization. The separate pressure helper package supplies the finite dictionaries and actual uniform-pressure foundations, subject to its own assurance gates; full M4/R8/R9 remain incomplete.

| Result | Evidence here | What remains outside the claim |
| --- | --- | --- |
| Classification of admissible conservative impulse words and binary-height coordinates | Complete analytical proof and direct Lean support for the conservative classification, height/safety, and conjugacy | Does not prove capture for every admissible word; primitive-period comparisons remain written arguments |
| Sharp base-launch peak and period bounds for 2, 4, 6, and 8 impulses | Exhaustive core censuses, exact ordinary-tail exhaustion, proof covering all gaps | Entry into the base from arbitrary seeds is not proved |
| A logarithmic-period word synchronizes any fixed finite interval from every phase | Complete analytical proof, including drift and all-rotation argument | The word can depend on the interval; there is no universal word conclusion |
| Backward-orbit growth in every progression for forcing `(1,0,-1)`, with `0.535 < δ < 0.536` | Exact 24-step branch certificate and full counting/steering proof | Inverse abundance does not prove universal forward capture |
| Global capture for forcing `(0,0,1,-1,0,1,-1)` is equivalent to capture of four explicit infinite families | Whole-domain exact arithmetic reconstruction, independent implementation, complete induction proof | All four remaining universal capture obligations are open |
| A second section reduces the same global-capture question to three explicit infinite families | Complete 43-domain partition and independent physical replay; the positive-seed equivalence is also proved in Lean | All three universal obligations remain open; the two sections use separate ranks |
| Limitations of phase-affine direct first-return ranks | Exact finite slope constraints and proofs for each section | Does not exclude residue-dependent ranks, later meetings, or other methods |
| Both known three-step integer basins occur in every progression; a binary tile is an exact copy of the dynamics | Inverse theorem, exact zoom identities, supporting Lean declarations | No natural basin density or global integer capture follows |
| Five attracting cycles, a classified real segment, and a phase-dependent complex launch for a specified cosine continuation | Exact rational capture disks, complete interval covers, and complex-ball trajectories | Numerical basin pixels are illustrations; neither the attractor list nor the global basin boundary is claimed exhaustive |

**This is not a proof of the ordinary Collatz conjecture.** No implication transferring the forced-map conclusions to that conjecture is established here. The complete paper is also **not fully formalized in Lean**.

## Relation to earlier work

The paper now includes **51 cited references** and a detailed related-work discussion, with attribution beside the relevant results. Classical parity coding, the translated companion map `U = P T P⁻¹`, arithmetic-progression sufficiency, inverse counting, synchronization, and continuous Collatz extensions are distinguished from the specific forced statements proved here. The general integer-cycle attraction result is explicitly presented as an application of an earlier generalized-map theorem after a checked coordinate and derivative comparison.

The [claim map](claims.json) records evidence and transfer limits. Entries that cite prior scholarship identify their literature relationship; the new update entries identify their source tier and state their limits. Almost-all results, single-state control, and results for a different analytic interpolation do not remove the paper's open hypotheses. Source versions and limited-access comparisons are identified in the manuscript; precise priority for the forced results remains under review. The bibliography is selective and makes no claim to exhaust the Collatz literature.

## Lean coverage

The four legacy Lean projects contain 51 mathematical modules. Their clean builds compare 825 named public theorem declarations and the module-wide axiom audits against the committed inventory. The frontier project includes the single-B1 equivalence, guarded exits, repayment, and a counterexample to coverage by the five guards. A separate Lean 4.35.0 project proves five abstract integer prefix/depth supporting statements; it proves none of the external headline claims. [Lean coverage](lean/README.md) · [Exact theorem inventory](lean/inventory.json)

The pinned versions are Lean **4.24.0** for `frontier`, `inverse`, and `sprint`, and **4.19.0** for `perturbed`. No mathlib dependency is needed. The audited theorem dependencies use only `propext`, `Quot.sound`, and `Classical.choice`; no `sorryAx` or custom axiom occurs. The four legacy projects have not had independent kernel replay. The five newer abstract prefix/depth supporting statements passed sandboxed proof-closure replay, frozen-statement comparison and independent checkers; [exact scoped receipts](verification/external_prefix/README.md) state the checked source commit and limitations.

The new signed physical modules prove the conservative classification, height/safety identities, arithmetic cycle gain, and conditional three-family capture implication. [ReleaseBridge.lean](lean/inverse/Collatz/ReleaseBridge.lean) proves the matching equivalence for every positive physical seed at every phase. **Its three universal family hypotheses remain open.** The original four-family theorem, complete inverse-growth/progression theorem, synchronization, support censuses, and analytic geometry are not thereby formalized.

Read the scope table before reusing an older theorem: one older module makes zero absorbing; another uses a different seven-step word; an escaping-basin theorem assumes an escaping target; and progression steering retains an additional divisibility guard. The geometry's arithmetic multiplier inequality has Lean support, but its smooth derivatives, capture disks, real interval proof, and complex traces remain exact arithmetic checks with written analytic proofs.

## Reproduce

GitHub Actions selects the verification scope from the complete PR diff. Changes
limited to known Markdown paths run the manifest and local documentation link
checks. Changes to the flagship manuscript source also rebuild and compare the
committed PDF. Changes to mathematical inputs, scripts, or CI, as well as an
uncertain diff, use the full suite. Pushes to `main` and manual dispatches also
run the full suite. The required `evidence` check reports the selected scope
and confirms that every selected job passed.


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

`figures/figure_inputs.json` records domains, budgets, exact input summaries, numerical class counts, and raster digests. The optional plotting versions are pinned in `requirements-figures.txt` and require Python 3.11 or later (tested with Python 3.12.14). Repeated rendering in that environment produced identical bytes for all eight PDFs and the input JSON. Different plotting libraries, fonts, or platform math libraries may produce different bytes or boundary pixels without changing the exact certificates.

## Layout and integrity

`paper.tex` and `tex/` form the complete manuscript. `paper.pdf` is compiled from those sources. `lean/` contains pinned projects and the theorem inventory. `certificates/` contains exact data, checkers, and independent replays. `scripts/` supplies the unified entry points. `MANIFEST.json` lists every released file except itself with its size and SHA-256 hash. Hashes detect mismatches; they do not establish mathematical correctness. In `--mode all`, the release verifier rebuilds the manuscript with a fixed source timestamp and requires the generated PDF to match the checked-in `paper.pdf` byte for byte; CI preserves the generated PDF artifact for diagnosis.

The workflow in `.github/workflows/verify.yml` runs the all-mode command when this payload is placed at a GitHub repository root. The quick/all gates also run85 assurance metadata/hash/coverage mutations in normal and optimized Python, preserving the earlier regression checks; these are separate from the Lean proof hostile controls. Each result is traceable through [claims.json](claims.json), and material release changes belong in [CHANGELOG.md](CHANGELOG.md). The README and manuscript identify the author and describe ChatGPT’s assistance.

The [depth-one O3′ analytic package](lean/external_analysis/README.md) has 14 frozen target proofs and an exhaustive 397-declaration audit. Its separate mandatory `external-analysis-h1` CI job performs source-bound replay, frozen comparison and hostile fixtures. Full checker results passed at `8524770` ([receipts](verification/external_analysis/README.md)); later documentation/metadata heads require their own regression; legacy `--mode all` covers the legacy projects and all manuscripts, while the external proof jobs supply their own mandatory gates. The separate general-depth packages supply the literal density theorem, rate and computable infimum brackets.

The [finite-depth population library](lean/external_population/README.md) supplies all22 frozen density/source-model proofs for arbitrary fixed positive depth and unrestricted real corrections. Its [written reconstruction](lean/external_population/GENERAL_DENSITY_PROOF.md) explains the exact cylinders and both finite-tail transfers. The separate mandatory `external-population` job must pass full replay/comparison and hostile fixtures; local source build/axiom checks alone are lower assurance. This establishes the density foundation, with rate assurance and higher-depth optimization handled separately.

The population package passed full source-bound replay, frozen comparison, all six bundled checker modes and nine hostile controls at `8746e08` ([exact receipts](verification/external_population/README.md)). All four required jobs passed there. New documentation/metadata heads remain subject to their own CI.

The [inverse-depth rate package](lean/external_rate/README.md) proves all eleven required frozen statements, with a [self-contained reconstruction](lean/external_rate/RATE_PROOF.md). At `1406f1a`, its fifth mandatory CI job passed all 765 theorem/helper closures, fresh source-bound replay, frozen comparison, six checker modes and ten hostile controls ([exact receipts](verification/external_rate/README.md)). Finite optimization source proofs are now included separately, with their source-pinned full assurance at b5dcda3. The optional stronger liminf remains unproved.

All four pre-rate mandatory jobs also passed at `5775d77` (run `46100033792`), including all 43 legacy checks. This historical pass excludes the newly added rate package and subsequent manuscript changes.

The rate package passed its full independent gates at `1406f1a` in run `46101939355`: all 11 frozen statements, 765 theorem/helper closures, six checker modes in replay and comparison, and ten hostile controls. [Exact receipts and logs](verification/external_rate/README.md) preserve this source pin. All five mandatory jobs passed there, including all 43 legacy checks. The paper records the successful rate and optimization snapshots separately. Later metadata heads require their own regression.

The [finite source bridge](lean/external_bridge/README.md) now supplies all 25 frozen finite word/rung/reward/count proofs and a [self-contained reconstruction](lean/external_bridge/FINITE_BRIDGE_PROOF.md). At5369dc97, all25 statements and357 theorem/helper closures passed full replay/comparison, six checker modes at both stages and13 hostile controls (run 46105619785, all six mandatory jobs passed). [Exact receipts](verification/external_bridge/README.md) preserve that source pin. This foundation establishes no M4/R8/R9 pressure, entropy or differentiability result.

The [finite optimization package](lean/external_optimization/README.md) adds all 15 required source proofs for the literal truncated graph, weighted cycle deletion, explicit actual-infimum sandwich and total computable dyadic approximation. Its [written reconstruction](lean/external_optimization/OPTIMIZATION_PROOF.md) includes the executable program's correctness argument and precise prior attribution. At b5dcda3, the seventh mandatory job passed full replay/comparator/checker gates and 18 hostile controls, including three actual semantic rejections. [Complete source-pinned receipts](verification/external_optimization/README.md) distinguish those results from ordinary compilation.

The [all-length fixed-reference distinction](lean/external_unrestricted/README.md) is separate from intended rung-only M4. At c=1 its normalized count has liminf zero and limsup at least log10(2)/8, so the all-length fixed-B_r limit fails. All 23 frozen source proofs and 504 theorem/helper audits are included with a [self-contained argument](lean/external_unrestricted/ARGUMENT.md). At source739a4f5, the eighth mandatory assurance job passed full replay/comparison, six checker modes in both stages, the positive full rerun and21 controls; all eight jobs passed ([exact receipts](verification/external_unrestricted/README.md)). Later heads require their own regression. This does not settle the rung entropy, pressure or R9 questions.


The [critical-space support package](lean/external_critical/README.md) adds12 exact supporting statements on the compactified configuration space and finite rooted laws, with a [self-contained argument](lean/external_critical/ARGUMENT.md). Its21owned modules contain391declarations (12targets and379helpers), with32canonical model-origin entries including8opaque null values. At source `f6311a6`, all nine mandatory jobs and45regressions passed. The critical package passed full replay, trusted comparison, all six checker modes in both stages, its positive full rerun and18controls ([exact original archives](verification/external_critical/README.md)). That historical pass is pinned to its exact source/tree; later heads require their own regression. This supplies no critical Gibbs law, full C01–C08, R8 regularity, M4/R9 resolution or numerical certificate. Earlier eight-job receipts certify their exact historical heads.


The [word and analytic pressure helper package](lean/external_pressure/README.md) provides30finite WORD and34analytic targets with a [self-contained derivation](lean/external_pressure/ARGUMENT.md). Its64owned modules contain1357declarations and77model-origin entries, including17opaque null values whose historical metadata is retained separately. All ten jobs passed at d1d641c/run46158942911. The pressure package passed complete source-bound replay, trusted comparison, six checker modes in both stages, a positive full rerun and22controls. [All ten original artifacts and the inspection](verification/external_pressure/README.md) are preserved with API digests and exact source/tree binding. Later heads require their own regression. This does not complete canonical48, baseline/infinite-tilt bounds, entropy/Legendre, critical regularity, effective programs, the certified table or M4/R8/R9.
