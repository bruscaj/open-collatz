# Submit an independent result

This is a proposed pilot intake using existing GitHub issues and PRs. It does not establish a journal, promise a specialist review, or authorize automatic execution of external projects.

## Pick a route

| Contribution | Minimum starting point |
| --- | --- |
| Idea or question | Clear mathematical motivation and definitions where relevant; discussion is welcome without Lean. |
| Written argument or counterexample | One precise claim, assumptions, reviewable derivation or reproducible evidence. |
| Formal result | Exact statement, named Lean declaration, public pinned source, dependencies, reproduction instructions and axiom information. |
| New program | A question, related work and a checkable first task; a meaningful Lean seed is encouraged. |

Use the [formalized-result issue form](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml) to share one independently developed formal result ([form source](../.github/ISSUE_TEMPLATE/formal-result.yml)). The proof may remain in its own repository. Use the existing [research-question form](https://github.com/bruscaj/open-collatz/issues/new?template=research-question.yml) or [program proposal process](propose-program.md) for other submissions. For a new formal result, include the following information in the issue:

- Mathematical statement, exact model, domain and iteration conventions; motivation and scope.
- Public repository URL and full commit SHA, file and fully qualified theorem name, and pinned Lean version/dependencies.
- Reproduction command, observed build results, transitive axioms and limits. Identify any remaining placeholders or unproved assumptions. Do not describe a conjecture statement as a proved theorem.
- Related work and existing claim IDs, authorship, reuse licence, AI assistance, and what independent review is requested.

## Original formal research and reusable libraries

A result does not need to originate in a written paper or our existing programs. Independently developed definitions, reusable lemmas, formal proof techniques and libraries relevant to Collatz-type dynamics are welcome. Submit one precise proved theorem or useful interface as the starting point, with its dependencies and downstream use. A proposed formal statement or a partial proof with holes belongs in the research-question route with its unresolved obligations explicitly stated. See the [formal mathematics map](../library/formal-mathematics.md) before proposing integration, especially where models or Lean toolchains differ.

## Choose your level of involvement

An author may request source-linked registration, independent verification or statement correspondence review, integration with the shared library, or collaboration on a follow-on result. These are separate, optional requests; none implies the others. If no route is selected, treat the issue as an initial inquiry. Obtain agreement before undertaking integration or coordinated follow-on work. An issue is public on submission, not automatically a curated record or a commitment to review. Existing licences and author credit remain in force.

Independent authors can keep their repositories. Do not copy or execute third-party material without checking its licence, provenance and trust boundary. External code is untrusted; do not run arbitrary build scripts with project secrets, privileged CI credentials or access to a volunteer's home directory.

## Distinguish decisions

Registration means the work is relevant and discoverable. Reproduction means a specific pinned artifact was checked. Statement-equivalence review asks whether the formal theorem actually proves the advertised mathematical statement. Human proof review and novelty assessment are separate. Integration means the project agrees to maintain a particular record or reusable result. None of these decisions implies all the others.

For a formal result, inspect the exact elaborated statement, imports, permitted transitive axioms and proof closure; no unresolved `sorry` or unapproved axioms in the claimed proof. Record exactly which theorem and revision were checked, not a blanket endorsement of the repository. A successful build alone is insufficient. Existing [review standards](review.md) apply.

Record accepted results through the existing claim catalogue or a linked external reference, with the author's credit and consent where applicable; avoid copying an entire project. Defer bulk ingestion and automatic external CI until a real intake pilot demonstrates a safe, sustainable workflow.

The [first contributor pilot](pilot.md#intake-dry-run-an-existing-result) contains a mock intake using an existing public result. No actual external submission or fresh build was performed in that dry run.
