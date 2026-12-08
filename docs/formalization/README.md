# Formalization progress

Open Collatz aims to formalize its established public mathematics in Lean. The [Lean declaration inventory](../../lean/inventory.json) names checked declarations, and the [claim catalogue](../../claims.json) links the relevant written statements, assumptions, evidence, and limits. Use the [Lean project guide](../../lean/README.md) for pinned toolchains and build commands.

Use the [formal mathematics map](../../library/formal-mathematics.md) to browse all existing project inventories and source-pinned receipts, including the separate external-problem packages. Formal-first research, reusable foundations and independent formal results are legitimate contributions alongside translation of a written proof. The map explains the boundaries between these projects and how to propose an integration without changing historical proof pins.

| Area | What to check next |
| --- | --- |
| Seven-step capture | Start with the [proof blueprint](../blueprints/seven-step-capture.md). Check whether a proposed statement is already covered by a guard or reduction. The universal complement remains open. |
| Inverse counts and progression steering | Match each exact branch lemma to the written counting proof. List the counting and multiplicity steps that still need formal proofs. |
| Impulse bounds and synchronization | Break written arguments into a finite certificate interface and the lemmas connecting that interface to full stated coverage. |
| Basin geometry | Start with one verified rational bound and its transfer to the analytical statement. Specify the remainder and rounding bounds. |
| External problem packages | Use their [public source register](../../papers/external_problems/README.md) to distinguish supporting Lean results, the source-pinned O3′ package, and the remaining M4/R8/R9 gaps. |

For each change, report the claim ID, exact declaration, toolchain, scope, build result, and axiom dependencies where relevant. For a module split, document the import changes and verify declaration and checker coverage.

## Three ways to contribute formal mathematics

You can create an original formal result, formalize an established theorem, or find and link an existing formal proof. All three are useful. For a new proof, use the [formal-result intake](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml). For an existing proof reference, use the [formalization-link intake](https://github.com/bruscaj/open-collatz/issues/new?template=formalization-link.yml); a link-only contribution does not require a new Lean run. Record the exact original result and citation, the formal artifact and its credit, the relationship and the limits. See the [relationship model](../../library/formalization-links.md). Do not convert a reference into a verified theorem or a full coverage claim without the appropriate evidence.

## Choose a formalization task

- **Map an existing theorem:** [REL-21](../../library/results/REL-21.md) provides a source-linked equivalence and a separate conditional physical transfer. Identify the exact statement rather than reprove it.
- **Extend partial coverage:** [REL-03](../../library/results/REL-03.md#one-bounded-formalization-candidate) identifies a smaller prefix-preservation candidate supported by the existing signed lift lemma. The [written bridge](../../library/topics/finite-parity-words.md) explains why oddness suffices for the residue-bijection argument. Check current declarations and overlap before treating it as missing.
- **Learn using an existing example:** [issue #3](https://github.com/bruscaj/open-collatz/issues/3) has related PRs #30 and #33. Use its [agent brief](https://opencollatz.com/contribute.html?task=3#agent-briefs) or [plain-text version](https://github.com/bruscaj/open-collatz/blob/gh-pages/agent-brief-lean.txt) for a local exercise or coordinated review, not as an unclaimed proof task.

For a new task, use standing [issue #23](https://github.com/bruscaj/open-collatz/issues/23) and the [bounded task checklist](../agent-task-checklist.md). Distinguish formal statements of open conjectures from proofs. Record whether the result was found, newly proved, partially addressed, or blocked. A source mapping and a precise coverage gap can be useful without adding any Lean files.

Use the [integration-first branch policy](../branch-policy.md#lean-contributions-integrate-results-not-worker-branches). Local proof attempts can build and be handed off as scoped patches without a shared branch. A coherent batch has one integration owner and one candidate branch/PR when publication is needed. The final integrated build, statement and axiom checks apply to the actual merge candidate; isolated worker build results are preliminary evidence. Partial or conditional work remains explicitly scoped.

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
