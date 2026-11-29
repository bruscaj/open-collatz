# Contributing to the perturbed Collatz research

We welcome proof reviews, counterexamples, reproducible experiments, Lean formalizations, and documentation corrections. Start with the [open research tasks](https://github.com/bruscaj/perturbed_collatz/issues?q=is%3Aissue%20is%3Aopen) or open an issue describing the question you want to investigate. Small, well-scoped contributions are welcome.

## Work on a claim

1. Find the result in the [claim catalogue](../claims.json) or [paper](../paper.pdf). Give the claim ID or section and the public source you used.
2. For a new result or a substantial revision, open an issue with the proposed question and scope. For a local correction, open a pull request directly.
3. Fork the repository, make the change on a branch, and open a pull request against `main`. Include a short derivation or reproducible artifact along with the manuscript or catalogue change, as applicable.

## Record the evidence

- State the map, forcing word, initial phase, domain, and clock convention when they affect the claim. For a merger, identify both clocks and the common phased state. For a rank reduction, compare the partner with the original launch.
- For a written or conditional argument, give the derivation, assumptions, dependencies, and unresolved steps. Identify prior work and give credit for any adapted argument.
- For a certificate or experiment, specify what you enumerated, the bounds, the command, and the output. Say whether the check is exact or numerical, and whether it is exhaustive or sampled.
- For Lean, give the file, declaration, toolchain, and relevant build or axiom audit. State exactly which part of the mathematical claim is formalized.
- Report a failed approach with its exact obstruction, counterexample, or search limit. Include enough information for another contributor to pick up where you stopped.

## Verify a pull request

Use the checks for the files you change. The [reproduction guide](../README.md#reproduce) lists the dependencies and commands. Run `make check` when feasible. After changing the manuscript, run `make paper`. After changing files in the public payload, run `python3 scripts/refresh_manifest.py` and commit the updated manifest.

Maintainers review whether the claim matches the evidence and whether the result fits the paper or the research register. GitHub runs the repository verification workflow before merge. Include the checks you ran locally and any checks still pending in the PR.

The repository README records the current status of reuse terms. Use public sources in issues and PRs, and discuss proposed third-party material with a maintainer before adding it.
