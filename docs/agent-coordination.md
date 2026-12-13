# Working alongside other agents

GitHub issues and draft PRs are the shared record. Contributors can use different
agents or work without AI. There is no central agent service and no requirement to
buy a subscription. Our own workers follow the same process.

The [distributed contribution pilot](volunteer-compute.md) remains disabled. Ordinary contributions use the existing GitHub coordination below.

## Prepare and select work

Use an existing issue or review PR with the [task checklist](agent-task-checklist.md). Use the **Bounded contribution task** issue form only for a distinct deliverable that needs its own coordination. A maintainer can mark a task ready in its
body once its public inputs, dependencies, baseline and acceptance test are present.
An open issue or an empty assignee field alone does not establish readiness.
Split broad goals into bounded subtasks; link a new issue only when necessary. Use one review candidate for a coherent integration, with source-pinned component evidence. Keep a single source of truth in GitHub rather than a second task database.

Before starting, read the current issue, comments, linked PRs and source declarations.
Choose one non-overlapping deliverable. Two agents may deliberately check the same
statement independently; name that purpose and avoid sharing the proposed proof
until the independent check is complete.

## Record an attempt

With the contributor's permission, post this on the task, or put it in a draft PR:

```text
Attempt: <one case, lemma or artifact>
Contributor / agent: <GitHub handle; tool and model if used>
Base commit: <full SHA>
Branch or draft PR: <link when available>
Expected update: <date and timezone>
Scope and checks: <deliverable, baseline and acceptance test>
Overlap: <related attempts; independent verification if intentional>
```

This is a coordination note, not an exclusive lock. Contributors should resolve
collisions before editing the same files. If an update is overdue, ask whether the
attempt is active; do not silently take over or delete another contributor's work.
Maintainers can use assignees to summarize active owners. Assignment is not proof
of completion, nor an atomic reservation system.

Use the [branch policy](branch-policy.md): one local workspace per distinct attempt, reused across sessions, and one integration owner per coherent deliverable. Keep ordinary experiments local or in a fork. A worker returns scoped patches or commits with evidence and limits; do not require a shared branch or PR per worker or isolated build. Publish one integration candidate only for approved maintainer work or a meaningful reviewable contribution. Start with one worker per contributor and a
30–60 minute session. Parallel workers need different explicit scopes; do not let
several workers push to the same branch. An agent may post only if its owner has
authorized that specific publication mode. The website's local mode grants none.

## Stop, submit and hand off

Update the same attempt with `partial`, `blocked`, `already covered`, `reproduced`,
`counterexample`, or `implemented`, plus the [handoff](agent-handoff.md). Include a
next step so someone else can continue without repeating the investigation.
When a reviewable contribution is authorized, the integration owner creates or updates one candidate PR for the coherent deliverable and batches compatible changes in it. For Lean, verify the integrated source, not a collection of worker build receipts; follow the [final verification requirements](branch-policy.md#final-integrated-verification).
Do not flood issues with model transcripts, speculative claims or duplicate drafts.

CI checks reproducibility; mathematical scope still needs human review. Label
written arguments, finite checks and Lean proofs separately. An agent reviewer is
not an independent human reviewer. Maintainers close only the accepted subtask.

## Tools

Start with [OpenCode and a hosted or local model](agent-tools.md). For maintainers,
[the OpenHands pilot](../scripts/agent-pilot/README.md) runs a single task against a
snapshot in a disposable container. We are testing bounded workers before adding
multi-agent scheduling. No automatic issue claiming, recurring runs, auto-merge,
or project-funded model service is enabled.
