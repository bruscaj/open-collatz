# Investigation: seven-step capture

**Status: open.** This page consolidates the current public frontier for the fixed word `(0,0,1,-1,0,1,-1)`. It does not claim a proof or replace the existing manuscript, formal statements, or task thread.

[Periodic forcing program](../../docs/general/periodic-forcing.md) · [REL-21 reading page](../../library/results/REL-21.md) · [Current task #7](https://github.com/bruscaj/open-collatz/issues/7)

## Current state

For positive normalized phased states, the formal target is `Captured (p,z)`. For the B1 family, the initial normalized state is `(.p1,6*t)` with positive natural parameter t. Height and phase both matter.

The public reduction in [B1FinalObligation.lean](../../lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) defines the union `B1SelfCertified t` of five sufficient guards. Its complementary proposition is

$$
\forall t\in\mathbb N_{>0},\quad \neg G(t)\;\Longrightarrow\;\operatorname{Captured}(\mathrm{p1},6t),
$$

where G is exactly the Lean predicate `B1SelfCertified`. This remains unproved.

## Dependency map

| Step | Status in the public sources |
| --- | --- |
| All positive B1 starts imply all positive normalized starts | Formal entry reduction: `global_capture_of_b1_alone` |
| Guarded B1 start is captured or meets a smaller positive B1 start | Formal guarded progress: `b1_self_certified_progress` |
| Every complementary B1 start is captured | Open: `B1FinalObligation` |
| Complete induction on the original B1 parameter | Conditional formal result: `full_b1_of_final_obligation` |
| Transfer to safe physical states | Conditional formal result: `global_safe_physical_capture_of_final_obligation` |

The [canonical blueprint](../../docs/blueprints/seven-step-capture.md) links the exact declarations. The [claim registry](../../claims.json) records evidence for REL-21 and related results. Its REL-21 limitations include the progression t congruent to 19 modulo 128 outside the five guards. That is an obstruction to coverage by these guards, not a counterexample to capture. A finite list of captured examples cannot settle the universal proposition.

## Independent routes

- Extend certified coverage with a genuinely new guard, or prove capture on a precise subfamily.
- Seek a legal repayment or coalescence rule that decreases the original B1 parameter; see [issue #15](https://github.com/bruscaj/open-collatz/issues/15).
- Review alternative sufficient conditions in [#8](https://github.com/bruscaj/open-collatz/issues/8) and [#13](https://github.com/bruscaj/open-collatz/issues/13).
- Establish a precise obstruction to a proposed class of certificates, rather than repeating bounded searches with no mathematical endpoint.

The [worked common-futures topic](../../library/topics/common-futures.md) shows how a two-clock identity produces a sound whole-ray reduction and why this does not prove the full complement. A smaller height at a different phase is not by itself a valid B1 induction partner. The source and partner must have the stated domains, the same phased future and, for a B1 reduction, a strictly smaller positive original parameter.

## One bounded first contribution

Read the [worked basin examples](../../certificates/frontier/basin_frontier/PROOF.md) and the live issue/attempt history. Choose one explicit subprogression of the complement not already covered by an active attempt. State its exact domain and proposed partner, both clocks, parity guards, common phased endpoint and original-parameter inequality. The deliverable may instead be a proof that the proposed rule fails on that subfamily, with the exact first unsupported implication.

This is a task specification pattern, not an assigned or ready new subtask. A coordinator must check current coverage and overlap before creating or claiming it. Record the outcome using the [attempt template](../../docs/problems/attempt-template.md). Update this page only when a reviewed result changes its actual frontier.

## Maintenance

The present source of the mathematical reduction is the pinned public blueprint and Lean module, not private development material. Preserve prior attempts and evidence levels. The next synthesis contribution should identify the precise change to the open domain, if any, rather than append another general progress summary.
