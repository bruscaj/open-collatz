# Let an agent help with an open task

You can contribute by giving a coding agent a small part of the project to work on.
It might reproduce a calculation, find an existing Lean lemma, try to formalize a
missing step, or document where an argument breaks. You do not need to promise a
finished proof before starting.

An agent can also locate and check sources or help frame a [new research program](propose-program.md). Ask it to identify exact sources, distinguish inspected material from search results, and hand off one checkable question or task. Existing tracks are starting points, not a limit on the project's scope.

The [website brief builder](https://opencollatz.com/contribute.html#agent-briefs)
lets you choose a task, a time budget, and whether to keep the result local or submit
a draft PR through your fork. Copy the brief into your own agent. The site does not
run agents or need access to your account. The standard [AGENTS.md](../AGENTS.md)
file supplies repository instructions for tools that support it; other tools can
read it as ordinary text. This uses GitHub's usual fork/branch/PR workflow.

For coordinated volunteer machines and agents, see the proposed
[distributed contribution pilot](volunteer-compute.md). It adds temporary task
reservations; ordinary contributions can still use the process below.

## Tools and shared work

Choose the [OpenRouter quickstart](quickstarts/openrouter.md) for hosted models
or the [Ollama quickstart](quickstarts/ollama.md) for a local model. If you already
have an agent, go straight to [your first task](quickstarts/first-task.md). Read [how to coordinate attempts](agent-coordination.md)
so your agent and other contributors can work on different pieces and hand off partial results.
Maintainers can try the optional [OpenHands worker](../scripts/agent-pilot/README.md).

## A first session

1. **Choose one piece of work.** The [starter tasks](start.md) have public sources
   and commands. If you let the agent choose, have it read the issue, comments and
   open PRs first. No assignee does not mean nobody is working on it. Avoid tasks
   labeled `needs public baseline` unless the task is specifically to supply that
   missing baseline.
2. **Set a budget and submission mode.** An hour is a reasonable first session.
   Setup counts toward the budget. Local mode leaves a diff or commit for you to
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

| Task | Useful output | Completion boundary |
| --- | --- | --- |
| [One recurrence case #5](https://github.com/bruscaj/open-collatz/issues/5) | An independent derivation or exact replay from the two physical updates, with phase, parity, heights, exponent, offset and any arm swap | One documented case is a subtask. It does not close the whole issue or prove a family theorem. |
| [One basin merger #4](https://github.com/bruscaj/open-collatz/issues/4) | The two affine traces, guards, common phase/endpoint and original-rank decrease, or the first unsupported step | A numerical example at v = 0 does not prove the ray for all v >= 0. Agent-assisted review still needs human review. |
| [One Lean identity #3](https://github.com/bruscaj/open-collatz/issues/3) | An existing matching declaration, or a small new lemma with its exact assumptions, build and axiom audit | Search first. Do not re-prove an existing result, add axioms, use sorry, or silently weaken the statement. |
| [Three-arm recurrence #17](https://github.com/bruscaj/open-collatz/issues/17) | Both vector children for one specified common binary cylinder, with parity conditions and a worked example of dependence | The pair baseline is not a verifier for a three-arm extension. Keep a one-cylinder derivation scoped to that cylinder. |
| [Formalization #23](https://github.com/bruscaj/open-collatz/issues/23) | One named public statement mapped to an existing declaration, or a precisely stated missing lemma | The standing issue is an index, not a task to formalize every paper in one session. |
| [Lean organization #24](https://github.com/bruscaj/open-collatz/issues/24) | One proposed module split with unchanged statements and passing relevant checks | Preserve imports, declaration names, proof coverage, and audit requirements. |
| [Broader research directions](research-directions.md) | One checked source, precisely scoped question, or small [program proposal](propose-program.md) | Record the source and what was actually checked; a proposal is not a proof or an automatically accepted program. |

**Overlap warning.** Existing PRs #30 and #33 address the shrink-lap starter, #32 the recurrence check, and #31 the two-clock rays. They were open at the architecture pilot baseline; inspect current activity instead of assuming these are free tasks. For a new scoped formalization candidate, see [REL-03](../library/results/REL-03.md), or use the [contribution routes](../community/README.md#find-a-first-contribution). Do not create duplicate research submissions for exercises.

The starter commands and the pair baseline for the three-arm task refer to the historical baseline
`bc757b01e18151e5c9705d54b478d9c2c0b62f3d`. Check current issue status and source
before starting; this table does not reserve work. Advanced research tracks can
also be split into small tasks with an explicit public input and acceptance test.

## A prompt for choosing a task

Copy this and adjust the budget or submission permission:

> Work on one useful contribution to https://github.com/bruscaj/open-collatz for
> up to 60 minutes, including setup and handoff. Read the README, contributor guide
> and applicable AGENTS.md files. Inspect open issues, comments, and PRs. Choose one
> small task with public inputs and a checkable acceptance criterion; avoid work
> already done or underway. If asked to explore a new direction, check the relevant
> literature and frame one reviewable question or program. Write down the chosen
> issue or question, deliverable, source or baseline, and acceptance check before editing. Use a separate branch based on
> current main for research, or gh-pages for website work, and preserve my existing changes. Reproduce historical evidence in
> a separate checkout if needed. Use established tools, run the relevant checks,
> and report failures and gaps. Keep written arguments, exact finite checks,
> observations, and Lean proofs distinct. Stop at the budget with a local commit
> or focused diff and a handoff. Do not publish anything. If no suitable task is
> ready, report the missing inputs and suggest a smaller task. Do not fabricate a
> success or count your review as independent human review.

To authorize submission, replace the publication sentence with:

> You may create or use my fork, push this task's branch there, and open one draft
> PR to bruscaj/open-collatz against the chosen base branch. Check for an existing draft and update it rather
> than opening duplicates. Do not push upstream, merge, close issues, or post other
> messages. If authentication is unavailable, leave the local work and PR text.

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
