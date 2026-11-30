# Formalization progress

Open Collatz aims to formalize its established public mathematics in Lean. The [Lean declaration inventory](../../lean/inventory.json) names checked declarations, and the [claim catalogue](../../claims.json) links the relevant written statements, assumptions, evidence, and limits. Use the [Lean project guide](../../lean/README.md) for pinned toolchains and build commands.

| Area | What to check next |
| --- | --- |
| Seven-step capture | Start with the [proof blueprint](../blueprints/seven-step-capture.md). Check whether a proposed statement is already covered by a guard or reduction. The universal complement remains open. |
| Inverse counts and progression steering | Match each exact branch lemma to the written counting proof. List the counting and multiplicity steps that still need formal proofs. |
| Impulse bounds and synchronization | Break written arguments into a finite certificate interface and the lemmas connecting that interface to full stated coverage. |
| Basin geometry | Start with one verified rational bound and its transfer to the analytical statement. Specify the remainder and rounding bounds. |
| External problem packages | Use their [public source register](../../papers/external_problems/README.md) to distinguish supporting Lean results, the source-pinned O3′ package, and the remaining M4/R8/R9 gaps. |

For each change, report the claim ID, exact declaration, toolchain, scope, build result, and axiom dependencies where relevant. For a module split, document the import changes and verify declaration and checker coverage.

For a first Lean attempt, pick [issue #3](https://github.com/bruscaj/open-collatz/issues/3)
and use the [agent brief](https://opencollatz.com/contribute.html?task=3#agent-briefs)
if you want help from an agent. Start with a local result and review it yourself.
If the site is unavailable, use the [plain-text Lean brief](https://github.com/bruscaj/open-collatz/blob/gh-pages/agent-brief-lean.txt),
which defaults to a 30-minute local attempt.

A successful project build and `#print axioms` check are useful early evidence,
but they do not update the release inventory automatically. For a new module,
follow the [full Lean verification instructions](../../lean/README.md#reproduce-the-checks),
including its source list, inventory and audit requirements; record any remaining
checks rather than describing a draft as release-ready. In the current frontier
project, adding a module also requires registering it in `lean/verify.py` and
`lean/frontier/Inventory.lean`, and adding its important declaration to
`lean/frontier/Audit.lean`. Regenerate the saved inventory only from the full
clean verification run, not from an isolated proof check. The first verified local
example is recorded on [the trial branch](https://github.com/bruscaj/open-collatz/blob/contribution/lean-shrink-starter/verification/agent_trials/lean-starter/README.md).

- [Formalization coverage #23](https://github.com/bruscaj/open-collatz/issues/23)
- [Smaller Lean modules #24](https://github.com/bruscaj/open-collatz/issues/24)
- [Independent human review #22](https://github.com/bruscaj/open-collatz/issues/22)

Update the formal inventory or claim evidence when the relevant checks have passed. Record human review separately with its exact scope.
