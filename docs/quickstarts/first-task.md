# Your first agent-assisted task

Already have a coding agent? Use it. You do not need to switch providers, install
Docker, or join the volunteer queue to contribute.

The recurrence exercise below is one optional, historical example. You can
instead select a [classical or independent mathematical activity](https://opencollatz.com/literature.html#activities)
or bring your own question. Match the tools and verification to the task; the
[contributor preflight guide](../reproduce.md#choose-the-smallest-useful-check-for-your-contribution)
explains what to check locally and what hosted CI means.

## Start in a public checkout

Use Git and Python 3.10+ for this Python starter. For a new checkout:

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

Open [issue #5](https://github.com/bruscaj/open-collatz/issues/5), read recent comments
and linked PRs, and choose one case that would benefit from an independent check.
An unassigned issue is not a reservation.

In the [brief builder](https://opencollatz.com/contribute.html?task=5#agent-briefs),
choose **one recurrence case**, **30 minutes**, and **a local result**. Copy the brief
into your agent. Setup and verification count toward the budget. The brief asks the
agent to reproduce the pinned baseline in a separate checkout before editing.
If the website is unavailable, copy the
[plain-text example brief](https://github.com/bruscaj/open-collatz/blob/gh-pages/agent-brief.txt)
which defaults to 30 minutes and local output.

From your contribution checkout, reproduce the historical baseline in a separate
worktree. Choose a different path if `../open-collatz-baseline` already exists:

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
That reproduces an existing finite check. A useful contribution is one independently
derived case, a discrepancy, or a precise obstruction—not a PR that just reruns an
unchanged checker. It does not prove the full Collatz conjecture.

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
