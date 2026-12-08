# Submit an independent result

This is the initial public intake using existing GitHub issues and PRs. It does not establish a journal, promise a specialist review, or authorize automatic execution of external projects.

## Pick a route

| Contribution | Minimum starting point |
| --- | --- |
| Idea or question | Clear mathematical motivation and definitions where relevant; discussion is welcome without Lean. |
| Written argument or counterexample | One precise claim, assumptions, reviewable derivation or reproducible evidence. |
| Formal result or new formalization | Exact statement, named Lean declaration, public pinned source, dependencies, reproduction instructions and axiom information. |
| Link an existing formalization | Original result citation and byline, existing public declaration and credit, proposed correspondence and limitations. No new proof or fresh build required. |
| New program | A question, related work and a checkable first task; a meaningful Lean seed is encouraged. |

Use the [formalized-result issue form](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml) to share one independently developed formal result ([form source](../.github/ISSUE_TEMPLATE/formal-result.yml)). The proof may remain in its own repository. Use the [independent-result form](https://github.com/bruscaj/open-collatz/issues/new?template=independent-result.yml) for written arguments, counterexamples and computational results. Use the existing [research-question form](https://github.com/bruscaj/open-collatz/issues/new?template=research-question.yml) or [program proposal process](propose-program.md) for preliminary questions or directions. For a new formal result, include the following information in the issue:

- Mathematical statement, exact model, domain and iteration conventions; motivation and scope.
- Public repository URL and full commit SHA, file and fully qualified theorem name, and pinned Lean version/dependencies.
- Reproduction command, observed build results, transitive axioms and limits. Identify any remaining placeholders or unproved assumptions. Do not describe a conjecture statement as a proved theorem.
- Original author byline in order, exact source citation, separate scoped contribution credits, reuse licence, AI disclosure, related work and existing claim IDs, and what independent review is requested.

A written result may first appear in an issue. Say that it has no prior publication and include the complete argument or a reviewable attachment. A preprint, repository, DOI and Lean proof are not required for initial discussion. If the result is selected for curated inclusion, agree on its byline and inclusion scope and preserve an exact reviewable revision in the repository or at a stable, versioned original source. An editable issue URL alone is not a proof-version pin. If permission to preserve the needed material is unavailable, retain discussion or a citation-only reference with its limitations; do not silently copy it.

The forms help organize reviewable evidence but are not a prerequisite for
discussion. If you already have a public issue with the relevant information,
keep using that thread rather than resubmitting it in a prescribed form.
For initial discussion, a missing pin, build receipt or licence may be
recorded as unknown; a claim cannot be marked independently verified or
integrated until the relevant evidence and permission are established.
The [review guide](review.md#triage-an-independent-submission) describes how
maintainers handle incomplete evidence and clarify the next useful step.

## Original formal research and reusable libraries

A result does not need to originate in a written paper or our existing programs. Independently developed definitions, reusable lemmas, formal proof techniques and libraries relevant to Collatz-type dynamics are welcome. Submit one precise proved theorem or useful interface as the starting point, with its dependencies and downstream use. A proposed formal statement or a partial proof with holes belongs in the research-question route with its unresolved obligations explicitly stated. See the [formal mathematics map](../library/formal-mathematics.md) before proposing integration, especially where models or Lean toolchains differ.

## Formalize or link existing mathematics

A formalization can prove mathematics first established elsewhere. Give the original theorem's authors and citation, then identify the formal development's contributors, exact pinned declaration and scope separately. New formal proofs use the formalized-result form, whether or not the mathematics is new. Independently developed formal-first results can use that same form.

To reference a formalization you found in an existing public library or paper, use the [formalization-link form](https://github.com/bruscaj/open-collatz/issues/new?template=formalization-link.yml). You need not be its author, reproduce the proof or copy its repository. Credit the original mathematics, formal proof and your mapping work separately. If correspondence has not been assessed, say so. A citation-only listing does not imply any endorsement or verification; an actual proof-replay or correspondence review is a separate contribution. See the [relationship model and examples](../library/formalization-links.md).

## Preserve authorship

Use the original public byline or agreed author byline for new work. Submitters, formalizers, reviewers and integrators do not automatically become authors; credit their actual contributions separately. A preferred public name, pseudonym or handle suffices; ORCID is optional. See the [authorship policy](reuse-and-credit.md#authorship-and-contribution-credit) and [required attribution record](attribution-record.md). Keep unresolved new authorship pending rather than assigning a collective project byline. Authors remain free to publish independently.

## Choose your level of involvement

An author may request source-linked registration, independent verification or statement correspondence review, integration with the shared library, or collaboration on a follow-on result. These are separate, optional requests; none implies the others. If no route is requested in the form or the accompanying text, treat the issue as an initial inquiry. If the selections and written request differ, clarify the intended action rather than infer consent. Obtain agreement before undertaking integration or coordinated follow-on work. An issue is public on submission, not automatically a curated record or a commitment to review. Existing licences and author credit remain in force.

Independent authors can keep their repositories. Do not copy or execute third-party material without checking its licence, provenance and trust boundary. External code is untrusted; do not run arbitrary build scripts with project secrets, privileged CI credentials or access to a volunteer's home directory.

## Distinguish decisions

Registration means the work is relevant and discoverable. Reproduction means a specific pinned artifact was checked. Statement-equivalence review asks whether the formal theorem actually proves the advertised mathematical statement. Human proof review and novelty assessment are separate. Integration means the project agrees to maintain a particular record or reusable result. None of these decisions implies all the others.

For a claimed checked formal result or upgrade in verification status, inspect the exact elaborated statement, imports, permitted transitive axioms and proof closure; no unresolved `sorry` or unapproved axioms in the claimed proof. Record exactly which theorem and revision were checked, not a blanket endorsement of the repository. A successful build alone is insufficient. Existing [review standards](review.md) apply.

Record accepted results through the existing claim catalogue or a linked external reference in the relevant maintained library topic or result page; use the [triage and curation workflow](review.md#triage-an-independent-submission). No second claim registry is needed. An external listing can link to its original source without copying its theorem text, code or data. Complete the [attribution checklist](attribution-record.md#curation-checklist) before curated inclusion, and display the original byline, citation and scoped credits in the maintained result view. Avoid copying an entire project. Defer bulk ingestion and automatic external CI until a real intake pilot demonstrates a safe, sustainable workflow.

The [first contributor pilot](pilot.md#intake-dry-run-an-existing-result) preserves the earlier mock intake using an existing public result. Actual submissions and their preliminary reviews now appear in the live GitHub threads; the dry run itself remains a historical simulation. Submission, triage, review and curated inclusion are separate milestones.
