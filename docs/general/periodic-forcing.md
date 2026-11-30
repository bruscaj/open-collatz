# Periodic forcing: research program and release

This is one research program within [Open Collatz](../../README.md). The [periodic-forcing paper](../../paper.pdf) and its [source](../../paper.tex) remain at their existing paths for stable links and reproducible builds. The paper is a subject-specific research draft, not an overview of all project work.

## The current seven-step result

Every safe phased state is captured **if and only if** each positive B1 launch outside five explicit guards is captured. Here B1 means starting at physical height `6t−1` in phase one. The Lean proof verifies the equivalence, including a whole progression outside the guards. Proving capture on that complement remains open. [The exact Lean theorem](../../lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) · [Manuscript section](../../tex/frontier.tex)

Almost every B1 parameter in each fixed progression merges with its smaller neighbor. The parameters for which the argument gives no merger still matter for universal capture. A separate theorem puts an ancestor of each target inside every sufficiently large interval of fixed relative width. The release also includes regular-domain entry, signed phase comparisons, an alternative phase-two criterion, complete two-clock examples, and the independently replayable proof supplements. [Research update and evidence](../../certificates/frontier/README.md)

## Perturbation distance and basin algebra

The PDF now includes a ledger-based register of perturbation-design, perturbation-population, basin-algebra, nearby-trajectory, and related perturbed-word results, with each result ID, claim, evidence type, and remaining limit. The register distinguishes symbolic histories, selected inverse trees, typical-target statements, and actual positive-integer basin claims, and preserves Lean status where the ledger reports it (including PERT-02). Full derivations and private checker sources are not bundled; these summaries do not establish all-seed capture.

## Research update

The PDF now includes a separate update with the latest B1 residual and two-stage A3/N03 reductions, followed by scoped candidate results from several unmerged development drafts. The update distinguishes results with a Lean-checked counterpart in the development project from results with no Lean proof. The newer Lean source modules, draft checkers, and complete source papers are not included in this public repository; only the mathematical statements, evidence tier, and limitations are recorded here.

The bounded-grow inverse sieve, many-cycle schedule constructions, schedule-uniform descent, and B1 first-meeting law have **no Lean proof reported** for those draft packages. The two-stage W reductions and B1 screen equivalence have Lean-checked counterparts in a separate development project, but cannot be replayed from this repository. Capture of every complementary obligation remains open. Adjacent scaled-mirror research is screened out because no transfer to this physical map is established. The separate external-problem papers are unchanged. See [the manuscript update](../../tex/research_updates.tex) and [updated claim map](../../claims.json).


## Full research ledger digest

The PDF now appends claim/evidence/limit summaries for the remaining in-scope theory entries in the current research ledger. Taken together with the focused perturbation and basin register and the open-PR update, the PDF indexes every ledger result except two external-question candidates and two artifact-recovery records, which are explicitly identified as out of scope or non-theory. The digest preserves the ledger's evidence labels and does not independently verify every proof or rerun every archived checker.

## Results and limits

The [external-problem research register](../../papers/external_problems/README.md)
now includes candidate answers to Polson–Sokolov **M4, R8, R9 and O3′**.
The M4/R8/R9 analytic claims remain draft candidates without complete headline
Lean proofs or human expert refereeing. The O3′ results below have source-pinned
independent machine-checker assurance. Exact finite source-model checks and five abstract integer
supporting lemmas are included. M4's unrestricted and rung formulations are
tracked separately; none is advertised here as a solved open problem.
The [depth-one Syracuse paper](../../papers/finite_information_lyapunov/README.md)
has complete h=1 proofs of density, exact infimum and nonattainment in a separate
Lean package with source-pinned full-checker receipts. At every finite depth, a total computable scheme determines the infimum by
certified rational brackets, and the infima tend to zero at order 1/h. These
answer the three stated O3′ requests in this algorithmic sense for the exact
run-length-only class; general-depth closed formulas and sharp constants are
separate questions.
The [near-extremal entropy draft](../../papers/arithmetic_bridge_pressure/README.md)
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

The [claim map](../../claims.json) records evidence and transfer limits. Entries that cite prior scholarship identify their literature relationship; the new update entries identify their source tier and state their limits. Almost-all results, single-state control, and results for a different analytic interpolation do not remove the paper's open hypotheses. Source versions and limited-access comparisons are identified in the manuscript; precise priority for the forced results remains under review. The bibliography is selective and makes no claim to exhaust the Collatz literature.

## Lean coverage

The four legacy Lean projects contain 51 mathematical modules. Their clean builds compare 825 named public theorem declarations and the module-wide axiom audits against the committed inventory. The frontier project includes the single-B1 equivalence, guarded exits, repayment, and a counterexample to coverage by the five guards. A separate Lean 4.35.0 project proves five abstract integer prefix/depth supporting statements; it proves none of the external headline claims. [Lean coverage](../../lean/README.md) · [Exact theorem inventory](../../lean/inventory.json)

The pinned versions are Lean **4.24.0** for `frontier`, `inverse`, and `sprint`, and **4.19.0** for `perturbed`. No mathlib dependency is needed. The audited theorem dependencies use only `propext`, `Quot.sound`, and `Classical.choice`; no `sorryAx` or custom axiom occurs. The four legacy projects have not had independent kernel replay. The five newer abstract prefix/depth supporting statements passed sandboxed proof-closure replay, frozen-statement comparison and independent checkers; [exact scoped receipts](../../verification/external_prefix/README.md) state the checked source commit and limitations.

The new signed physical modules prove the conservative classification, height/safety identities, arithmetic cycle gain, and conditional three-family capture implication. [ReleaseBridge.lean](../../lean/inverse/Collatz/ReleaseBridge.lean) proves the matching equivalence for every positive physical seed at every phase. **Its three universal family hypotheses remain open.** The original four-family theorem, complete inverse-growth/progression theorem, synchronization, support censuses, and analytic geometry are not thereby formalized.

Read the scope table before reusing an older theorem: one older module makes zero absorbing; another uses a different seven-step word; an escaping-basin theorem assumes an escaping target; and progression steering retains an additional divisibility guard. The geometry's arithmetic multiplier inequality has Lean support, but its smooth derivatives, capture disks, real interval proof, and complex traces remain exact arithmetic checks with written analytic proofs.

