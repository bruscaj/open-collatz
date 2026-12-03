# Working on Open Collatz

Start with [Library](library/README.md), [Research](research/README.md), or [Community](community/README.md). The existing [documentation hub](docs/README.md) remains available. It links the [research programs](docs/general/README.md), [problem attempts](docs/problems/README.md), [theory and studies](docs/theory/README.md), and [Lean progress](docs/formalization/README.md). Use [claims.json](claims.json) and the linked public sources for the exact claim, hypotheses, evidence, and limits. Read the [contributor guide](.github/CONTRIBUTING.md) before editing.

## Navigation and contribution

- For a navigation request, give the exact claim ID, public file or declaration, current scope, and relevant issue. Read the source behind the index before reporting what it proves.
- For a contribution, work on one scoped task from the [open catalogue](docs/open-questions.md), an issue the contributor named, or a new question or program within their request. Check existing issues and attempts for overlap. [Broader research directions](docs/research-directions.md) and [program proposals](community/propose-program.md) are welcome; do not assume existing approaches exhaust the project's scope. If asked to pick a task, prefer one with an exact acceptance criterion and public inputs.
- Follow the [branch policy](docs/branch-policy.md). Search for existing attempts and active PRs before creating a branch. Reuse the current scoped branch/PR across sessions; a new session or agent is not a new deliverable. Work in a separate branch or worktree and preserve existing changes. Use a local/fork workspace by default, and create a branch in the shared repository only for a maintainer-authorized, distinct deliverable. For a substantial change, leave a reproducible local commit or a review-ready diff. Continue through the investigation, scoped edits, and relevant verification within the permission and time the contributor granted.
- For Lean formalization, default to local attempts and a single integration owner per coherent mathematical deliverable. Return scoped patches or commits and reproducible checks to that owner. Do not create or push one remote branch or PR per agent, lemma, retry, or successful isolated build. Use the same integration branch for subsequent changes, and require the [final integrated verification](docs/branch-policy.md#final-integrated-verification) of the actual candidate before treating it as release-ready.
- Publish branches, open PRs, or post issue updates only when the contributor authorizes those actions. Use their fork for outside contributions and leave merges to the maintainers.
- Use public sources and files for public contributions. Discuss a dependency on unavailable evidence in the handoff as a gap.

## Reuse established software

Before building generic infrastructure, check maintained libraries, standard tools,
browser APIs, and native GitHub features. Prefer established solutions when they
reduce total maintenance and preserve security, accessibility, licensing, and
reproducibility. Keep custom code focused on project-specific research behavior.
Record dependency versions, licenses, sources, and update instructions; retain
lockfiles or vendored provenance. Avoid a framework migration for a small utility
without a concrete benefit. Make replacements incrementally with relevant checks.

Independently implemented mathematical checks may be essential evidence. Preserve
that independence, exact arithmetic, source pins, and proof audits when reusing
infrastructure. Do not replace an independent verifier with the implementation it
is meant to verify.

Use [the shared coordination process](docs/agent-coordination.md) for agent work.
An attempt note is not an exclusive lock; check overlapping work before editing.
Keep one scope and workspace per worker and preserve partial handoffs.

## Agent task completion

Before changing files, identify the issue or proposed question, one concrete deliverable, public inputs, an appropriate baseline or source, and acceptance criterion. A literature or program proposal need not invent an executable baseline. Check comments, open PRs, and
existing declarations for overlap. An unassigned issue is not necessarily free.
Treat standing issues as indexes and choose a bounded subtask. If evidence is
missing, record that blocker instead of inventing a baseline.

For historical starter examples, reproduce the pinned revision in a separate
checkout and base research contributions on current main. Website work targets gh-pages. Do not reset the contributor's
workspace. Respect the session budget, including setup and checks. Return the
[handoff](docs/agent-handoff.md) even for partial, blocked, or already-covered work.
An agent review does not satisfy a request for independent human review. Do not
close a parent issue merely because one subtask is complete.

## Mathematical evidence

- Fix the model before calculating. State the map, forcing word, domain, phase, clock, rank, and sampling measure where they matter. For a merger, check both clocks and the common phased state, and compare the partner with the original rank where applicable.
- Record whether a result is a conjecture, written argument, exact finite check, numerical observation, conditional theorem, or Lean-checked statement. Record human review separately. Preserve existing claim IDs, assumptions, and scope.
- For Lean, use the pinned toolchain and name the exact declaration and axioms. Preserve checked theorem coverage and note interface changes when splitting a module. Track formalization and module work through the [standing issues](docs/README.md#standing-work).
- A useful attempt can end with a counterexample, a failed proof step, or a reproducible bound. Use the [attempt template](docs/problems/attempt-template.md) for a substantial attempt. Include attribution and disclose AI assistance in the PR.

## Authorship and credit

Follow the [authorship policy](community/reuse-and-credit.md#authorship-and-contribution-credit) and [result attribution record](community/attribution-record.md). Preserve original bylines, source revisions and scoped contributor roles when formalizing, adapting or synthesizing work. Distinguish authors, submitters, reviewers and AI assistance. Never infer authorship from agent sessions or commit history or replace an independent byline with project credit. Report unresolved authorship before curated inclusion.

## Verify and hand off

Use the smallest existing check that covers the change. The [reproduction guide](README.md#reproduce) lists scoped commands and the full suite. Use `make check` for the quick release gate when feasible, `make paper` for manuscript changes, and the relevant pinned build and audit for Lean. Run `python3 scripts/refresh_manifest.py` after changes to public payload files. Preserve source-pinned receipts and report checks that ran, failed, or are still pending.

End with the issue or claim, result or obstruction, changed paths, exact commands and outcomes, and the next unresolved step. Stop when the chosen task is complete or the stated budget is reached. A scoped handoff is useful even when the larger theorem remains open.
