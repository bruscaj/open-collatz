# Resource-aware research allocation: bounded pilot

This read-only pilot builds on the [research-state adapter](../library/formalization-links.md#shared-references-and-conditional-research-impact). It helps compare hypothetical successful portfolios, not estimate proof success or assign work. The canonical research-state graph and existing contribution coordination remain authoritative for their own purposes.

## Objective and assumptions

Choose a subset of explicitly priced research or formalization obligations. Let A be the explicitly assumed statements and T(S) the targets of the selected obligations. Let C denote least forward closure over **source-mapped** reductions only. Each reduction requires all of its premises; alternative reductions can reach the same conclusion. The value of a portfolio S is the sum of explicitly supplied nonnegative root weights for distinct roots in C(A union T(S)) but not in C(A). Each selected obligation has a nonnegative integer vector of resource charges; total charges must fit each supplied budget. There is no assertion that work will succeed at the quoted effort.

A root selected directly is separately identified from a root derived by a conditional assembly. Candidate and rejected reductions cannot increase the objective. Review, replay and withdrawn obligations cannot be purchased as hypothetical proof facts. Unpriced work is excluded, not free. Different obligations targeting the same statement are alternatives in this pilot; deliberate independent replication has its own separate review workflow. No probabilities, costs, weights, skills or readiness are inferred from the catalogue.

This objective is not additive over tasks: two premises may together unlock two roots although neither unlocks a root alone. In the synthetic regression, a pair of obligations unlocks root weights 3 and 4 (total 7), whereas a separate alternative reaches only weight 3. Another regression gives two equally valuable portfolios: (human 2, compute 1) and (human 0, compute 3). Neither dominates the other.

## Scenario contract

The implementation accepts at most twelve priced, non-baseline alternatives and up to six resources. It enumerates every subset within that limit, excludes alternatives for the same target and infeasible costs, maximizes distinct conditional root value and retains the nondominated cost vectors among maximum-value portfolios. Each vector has a deterministic lexicographically first representative and a count of all equal-cost/equal-value portfolios (which may reach different roots of equal total weight). This is not a full value/cost Pareto frontier across lower-value portfolios. Larger input fails explicitly rather than silently truncating. Use this exact small solver as a benchmark for a future scalable solver.

A scenario JSON has these required fields:

- schema: integer 1.
- purpose: a nonempty explanation of what is being compared.
- budget: resource names to integer upper bounds.
- units: the same resource names to unit descriptions (for example, contributor-minutes, reviewer-minutes, or compute-credit units).
- root_weights: one integer nonnegative weight for every campaign root; at least one positive.
- assumed: distinct hypothetical statement IDs, explicitly selected by the planner.
- estimates: obligation ID to an object containing a cost vector over every resource and a nonempty basis. At least one resource charge must be positive. Missing estimates do not imply zero charge.

Use a real estimate only when its scope, uncertainty, source and contributor consent are clear. Charges may be used as abstract scenario tokens, but label them as such; a mathematical conjecture must not be advertised as finishable within an assumed resource budget.

## Reproduce

After the research-state pilot is installed, save a scenario to a local JSON file and run:

```sh
python3 scripts/research_allocation.py research/state/pilots/rel21.json \
  --claims claims.json --scenario /path/to/scenario.json
```

For an integration regression only, use the following synthetic scenario. These tokens are not estimates of the resources needed to solve the seven-step capture problem.

```json
{
  "schema": 1,
  "purpose": "Synthetic resource-token regression; not a real effort estimate",
  "budget": {"tokens": 1},
  "units": {"tokens": "arbitrary test tokens"},
  "root_weights": {"global-capture": 1},
  "assumed": [],
  "estimates": {
    "capture-complement": {"cost": {"tokens": 1}, "basis": "synthetic test token"},
    "investigate-descent": {"cost": {"tokens": 1}, "basis": "synthetic test token"}
  }
}
```

The first hypothetical completion reaches the existing global-capture root, whereas the proposed descent criterion has a candidate reduction and no source-mapped route to that root. This is a structural check, not a proof or actual recommendation to solve the entire complement obligation instead of developing the descent approach.

The output includes the scenario and input digests, baseline reachability, explicitly excluded obligations and routes, feasible portfolio count, maximal conditional value, resource vectors and witnesses. Both claimable and reservation_enabled remain false. The standalone discovery projection continues to work without the research-state pilot.

## Integration and future work

The transition CI test checks out the exact #85 model and its two pilot files in a separate read-only job when the model is not already installed. After combining the drafts, prefer the local integrated model and remove the transitional pinned checkout. Test the actual association, conditional closure and synthetic portfolio against the pinned examples. At merge, regenerate the union manifest and retain both release-verification hooks; do not overwrite one branch's additions with the other's.

No solver result authorizes assignment, execution, contributor spending, merging, external submission or proof acceptance. A human or agent can inspect the portfolio, choose a bounded deliverable, check overlap and readiness, and then use the existing coordination process. A zero conditional value says nothing about the exploratory or educational value of an attempt.

Future work: calibrate estimates from consented pilot sessions, separate exploratory information value from established conditional impact, consider multi-campaign composition only with explicit statement identity, and compare scalable integer/constraint optimization with this bounded exact baseline. Do not turn root weights into a universal measure of mathematical merit.
