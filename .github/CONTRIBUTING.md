# Contributing to Open Collatz

We welcome contributions to the original Collatz conjecture and any open Collatz-type problem, including variants and related dynamics. Contributions can include proofs, proof reviews, counterexamples, reproducible experiments, Lean formalizations, finding and checking citations, and documentation corrections. Start with the [open research tasks](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen) or open an issue describing the question you want to investigate. Small, well-scoped contributions are welcome.

See the [code of conduct](../docs/CODE_OF_CONDUCT.md) and [security policy](../docs/SECURITY.md) for community expectations and reporting routes.

See the [documentation hub](../docs/README.md) for problem attempts, theory studies, and Lean progress. The [AI contributor guide](../docs/ai-contributors.md) has starter prompts for navigation and autonomous contribution.

The [broader questions guide](../docs/research-directions.md) introduces directions beyond the existing tracks. To organize a new direction, [propose a research program](../docs/propose-program.md); a finished proof is not required.

## Choose your contribution route

Lean is a way to discover and build mathematics, not just an audit of written proofs. Use the [formal mathematics map](../library/formal-mathematics.md) to find reusable definitions and declarations, identify a missing theorem or interface, or start new formal-first research. Open statements and partial proofs should identify their unresolved obligations; they are not completed theorems. Contributions that do not use Lean are also welcome.

If you have an independently developed Lean result, you can keep your own public repository. Use the [formalized-result form](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml) and [submission policy](../community/submissions.md) to provide an exact theorem, commit, named declaration, toolchain, evidence and credit. Request source-linked registration, review, integration or collaborators separately. You do not have to fork Open Collatz merely to submit this work. A conventional PR is appropriate for agreed changes to the maintained library or proof projects.

For a public proof you found rather than wrote, use the [formalization-link form](https://github.com/bruscaj/open-collatz/issues/new?template=formalization-link.yml); no fresh build is needed for a reference-only contribution. Use the [independent-result form](https://github.com/bruscaj/open-collatz/issues/new?template=independent-result.yml) for a scoped written or computational result. Preserve original bylines and separately credit formalization, mapping and review, following [the attribution policy](../community/reuse-and-credit.md#authorship-and-contribution-credit).

## From a research question to a pull request

1. Pick an [open task](https://github.com/bruscaj/open-collatz/issues?q=is%3Aissue%20is%3Aopen) or find a result in the [research roadmap](../docs/roadmap.md), [claim catalogue](../claims.json), or [papers index](../papers/README.md). Comment on the task if you are starting it. For a new problem, result, or substantial revision, open an issue with the exact question, map and domain where applicable, relevant sources, and a checkable first step. Small corrections can go straight to a pull request.
2. On GitHub, select **Fork**. Clone your fork and create a branch for one question or correction. Use the [branch policy](../docs/branch-policy.md): prefer an issue-linked, descriptive name, update the same branch for the same deliverable, and open a PR to `main` (or `gh-pages` for website-only work). No central-repository write access or branch approval is needed to experiment in your own fork. Keep the proof notes, checker, and manuscript or catalogue edits together when they depend on each other.
3. Develop and check attempts locally. For coordinated Lean work, hand scoped patches or commits to the integration owner rather than publishing a branch for each lemma or attempt. Run the [integrated checks](../docs/branch-policy.md#final-integrated-verification) on the coherent source candidate, record remaining checks, commit your changes, and push the contribution branch to your fork only when it is ready for shared review or CI.
4. Open [a pull request](https://github.com/bruscaj/open-collatz/compare) with `bruscaj/open-collatz:main` as the base for source work (or `gh-pages` for website-only work) and your fork branch as the head. Choose **compare across forks** if needed. Link the issue and claim ID or paper section. Fill in the PR template with the evidence, commands, results, and limits. A draft PR is welcome if you want early feedback.
5. Respond to review on the same PR and push any revisions to the same branch. A maintainer reviews the mathematical scope and evidence before merging. GitHub requires the verification checks to pass and review threads to be resolved.

For ongoing priorities, see the [standing work](../docs/README.md#standing-work). Lean coverage is a project goal. Written arguments and exact computations can be contributed now with their scope and formalization status recorded. When splitting a Lean module, preserve public statements and verification coverage and report import changes. For a review report, identify the claim and version you checked and the scope of your review.

## Record the evidence

- State the map, forcing word, initial phase, domain, and clock convention when they affect the claim. For a merger, identify both clocks and the common phased state. For a rank reduction, compare the partner with the original launch.
- For a written or conditional argument, give the derivation, assumptions, dependencies, and unresolved steps. Identify prior work and give credit for any adapted argument.
- For a certificate or experiment, specify what you enumerated, the bounds, the command, and the output. Say whether the check is exact or numerical, and whether it is exhaustive or sampled.
- For Lean, give the file, declaration, toolchain, and relevant build or axiom audit. State exactly which part of the mathematical claim is formalized.
- Report a failed approach with its exact obstruction, counterexample, or search limit. Include enough information for another contributor to pick up where you stopped.

## Keep submissions reviewable

An issue can ask a preliminary question. For a PR, focus on one checkable contribution, identify the exact claim or change and the evidence, and disclose relevant gaps. Link related work and earlier attempts; if an argument is long, point reviewers to a self-contained step and explain its dependencies. For a batch of ideas or generated output, start with one scoped, checked submission and coordinate before opening more. Do not submit unreviewed generated claims as established results. If AI helped, identify its role and what a person checked.

Maintainers may ask for clarification or a smaller change, link or close duplicates, defer work for lack of review capacity, or decline out-of-scope or unreviewable submissions. CI checks and merging do not by themselves certify a mathematical claim. Record independent human review and Lean coverage separately, at the exact scope actually checked.

GitHub issues and PRs are public when submitted; they are not screened before appearing. Issue forms guide submissions but can be bypassed. Maintainers decide what enters the curated repository and may use GitHub's moderation tools when necessary. There is no automatic mathematical quality or spam filter implied by these guidelines, and review time depends on volunteer capacity.

## Credit and review

Link the contributions you build on, including issue comments, proof notes, computations, reviews, and counterexamples. When incorporating someone’s work, preserve attribution in the relevant note or manuscript. Discuss authorship with the people involved before a manuscript submission.

Use the [open questions](../docs/open-questions.md) to record the state of a question. When a PR adds evidence, give its kind and exact scope in the [claim catalogue](../claims.json) as applicable. If you used AI assistance, describe its role and report the checks you performed.

### Find and check sources

References are useful contributions on their own. Pick a claim, definition, open question, or related method and check the existing paper references, [research catalogue](../docs/open-questions.md), and [related-projects survey](../docs/related-projects.md) for duplicates. Find the original source where possible; give its authors, title, year, stable link or DOI, and the relevant theorem, section, or page. Explain in a sentence how it relates to the project, including differences in definitions, hypotheses, or scope. Say if you could not access or verify the source; do not present an abstract, search result, or AI-generated citation as an inspected proof.

Add the reference to the relevant research note or manuscript bibliography, or open an issue with the details if you are unsure where it belongs. Link the claim or question and describe what you checked in your PR. A citation provides context and credit; it does not by itself establish that a project claim is proved or formalized. Do not add third-party full text without checking its reuse terms.

## Verify a pull request

Use the checks for the files you change. The [reproduction guide](../README.md#reproduce) lists the dependencies and commands. Run `make check` when feasible. After changing the manuscript, run `make paper`. After changing files in the public payload, run `python3 scripts/refresh_manifest.py` and commit the updated manifest.

Maintainers review whether the claim matches the evidence and whether the result fits the paper or the research register. GitHub runs the repository verification workflow before merge. Include the checks you ran locally and any checks still pending in the PR.

GitHub enforces the required checks and resolution of review threads, but does not currently require an approving review count. A passing check is not an independent mathematical review. Record human review separately, including its scope and the revision examined, as described in the [review guide](../docs/review.md).

See [reuse and credit](../docs/reuse-and-credit.md) for contribution terms and citation guidance. Follow the [review guide](../docs/review.md) when submitting a human review. Use public sources in issues and PRs, and discuss proposed third-party material with a maintainer before adding it.

