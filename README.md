# Open Collatz

**A collaborative, open-source research project on the Collatz conjecture and related discrete dynamics.**

Open Collatz brings together mathematicians, hobbyists, programmers, and AI researchers to develop ideas, test them, review arguments, and turn useful results into reusable mathematics. We welcome work on the original conjecture, Collatz-type variants, and the theory connecting them. Our principal research entry points include the ordinary Collatz counterexample-structure program and the original periodic-forcing program; the project’s scope extends to any open Collatz-type problem.

Our long-term goal is a public body of research that anyone can inspect, reproduce, extend, and help formalize in Lean. Progress includes a new lemma, a counterexample, a carefully documented failed approach, a better experiment, or an independent review. **The Collatz conjecture and the central capture questions in our first program remain open.**

[Explore the project site](https://opencollatz.com/) · [Find a first contribution](community/README.md#find-a-first-contribution) · [Read the contributor guide](.github/CONTRIBUTING.md) · [Join the discussion](https://github.com/bruscaj/open-collatz/discussions)

## Start here

| Explore the project | What you will find |
| --- | --- |
| [Library](library/README.md) | Mathematical topics, results, definitions and evidence |
| [Research](research/README.md) | Programs, investigations, open questions and studies |
| [Community](community/README.md) | Formalize in Lean, submit a result, review, synthesize or join research |

See the proposed [development roadmap](community/ROADMAP.md) and [architecture](community/architecture.md). These navigation indexes preserve the existing public sources and evidence paths.


Start with the [independent mathematical literature](library/literature/README.md) for the classical results, surveys, other Collatz-type maps and open directions. The project’s own manuscripts are one part of this wider mathematical landscape.

**Study hypothetical counterexamples:** [Collatz Counterexample Structure](research/programs/ordinary-components/README.md) organizes intermediate questions about exceptional components, with a [139-target research catalogue](research/programs/ordinary-components/LEADERBOARD.md) (December 6, 2026 snapshot), evidence boundaries and missing proof obligations. The principal intermediate target K02 is open. The catalogue is a research map, not a count of verified theorems.

**What should we work on?** [Public-value research priorities](docs/research-priorities.md) favor useful mathematics, credible frontier opportunities and enjoyable collaboration. Existing project research is one option, not a prerequisite.

## Research goals and contributions

The [library](library/README.md) consolidates mathematical knowledge; [research](research/README.md) organizes questions, studies and coordinated programs; [community](community/README.md) connects these to contributions. Shared Lean projects, exact certificates and verification records supply the evidence.

## Find your way in

[Choose a first contribution](community/README.md#find-a-first-contribution), [submit your own result](community/submissions.md), [review a claim](community/review.md), or [propose a research program](community/propose-program.md). You can also use your [own AI agent](docs/ai-contributors.md). Check current issues and PRs for overlap before starting. The [standing work](docs/README.md#standing-work) tracks formalization, module organization and independent review.

## What counts as progress

Every contribution should state its assumptions, evidence, and remaining limits. Conjectures, written arguments, finite exact checks, numerical observations, and Lean-checked statements have different scopes. We record human review separately and identify the exact declarations covered by formal proofs. A checked special case or supporting lemma does not certify a broader claim.

**Building a reusable formal mathematical library in Lean is a project-wide goal.** Lean supports both verification of written results and direct development of new mathematics, reusable definitions, and lemmas. [Browse the formal mathematics](library/formal-mathematics.md), find a foundation or proof gap, or [submit your own formalized result](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml). Useful ideas and written arguments can enter the public record before formalization when their status is explicit. Passing CI checks reproducibility within its selected scope; mathematical review still needs people. See the [evidence requirements](.github/CONTRIBUTING.md#record-the-evidence), [Lean coverage](docs/general/periodic-forcing.md#lean-coverage), and [source-linked claims](claims.json).

## Current research and papers

The [paper library](https://opencollatz.com/papers.html) provides the manuscripts and reading interface. The first program studies the shortcut Collatz map with fixed periodic integer impulses and an explicit forcing phase, with dynamics continuing through zero. Other current work examines classical Syracuse potentials and admissible Collatz words. Each paper and claim retains its own hypotheses and proof status.

**Start with the [Open Collatz research overview (PDF)](paper.pdf)** and its [editable source](paper.tex). It introduces the programs, selected results, evidence and open questions, and includes the existing draft updates, perturbation/basin register and research-ledger digest as appendices. It does not replace the complete papers or claim catalogue. The overview summaries await independent human review.

The [periodic-forcing research draft](papers/periodic_forcing/paper.pdf) and [its TeX source](papers/periodic_forcing/paper.tex) are a program-specific manuscript. The [claim-to-evidence map](claims.json) records result-specific scope. **Authors: Open-Collatz contributors.** OpenAI’s ChatGPT assisted with proof ideas, writing, code, Lean proofs, and review. See [reuse and credit](community/reuse-and-credit.md) and [citation metadata](CITATION.cff).

The program guide documents the periodic-forcing release and its verification boundaries. The [roadmap](docs/roadmap.md) and [open questions](docs/open-questions.md) connect this existing work to next steps.

## Research programs

- **Collatz Counterexample Structure (ordinary components):** [program guide](research/programs/ordinary-components/README.md), [research target catalogue](research/programs/ordinary-components/LEADERBOARD.md), and [program coordination proposal #115](https://github.com/bruscaj/open-collatz/issues/115). Investigate necessary restrictions on the number, distribution, dynamics and interaction of hypothetical exceptional components. The program is a principal research entry point; evidence remains at its recorded review scope and no coordinated team is asserted.
- **Periodic forcing and basin structure:** the [program guide](docs/general/periodic-forcing.md) explains the current results, open capture questions, and proof status. Read the [periodic-forcing paper](papers/periodic_forcing/paper.pdf) or its [source](papers/periodic_forcing/paper.tex).
- **Classical Collatz and Syracuse problems:** the [research papers](papers/README.md) include work on finite-information potentials and admissible words, with their own evidence and open questions.
- **New directions:** propose a Collatz-type question or a useful tool through the [contribution workflow](.github/CONTRIBUTING.md). The [research map](docs/README.md) connects problems, theory, experiments, and formalization.

Each manuscript has its own scope; the project does not currently have a single paper covering all of its research. The [claim catalogue](claims.json) records the evidence and limitations of indexed claims. Lean coverage and independent human review vary by result.

## Reproduce

Run checks from the repository root. The quick gate exercises selected exact certificates and safeguards; it does not rerun every large census or prove the open conjectures.

```sh
make check                    # quick release checks
python3 lean/verify.py --check-inventory lean/inventory.json
make paper                    # rebuild the project-wide overview
make periodic-forcing         # rebuild the periodic-forcing paper
python3 papers/build.py       # rebuild the two standalone drafts
```

The [reproduction and verification guide](docs/reproduce.md) lists dependencies, full and scoped checks, figure reproduction, CI behavior, and source-pinned assurance receipts. Individual [papers](papers/README.md) and [formalization projects](docs/formalization/README.md) state the exact evidence and limits for their own results.

## Repository layout

The maintained entry points are [Library](library/README.md), [Research](research/README.md), and [Community](community/README.md). The [documentation hub](docs/README.md) preserves existing paths during the transition. The project overview is `paper.tex` and `paper.pdf` at the root. The periodic-forcing paper and its main source live in `papers/periodic_forcing/`; its program-specific sections and figures live there, while the research registers in `tex/` are shared with the overview. Other program papers are under `papers/`. `lean/` contains formal projects; `certificates/` contains checkers and data; and `scripts/` contains verification tools. `MANIFEST.json` records file sizes and hashes for release consistency, not mathematical correctness.
