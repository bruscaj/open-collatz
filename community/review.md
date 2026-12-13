# Mathematical review and triage

[Jake S. Brusca](https://github.com/bruscaj) is the initial triage contact for the [contributor pilot](https://github.com/bruscaj/open-collatz/issues/26). Triage confirms scope, identifies the starting evidence, and finds a reviewer when one is available. Use the issue thread for questions and partial findings. If an issue already has someone working on it, offer an independent check or ask for a separate subtask.

For a proposed program, first check that its question is within scope, stated precisely enough to discuss, linked to known sources where possible, and accompanied by one tractable task. Link related issues and ask for clarification or a smaller first step when needed. A coordinator and review capacity are needed before adding a new program to the curated index; a public proposal can remain a discussion without that commitment. See [propose a research program](propose-program.md).

For a claimed result, identify the exact statement and version and ask what evidence supports it. A computation may support a bounded statement, and a Lean declaration may verify only a lemma or conditional implication. Neither automatically establishes a broader theorem. Triage may identify obvious gaps, but only a documented review records what someone actually checked. Do not promise that every submission will receive a full review.

| Submission | Useful first response |
| --- | --- |
| A new question with no proof | Check scope and definitions; suggest a source or a small next step. It can remain a discussion. |
| A bounded experiment | Check the map, range, code and output; retain the finite scope in any summary. |
| A claimed proof of a major conjecture | Ask for the exact statement, prior work and a reviewable argument; identify a concrete gap or step to review. Do not mark the conjecture solved from submission or CI alone. |
| A large batch of ideas or generated manuscripts | Ask for one focused, checked contribution first; link overlaps and defer the rest if review capacity is unavailable. |

Apply these standards to human- and AI-assisted work alike. Disclosure and a clear handoff help reviewers; an agent's own assessment is not independent human review.

A human review report should record:

- The exact claim ID, statement or proof step, and source commit reviewed.
- The assumptions, documents, declarations, or computations actually checked.
- The outcome and its scope. State whether the reviewed part is supported, needs a correction, or has a narrower valid statement.
- Any gaps, counterexamples, or steps still awaiting review.

Attach the report to the corresponding issue or PR. Link it from the relevant public claim or problem page when the report changes its status. Record the reviewer by name or handle with consent. Keep human review, CI, Lean checking, and AI assistance as separate evidence fields. Use [standing issue #22](https://github.com/bruscaj/open-collatz/issues/22) to find or offer independent review.

When a claim changes, attach a review record to its catalogue entry once the reviewer consents. Use a `human_reviews` array with one object per review containing `reviewer`, `revision` (the source commit examined), `scope`, `outcome`, and `url` (the public report). A later revision can link an earlier report with its original scope. An entry without a report displays “Awaiting a recorded independent review.” CI and Lean receipts belong in their own evidence fields.

## Triage an independent submission

Use the same issue for the initial response and subsequent decisions. The following is a manual maintainer checklist, not labels, a scheduler or a promise of review. Keep requested actions separate from actions actually completed.

1. Identify the exact statement, model, domain, evidence type, original authors and source revision (or a first public statement). Check existing claims, topic pages, issues and PRs for overlap. If unclear, ask for one precise clarification. Link an existing record rather than create a duplicate.
2. Note the requested route: inquiry, source-linked listing, correspondence/reproduction review, integration or collaboration. If capacity is unavailable, record a deferred outcome with the reason. No requested action in either the form or accompanying text means inquiry; it does not reserve work. Clarify inconsistent or ambiguous requests before taking the affected action. A link-intake form is a proposal to record a reference, not consent to execute code or merge a proof.
3. Decide whether the evidence supports the proposed wording. Label an unassessed link as unassessed; a historical inventory or a source inspection as historical or source-inspected; a fresh build only with an actual pinned receipt. An unresolved proof hole cannot be upgraded to a checked theorem. Separate statement coverage and independent human review from these decisions. Do not infer a mathematical result from a green build.
4. If a source-linked listing is appropriate, update an existing result page for an already indexed claim, or add a short credited reference to the relevant maintained [library topic](../library/README.md). For a first public statement, preserve the reviewed text under an agreed byline and reuse scope at a stable revision before representing it as a curated result. If that is not possible, leave it in discussion. Do not copy third-party material or run its code without the separate required checks and permissions.
5. Record the outcome in the issue, link any actual review or accepted PR, and leave remaining requested actions explicitly unresolved. Integration of a new proof uses the existing [branch policy](../docs/branch-policy.md#final-integrated-verification), not a second verification gate.

### Respond constructively and record review boundaries

Free-form issues and form-based submissions follow the same triage standards.
Read the complete submission, including free-text requests, before recording
the requested actions. When an optional checkbox is absent or unchecked but
the text asks for the corresponding action, clarify the intended scope before
taking that action. A missing form field is not by itself a reason to dismiss
an otherwise useful mathematical question. Request only the smallest missing
detail needed for the proposed next step.

For early contributor interactions, prefer one focused response: a concise
maintainer welcome or question followed, where useful, by a separately headed
technical assessment. If AI materially prepared the review, identify that fact
and distinguish what the maintainer or another human actually checked. Do not
attribute source inspection, builds, mathematical review or conclusions to a
human who did not perform them. A personal maintainer note is not a human proof
endorsement. An AI review can establish a reproducible finite result or identify
a gap, but does not satisfy independent human review. Use precise source links,
check outcomes and limitations rather than generic approval or criticism.

Keep review follow-up in the existing thread. On a revised contribution, check
the new exact head or source version, identify which findings are resolved,
which evidence was rerun and which obligations remain. Do not repeat the whole
review or post another automated comment when there is no material change.
Use a formal change request for a concrete acceptance blocker, not as a
substitute for discussion of an open research question. Ask for contributor
feedback when useful through the [existing pilot discussion](https://github.com/bruscaj/open-collatz/issues/26);
participation and continued collaboration are voluntary.

A concise first-response record can be pasted into an issue comment or PR:

- Scope and source: exact target, revision or first public statement, related work/duplicate.
- Credit and rights: original byline, separate roles, reuse terms and permission boundaries; unresolved items.
- Requested actions: list only the contributor's choices.
- Evidence: current evidence type, precise limits, what was actually checked, AI use and human review status.
- Disposition: needs clarification / duplicate / inquiry / reference proposed / deferred / scoped review proposed / integration proposed; give reason and next action. A listing or integration is completed only when the reviewed public record actually exists.

A reference proposal is not proof acceptance. Do not move an unresolved local claim to a stronger status or mark another person's work as independently reviewed on the basis of intake.

## Make a small review contribution

Start from the exact result page: [REL-21](../library/results/REL-21.md) for a conditional reduction or [REL-03](../library/results/REL-03.md) for partial formal coverage. Choose a single claim, dependency or proof step. Check the issue and open PRs, then attach a report to the existing thread or PR (rather than open a duplicate issue).

Copy this short report into the existing thread:

```text
Review target: claim ID, exact statement or proof step
Source revision: full SHA and file/declaration
Review type: statement correspondence / written proof / computation / literature / formal audit
What I checked: assumptions, derivation, source, commands, results
Outcome: supported at stated scope / correction needed / narrower scope / inconclusive
Limits and next step:
Reviewer and AI assistance: record what the person actually checked
```

An inconclusive review or correction is a legitimate outcome. A review of one lemma is not an endorsement of its parent theorem; an AI-only source comparison does not satisfy independent human review. Use the existing review record fields above after the review has been inspected and the reviewer consents.

## Attribution gate for curated inclusion

Check the [result attribution record](attribution-record.md): original byline and order, source version and citation, scoped roles, reuse terms and relevant consent. Check the byline and citation in the maintained public result view, not only in the PR. Do not substitute project credit for independent authorship or treat integration or review as coauthorship. Unresolved new authorship blocks the affected curated record, not ordinary discussion or citation of published work. An attribution correction does not change mathematical evidence status.

## Handling submission volume

Issues and PRs are public before a maintainer sees them. Ask for a focused first contribution, link duplicates, and defer submissions when there is not enough review capacity; do not mark an idea as verified merely because it is public. If excessive activity becomes a problem, GitHub documents [temporary interaction limits and per-user concurrent PR limits](https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository). These controls restrict participation, so choose their scope and duration carefully. The PR limit does not limit issues or establish mathematical quality. This guide does not claim that either restriction is currently enabled.
