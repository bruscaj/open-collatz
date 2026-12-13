# Your first agent-assisted task

Already have a coding agent? Use it. You do not need to switch providers, install
Docker, or join the volunteer queue to contribute.

Start at the [current-task brief builder](https://opencollatz.com/contribute.html#agent-briefs). Choose a suitable non-overlapping task, a small budget and local output. A source-only reading or review report needs no checkout or fabricated baseline. Use the live [starter issues](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22), [independent mathematical activities](https://opencollatz.com/literature.html#activities), or your own question. For a local plain-text prompt use the [maintained fallback](https://github.com/bruscaj/open-collatz/blob/gh-pages/agent-brief.txt), which now defaults to task discovery, 30 minutes and local output. Read the [preflight guide](../reproduce.md#choose-the-smallest-useful-check-for-your-contribution) for task-specific checks.

The recurrence exercise below is optional historical learning or review, not the default contribution path.

## Start in a public checkout

Only if your chosen task needs repository code, use Git; the optional Python exercise uses Python 3.10+. For a new checkout:

```sh
git clone https://github.com/bruscaj/open-collatz.git
cd open-collatz
git switch -c contribution/first-check
```

If you already have a checkout, preserve your work and use a separate branch.
Research contributions start from current `main`; website work uses `gh-pages`.
Read the [contributor guide](../../.github/CONTRIBUTING.md) and any local AGENTS.md
instructions.

## Choose one check

For a new contribution, choose the live task and record one exact deliverable, public source and acceptance criterion. An unassigned issue is not a reservation. For review, a source-pinned report of agreement or a precise gap is useful without editing files.

For the optional recurrence exercise, inspect [issue #5](https://github.com/bruscaj/open-collatz/issues/5) and the [integrated review candidate #30](https://github.com/bruscaj/open-collatz/pull/30), which contains the existing #32 checker. Do not duplicate that checker. The [historical recurrence brief](https://opencollatz.com/contribute.html?task=5#agent-briefs) retains the original command and example.

If you choose to reproduce the historical baseline, use a separate worktree. Setup counts toward the budget; report skipped checks accurately. Choose a different path if `../open-collatz-baseline` already exists:

```sh
git worktree add --detach ../open-collatz-baseline bc757b01e18151e5c9705d54b478d9c2c0b62f3d
(cd ../open-collatz-baseline && python3 -c "import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())")
```

When finished, remove only this clean temporary checkout with
`git worktree remove ../open-collatz-baseline`. Your contribution branch remains
on current main; do not reset it to the historical commit.

At source commit `bc757b01e18151e5c9705d54b478d9c2c0b62f3d`, expect **12166**.
A clean checkout of main at `4546e268518e92cc223693db19c86daf4594cc51` was
also tested with this command. A later revision may legitimately differ; record
`git rev-parse HEAD` rather than assuming the old count applies forever.
That reproduces an existing finite check. Compare one distinct case or corruption control with the existing checker, or keep the exercise local. An unchanged replay need not be submitted. It does not prove the full Collatz conjecture.

## Review the handoff

Ask for the exact source revision, changed files, commands and outcomes, and what
remains uncertain. Inspect `git diff` and rerun the relevant check yourself when
possible. Keep any new argument marked unformalized unless its exact statement
has a Lean proof with the required audits. Agent review is not human review.

If the agent is blocked or the result is already known, keep that honest outcome.
Do not require it to invent a change to produce a PR.

## Share when ready

You can keep everything local while learning. To submit, fork the public repository,
push the task branch to your fork, and open one draft PR with the handoff and issue
link. Explain what the agent did and what you checked. The
[contributor guide](../../.github/CONTRIBUTING.md) covers the PR process; the
[handoff template](../agent-handoff.md) helps record partial results too.

If you authorize the agent to submit for you, use the brief builder's **draft PR**
mode deliberately. That permission does not allow merging or closing the parent
issue. [Coordination details](../agent-coordination.md)
