# Submit an independent result

This is a proposed pilot intake using existing GitHub issues and PRs. It does not establish a journal, promise a specialist review, or authorize automatic execution of external projects.

## Pick a route

| Contribution | Minimum starting point |
| --- | --- |
| Idea or question | Clear mathematical motivation and definitions where relevant; discussion is welcome without Lean. |
| Written argument or counterexample | One precise claim, assumptions, reviewable derivation or reproducible evidence. |
| Formal result | Exact statement, named Lean declaration, public pinned source, dependencies, reproduction instructions and axiom information. |
| New program | A question, related work and a checkable first task; a meaningful Lean seed is encouraged. |

A dedicated [formal-result issue form](../.github/ISSUE_TEMPLATE/formal-result.yml) is included in the architecture draft; it becomes available in GitHub's issue chooser after merge. Use the existing [research-question form](https://github.com/bruscaj/open-collatz/issues/new?template=research-question.yml) or [program proposal process](../docs/propose-program.md) for other submissions. For a new formal result, include the following information in the issue:

- Mathematical statement, exact model, domain and iteration conventions; motivation and scope.
- Public repository URL and full commit SHA, file and fully qualified theorem name, and pinned Lean version/dependencies.
- Reproduction command, observed build results, transitive axioms and limits. Identify any remaining placeholders or unproved assumptions. Do not describe a conjecture statement as a proved theorem.
- Related work and existing claim IDs, authorship, reuse licence, AI assistance, and what independent review is requested.

Independent authors can keep their repositories. Do not copy or execute third-party material without checking its licence, provenance and trust boundary. External code is untrusted; do not run arbitrary build scripts with project secrets, privileged CI credentials or access to a volunteer's home directory.

## Distinguish decisions

Registration means the work is relevant and discoverable. Reproduction means a specific pinned artifact was checked. Statement-equivalence review asks whether the formal theorem actually proves the advertised mathematical statement. Human proof review and novelty assessment are separate. Integration means the project agrees to maintain a particular record or reusable result. None of these decisions implies all the others.

For a formal result, inspect the exact elaborated statement, imports, permitted transitive axioms and proof closure; no unresolved `sorry` or unapproved axioms in the claimed proof. Record exactly which theorem and revision were checked, not a blanket endorsement of the repository. A successful build alone is insufficient. Existing [review standards](../docs/review.md) apply.

Record accepted results through the existing claim catalogue or a linked external reference, with the author's credit and consent where applicable; avoid copying an entire project. Defer bulk ingestion and automatic external CI until a real intake pilot demonstrates a safe, sustainable workflow.

The [first contributor pilot](pilot.md#intake-dry-run-an-existing-result) contains a mock intake using an existing public result. No actual external submission or fresh build was performed in that dry run.
