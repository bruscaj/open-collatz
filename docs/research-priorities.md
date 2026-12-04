# Public-value research priorities and collaboration

Proposed maintainer priorities, December 2026. Open Collatz exists to help people understand and make progress on Collatz-type mathematics. The amount of work already invested in a topic, the founder's preferences, the number of local claims, and the ease of generating another draft do not confer priority. The original conjecture and the broad independent literature are the shared starting point. Existing specialized programs remain welcome, but are neither the project's curriculum nor its research agenda by default.

## Three equally important dimensions

Assess proposals by these dimensions. Use the scores as an explanation of editorial choices, not as a numerical probability of solving Collatz or an automatic funding or acceptance decision.

| Dimension | 0 — unclear | 1 — scoped | 2 — substantial | 3 — compelling |
| --- | --- | --- | --- | --- |
| Public usefulness | No distinct audience or durable output | Useful to a specific investigation | Reusable explanation, evidence, or method | Broadly reusable resource that removes a major barrier to understanding or contributing |
| Frontier contribution | No known gap or distinguishable claim | Clear special case or documented obstacle | Relevant missing lemma, independent audit, or improvement of a known result | Specific consequential gap with a plausible, source-grounded path and falsifiable intermediate targets |
| Collaboration and enjoyment | No understandable entry point | Mostly solitary specialized work | Several meaningful bounded roles and a feedback loop | Welcoming across skill levels, separable work, shared experiments or proofs, and a realistic path to credit and synthesis |

Apply a feasibility gate separately: exact problem and domain, current prior art, an achievable first output, an integration or review route, and appropriate rights/attribution. A large frontier score does not bypass the gate. Unknowns stay unknown; an ambitious problem may be valuable but not ready. A fun learning activity can be excellent without being novel, and a technical paper audit can be valuable without being accessible to a beginner. Do not require every task to score highly on all axes.

## A proposed portfolio for the first public contributor cycles

The following is a short initial portfolio, not a replacement for the [existing issue catalogue](open-questions.md), an assignment of volunteers, or a claim that the listed questions are newly invented. It deliberately contains independent classical work, public infrastructure and model-specific research. Use evidence and participant feedback to choose the actual pilot.

| Direction and reference | Public benefit | Frontier opportunity | Collaborative first deliverable |
| --- | --- | --- | --- |
| Literature and accessible theorem maps — [library](../library/literature/README.md) | High | Indirect: exposes missing implications and duplication | One source-pinned theorem card with precise clock, hypotheses, evidence and limitations, reviewed by another reader |
| Natural-density descent and exceptional sets — [current work](../library/literature/current-work.md) | High | High potential, high proof risk | A precise comparison of Tao's published result and one versioned newer manuscript, or an audit of a single transport lemma, with no unverified promotion |
| Classical inverse trees and sufficient sets — [classical theorem cards](../library/literature/classical-theorems.md) | High | Direct, concrete lower-count and orbit-hitting questions | Reproduce a named finite modular graph or a small verified inverse inequality, compare with Monks or Krasikov–Lagarias, then state the remaining all-seed gap |
| Cycle arithmetic and verified bounds — [cycles](../library/literature/cycles-and-computation.md) | High | Direct, but numerical gains may be limited | Audit one exact inequality in the corrected Hercher argument or reproduce a bounded work unit from the existing verifier's algorithm |
| Symbolic and rewriting methods — [other systems](../library/literature/other-systems.md) | Medium–high | Direct proof-equivalent formulations, known barriers | Pick a precise weakening or a proof-format obstruction from Yolcu–Aaronson–Heule; reproduce the source example before attempting an extension |
| Polynomial, p-adic and generalized maps — [model comparison](../library/literature/polynomial-and-generalized.md) | High for learning and reusable theory | Model-specific; transfer is unproved | Compare two clocks exactly, reproduce a small periodicity or degree example, or derive a missing lemma with original citation |
| Exploratory geometry, visualizations and experiments — [classical dynamics](../library/topics/classical-dynamics.md) | Potentially high for explanation | Speculative unless a precise implication is supplied | A deterministic, reproducible visualization that teaches a stated mathematical fact or displays a counterexample; label conjectural extensions |
| Periodic forcing, basin algebra and other existing project programs — [programs](../research/programs/README.md) | Useful when source evidence is accessible | Scoped open targets in their own maps | One explicit arithmetic guard, independent review or obstruction chosen for its merits; no automatic inference to classical Collatz |

Priority at launch: make independent classical results easy to understand and reproduce, then choose a bounded classical frontier problem with actual participants. Existing programs can continue in parallel as individual research and review without becoming the single active coordinated pilot by default. The [program acceptance process](../community/propose-program.md) still requires a consenting coordinator and demonstrated review capacity. Reuse standing issues and source-linked discussions rather than create a ticket for each table row.

## First independent worked exercise

[Every orbit hits 2 modulo 9](../library/literature/modular-orbit-hitting.md) is a short, source-linked classical exercise with finite graph exploration, an arithmetic proof, exact reproduction and optional advanced extensions. It is a suggested activity, not an allocated task or a novelty claim. Use it to test whether the reader, experimenter, proof and review roles actually support enjoyable collaboration.

A second independent entry point is the [inverse certificate laboratory](../library/literature/inverse-certificate-lab.md), which combines mathematical reading, numerical search, exact verification and possible formalization. Its companion [frontier review notes](../library/literature/inverse-frontier-review.md) specify source-pinned contemporary questions and limits. Keep the finite learning exercise distinct from a record claim.

The [mixed-base rewriting lab](../library/literature/rewriting-certificate-lab.md) offers another independent activity based on published witnesses; no need to redo the original SAT search or adopt our earlier methods.

## Make contributing enjoyable without sacrificing mathematical standards

Offer routes with deliberately different prerequisites:

- **Explore (10–30 minutes):** compare ordinary, shortcut and odd-only clocks on a small trajectory, or try a finite inverse or polynomial example. Learning is worthwhile without opening a PR.
- **Read and explain:** compare one primary theorem to a library explanation, report a genuine correction, missing assumption or illuminating example.
- **Experiment together:** agree on the exact finite domain, share a small reproducible checker, independently reproduce it, and distinguish observations from claims.
- **Prove or disprove:** choose a bounded sublemma, establish a counterexample or scope-specific barrier, or give an explicitly conditional argument.
- **Formalize or audit:** link a suitable existing formalization, then review a precise source correspondence. Do not reimplement an external project merely to have a local proof.

Use pairs or small voluntary groups with complementary roles (reader, experimenter, proof developer, independent reviewer, synthesizer). Credit each actual contribution, including a negative result or a clear explanation. No minimum output, artificial leaderboard, mandatory AI or mandatory Lean. A productive session may produce a better question or a reason to stop. Prefer useful shared mathematical artifacts over volume of commits. Do not claim anyone has agreed to take on a task until they have.

## Complement, don't duplicate, existing communities

These are external references and possible collaboration routes, not announced partnerships:

| Independent resource | What it already does | Where Open Collatz can add value |
| --- | --- | --- |
| [Collatz Conjecture Challenge](https://ccchallenge.org/), [contribution routes](https://ccchallenge.org/contribute), [method](https://ccchallenge.org/method) | Literature catalogue, proof-assistant-independent formalization, audit, and acceptance stages | Link sources and existing formalizations; write accessible theorem explanations and source correspondence reviews; use its audit/submission channel when appropriate rather than duplicate it |
| [David Barina's verification project](https://pcbarina.fit.vutbr.cz/) and [published verification paper](https://doi.org/10.1007/s11227-025-07337-0) | Large-scale exact bounded convergence verification | Explain algorithm and coverage, reproduce selected subranges, investigate useful complementary computations; do not launch redundant mass verification by default |
| [Monks 2006 Lean project](https://github.com/tcosmo/Monks2006_lean) | Reports a formalization of arithmetic-progression sufficiency and its corollaries | Read exact declarations and dependencies, compare the primary paper, and use the existing [formalization link intake](../library/formalization-links.md). No build or correspondence acceptance implied |
| [Collatz / Syracuse conditional cycles](https://collatz-lab.org/papers/) | Public author-maintained list of classical formalization work and conditional research; records corrections and review status | Potential cycle-theorem correspondence and correction review. Preserve its actual conditional assumptions, source versions, and author credits; not endorsement of its conclusions |

Search the external literature and relevant repositories before starting a substantive formalization or claiming novelty. Link external efforts with their original bylines and licences, and allow independent authors to maintain their own work. A new contribution should have a clear added value, not merely a new home. No outreach, coordination commitment, or external endorsement is implied by these links.

## How to make priority decisions transparent

At the next contributor trial, invite participants to choose from independent classical, computational, formalization, exposition and specialist options. Ask what they wanted to investigate, what they learned, whether the task was enjoyable, whether they would continue, and what prevented progress. Record useful outputs, dependencies resolved, reproducibility and review burden separately from enjoyment and interest. Ask for voluntary feedback, not private identities; do not rank contributors. Use the [pilot](../community/pilot.md) and existing discussion route.

For the next planning cycle, give substantial attention to independent literature and classical questions before allocating more effort to migration of existing local ideas. Decide which tasks to pursue based on the concrete outputs, real reviewer availability and community interest. Do not assume a higher number of existing forced-map papers means higher frontier potential. Preserve unmerged or exploratory work with explicit status; publication priority and archival completeness are separate.

Use the [research roadmap](roadmap.md), [questions](open-questions.md), [community](../community/README.md) and [literature coverage plan](../library/literature/coverage.md) as the maintained routes. This proposed policy does not modify theorem evidence, author credit, branch protection or proof assurance.
