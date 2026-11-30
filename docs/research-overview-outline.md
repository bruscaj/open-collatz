# Project-wide research overview (staged outline)

**Status:** editorial outline only. This is not the project overview PDF, a mathematical survey, or an independent review of the underlying claims. It is a proposed structure and source map for the staged deliverable in [issue #36](https://github.com/bruscaj/open-collatz/issues/36).

## Editorial rules

- Keep the classical Collatz conjecture and the central capture questions in the periodic-forcing program explicitly open unless a reviewed source establishes otherwise.
- State the exact map, domain, hypotheses, conclusion, and limits for every result that the eventual overview summarizes.
- Separate written arguments, exact finite computations, conditional results, conjectures, and Lean-checked statements. For Lean, name the declaration and say exactly what it formalizes.
- Do not treat a supporting lemma, finite census, CI receipt, or repeated computation as proof of a broader claim.
- Report independent human review separately from machine verification and AI-assisted review.
- Preserve the source paper's terminology when evidence status is nuanced. The current [claim catalogue](../claims.json) has 55 entries whose `evidence_status` descriptions are detailed free text; a short overview label must not erase those distinctions.
- Keep topic papers independently buildable and link to their stable source and PDF.

## Proposed contents

1. **What Open Collatz is**
   - Collaborative research on the classical conjecture, Collatz-type problems, and related discrete dynamics.
   - Current scope, how to contribute, and the explicit statement that no project-wide solution is claimed.
   - Sources: [repository overview](../README.md), [documentation hub](README.md), [contributor guide](../.github/CONTRIBUTING.md).

2. **How to read evidence**
   - A one-page explanation of written proof, exact computation, formalized statement, conditional result, conjecture/open question, and independent review.
   - Explain that evidence categories can overlap and do not replace each result's assumptions or limitations.
   - Sources: [claim catalogue](../claims.json), [formalization progress](formalization/README.md), [review guide](review.md).

3. **Research programs and starting topics**
   - **Classical Collatz and open problem attempts:** the exact questions, partial results, and documented obstructions; begin with the [problem catalogue](open-questions.md) and [problem attempts](problems/README.md).
   - **Periodic forcing and basin structure:** the seven-step word and the current capture target; begin with the [periodic-forcing paper](../paper.pdf), [program guide](general/periodic-forcing.md), and [seven-step roadmap](roadmap.md).
   - **Perturbation distance:** how nearby trajectories separate, meet, and merge; begin with the [track guide](tracks/perturbation-distance.md), [paired-recurrence proof](../certificates/frontier/paired_recurrence/PROOF.md), and [task #5](https://github.com/bruscaj/open-collatz/issues/5).
   - **Basin algebra:** affine branch composition, shared futures at unequal clocks, and inverse families; begin with the [track guide](tracks/basin-algebra.md), [basin-frontier proof](../certificates/frontier/basin_frontier/PROOF.md), and [task #4](https://github.com/bruscaj/open-collatz/issues/4).
   - **Inverse dynamics:** progressions, inverse fibers, counts, and pressure; begin with [inverse-dynamics](tracks/inverse-dynamics.md) and the [research roadmap](roadmap.md).
   - **Forcing words and synchronization:** word edits, cycle construction, and reset bounds; begin with [forcing words](tracks/forcing-words.md).
   - **Other Collatz-type problems:** keep each problem's model and evidence distinct; begin with the [papers index](../papers/README.md), [external-problem source/status register](../papers/external_problems/README.md), and [related-problem reviews](tracks/related-problems.md).

4. **Results index**
   - One row per selected claim: stable claim ID; precise source statement; model and assumptions; evidence status copied or faithfully summarized from the source; exact limitations; primary paper or proof; computation and reproducibility command; named Lean declarations, if any; independent-review state.
   - Link each row to [claims.json](../claims.json), its primary paper or proof, and the associated open question. Do not infer a Lean proof from a nearby formalized lemma.

5. **Formalization and reproducibility**
   - Explain how to look up an exact declaration in the [Lean inventory](../lean/inventory.json), which pins toolchains in the [Lean project guide](../lean/README.md), and how to reproduce the named finite checks.
   - Keep the public formalization scope tied to declaration names and assumptions; summarize broader written theorems separately.

6. **Open questions and participation**
   - Link to the [open research catalogue](open-questions.md), [roadmap](roadmap.md), [first contribution guide](start.md), and [review guide](review.md).
   - Show one small first step per program, with its issue, inputs, expected evidence, and known dependencies.

7. **References and maintenance**
   - Give stable links to primary papers, source files, claim records, and build instructions.
   - Record the review date and named human reviewers for mathematical summaries.
   - Keep the overview a navigational index; update subject papers and claim records at their sources.

## Entry template for the eventual overview

For each included result, record:

- **Claim ID and title**
- **Map, domain, and assumptions**
- **Exact conclusion and where it is stated**
- **Evidence:** written proof, computation, Lean declaration(s), conditional result, or conjecture
- **Scope and limitations**
- **Reproduction or build command**
- **Independent human review:** status and link
- **Open dependency or next question**

## Gaps before a PDF can be responsibly published

- The project has a claim catalogue, research-track guides, papers index, roadmap, and Lean inventory, but those sources are not yet one independently reviewed project-wide overview.
- Evidence-status wording in the catalogue is intentionally claim-specific; an editor must check any summary label against each source before publication.
- Issue #36 calls for independent human review of mathematical summaries. This outline does not provide that review or satisfy the final PDF, build, website-navigation, and link-check acceptance criteria.
