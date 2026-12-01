# Open Collatz

**A collaborative, open-source research project on the Collatz conjecture and related discrete dynamics.**

Open Collatz brings together mathematicians, hobbyists, programmers, and AI researchers to develop ideas, test them, review arguments, and turn useful results into reusable mathematics. We welcome work on the original conjecture, Collatz-type variants, and the theory connecting them. Periodically perturbed Collatz dynamics are our first research program; the project’s scope extends to any open Collatz-type problem.

Our long-term goal is a public body of research that anyone can inspect, reproduce, extend, and help formalize in Lean. Progress includes a new lemma, a counterexample, a carefully documented failed approach, a better experiment, or an independent review. **The Collatz conjecture and the central capture questions in our first program remain open.**

[Explore the project site](https://opencollatz.com/) · [Find a first task](docs/start.md) · [Read the contributor guide](.github/CONTRIBUTING.md) · [Join the discussion](https://github.com/bruscaj/open-collatz/discussions)

## Start here

| Explore the project | What you will find |
| --- | --- |
| [Library](library/README.md) | Mathematical topics, results, definitions and evidence |
| [Research](research/README.md) | Programs, investigations, open questions and studies |
| [Community](community/README.md) | Formalize in Lean, submit a result, review, synthesize or join research |

See the proposed [development roadmap](community/ROADMAP.md) and [architecture](community/architecture.md). These navigation indexes preserve the existing public sources and evidence paths.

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
- **Hobbyists and curious newcomers:** start with [a small task](docs/start.md), find a useful reference, explore an example, or improve an explanation. You do not need a proof of a major conjecture to contribute.
- **Programmers and Lean contributors:** improve a checker, reproduce a result, or formalize a precisely scoped statement in the [formalization guide](docs/formalization/README.md).
- **AI researchers and agent users:** use the [AI contributor guide](docs/ai-contributors.md) and [agent instructions](AGENTS.md) to investigate one scoped task, preserve the evidence, and submit work for review. Disclose AI assistance and verify generated claims.

Explore [broader Collatz questions](docs/research-directions.md) or [propose a research program](docs/propose-program.md). New directions and small first steps are welcome.

Choose an [open issue](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen), check for existing attempts, and follow the [contribution workflow](.github/CONTRIBUTING.md#from-a-research-question-to-a-pull-request). Small pull requests and draft attempts are welcome. GitHub issues track work, discussions host questions, and pull requests carry reviewable changes.

## What counts as progress

Every contribution should state its assumptions, evidence, and remaining limits. Conjectures, written arguments, finite exact checks, numerical observations, and Lean-checked statements have different scopes. We record human review separately and identify the exact declarations covered by formal proofs. A checked special case or supporting lemma does not certify a broader claim.

**Formalizing the mathematical results in Lean is a project-wide goal.** Useful ideas and written arguments can enter the public record before formalization when their status is explicit. Passing CI checks reproducibility within its selected scope; mathematical review still needs people. See the [evidence requirements](.github/CONTRIBUTING.md#record-the-evidence), [Lean coverage](docs/general/periodic-forcing.md#lean-coverage), and [source-linked claims](claims.json).

## Current research and papers

The [paper library](https://opencollatz.com/papers.html) provides the manuscripts and reading interface. The first program studies the shortcut Collatz map with fixed periodic integer impulses and an explicit forcing phase, with dynamics continuing through zero. Other current work examines classical Syracuse potentials and admissible Collatz words. Each paper and claim retains its own hypotheses and proof status.

**Start with the [Open Collatz research overview (PDF)](paper.pdf)** and its [editable source](paper.tex). It introduces the programs, selected results, evidence and open questions, and includes the existing draft updates, perturbation/basin register and research-ledger digest as appendices. It does not replace the complete papers or claim catalogue. The overview summaries await independent human review.

The [periodic-forcing research draft](papers/periodic_forcing/paper.pdf) and [its TeX source](papers/periodic_forcing/paper.tex) are a program-specific manuscript. The [claim-to-evidence map](claims.json) records result-specific scope. **Authors: Open-Collatz contributors.** OpenAI’s ChatGPT assisted with proof ideas, writing, code, Lean proofs, and review. See [reuse and credit](docs/reuse-and-credit.md) and [citation metadata](CITATION.cff).

The program guide documents the periodic-forcing release and its verification boundaries. The [roadmap](docs/roadmap.md) and [open questions](docs/open-questions.md) connect this existing work to next steps.

## Research programs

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

The [documentation hub](docs/README.md) organizes research programs, individual attempts, theory and Lean work. The project overview is `paper.tex` and `paper.pdf` at the root. The periodic-forcing paper and its main source live in `papers/periodic_forcing/`; its program-specific sections and figures live there, while the research registers in `tex/` are shared with the overview. Other program papers are under `papers/`. `lean/` contains formal projects; `certificates/` contains checkers and data; and `scripts/` contains verification tools. `MANIFEST.json` records file sizes and hashes for release consistency, not mathematical correctness.
