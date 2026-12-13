# Let an agent help with an open task

You can contribute by giving a coding agent a small part of the project to work on.
It might reproduce a calculation, find an existing Lean lemma, try to formalize a
missing step, or document where an argument breaks. You do not need to promise a
finished proof before starting.

An agent can also locate and check sources or help frame a [new research program](propose-program.md). Ask it to identify exact sources, distinguish inspected material from search results, and hand off one checkable question or task. Existing tracks are starting points, not a limit on the project's scope.

The [website brief builder](https://opencollatz.com/contribute.html#agent-briefs)
defaults to current-task discovery and lets you choose a time budget and whether to keep the result local or submit
a draft PR through your fork. Copy the brief into your own agent. The site does not
run agents or need access to your account. The standard [AGENTS.md](../AGENTS.md)
file supplies repository instructions for tools that support it; other tools can
read it as ordinary text. This uses GitHub's usual fork/branch/PR workflow.

The [distributed contribution pilot](volunteer-compute.md) is disabled; it is not a prerequisite for ordinary contributions.

## Tools and shared work

For a scoped Lean theorem or formal disproof, consider the experimental
[Hermes Agent + Proof Finder quickstart](quickstarts/hermes.md). It is not required,
and the [pilot protocol](hermes-pilot.md) distinguishes source review from live testing.
Choose the [OpenRouter quickstart](quickstarts/openrouter.md) for hosted models
or the [Ollama quickstart](quickstarts/ollama.md) for a local model. If you already
have an agent, go straight to [your first task](quickstarts/first-task.md). Read [how to coordinate attempts](agent-coordination.md)
so your agent and other contributors can work on different pieces and hand off partial results.
Maintainers can try the optional [OpenHands worker](../scripts/agent-pilot/README.md).

## A first session

1. **Choose one piece of work.** Use the [current starter-issue filter](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) or the [learning examples](start.md). If you let the agent choose, have it read the issue, comments and
   open PRs first. No assignee does not mean nobody is working on it. Avoid tasks
   labeled `needs public baseline` unless the task is specifically to supply that
   missing baseline.
2. **Set a budget and submission mode.** An hour is a reasonable first session.
   Setup counts toward the budget. Local mode leaves a report, or a meaningful diff or commit, for you to
   review. Draft PR mode authorizes one draft from your fork, not an upstream push,
   merge, issue closure, or unrelated comments.
3. **Let the agent check its starting point.** Record the current main
   commit and the baseline commit or source, as applicable. Use a separate checkout for historical examples;
   base research contributions on current main. Website work belongs on gh-pages. An old passing check does
   not certify a new revision.
4. **Read the handoff.** It should name the exact result, changed files, commands,
   failures, and gaps. Rerun a relevant check yourself when possible. If you cannot
   assess the mathematics, say so and request review of a specific step. Do not
   describe an agent's assessment as independent human review.
5. **Share one useful contribution.** A small draft PR with reproducible evidence
   is easier to review than a large generated patch. A precise obstruction or a
   pointer to an existing theorem can be useful without a code change.

## Tasks with a public starting point

Use [current contribution routes](../community/README.md#find-a-first-contribution), the [research catalogue](open-questions.md) and the live issue before choosing work. For an existing proof or checker, follow its review thread rather than implement another version. The [starter learning page](start.md) retains concrete historical arithmetic examples; #3–5 now route to integrated review [#30](https://github.com/bruscaj/open-collatz/pull/30). The three-arm work in [#17](https://github.com/bruscaj/open-collatz/issues/17) has a parked draft #90, not an unclaimed implementation. For broader work, use [research directions](research-directions.md), [formalization #23](https://github.com/bruscaj/open-collatz/issues/23) and [module organization #24](https://github.com/bruscaj/open-collatz/issues/24). Check exact scope and availability first.

## A prompt for choosing a task

Use the [brief builder](https://opencollatz.com/contribute.html#agent-briefs) or the [maintained plain-text task-discovery brief](https://github.com/bruscaj/open-collatz/blob/gh-pages/agent-brief.txt). It is the same generated local-first prompt used without JavaScript; the four historical examples are separate choices. This guide links the maintained brief rather than duplicating a second prompt and permission policy.

Adjust the time budget deliberately. Local mode authorizes no publication. Draft PR mode authorizes at most one substantive, in-scope draft through your fork, not an upstream push, merge, issue closure or other comment. If a review is already covered, return a report rather than manufacturing an edit. See [agent coordination](agent-coordination.md) for the attempt and publication boundary.

## What the agent should leave

Use the [agent handoff template](agent-handoff.md), alongside the existing
[attempt template](problems/attempt-template.md) for a longer mathematical attempt.
A handoff should be useful even when the result is `blocked` or `already covered`.
Do not commit large generated logs by default; preserve the command and relevant
output, with an artifact link when a full log is needed.

If you want to show work in progress, you can post **Attempt:** followed by the
specific case and your intended check on the issue. The website can surface these
notes. Having an agent post that note requires your permission to post it.

## For maintainers preparing agent-friendly tasks

Use [the task checklist](agent-task-checklist.md) to turn a broad standing issue
into a tractable unit. Prefer a missing lemma, a single counterexample search, an
independent replay, or a documentation correction with a concrete completion test.
Keep the human review decision separate from CI and agent output.
