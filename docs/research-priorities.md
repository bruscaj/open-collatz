# Public-value research priorities and collaboration

Proposed maintainer priorities, December 2026. Open Collatz exists to make Collatz-type mathematics a shared, enjoyable pursuit: a place to learn, explore, exchange ideas, and advance research together. Hobbyists and experts are equally welcome; mathematical curiosity needs no credentials or publication target. The amount of work already invested in a topic, the founder's preferences, the number of local claims, and the ease of generating another draft do not confer priority. The original conjecture and the broad independent literature are the shared starting point. Existing specialized programs remain welcome, but are neither the project's curriculum nor its research agenda by default.

## Three equally important dimensions

Consider these dimensions when planning the **shared project portfolio** and allocating limited maintainer or reviewer time. They are qualitative questions, not a leaderboard or a condition for participation. Comparative mathematical judgments about which research direction is most promising for a particular goal are encouraged in the optional focused-research process below; they are not rankings of people or their worth to the community.

| Dimension | Planning question |
| --- | --- |
| Public usefulness | Can people learn from this, reuse the mathematics or find a useful entry point? |
| Frontier research | Is there a precise open question, a plausible intermediate result, a valuable synthesis or an unexplored connection? |
| Collaboration and enjoyment | Is this interesting to participants? Can people with different backgrounds explore it together, at a pace they choose? |

No single activity needs to satisfy all three. A beautiful visualization, a surprising finite pattern, a puzzle, a clear explanation of an established theorem, a reproducible failed approach, and a difficult proof can all be worthwhile. Exploratory work may begin without a known research payoff. Before making a public mathematical claim or starting a substantial coordinated program, check the precise statement, relevant prior work, evidence, attribution and realistic review capacity. Apply rigor to claims, not as an entrance test for people. Incomplete or informal ideas may remain in discussions without being promoted to verified results.

## A proposed portfolio for the first public contributor cycles

The following is a short initial portfolio, not a replacement for the [existing issue catalogue](open-questions.md), an assignment of volunteers, or a claim that the listed questions are newly invented. It deliberately contains independent classical work, public infrastructure and model-specific research. Use evidence and participant feedback to choose the actual pilot.

| Direction and reference | Public benefit | Frontier opportunity | Collaborative first deliverable |
| --- | --- | --- | --- |
| Literature and accessible theorem maps — [library](../library/literature/README.md) | High | Indirect: exposes missing implications and duplication | One source-pinned theorem card with precise clock, hypotheses, evidence and limitations, reviewed by another reader |
| Collatz Counterexample Structure — [ordinary-component research catalogue](../research/programs/ordinary-components/LEADERBOARD.md) | Accessible intermediate questions on the original conjecture | Scoped arithmetic and structural targets; K02 open | Review a named conditional restriction, such as DY08/CCA29, against its exact hypotheses and evidence; compare GP04/MX03, OS03 and CP03/04 as distinct successor candidates in [#115](https://github.com/bruscaj/open-collatz/issues/115) |
| Natural-density descent and exceptional sets — [current work](../library/literature/current-work.md) | High | High potential, high proof risk | A precise comparison of Tao's published result and one versioned newer manuscript, or an audit of a single transport lemma, with no unverified promotion |
| Classical inverse trees and sufficient sets — [classical theorem cards](../library/literature/classical-theorems.md) | High | Direct, concrete lower-count and orbit-hitting questions | Reproduce a named finite modular graph or a small verified inverse inequality, compare with Monks or Krasikov–Lagarias, then state the remaining all-seed gap |
| Cycle arithmetic and verified bounds — [cycles](../library/literature/cycles-and-computation.md) | High | Direct, but numerical gains may be limited | Audit one exact inequality in the corrected Hercher argument or reproduce a bounded work unit from the existing verifier's algorithm |
| Symbolic and rewriting methods — [other systems](../library/literature/other-systems.md) | Medium–high | Direct proof-equivalent formulations, known barriers | Pick a precise weakening or a proof-format obstruction from Yolcu–Aaronson–Heule; reproduce the source example before attempting an extension |
| Polynomial, p-adic and generalized maps — [model comparison](../library/literature/polynomial-and-generalized.md) | High for learning and reusable theory | Model-specific; transfer is unproved | Compare two clocks exactly, reproduce a small periodicity or degree example, or derive a missing lemma with original citation |
| Exploratory geometry, visualizations and experiments — [classical dynamics](../library/topics/classical-dynamics.md) | Potentially high for explanation | Speculative unless a precise implication is supplied | A deterministic, reproducible visualization that teaches a stated mathematical fact or displays a counterexample; label conjectural extensions |
| Periodic forcing, basin algebra and other existing project programs — [programs](../research/programs/README.md) | Useful when source evidence is accessible | Scoped open targets in their own maps | One explicit arithmetic guard, independent review or obstruction chosen for its merits; no automatic inference to classical Collatz |

Priority at launch: make independent classical results easy to understand and reproduce, offer the counterexample catalogue as a principal ordinary-Collatz research entry point, and choose bounded classical frontier work with actual participants. A prominent program is not an automatic allocation of reviewer time or a mathematical endorsement. Existing programs can continue in parallel as individual research and review without becoming the single active coordinated pilot by default. The [program acceptance process](../community/propose-program.md) still requires a consenting coordinator and demonstrated review capacity. Reuse standing issues and source-linked discussions rather than create a ticket for each table row.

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

Use pairs or small voluntary groups with complementary roles (reader, experimenter, proof developer, independent reviewer, synthesizer). Offer open-ended play alongside bounded research tasks: a pattern-sharing discussion, a mathematical puzzle, a visual experiment, a reading group or an informal joint exploration. A participant may join for a single question, keep their work private, change directions or simply enjoy learning; a polished output is optional. Credit each actual contribution, including a negative result or a clear explanation. No minimum output, artificial leaderboard, mandatory AI or mandatory Lean. A productive session may produce a better question or a reason to stop. Prefer useful shared mathematical artifacts over volume of commits. Do not claim anyone has agreed to take on a task until they have.

## Complement, don't duplicate, existing communities

These are external references and possible collaboration routes, not announced partnerships:

| Independent resource | What it already does | Where Open Collatz can add value |
| --- | --- | --- |
| [Collatz Conjecture Challenge](https://ccchallenge.org/), [contribution routes](https://ccchallenge.org/contribute), [method](https://ccchallenge.org/method) | Literature catalogue, proof-assistant-independent formalization, audit, and acceptance stages | Link sources and existing formalizations; write accessible theorem explanations and source correspondence reviews; use its audit/submission channel when appropriate rather than duplicate it |
| [David Barina's verification project](https://pcbarina.fit.vutbr.cz/) and [published verification paper](https://doi.org/10.1007/s11227-025-07337-0) | Large-scale exact bounded convergence verification | Explain algorithm and coverage, reproduce selected subranges, investigate useful complementary computations; do not launch redundant mass verification by default |
| [Monks 2006 Lean project](https://github.com/tcosmo/Monks2006_lean) | Reports a formalization of arithmetic-progression sufficiency and its corollaries | Read exact declarations and dependencies, compare the primary paper, and use the existing [formalization link intake](../library/formalization-links.md). No build or correspondence acceptance implied |
| [Collatz / Syracuse conditional cycles](https://collatz-lab.org/papers/) | Public author-maintained list of classical formalization work and conditional research; records corrections and review status | Potential cycle-theorem correspondence and correction review. Preserve its actual conditional assumptions, source versions, and author credits; not endorsement of its conclusions |

Search the external literature and relevant repositories before starting a substantive formalization or claiming novelty. Link external efforts with their original bylines and licences, and allow independent authors to maintain their own work. A new contribution should have a clear added value, not merely a new home. No outreach, coordination commitment, or external endorsement is implied by these links.

## Focused research: identify promising directions and work together

Anyone may investigate any question independently, share an unfinished idea, or join a discussion without approval. Separately, people who want a coordinated attempt at mathematical progress can opt into a focused research cycle. **Select directions, not winners.** It is useful and legitimate to conclude that one approach currently has a more credible path to a given mathematical objective than another, while keeping both available for exploration. This is a revisable allocation of shared attention and resources, not an exclusive endorsement, a competition, or a verdict on an author.

### How a direction becomes a focus

1. **Surface ideas.** Share a conjecture, pattern, approach, external paper or obstacle in its existing issue or a [discussion](https://github.com/bruscaj/open-collatz/discussions). A rough idea is welcome. Use the existing [program proposal](../community/propose-program.md) only when coordinated work would benefit from it; no duplicate issue for every thought.
2. **Understand and compare.** Volunteers, including people who did not originate the idea, help state the exact question, find the relevant literature, explain the proof dependencies and test one plausible failure mode. Invite criticism, variants, combinations and minority perspectives. Separate evidence from conjecture.
3. **Select a bounded trial.** At a planning checkpoint, compare a small number of options against the same stated objective. Explain which appears most promising now and why; include uncertainty, objections, and a competing or unconventional option. Ask who actually wants to investigate, experiment, review, explain, or coordinate. Interest signals (including reactions) are useful for forming groups but do not establish mathematical promise. Do not use a popularity vote, founder preference, seniority, or existing code volume as the decision rule.
4. **Work together.** Keep the first pilot to one active coordinated focus until there is review capacity for more. Agree on one or two bounded work packages, a consenting coordinator, a checkpoint and a realistic review route. A participant may contribute a small computation, picture, explanation, literature comparison or proof step, or simply follow the discussion. No minimum output or commitment. Leave room for speculative parallel exploration and do not assign volunteers or compute resources without consent.
5. **Reassess and synthesize.** At the agreed checkpoint, inspect actual evidence, unresolved dependencies and what participants want to do next. Choose to deepen the approach, combine it with another, change the target, or pause it with a useful handoff. Preserve negative results and alternative directions. A new paper, counterexample or participant insight can change the focus at any time.

### Comparing mathematical opportunities

For the chosen objective, write a short comparative assessment. The criteria below can support a qualitative ranking of candidate *directions* when evidence permits one; never present a numerical score as a probability of solving Collatz. Different objectives (a direct proof route, reusable mathematics, or learning together) may reasonably select different focuses.

| Criterion | Questions to ask |
| --- | --- |
| Consequence | If the next lemma were proved, what would it actually imply? Does it remove a real proof dependency, strengthen a known result, or expose a reusable structure? Distinguish conditional, model-specific and pointwise conclusions. |
| Evidence and novelty | What is the strongest relevant known result and its actual scope? Is the gap still open? What positive evidence, counterexamples, exact computations or unresolved assumptions support or challenge this route? |
| Path to progress | Is there a specific intermediate proposition or falsifiable experiment? Are the dependencies known? Can a small trial meaningfully distinguish a promising route from an unproductive one? |
| Complementarity | Could this connect existing approaches, reduce duplication, or reveal a neglected mechanism? What would we learn even if the main idea fails? |
| Collaboration and feasibility | Are there useful roles for participants with different interests and sufficient review capacity? Are the tools, source data and compute budget available? |

Distinguish promising but uncertain directions from established techniques. A high-upside speculative idea may merit a small trial even with little evidence. Conversely, a technically feasible computation may be low priority if it merely repeats an existing result. Do not require new ideas to use the founding project's methods. When a serious disagreement cannot be resolved, record the competing hypotheses and run a discriminating test rather than forcing consensus. Keep the temporary independent-source sampling trial below separate from voluntary participation.

### Current focus candidates — worked planning example

This is a dated comparative snapshot for the 4 December 2026 pilot, not a live staffing registry or a declaration that any team has formed. The proposed first coordinated focus is classical first-level mixing, conditional on participant and reviewer consent. It has a concrete starting point; the density bridge deserves a parallel source review because of its potentially larger mathematical consequence. A focus choice is not a claim that one is intrinsically the best possible proof strategy.

| Direction | Promise and main uncertainty | Suggested next action |
| --- | --- | --- |
| [Classical mixing, #102](https://github.com/bruscaj/open-collatz/issues/102) | Precisely stated external open problem; exact benchmark and cancellation obstruction; no asymptotic rate proved | Proposed first bounded trial: compare reachable-histogram cancellation with truncated energy; choose one source comparison and one collision estimate or counterexample. |
| [Density-to-pointwise bridge, #22](https://github.com/bruscaj/open-collatz/issues/22#issuecomment-7403747842) | Potentially direct consequence for the conjecture if the reported predecessor theorem holds; premise and exact proof scope need audit | Parallel reading/review option: map the three reported declarations and identify a missing density-one estimate. Do not assume the claimed external theorem is verified. |
| [Classical inverse growth, #97](https://github.com/bruscaj/open-collatz/pull/97) | A concrete operator proof route and exact finite evidence; possible overlap with newer results | Compare source theorem surfaces and assess whether the missing estimate remains independently useful before extending the computation. |
| [Symbolic termination](../library/literature/rewriting-certificate-lab.md) | Direct links to certificate-based approaches; known barriers may restrict the proposed proof format | Read one source-specific obstruction, then test a genuinely different certificate class. |
| [Existing forcing/capture program](../research/programs/README.md) | Concrete conditional reductions in a different map; transfer to classical Collatz is not established | Remains available for focused or independent work; specify the actual implication and next missing lemma if proposing a trial. |

No program is activated by this table. Use [pilot issue #26](https://github.com/bruscaj/open-collatz/issues/26) for voluntary interest and planning, and the corresponding mathematical issue or discussion for evidence. Update this comparison only at a meaningful checkpoint, not after every commit. Do not create a separate task-management or voting system.

### Small focus decision record

Keep the record in the existing issue or program page, and link it from the portfolio when a decision has actually been made.

- Objective and candidate directions, including one credible alternative.
- Sources, mathematical dependencies, reasons for the provisional choice, doubts and what would change it.
- Bounded first investigation, optional roles, consenting coordinator and available review capacity.
- Checkpoint or stop condition, evidence links, and next decision: deepen / combine / redirect / pause.
- Optional participant feedback: was it interesting, useful and enjoyable?

If no one is ready to coordinate, leave the direction as a candidate; individual exploration can continue. The focus decision never changes the proof/evidence status of a claim.

## Frontier-first selection trial and measurable bias audit

The 4 December 2026 open-issue inventory (excluding PRs) had 24 entries: 18 founding-program-specific mathematical tasks (#3–5, #7–21) and six general community, review, maintenance or overview tasks (#22–24, #26, #36–37). This is an editorial classification of a dated queue, not a measurement of research effort or a judgment against any author. A literature library alone does not correct the active queue.

For the next three **new discretionary mathematical investigation cycles**, reserve at least two opportunities for independent-source classical or closely related frontier targets, after checking the source, tractability and review requirements above. Review this trial after the three cycles; it is not a permanent origin quota, an acceptance requirement, a constraint on volunteered interests, or a guarantee of reviewer capacity. Exclude migration, preservation, verification maintenance and launch work from the comparison, and report them separately. Do not mistake a large collection of related PRs for independent progress. Give independent and local ideas room to develop, combine, or inspire one another. The trial concerns only maintainers' discretionary frontier-investigation time; it does not restrict self-directed exploration, learning, puzzles, experiments, discussion, or volunteer proposals, and does not rank ideas or people. A local research question can be selected when it is a useful next investigation, or explored simply because participants are interested.

At each cycle, write down the exact open statement, original source/version, best known baseline and newer-work checks, possible implication for the ordinary conjecture, bounded intermediate output, likely blocker, and available reviewing role. Explain why the selected target is a useful next opportunity, what other possibilities remain available, and what participants found interesting. Record a negative result, useful connection, change of direction or stopping decision without treating it as a failure. Rotate at least one independent-source comparison into the candidate set; invite voluntary community feedback through [#26](https://github.com/bruscaj/open-collatz/issues/26). Never count tasks, citation volume, generated code, or Lean declaration totals as proof of frontier impact.

Current research options (proposed, not a ranked list or an exclusive agenda):

| Candidate mathematical frontier | Concrete next checkpoint | Limits |
| --- | --- | --- |
| Classical mixing and invariant-set transfer | [Petojević–Tamura Problem 14.1](../research/investigations/classical-first-level-mixing.md); exact finite benchmark and a truncated second-moment estimate target; #102 | Mixing is not pointwise convergence. |
| Density of the basin of 1 | [Recent external work](../library/literature/current-work.md#additional-independent-frontier-sources-4-december-2026): check positive predecessor density and the implication from upper-density-one convergence, then find a genuine missing estimate for the premise | Natural-density almost-boundedness alone does not prove convergence density one. |
| Classical inverse growth | [Inverse-frontier review](../library/literature/inverse-frontier-review.md): compare the limiting KL rate with later positive-density predecessor reports before selecting an improvement | An improved old exponent may be mathematically superseded while the method-specific question remains open. |
| Rewriting and proof-system barriers | [Independent rewriting lab](../library/literature/rewriting-certificate-lab.md): verify the exact scope of the modern matrix-interpretation barriers and select a genuinely uncovered proof format | Do not treat failed certificate classes as general impossibility. |
| Cycle arithmetic and computation | [Cycle formalization review](../library/literature/cycle-formalization-review.md): a corrected inequality or an effective improvement beyond the named existing bound | Avoid redundant huge scans or claims of eliminating divergent orbits. |

This cycle starts with #102 because the recent paper states a precise open question, supplies exact benchmarks, permits numerical and proof work in parallel, and offers optional entry points for hobbyists and specialists: explore a small histogram, visualize cancellation, reproduce a benchmark, or investigate an analytic estimate. It does not make #102 an exclusive research program or displace existing review obligations. The next choice should be re-evaluated against the actual results, newer literature and reviewer availability.

## How to make priority decisions transparent

At the next contributor trial, invite participants to choose from independent classical, computational, formalization, exposition and specialist options. Ask what they wanted to investigate, what they learned, whether the task was enjoyable, whether they would continue, and what prevented progress. Record useful outputs, dependencies resolved, reproducibility and review burden separately from enjoyment and interest. Ask whether participants felt welcome, could pursue what interested them, and found someone to learn or explore with. No submission or research result is needed for a worthwhile visit; these questions are voluntary community feedback, not performance indicators for individuals. Ask for voluntary feedback, not private identities; do not rank contributors. Use the [pilot](../community/pilot.md) and existing discussion route.

For the next planning cycle, give substantial attention to independent literature and classical questions before allocating more effort to migration of existing local ideas. Decide which tasks to pursue based on the concrete outputs, real reviewer availability and community interest. Do not assume a higher number of existing forced-map papers means higher frontier potential. Preserve unmerged or exploratory work with explicit status; publication priority and archival completeness are separate.

Use the [research roadmap](roadmap.md), [questions](open-questions.md), [community](../community/README.md) and [literature coverage plan](../library/literature/coverage.md) as the maintained routes. This proposed policy does not modify theorem evidence, author credit, branch protection or proof assurance.
