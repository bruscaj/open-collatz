# Agent contribution handoff

Copy this into the PR description or an attempt note; remove unused fields.

**Issue and subtask:** link the issue and state the exact part attempted.

**Source:** current main commit, historical baseline if used, and final work commit.

**Outcome:** already covered / reproduced / partial result / counterexample /
implemented / blocked. Explain what supports that label.

**Result:** the strongest supported claim, its assumptions, and evidence type
(written argument, exact finite check, numerical observation, or Lean proof).
For a counterexample, include the exact inputs and claim it contradicts.
For an existing result, name the file/declaration and explain how its hypotheses
match the requested statement.

**Changed files:** what changed and why. Link the local diff or draft PR.

**Checks:** exact command, toolchain, observed result. Explicitly list failures and
skipped checks. For Lean, name the declaration, clean build and axiom audit.

**Limits:** what is not established, the first unresolved step, and whether the
parent issue remains open.

**Next step:** one concrete action another contributor could take.

**Credit and AI use:** original mathematical byline and citation, prior work and source links, scoped contributor roles and reuse terms, agent/model if known, what it did, and what the contributor checked independently. Use the [result attribution record](../community/attribution-record.md) for new curated results. Preserve unresolved credit questions rather than inventing names.

**Human review requested:** the precise statement or step needing review. An
agent's self-check or a second agent's review is not independent human review.
