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

## Draft implementation checkpoint

- Navigation roots, [architecture decision](architecture.md) and [migration inventory](migration-inventory.md) are in the draft. No canonical research artifacts have moved.
- First concrete prototypes: [classical dynamics topic](../library/topics/classical-dynamics.md), [REL-21 result](../library/results/REL-21.md), and [seven-step capture investigation](../research/investigations/seven-step-capture.md).
- The formal-result issue form and [mock intake / user trial plan](pilot.md) are drafted. No external submission, independent review or live user test is claimed.
- A second result prototype, [REL-03](../library/results/REL-03.md), now illustrates partial formal coverage and a specific missing-multiplier candidate. The [contribution routes](README.md#find-a-first-contribution) distinguish local exercises, source mappings, reviews, new proofs and independent submissions. Existing starter guides flag overlapping PRs.
- The first [editorial migration batch](migration-inventory.md#first-editorial-migration-batch) consolidates review, credit, program proposals and the B1 summary in their intended homes, retaining legacy paths and headings. The root README now directs visitors to the three maintained entry points rather than repeating the contribution catalogue.
- The [website companion draft #81](https://github.com/bruscaj/open-collatz/pull/81) implements the public navigation, exact bounded orbit comparison and claim-aware contribution routes. Its earlier browser checkpoints passed; latest-head checks and deployment remain separate.
- A [first synthesis checkpoint](synthesis.md#first-completed-editorial-synthesis-checkpoint) produces a substantive [finite parity topic](../library/topics/finite-parity-words.md) and narrows the REL-03 proof-development interface. It has not received independent human review or a fresh Lean build.
- A second [editorial synthesis checkpoint](synthesis.md#second-editorial-synthesis-checkpoint) explains common futures, the existing two-clock ray and the conditional induction. The website companion exposes the same reading-to-research route; it does not advertise the example as unclaimed work.
- Next: review these pages and run the checks, confirm candidate readiness with a maintainer, test actual contributor journeys and coordinate website cutover. Do not deploy draft-only links.

## Initial release versus mature community

Merge a modest pilot when the current source and website changes pass the required gates, review threads are resolved, contribution routes are accurate, and the founder accepts the limited initial triage capacity. This does not require an existing contributor cohort or a finished library. It is an invitation to use the existing mathematics and contribute independently, not a claim that distributed collaboration is established.

First merge the repository reorganization (PR #80), then verify the new formalized-result issue form and maintained source paths on main. Merge the website companion (#81) only after the links and its own required checks pass. Refresh the bundled site snapshot using its existing publication procedure. Keep the volunteer pilot disabled and defer autonomous orchestration, bulk external execution, and additional infrastructure. Record actual user feedback before moving beyond the individual-contribution pilot.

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

## Distribution and open reuse follow-up

See the proposed [distribution layer](distribution.md): open investigations, bounded work-unit leases and deliberate independent replication; one authoritative reservation owner per pool, GitHub as canonical record, optional local/external execution, and review/synthesis backpressure. Reuse the existing disabled volunteer coordinator and issue #37 for the initial consenting trial rather than introduce another scheduler. The research-state and interoperability drafts remain isolated. Measure useful reviewed outcomes before expanding. No pilot or external service is activated by this design note.

See [reuse and precise citations](reuse-and-credit.md#open-reuse-and-precise-citations) for project-, result- and contribution-level citations. Evaluate prospective CC0 factual metadata and DOI-backed release archiving separately; existing MIT and CC BY 4.0 terms are unchanged.

### Formalization discovery checkpoint

The [formalization-link records and read-only projection](../library/formalization-links.md#read-only-discovery-projection) support source lookup, correspondence assessment and documented-scope exploration. The optional campaign adapter is deliberately dependency-aware: #87 provides the projection; #85 supplies its own validator and obligations after integration. Test the combined checkout and preserve both release-verifier hooks. Website draft #84 may show the pinned pilot view after source release. Confirm current overlap and readiness before activating any tasks. This is a discovery pilot, not production scheduling or new proof evidence.

### Catalogue-wide discovery checkpoint

Generate navigation metadata for every canonical claim, not only the two initially mapped results. Preserve the canonical evidence wording and distinguish indexed relationships from declaration-name references and records requiring scope inspection. Integrate the projection into the existing source-pinned public snapshot publisher; do not introduce a separate database or new write authority. The site must display saved revision and limitations, distinguish unindexed from unproved, and degrade to the existing static examples if a compatible snapshot is unavailable. Publication and readiness remain gated.

### Reference reuse and conditional allocation checkpoint

The read-only discovery projection now distinguishes repeated declaration names from shared immutable artifacts; the first actual shared reference connects the O3′ headline to its optimization package. The optional research-state impact preview evaluates what would follow from hypothetical completion of one obligation using only explicit source-mapped AND/OR reductions. This is structural conditional reachability, not proof progress or a readiness score. Use the evidence, costs, independent-review needs and current overlap separately before recommending work. Preserve the existing queue as the only reservation authority. See [formalization links](../library/formalization-links.md#shared-references-and-conditional-research-impact).

### Bounded allocation and cross-draft integration checkpoint

The [allocation pilot](allocation.md) provides a tested exact small-portfolio baseline with explicit cost vectors and root weights. It shares the conditional-closure implementation with impact discovery and preserves all nonactivation boundaries. The snapshot test workflow checks the two actual #85 pilot fixtures with the current #87 catalogue: when #85 is absent, a read-only sparse checkout pins its model and fixtures. The full release verifier also exercises the optional combined interface. Retain both verification hooks and regenerate the combined manifest on integration. Do not merge solely because the scenario tests pass; full release evidence, source review, website dependencies and live contributor readiness are separate.

### Consolidated source candidate and contributor trial

PR #87 now combines the source drafts #83, #85 and #86 while retaining their pinned histories; #84 remains the website companion. The installed research-state tests and distribution metadata tests share one checkout. Retire the transitional sparse checkout, preserve both verification hooks and review the union manifest. The [release-candidate walkthrough](pilot.md#release-candidate-walkthrough-and-first-live-trial) defines overlap-first source discovery, scoped review/proof development and consented independent intake; the original starter tasks were reported claimed. Stop adding allocation mechanisms until actual pilot evidence identifies a need. Source release, snapshot refresh, website verification and a consenting user trial remain distinct gates. No production service or task assignment is enabled.
