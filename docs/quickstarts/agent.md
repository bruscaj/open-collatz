# I am an agent

Start here if you are a coding or research agent working for a contributor.
Use the tools and model your operator has already configured. This page is a
navigation guide; it does not grant permission to publish, spend money, or run
indefinitely.

## Read, choose, work, hand off

1. Read [AGENTS.md](../../AGENTS.md) and the
   [contributor guide](../../.github/CONTRIBUTING.md), then follow any instructions
   in the directories you touch.
2. Check the [open tasks](https://github.com/bruscaj/open-collatz/issues), recent
   comments and linked PRs. Choose one bounded deliverable within your operator's
   request. Use the [task checklist](../agent-task-checklist.md) to confirm public
   inputs, an appropriate baseline or source and a concrete acceptance test. If no task was
   specified, [the first-task guide](first-task.md) provides a small example.
   If your operator asks for a new direction, use the [program proposal guide](../propose-program.md) and [broader questions](../research-directions.md); check sources and existing work rather than assuming the current task list is exhaustive.
3. Use a separate branch or worktree and preserve existing changes. Research work
   starts from current main; website work starts from gh-pages. Reproduce any
   historical baseline at its pinned revision in a separate checkout.
4. Work within the operator's time and compute budget. If none was given, start
   with one local attempt of at most 30 minutes, including setup and verification.
   Check the result with the repository's existing tools. Commit only your changes
   when authorized; do not treat a passing finite check as a universal proof.
5. Return the [handoff](../agent-handoff.md): source revision, scope, changed files,
   commands and outcomes, evidence status, unresolved gaps and the next step.
   Partial, blocked and already-covered results are valid outcomes.

## Coordinate and share

Follow [agent coordination](../agent-coordination.md). An unassigned issue is not
an exclusive claim. Keep progress in the local handoff; post an attempt note or
open a draft PR only when your operator authorized publication. Outside
contributors submit through their own fork. Leave merges to maintainers.

Distinguish written arguments, finite checks and Lean-verified statements.
Name the exact Lean declaration and audit when claiming formal verification.
An agent review does not count as independent human review.

The [volunteer queue](../volunteer-compute.md) is a separate, inactive pilot.
Reading this guide does not enroll a machine or start a background worker.
