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

## Forward operating plan — proposed 7 December 2026

This extends the existing readiness levels rather than replacing them. The horizons below are planning windows from the current stabilization checkpoint, not delivery promises or mathematical deadlines. No volunteer, reviewer, coordinator or outside project is presumed available. If capacity or interest is absent, remain at the earlier readiness level and concentrate on the library; an excellent small mathematical resource is a legitimate outcome.

The observed starting point is seven open PRs and 30 open non-PR issues, including two good-first-issue review opportunities (#122–123). These are queue counts, not participation or success scores. Three outside submissions have been triaged (#113, #118, #119); do not count an AI-assisted reproduction, invitation or submitted PR as independent human review or accepted mathematical research. Recheck the live records before acting. Source checkpoint: main `eff4ba249f793d2798b4f9395beb2c6b42ae7486`; #126 deployed and checked, #128 merged, #127 and #129 undergoing verification at this inspection. No new project commitments or readiness-level promotions are asserted.

| Horizon | Concrete objectives | Evidence required to advance |
| --- | --- | --- |
| Next 1–2 weeks: finish stabilization | Finish #129 publication and #127 provenance inspection; verify main after merges. Review #119 revisions if the author submits them; reconcile #30–33 only at their current scope/review gate. Correct demonstrated accessibility and onboarding friction. Keep #68 deferred pending actual reporting arrangements. | Exact-head and deployment receipts; a justified disposition for each maintenance PR; one actual first-visit test or an explicit record that no participant was available. Do not rebuild unrelated branches merely to poll a queue. |
| Next 1–2 months: repeatable contribution cycle | Use #26, #22 and #23 to trial reader, reviewer, formalization and independent-author routes; synthesize at least one completed contribution into its canonical topic or result page when it exists. Choose a single small collaborative research pilot only with willing participants and review capacity. Improve source-level coverage, not bibliography volume. | The existing Level 2 trial outputs, source-pinned review, contributor feedback and documented maintainer effort. For a proposed research pilot: a precise question, credible stopping point, owner, reviewer and durable handoff. If no volunteers participate, leave the pilot unstaffed and continue public reading improvements. |
| 3–6 months: collaboration and reusable mathematics | Build on repeated research/review/synthesis cycles; develop one mature foundational Lean package or coherent blueprint slice; strengthen the project overview (#36) and source-linked explanations. Evaluate #23's Mathlib/Tau Ceti path and complement established external literature/formalization resources rather than mirror them. | Existing Level 3 gate; current toolchain and exact theorem/dependency correspondence; reviewed attribution, non-duplication and compatibility; a human owner for any upstream work. Conduct-policy reporting and escalation operational before expanding coordinated community activity. No outreach or upstream submission assumed. |
| 6–12 months and beyond: sustainable network | Consider additional independently stewarded research programs, reusable proof and experiment interfaces, and opt-in distributed computation only where existing participants identify a real bottleneck. Retain canonical local sources and make useful results accessible outside this repository. | Level 4/5 gates: actual end-to-end opted-in pilot, bounded reproducible workloads, independently managed review, sustainable maintenance and explicit security/consent review. No scale-up merely because a calendar milestone has passed. |

### Proposed maintenance and research cycle

Use the existing [maintenance ledger](../docs/project-admin-progress.md), GitHub threads and [synthesis protocol](synthesis.md). Do not create a second database or schedule automated community messages.

1. Triage external responses and broken public routes first. Acknowledge a contribution, state the next review boundary and offer a constructive next step. Correct review mistakes transparently. Preserve contributor ownership, attribution, and control over whether their work is integrated. An idle author does not block all maintenance.
2. Finish current work before launching another change. Default to at most one active internal source maintenance candidate and one active website candidate; existing review-waiting drafts are separate. Batch compatible documentation edits rather than incur a full post-merge verification run for each small editorial change. Break this limit only for urgent correctness or security issues, and record why.
3. Select one high-public-value improvement (reading route, theorem correspondence, reproducible experiment or an actual contributor blocker) and one bounded mathematical review/research question if review capacity permits. The existing [research priorities](../docs/research-priorities.md) govern selection; there is no quota on volunteer interests. No speculative new service is a substitute for a missing human reviewer.
4. Verify precise hypotheses and source identity; report failures, unresolved evidence and independent-human versus AI-assisted or formal verification separately. For external code prefer read-only inspection and appropriately isolated execution. Do not treat prior successful CI, unchanged source files or a similar runner as sufficient authority to reuse evidence.
5. Integrate accepted work into the existing topic, claim, investigation or source index. Preserve original history and prior versions, test canonical links and publish website snapshots only after source acceptance. At a natural maintenance checkpoint, record the smallest next actions and explicit stop/park conditions.

### Research and learning portfolio

Keep three equally legitimate routes open. The counterexample-structure catalogue is a principal research entrance, not the whole agenda. Use existing issues to coordinate, not a new task per item.

| Route | Near-term candidate | Useful outcome even without a new theorem |
| --- | --- | --- |
| Learn and explore | Symbolic dynamics, modular orbit hitting, parity/stopping-time and inverse-growth activities in the [literature library](../library/literature/README.md); use #122–123 as optional review entry points. | A worked explanation, exact finite example, corrected source or question that clarifies a mathematical distinction. |
| Investigate the original conjecture | Compare the scoped DY08 trial in #115 with the independent Petojević–Tamura first-level mixing question in #102. Prefer the question that actual participants and reviewers can meaningfully advance. | One exact restriction, proof audit, countermodel, reproducible obstruction or well-posed narrower target; preserve the actual versus virtual, conditional versus unconditional distinctions. |
| Formalize and strengthen | #22/#23: one exact written-statement correspondence or general-purpose lemma. Prioritize existing proofs, reusable parity/residue/iterate foundations, and reviewed external mappings before producing more bespoke proof packages. | A source-pinned statement map, reviewed Lean declaration, missing-dependency record or narrower verified claim; no artificial theorem-count goal. |

Candidate upstream work stays deferred: use #23's existing Mathlib and Tau Ceti process after a human-owned, non-duplicative package is mature. Start with a read-only coverage and licensing check; if the receiving project's needs do not match, retain the useful mathematics here. No presumed partnership or automatic porting.

### First 90 days: three small end-to-end demonstrations

Prefer a few coherent mathematical journeys over independent expansion of every workstream. These are candidate outcomes within the proposed horizons, not assigned projects or promised completions. Use existing documents, issues and checks; do not create all the candidate tasks in advance.

| Demonstration | Smallest useful deliverable and dependencies | Stop or advance decision |
| --- | --- | --- |
| A — From reading to reviewed mathematics | Start with the [modulo-9 hitting activity](../library/literature/modular-orbit-hitting.md) and #123, or the symbolic-dynamics reading card in [other systems](../library/literature/other-systems.md). Check exact conventions, source and an independent example, then improve the existing explanation with the reviewer’s consent. Search for an existing formal proof before proposing a new one. | Advance when an uninvolved reader can find and accurately explain the result and a scoped review resolves the known statement gap. If no human participates, mark only the editorial/replay work complete. No new app or Lean requirement for the reader. |
| B — From an open question to a durable research result | Compare #102's classical first-level mixing question and #115's counterexample-structure trial. #102 has a small exact benchmark and a distinct collision/cancellation deficit; #115 has a wider proof-dependency surface and a reviewable first statement. Start with #102's independent slice replay if no stronger participant-led preference emerges. One bounded result, counterexample, failed estimate with a demonstrated obstruction, or precise narrowed question suffices. Keep independent classical work available even if the proposed flagship trial does not run. | Expand only when the first task exposes a productive mathematical next step and a willing coordinator/reviewer exists. Do not multiply targets or upgrade catalogue statuses based on finite tests. Otherwise retain the handoff and park the coordinated trial. |
| C — From independent work to trustworthy reuse | Work with the submitter on one existing submission (#113, #118 or #119) if they choose to continue. #113 needs a structural-tree versus actual-trajectory correspondence; #118 needs an exact limit-lemma correspondence and explicit dynamical assumptions; #119 needs correction of its independent checker and scoped replay. Record the exact statement, pinned evidence, review, credit and requested disposition through [existing intake](submissions.md). Link the accepted result rather than copy an external repository by default. | Advance when one scope-accurate external result has a mutually agreed disposition and a useful next action. An author can choose discussion-only, narrower wording or no integration; keep that outcome. Do not infer mathematical acceptance or independent human review from the receipt alone. |

A fourth enabling activity is verification: #127 supplies an observed-input record for one existing lane. Inspect its actual artifact, then compare a second legitimate full run before considering broader provenance. Do not add an evidence-reuse mode until the trust boundary and full input identity are demonstrated. Batch accepted source edits and website projections; avoid a release per small annotation. The first 90-day review should ask which demonstrations actually helped people or advanced the mathematics, not how many artifacts were generated.

### Reusable foundations and interoperability — candidate sequence

The first formalization package worth preparing for reuse is a small, coherent parity/residue/finite-iterate interface, not the entire forcing system or every declaration in the existing inventories. Begin with a precise correspondence map for ordinary, shortcut and signed/forced clocks; identify which hypotheses survive translation. Then isolate general statements about finite residue lifts, word extension and affine iteration (the [finite parity reading](../library/topics/finite-parity-words.md) is an existing local entry). Next identify actual downstream users and search Mathlib, existing external Collatz formalizations and Tau Ceti for overlap. Prefer citing or extending existing declarations to recreating them. This is a candidate gap audit, not a claim of upstream novelty or missing theorems.

Re-read [Mathlib's contribution guidance](https://mathlib.org/contribute/index.html) and [Tau Ceti's roadmap guidance](https://taucetiproject.org/contribute/write-roadmap.html) before any upstream action. At this inspection Mathlib prioritizes useful library fit, maintainability and human understanding of AI-assisted code, with explicit disclosure and restrictions on LLM-written community comments. Tau Ceti has a human-reviewed roadmap route using layered specifications and Lean statement drafts; its roadmaps build on existing library material and require human approval and a passing build. Respect each community's process, including their review capacity. A limited public-source search found an external Collatz parity module and the Tau Ceti roadmap index, not a complete declaration-level overlap audit. No submissions or outreach have occurred.

If the audit identifies a small genuinely general missing lemma, prepare it locally for a human owner to understand and review before considering Mathlib. If it identifies a broader cohesive area with sourced definitions, layered prerequisites and reviewed statement interfaces, consider a Tau Ceti roadmap under #23 only after authorization. If there is no genuine gap, document the correspondence and reuse the existing mathematics instead. Retain specialized Collatz claims and open research at their source. No toolchain migration, repository copying or dependency commitment follows automatically.

### Capacity, risk and expansion decisions

The binding constraint is review and synthesis capacity, not the number of agents available. Use separate human and machine queues in the existing ledger: work that can proceed with source inspection/replay, work needing a human decision or consent, and work waiting on verification. A maintainer may review fewer things than the agents produce; stop starting new work when finished evidence cannot be assessed. Prefer one useful contributor journey over broad recruitment, a small verified reusable interface over a new formalization framework, and source-backed mathematical explanations over catalogue growth. No mandatory quotas for contributors.

Keep the existing GitHub-based intake, verification and static site until a specific demonstrated problem justifies change. Revisit a dedicated research platform only after multiple independently run programs have recurring coordination needs; revisit distributed compute only for a mathematically defined workload where compute, rather than proof ideas or review, is limiting. Do not add accounts, a public inference service, payments, leaderboards for people or automated outreach as prerequisites. The project can succeed as a small durable library and collaborative research resource even if those expansions are never activated.

### Review capacity and sustainable publication

At the main checkpoint `eff4ba249f793d2798b4f9395beb2c6b42ae7486` the public catalogue has 67 records (15 with nonempty named Lean declaration lists), and the ordinary-component index has 139 targets. The issue inventory contains 30 open non-PR issues, ten labeled human review, two good first issues, and two marked needs public baseline. These overlapping counts describe available records and routing, not theorem totals or available personnel. The twelve claim records with explicit human-review arrays have empty arrays; other records lack that field. This is a documentation observation, not evidence that no other review occurred. Preserve the distinct existing evidence registers and do not invent a coverage percentage.

Begin a small evidence-correspondence audit instead of a mass schema conversion: inspect REL-03 (a written result with supporting declarations), REL-O3-H1 (a formal package with a historical source-pinned receipt), and one ordinary-component target from the proposed #115 trial. For each, ask whether a reader can recover the exact statement, source revision, proof scope, dependencies, open obligations and actual review evidence. Correct genuine inconsistencies in the existing source or link them for review. Do not turn this audit into a proof-status promotion, private-source migration, or automatic rewrite of all 67/139 records. Expand the audit only if the first slice demonstrates recurring gaps.

| Illustrative available human maintenance time per week | Sustainable operating mode |
| --- | --- |
| About 2 hours | Reserve time for contributor replies, one narrowly scoped review or decision, and synthesis/maintenance. Keep additional coordinated investigations unstaffed. |
| About 5 hours | Add one bounded learning or research pilot if it has an actual reviewer; retain a review and consolidation reserve. |
| About 10 hours shared across willing maintainers | Consider independently owned bounded work in addition to the first pilot, subject to demonstrated handoff and review quality. |

These are examples, not estimates of current maintainer availability or throughput commitments. Measure actual review effort before planning a second coordinated program. If incoming review effort repeatedly exceeds available time, reduce discretionary production or split the scope; never discourage voluntary questions, treat author-waiting work as overdue, or pressure contributors to meet a quota. Machine checks and agent drafts can remove preparatory effort but not replace a consenting human owner or independent human mathematical review.

The observed full runs [47968913354](https://github.com/bruscaj/open-collatz/actions/runs/47968913354) and [47975306772](https://github.com/bruscaj/open-collatz/actions/runs/47975306772) took 108.22 and 124.02 summed non-skipped job-minutes, respectively, using completed job timestamps. These are compute-time observations, not billed minutes, elapsed times, or a representative cost model. Since ordinary main pushes currently run full evidence, four comparable post-merge runs rather than one would consume roughly 433–496 rather than 108–124 job-minutes if all other conditions were equal. Prefer batching compatible accepted editorial changes in one reviewed PR, with all required checks intact; never hold a critical correction or external contribution merely to save CI time. Keep full verification for unknown dependencies. The first #127 receipt was downloaded and its archive, actual source/tree, six source hashes, nine dependency revisions, cache log and full positive/negative reports reconciled; see [receipt audit](https://github.com/bruscaj/open-collatz/pull/127#issuecomment-7505017745). No savings or safe verification reuse have been established.

Future scholarly outputs should follow demonstrated mathematics, not publicity targets: (i) an accurate, updated project overview under #36; (ii) a source-linked expository synthesis of a distinct classical result family, including unsuccessful approaches and model distinctions; (iii) a coherent reusable formal interface or exact research certificate with a reviewable scope; (iv) a research manuscript only when a substantive theorem, obstruction or synthesis is worth communicating and attribution, novelty, source and proof review have been addressed. Maintain citable source revisions and separate revisions from acceptance. Consider an archival release or external publication when justified and authorized; do not announce a collaboration, promise peer review, create an archive account or submit manuscripts automatically.

Minimum sustainable project: accurate reading routes, pinned source evidence, reproducible checks, a clear contact/review boundary and a manageable correction process. If contributor interest is sparse or human time limited, maintain that core rather than force growth. Expansion to independent stewardship, wider recruitment, coordinated programs or donated compute requires the existing readiness and governance gates.

### Evaluate outcomes, not activity volume

Record a compact baseline at each natural review cycle from existing evidence, only with consent for personal details.

| Indicator | How to interpret it |
| --- | --- |
| Time to first useful action; first blocked step | Measure an actual consenting journey, not clicks or the number of automated test routes. Fix recurring friction. |
| Review latency and dispositions | Record submission-to-acknowledgment and acknowledgment-to-decision separately; distinguish author-waiting, reviewer-waiting and CI-waiting. No promised service level without capacity. |
| Accepted, corrected, narrowed or parked mathematical work | All can be valuable; inspect the evidence and scope, not raw theorem/PR counts. No personal rankings. |
| Publicly useful synthesis | Can a returning reader locate the relevant theorem, source, proof status and next open question without reconstructing the whole discussion? |
| Verification burden | Measure job-minutes, elapsed time, retry causes and assurance coverage on comparable runs. Change scope only after trusted input identity, successful receipts, adversarial tests and conservative fallback are established. |
| Independent stewardship | A willing person takes ownership of a bounded area and a review/handoff can occur without founder-only coordination. An agent session is not a human owner. |

Escalation decisions: if review backlog grows faster than it can be serviced, pause recruitment and new coordinated programs, not ordinary voluntary contributions. If a contributor route has no uptake, test the smallest plausible change before building a feature. If verification provenance cannot support reuse, retain all required checks and optimize only demonstrably redundant setup. If a planned upstream or volunteer effort lacks a maintainer, keep it deferred. Private research remains paused except a justified public dependency closure, subject to the same review gates as other submissions.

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
