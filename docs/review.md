# Mathematical review and triage

[Jake S. Brusca](https://github.com/bruscaj) is the initial triage contact for the [contributor pilot](https://github.com/bruscaj/open-collatz/issues/26). Triage confirms scope, identifies the starting evidence, and finds a reviewer when one is available. Use the issue thread for questions and partial findings. If an issue already has someone working on it, offer an independent check or ask for a separate subtask.

A human review report should record:

- The exact claim ID, statement or proof step, and source commit reviewed.
- The assumptions, documents, declarations, or computations actually checked.
- The outcome and its scope. State whether the reviewed part is supported, needs a correction, or has a narrower valid statement.
- Any gaps, counterexamples, or steps still awaiting review.

Attach the report to the corresponding issue or PR. Link it from the relevant public claim or problem page when the report changes its status. Record the reviewer by name or handle with consent. Keep human review, CI, Lean checking, and AI assistance as separate evidence fields. Use [standing issue #22](https://github.com/bruscaj/open-collatz/issues/22) to find or offer independent review.

When a claim changes, attach a review record to its catalogue entry once the reviewer consents. Use a `human_reviews` array with one object per review containing `reviewer`, `revision` (the source commit examined), `scope`, `outcome`, and `url` (the public report). A later revision can link an earlier report with its original scope. An entry without a report displays “Awaiting a recorded independent review.” CI and Lean receipts belong in their own evidence fields.
