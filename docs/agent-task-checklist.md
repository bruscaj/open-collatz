# Preparing a task an agent can finish

An issue should describe a small piece of work with a useful stopping point. A
standing goal such as “formalize everything” needs smaller tasks underneath it.
Use the normal GitHub issue and link it to the standing issue; no separate board
or agent service is required.

Use the **Bounded contribution task** GitHub issue form and the
[shared attempt format](agent-coordination.md). Mark readiness explicitly only
after public inputs and checks are available.

## Suggested issue body

**Parent issue and target.** Name the exact statement, defect, or missing artifact.
For mathematics, include the map, domain, phase, clock and rank where relevant.

**Public starting files.** Link the source commit, proof section, declaration or
checker. Say if a needed input is absent. Do not label missing-evidence research
as a ready reproduction task.

**Baseline or source.** For executable work, give the environment, command,
expected output and approximate cost; explain which historical commit it applies
to and what must be rechecked on main. For literature or program scoping, name the
sources and what can be independently checked instead of inventing a command.

**Smallest useful deliverable.** One lemma, case, independent check, bounded
counterexample search, module split, or precise obstruction report.

**Acceptance criterion.** State how someone can check completion. Name required
builds and audits. Define whether a finite check or a proof for all parameters is
needed. Search for existing implementations/declarations first.

**Out of scope.** Name the larger claims this task will not establish.

**Coordination and review.** Link related attempts and PRs, and identify what a
human reviewer should inspect. Do not use an agent's confidence as acceptance.

## When work comes back

- Check the source version and reproduce a relevant command or inspect the cited source.
- Compare the delivered statement with the target, including extra hypotheses.
- Keep `partial`, `blocked`, and `already covered` outcomes when they save future
  contributors time. Do not demand a new theorem from every session.
- Close only the completed subtask after review; keep broader goals open.
- Record the mathematical evidence tier and human review separately.
