# Open Collatz documentation

Start with [Library](../library/README.md), [Research](../research/README.md), or [Community](../community/README.md). This hub preserves the existing public documentation paths during the staged transition.

Use the [community development roadmap](../community/ROADMAP.md) for long-term project and collaboration decisions, the [mathematical research roadmap](roadmap.md) for research priorities, and the [maintenance ledger](project-admin-progress.md) for dated operational checkpoints. GitHub issues and PRs own live tasks and dispositions. The [contributor guide](../.github/CONTRIBUTING.md) explains how to coordinate work and submit it for review.

| What you want to do | Where to begin |
| --- | --- |
| Learn established mathematics and find original papers | [Independent literature](../library/literature/README.md) · [Result landscape](../library/literature/results.md) |
| Read a project-wide overview | [Research overview PDF](../paper.pdf) · [Source and build](../papers/overview/README.md) |
| Make a first contribution | [Starter tasks and the pilot](start.md) |
| Explore broader questions or suggest a program | [Collatz questions and directions](research-directions.md) · [Propose a program](../community/propose-program.md) |
| Find research programs and reproduce results | [Research programs](general/README.md) |
| Pick a problem or continue a proof attempt | [Open problems and attempts](problems/README.md) |
| Develop reusable mathematical tools | [Theory and studies](theory/README.md) |
| Find related repositories and collaboration ideas | [Related projects](related-projects.md) |
| Reproduce a paper, certificate or release check | [Reproduction and verification](reproduce.md) |
| Find the plan, current maintenance decisions or branch policy | [Development roadmap](../community/ROADMAP.md) · [Maintenance ledger](project-admin-progress.md) · [Branch policy](branch-policy.md) |
| Check Lean coverage or take on a formalization task | [Formalization progress](formalization/README.md) |
| Choose an AI research setup | [Agent tools](agent-tools.md) · [Hermes Proof Finder (experimental)](quickstarts/hermes.md) · [OpenRouter](quickstarts/openrouter.md) · [Ollama](quickstarts/ollama.md) |
| Use an AI assistant to navigate or contribute | [AI contributor guide](ai-contributors.md) and [handoff template](agent-handoff.md) |

## Research tracks

| Track | Start here |
| --- | --- |
| Seven-step capture and repayment | [The remaining obligation and proof blueprint](tracks/seven-step.md) |
| Perturbation distance | [Nearby trajectories, offsets, and fusion](tracks/perturbation-distance.md) |
| Basin algebra | [Guarded affine branches, delayed mergers, and inheritance](tracks/basin-algebra.md) |
| Inverse dynamics | [Progressions, inverse fibers, and pressure](tracks/inverse-dynamics.md) |
| Forcing words and synchronization | [Cycle construction, word edits, and reset bounds](tracks/forcing-words.md) |
| Related open problems | [M4, R8, R9, and O3′ reviews](tracks/related-problems.md) |

## Standing work

These issues stay open as indexes. Link individual tasks and PRs to the relevant standing issue and close the individual task when its acceptance criteria are met.

| Standing issue | Where to start |
| --- | --- |
| [Formalize the public mathematics in Lean #23](https://github.com/bruscaj/open-collatz/issues/23) | Compare a named claim with the [Lean declaration inventory](../lean/inventory.json). Formalize a missing statement or lemma with its exact assumptions. |
| [Improve the Lean module structure #24](https://github.com/bruscaj/open-collatz/issues/24) | Review the boundaries in [`Certificates.lean`](../lean/frontier/Collatz/SevenStepCertificate/Certificates.lean) or [`B1Entry.lean`](../lean/frontier/Collatz/SevenStepCertificate/B1Entry.lean). Propose one focused split with replay evidence. |
| [Independent human review #22](https://github.com/bruscaj/open-collatz/issues/22) | Pick one claim or supporting step. Record the reviewed source version, scope, reasoning, and any gaps. |

Browse [starter tasks](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22), [open proof targets](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22open%20proof%22), or [research tracks](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22research%20track%22).

The [periodic-forcing paper](../papers/periodic_forcing/paper.pdf) covers one research program. The [papers index](../papers/README.md) lists the project’s manuscripts and their scopes. Use the [claim catalogue](../claims.json) to find statement-specific evidence and limits. Each research track links to the manuscript, runnable evidence, or formal declarations relevant to its questions.
