# Distribution layer: federated mathematical contributions

Status: proposed design, 2026-12-01. No activation, new service, queue, paid plan, task assignment, external submission or proof acceptance. The existing [volunteer coordinator](../docs/volunteer-compute.md) remains disabled. [Research-state draft #85](https://github.com/bruscaj/open-collatz/pull/85) and [OPN wire-format draft #86](https://github.com/bruscaj/open-collatz/pull/86) are experiments, not merged production dependencies. The [roadmap](ROADMAP.md), [contribution pilot](pilot.md) and [review policy](review.md) still govern readiness.

## Objective

Distribute work, not authority over mathematical truth. A person or agent can discover the useful frontier, choose work commensurate with their time and tools, submit a precise useful outcome, and leave a handoff another contributor can reuse. Keep the shared mathematical state source-linked and tool-independent. GitHub is the canonical public record; external frameworks and local execution are optional. No one must give us control of their machine, buy a model subscription, learn Lean, or join a scheduler to contribute. Independent work may be cited and indexed without transferring it.

## Three coordination modes, one research frontier

| Mode | Appropriate work | Coordination |
| --- | --- | --- |
| Open investigation | New ideas, alternative proof routes, literature, generalizations, critiques, independent results | Nonexclusive, source-linked discussion and attempts; avoid duplication by sharing a scoped question and handoff, not locking a conjecture. |
| Bounded delivery | Exact statement formalization, one certificate partition, a specific correction or reproducible experiment | Optional time-limited lease on the work unit, not on the mathematical proposition. The existing GitHub volunteer coordinator or one explicitly delegated executor owns the reservation. |
| Independent replication | Human review, independent proof or implementation, reproduction on a second machine | Distinct work unit and independence policy; separate account or machine alone does not demonstrate independence of reasoning. Blind comparison where needed. |

Anyone may submit useful independent work even if not assigned a task. A stale lease cannot take over a new reservation or overwrite another attempt, but a useful late result can be reviewed through the ordinary contribution route. The queue is a convenience for avoiding waste, not a gate to participation.

## Separation of responsibilities

1. **Research state (canonical):** questions, exact statements, alternative reductions, hypotheses, evidence, obligations, attempts, review and attribution. Candidate routes remain conjectural. Keep the existing claims, pinned Lean declarations and receipts authoritative in their domains.
2. **Task discovery (derived):** a read-only frontier view links genuinely ready tasks to the canonical research object, public issue and exact source revision. Show missing prerequisites, existing attempts, budget/skill, and why each contribution matters. Retain an ordinary GitHub browsing and discussion route. A stale generated index is not an assignment.
3. **Coordination (operational):** a single authoritative reservation owner per bounded task revision and execution pool. Initial owner: the existing GitHub queue on issue #37; direct human contribution notes remain nonexclusive. If Choir runs a scratch pilot, it owns only that disjoint pilot pool; do not mirror active reservations across both systems. OPN can host independently authorized external work, not silently acquire canonical task ownership.
4. **Execution (distributed):** people, local tools, contributor-owned compute and approved isolated agent/framework workers. GitHub Actions runs small coordination and relevant verification/indexing jobs, not arbitrary volunteered research in a privileged context. No automatic permission to execute or publish.
5. **Review and synthesis (canonical):** inspect exact mathematical statement, source, dependencies, artefacts and reported limitations; record provenance and reviewer scope. Import only reviewed metadata/evidence appropriate to the outcome. Closing a task is not proof of the parent conjecture. Preserve useful negative results and compress research state into maintained library/program summaries.

## Work packet contract (proposed interface, not a second task schema)

Use existing issue forms, [task checklist](../docs/agent-task-checklist.md), volunteer catalogue and research-state object references. A portable packet is a derived read-only export. Freeze the packet revision before reservation and bind the returned receipt to it.

| Field group | Required content |
| --- | --- |
| Identity | Stable work-unit ID, packet revision/content digest, public issue URL and canonical statement/obligation reference when available; no inferred equivalence from equal names |
| Intent | Kind (explore, formalize, compute, review, synthesize, intake), one smallest useful deliverable, why it matters, explicit non-goals |
| Inputs | Immutable source repository/commit/path, precise mathematical statement and model, prior attempts and relevant dependencies, compatible environment and known reference access |
| Work policy | Open, leased, or intentional independent replication; if leased, authoritative reservation owner; time/memory/compute budget estimate and hard limits where enforceable |
| Readiness | Existing-work/overlap check, available inputs, actual prerequisite status, scoped acceptance and named review responsibility; unresolved research may have a partial-result stopping point |
| Output | Expected artifacts, commands where applicable, evidence class, failure/partial handoff, attribution, applicable reuse terms, consent to publication |
| Receipt | Exact packet/source revision, attempt ID, author/tool disclosure, outcome, artifact revision/hash, actual resource use when available, limitations and review links |

Preserve original mathematical bylines, source revisions, scoped contributor roles and AI disclosure through worker receipts, adapter exports, handoffs and synthesis. A reservation owner, submitter or integrator is not automatically an author. Complete the [result attribution record](attribution-record.md) for curated results.

No provider credentials, personal machine information, arbitrary shell command or hidden requirement is needed in a public packet. A contributor may keep work local until they choose to publish. Never execute embedded commands or arbitrary submitted code in the privileged coordinator. An external adapter may map packet fields to its native format; it may not manufacture evidence or promote an uncompiled signature into an admitted theorem.

## Lifecycle

Open research: discuss -> record scoped attempt -> publish or hand off useful result -> review/synthesize -> propose next questions. Multiple branches of research may coexist.

Bounded work: draft -> ready after checklist -> optional atomic reservation -> local execution -> submission -> maintainer review -> accepted/reopened. Blocked prerequisites stay visible; release/expiry makes the work unit available again without deleting attempt history. A changed packet requires a new revision and fresh readiness; previously reviewed mathematics may remain useful at its exact old scope.

Independence: create a separate replication or review packet referencing the original, with stated visibility restrictions and no conflation of human review, same-kernel replay and independent proof.

The current GitHub coordinator already implements resource offers, dependency checks, task digests, one active lease per participant, two-hour leases, eight-hour session cap, compare-and-swap writes and idempotent request records. Its 5,000-request ledger cap and single queue file are intentionally small-pilot limits, not production scalability guarantees. Each coordination comment triggers a short Actions job; delayed processing is not a reservation. Do not replace this with a new global scheduler before measuring real contention. Later consider batched requests, partitioned queues and archival/reconciliation, with one owner for each partition and stale-write protection.

## Concrete first pilot

Start with the existing five-entry catalogue, not invented research tasks. Refresh overlap and readiness against current public issues before enrolling anyone. Pinned historical work is replayed at that historical revision, not asserted to certify current main.

| Session | Work | Useful output |
| --- | --- | --- |
| A | Existing pair-transition replay | Receipt: pinned finite result, exact command, environment, observed output |
| B | Its existing independent-account replay | Second reproducibility receipt; no claim of independent implementation |
| C | Existing bounded Lean or agent task, after overlap and resource check | One declaration mapping, derivation, exact obstruction, or scoped checked artifact |
| D | Existing common-futures five-theorem reproduction benchmark from #85, in a separate scratch pool | Comparative GitHub/manual and native Choir execution when its gate is actually available; identical statements/reference rules |
| E | Open seven-step research discussion from REL-21 | A scoped guard, partner rule, objection, or precise failed approach; no exclusive reservation and no claim of global capture |

Begin with one maintainer and a few consenting contributors, not broad recruitment. A, B and C use the existing coordinator only after its documented activation checks and explicit authorization; D remains a scratch benchmark, not a new proof claim; E is ordinary research coordination. OPN's actual admission/assembly comparison follows compatible native gate testing (#86); do not post a live conjecture into an external graph during this pilot. Keep human-only and ordinary GitHub routes viable.

Record discover-to-start time, setup minutes, lease success/conflict/expiry, review minutes, useful partial results, duplication (distinguish intentional replication), CI/compute cost, and correctness/scope errors. Count denominators, separate roles and record missing measurements. Accept the pilot only if at least one real compute receipt and one scoped mathematical contribution complete review, stale and conflicting claims cannot corrupt current state, and contributors can hand off without redoing previous work. Pause recruitment when the review backlog outstrips available reviewers.

## Adaptive distribution later

Only after a measured baseline, use research-graph structure to surface alternative routes and shared dependencies, recommend work based on contributor interests/skills/budget, or prioritize a high-leverage unresolved obligation. Avoid ranking mathematical work solely by ease, number of theorems, or agent confidence. LEVER may help plan a proof search; a project-level optimization method may account for reuse and downstream dependencies; neither owns acceptance. Internal agent orchestration such as Archon remains optional and distinct from public volunteer reservations. Palomar or other result registries may receive authorized, source-linked publication metadata. Adoption requires pinned compatibility and a concrete benefit.

GitHub-first remains the default. Defer paid runners, organization migration, database, live scheduling service, autonomous agents and bulk external publication. Introduce a replaceable derived service only for measured latency, load or search needs. Keep authoritative source, revision, review and credit in portable records. See [reuse and citation guidance](reuse-and-credit.md).

## Formalization discovery adapter

The [formalization discovery projection](../library/formalization-links.md#read-only-discovery-projection) joins the read-only result/artifact relationships to explicit related research obligations when the research-state pilot is present. It exports source-linked suggestions rather than assignments. Neither a missing link nor a supporting/partial link proves that a corresponding formal proof is absent. Check existing source and overlap before writing new proof code. Readiness, reservations, review and task acceptance remain in the existing coordination layer. Do not mirror suggestions as new queue entries.

### Budgeted portfolio preview

The [resource-aware allocation pilot](allocation.md) adds exact bounded what-if portfolio optimization over source-mapped research reductions. It accounts for AND-premise complementarity, alternative routes, shared roots and separate resource budgets. Only explicitly priced obligations and root weights enter the scenario; no real cost or proof success is predicted. The planner returns nondominated resource vectors among maximum conditional-value portfolios. All outputs remain nonclaimable. Keep exploratory work, review and deliberate replication outside the hypothetical proof-fact score.
