# Open Collatz development roadmap

Status: proposed. The levels measure operational readiness, not mathematical progress toward solving Collatz. Preserve broad mathematical scope while limiting active commitments and infrastructure to actual demand.

## Product and contribution design

Open Collatz is an open mathematical library and research community: explore Collatz-type dynamics, submit independently developed mathematics, verify and review results, and investigate open questions together. The library is the enduring product; discovery and synthesis improve it. Human and agent contributors may use their own tools.

The four entry intentions are **understand**, **investigate**, **strengthen**, and **submit independent mathematics**. Treat a reader's mathematical curiosity and an already motivated contributor's work as equally legitimate starting points. Organize discovery by mathematical questions; the current forcing program is one direction, not a prerequisite. Develop accessible reading, individual contribution and knowledge integration concurrently. The readiness levels below are evidence gates, not sequential requirements to finish a complete library before accepting work. Optimize for useful mathematics and maintainability, not traffic or recruitment volume.

| Visitor intention | First useful action | Durable output or next step |
| --- | --- | --- |
| Learn or explore | Try an exact trajectory or inverse-dynamics example | Read its mathematical explanation; known exercises are not research submissions. |
| Understand what is known | Browse a topic or claim | See its exact scope, evidence, Lean coverage and unresolved questions. |
| Formalize | Choose one genuinely ready statement | Locate an existing matching theorem or submit a checked lemma. |
| Submit an independent formalized result | Provide an exact statement and pinned source; opt into registration, verification, integration or collaboration | A triaged request; any later registration, checking and integration are distinct and credited. |
| Share written mathematics | Provide a reviewable claim, observation or obstruction | A scoped discussion, correction or evidence-linked contribution. |
| Review | Choose a precise claim or proof step | Scoped, revision-pinned review, correction or obstruction. |
| Build the library | Improve a topic, source or mathematical relationship | A reviewed consolidation rather than duplicate documents. |
| Research | Choose an investigation or discuss a new approach | Partial result, counterexample, proof, or useful handoff. |
| Use an agent | Copy a bounded brief for a tool the contributor controls | Local result or explicitly authorized draft PR. |
| Coordinate a program | Propose an objective and first task | Active program only when a coordinator and review capacity exist. |
| Donate compute | Inspect a bounded reproducible workload | Opt-in result receipt; pilot remains disabled until validated. |

## Levels and exit gates

| Level | Deliverables | Exit gate |
| --- | --- | --- |
| 0. Public research repository (current baseline) | Existing papers, claim records, Lean projects, exact certificates, discussions and starter tasks. | Inventory existing public assets and preserve the evidence gates. |
| 1. Accessible mathematical library | Navigation roots, polished topic and result pages, stable IDs and sources, two small exact interactive explorations, program and investigation indexes. | A newcomer, mathematician and Lean user can find relevant material and the actual mathematical frontier without reading the whole repository. No existing reproduction path breaks. |
| 2. Contribution-ready community | Ready Lean tasks, external-result intake, scoped reviews, synthesis, attribution and clear discussion routes. | A small consenting trial completes one formalization/mapping, one external result intake, one independent human review and one synthesis contribution. Record setup friction and maintainer time. |
| 3. Collaborative research laboratory | One active Polymath-style program, compressed state, discussions, bounded tasks and shared coordination; trial a Lean-seeded proposal. | Several contribution/review/synthesis cycles complete; someone besides the founder coordinates a bounded part; review queue stays manageable. |
| 4. Distributed research network | Real opt-in volunteer pilot, external proof registrations and a small Choir/Lean Blueprint interoperability trial where useful. | Real end-to-end volunteer sessions and external result integration succeed without relaxing security, proof or statement-equivalence requirements. |
| 5. Sustainable community | Independent program stewardship, shared review leadership and continued consolidation. | Several programs can operate with demonstrated maintainers and a manageable review and synthesis load. |

The readiness tests are proposed, not claims that they have passed.

## Current direction — 7 December 2026

The initial navigation and intake releases are now merged. The current project-first priority is to make the existing public project useful, navigable, reviewable and sustainable. External submissions #113, #118 and #119 establish that independent participants have arrived; they do not establish independent acceptance, staffed programs or completion of the Level 2 pilot gates. Level 1 capabilities are implemented in substantial part, but its user-journey acceptance test remains outstanding.

The [maintenance ledger](../docs/project-admin-progress.md#current-project-stabilization-checkpoint--7-december-2026) records the dated baseline, workstream dispositions and next gates. Prefer finishing existing reviewable changes, making contribution routes clear, reducing duplicate work, and verifying the actual contributor journey. GitHub issues remain the live coordination record; no separate queue or administrative issue per small edit.

| Sequence | Focus | Evidence of completion |
| --- | --- | --- |
| 1 | Stabilization and organization | Internal PRs have a justified disposition; canonical records and navigation agree; no lost provenance. |
| 2 | Contributor journey and review | A newcomer can choose an available bounded task, understand its scope and obtain appropriate review without maintainer translation. Observe consenting participants rather than infer success from automated tests. |
| 3 | Verification correctness and efficiency | Exact checker invocation, complete dependency closure and negative controls; measured improvements without weaker required assurance. |
| 4 | Sustained community and library | Accurate source-linked summaries, constructive feedback, clear credit and manageable review effort. |
| Later | Governance adoption | Operational confidential conduct channel and escalation, verified security-reporting route; #68 remains draft until appropriate adoption gates. |
| Later | Upstream reusable Lean work | Mature non-duplicative foundations with human ownership and receiving-project fit; see [#23](https://github.com/bruscaj/open-collatz/issues/23). |
| Deferred | Private migration and custom infrastructure | Only when a public dependency or demonstrated user need justifies it. |

No migration quota, automatic claim promotion, or preferential treatment for the founding team's mathematics. The existing readiness levels are still the acceptance framework, not a progress score.

## Draft implementation checkpoint

Historical implementation record; current status is in the preceding section. Preserve this heading for existing links.

- Navigation roots, [architecture decision](architecture.md) and [migration inventory](migration-inventory.md) were introduced in the architecture draft. No canonical research artifacts moved in that editorial batch.
- First concrete prototypes: [classical dynamics topic](../library/topics/classical-dynamics.md), [REL-21 result](../library/results/REL-21.md), and [seven-step capture investigation](../research/investigations/seven-step-capture.md).
- The formal-result issue form and [mock intake / user trial plan](pilot.md) began as draft artifacts. At that earlier checkpoint no external submission, independent review or live user test was claimed.
- A second result prototype, [REL-03](../library/results/REL-03.md), now illustrates partial formal coverage and a bounded prefix-preservation candidate, with exact multiplier identification as a follow-on. The [contribution routes](README.md#find-a-first-contribution) distinguish local exercises, source mappings, reviews, new proofs and independent submissions. Existing starter guides flag overlapping PRs.
- The first [editorial migration batch](migration-inventory.md#first-editorial-migration-batch) consolidates review, credit, program proposals and the B1 summary in their intended homes, retaining legacy paths and headings. The root README now directs visitors to the three maintained entry points rather than repeating the contribution catalogue.
- The [source foundation #80](https://github.com/bruscaj/open-collatz/pull/80) and [website foundation #81](https://github.com/bruscaj/open-collatz/pull/81) have merged. They provide public navigation, exact bounded orbit comparison and claim-aware contribution routes. The current source candidate is [#83](https://github.com/bruscaj/open-collatz/pull/83), with governance from [#89](https://github.com/bruscaj/open-collatz/pull/89); the website candidate is [#84](https://github.com/bruscaj/open-collatz/pull/84), integrating [#88](https://github.com/bruscaj/open-collatz/pull/88). Their current checks and publication are separate from those earlier releases.
- A [first synthesis checkpoint](synthesis.md#first-completed-editorial-synthesis-checkpoint) produces a substantive [finite parity topic](../library/topics/finite-parity-words.md) and narrows the REL-03 proof-development interface. It has not received independent human review or a fresh Lean build.
- A second [editorial synthesis checkpoint](synthesis.md#second-editorial-synthesis-checkpoint) explains common futures, the existing two-clock ray and the conditional induction. The website companion exposes the same reading-to-research route; it does not advertise the example as unclaimed work.
- Next: review these pages and run the checks, confirm candidate readiness with a maintainer, test actual contributor journeys and coordinate website cutover. Do not deploy draft-only links.

## Initial release versus mature community

Merge a modest pilot when the current source and website changes pass the required gates, review threads are resolved, contribution routes are accurate, and the founder accepts the limited initial triage capacity. This does not require an existing contributor cohort or a finished library. It is an invitation to use the existing mathematics and contribute independently, not a claim that distributed collaboration is established.

The foundational and minimal-pilot source and website releases (#80, #81, #83, #84, #88, #89) are merged. The [release checklist](pilot-release.md) preserves the historical cutover requirements; use it as a reference for a future release, not an instruction to merge those PRs again. Experimental infrastructure (#85–87) is parked and not a dependency. Keep the volunteer pilot disabled and defer autonomous orchestration, bulk external execution, and additional infrastructure. Record actual user feedback before broader recruitment; an invitation or external submission does not demonstrate a completed participant trial.

## Initial implementation backlog

| Stage | Work | Acceptance |
| --- | --- | --- |
| A: organize | Add navigation roots, inventory and migration rules, preserve technical paths and CI. | No duplicated canonical mathematical source; manifest and links checked. |
| B: prototype | Consolidate one existing topic and one investigation; prototype a claim page linking precise statement, evidence, Lean, review and open gap. | An uninvolved reader can identify scope and next task. |
| C: contribute | Prepare a small set of ready formalization/review/synthesis tasks from the existing issues; pilot external result intake. | Search existing declarations and active PRs first; every task has public inputs and a reviewable stopping point. |
| D: experience | On gh-pages, use the existing site and brief builder to present Library, Research, Community and an obvious Explore/Contribute path. Polish trajectory exploration and a second explorer connected to real mathematics. | No new authentication or hosted model service; first-time visitors can do a useful activity without setup. |
| E: test | Invite a limited group (suggested 3-5 participants spanning several journeys). Observe first-use friction, duplicate work, review latency and whether results are integrated. | Fix observed blockers before broader recruitment. |
| F: expand | Trial one active program and distributed formalization/compute only when ready. | Meet the Level 3/4 gates; preserve volunteer consent, limits and reproducibility. |

The current [contributor pilot](https://github.com/bruscaj/open-collatz/issues/26), [formalization](https://github.com/bruscaj/open-collatz/issues/23), [module organization](https://github.com/bruscaj/open-collatz/issues/24), [independent review](https://github.com/bruscaj/open-collatz/issues/22) and [disabled volunteer coordination](https://github.com/bruscaj/open-collatz/issues/37) are existing work. Reuse these standing indexes rather than duplicating their tasks. Check open PRs before preparing new tasks.

## Capacity, critique and safeguards

A broad topic scope is not a promise of staffed programs. Keep discussions open within project standards; initially limit active coordination to one program, and expand only with consenting coordinators and reviewers. Start with small submissions, make review limits explicit, and pause new task recruitment if pending review or synthesis grows faster than it can be handled. Credit corrections, negative results, review and synthesis as well as proofs. Do not incentivize volume with theorem or commit leaderboards.

Lean is a valuable technical filter but does not establish novelty, importance or statement equivalence. Keep idea, literature, written-argument and review routes open without Lean; emphasize formal submissions for exact technical verification. Keep external repositories external by default. Avoid privileged execution of external code.

Continuous compression is the condition for scaling: update source-linked topic and program summaries, preserve archival provenance and exact evidence, and make mathematical generalization a first-class task. Do not maintain a second task database.

## Defer

Custom accounts, social network, browser proof editor, hosted AI gateway, graph database, autonomous scheduling, general-purpose publication archive and large-scale volunteer computation. Revisit only when a concrete user need and sustainable owner are demonstrated. The existing volunteer coordinator remains disabled; see its [activation and safety criteria](../docs/volunteer-compute.md). Test rather than assume compatibility with Choir, Lean Blueprint, Mathlib, or external registries. Use the [related project survey](../docs/related-projects.md) and inspect upstream requirements before adopting dependencies.

## Evaluate

Track time to find a useful contribution, successful first contributions, unresolved review backlog, duplicate attempts, independent review coverage, time for a returning reader to understand the frontier, and maintainer intervention. Do not turn these into a single mathematical progress score. User research is still needed; the journeys and gates are planning hypotheses, not measured results.
