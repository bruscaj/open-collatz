# Open research questions

This catalogue expands the [research roadmap](roadmap.md) into specific proof targets and review tasks. Choose one row and use its linked issue to coordinate. A complete proof, a scoped partial result, a reproducible audit, or an explicit obstruction can all move a question forward. See the [contributor guide](../.github/CONTRIBUTING.md) for evidence and PR requirements.

These are mainly tasks from the current programs, not a complete list of Collatz questions. Explore [broader directions](research-directions.md) or [propose a research program](propose-program.md).

The catalogue draws from several longer planning inventories with overlapping targets. Each row states a distinct public question or review task at a useful level of detail. The supporting claim summaries for newer work are in the [published manuscript update](../tex/research_updates.tex) and the [perturbation and basin register](../tex/perturbation_basin_register.tex).

## Independent classical and public-value entry points

Start with the [priority portfolio](research-priorities.md) and [independent literature](../library/literature/README.md) before selecting an existing local task. Candidate contributions include a source-pinned density theorem review, a corrected cycle-bound audit, an exact modular sufficient-set example, an inverse inequality replay, a rewriting weakening or a polynomial stopping-time explanation. These are proposed first tasks, not reserved assignments or assertions of novelty. Coordinate through the existing review, formalization and research-question routes; do not assume a new issue is necessary. The remaining detailed rows describe the existing programs and do not exhaust the classical frontier.

### Current independent frontier target

[Issue #102: first-level mixing rate](https://github.com/bruscaj/open-collatz/issues/102) — the source's [Problem 14.1](https://arxiv.org/html/2611.39424v1), with [exact independent benchmark replay and a bounded analytic target](../research/investigations/classical-first-level-mixing.md). This is a classical question, not a local forcing result. See [the frontier-first selection trial](research-priorities.md#frontier-first-selection-trial-and-measurable-bias-audit) for how it was selected and alternative candidates. Do not assume staffing or review capacity.

The [ordinary-component programme](../research/programs/ordinary-components/README.md) and its [target catalogue](../research/programs/ordinary-components/LEADERBOARD.md) are a principal additional classical entry point. Its intermediate K02 target remains open. See #115 for the proposed review, not a staffed programme.

## How to read the catalogue

Question status describes the remaining task. Evidence describes what has been established and at what scope. The stable GitHub issue numbers identify active work, and [claims.json](../claims.json) identifies individual recorded results.

| Issue | Question status | Starting evidence |
| --- | --- | --- |
| [#7](https://github.com/bruscaj/open-collatz/issues/7) | Open proof obligation | Lean equivalence and five guarded reductions. [Blueprint](blueprints/seven-step-capture.md) |
| [#17](https://github.com/bruscaj/open-collatz/issues/17) | Open extensions and reproduction | Written pair recurrence and exact checks. [Track](tracks/perturbation-distance.md) |
| [#19](https://github.com/bruscaj/open-collatz/issues/19) | Open composition targets | Formal cover algebra and exact examples of unequal clocks. [Track](tracks/basin-algebra.md) |
| [#9](https://github.com/bruscaj/open-collatz/issues/9) | Independent human review open | Source-pinned machine verification for the stated O3′ scope. [Source map](../papers/external_problems/O3_SOURCE_MAP.md) |

## Perturbation distance and populations

Coordinate in [#17](https://github.com/bruscaj/open-collatz/issues/17). The [pair recurrence](../certificates/frontier/paired_recurrence/PROOF.md) is a worked starting point. The manuscript update records PPG-01–04 and NPR-01/11.

| Question | A concrete first result |
| --- | --- |
| How do several nearby launches evolve under the same source digit? | Review one specific common-cylinder recurrence from parked #90; do not duplicate its existing reconstruction. Seek a distinct extension or precise gap. |
| Can simultaneous counted fusion be proved for several arms? | Bound the spread in grow counts for three arms with bounded initial offsets in one stated schedule. |
| What are the return and absorption tails of the relative process? | Derive an explicit hitting-time bound in one periodic schedule and state the sampling measure and clock. |
| What happens in the middle of the expansion-resolved fusion spectrum? | Give matching bounds or strict separation from the known outer regimes in one interior range. |
| When do finite fusion counts saturate? | Prove an upper or lower bound for saturation time in one explicit family of source cylinders. |
| How does a change of forcing affect shadowing? | Fix a displacement and compare two prescribed schedules whose differing slots have a stated structure. |

## Basin algebra and composition

Coordinate in [#19](https://github.com/bruscaj/open-collatz/issues/19). Start from the [two-clock basin examples](../certificates/frontier/basin_frontier/PROOF.md) and the PBA summaries in the manuscript update.

| Question | A concrete first result |
| --- | --- |
| What is a canonical form for a guarded affine branch? | Prove exact composition, restriction, and inverse rules for one class of whole-ray domains. |
| When can mergers at unequal clocks be composed? | Derive a two-stage guard by pullback and verify phase, positivity, and the decrease from the original launch. |
| Which joint branch offsets survive a delayed comparison? | Recover the actual offsets and multiplicities for one complete short bank, including overlap. |
| Can a balance defect be repaired with a shorter suffix? | Prove an optimal bound for one defect type or classify cases with two distinct attainable grow counts. |
| When does addition of forcing words preserve exclusive contributions from two basins? | Prove one infinite family with two exclusive contributions, or give a precise obstruction to inheritance. |
| Is there a reusable invariant core under a class of edits? | Prove capture transfer for a specified infinite family of fixed words and a declared guard domain. |

## Inverse pressure and integer fibers

Coordinate in [#21](https://github.com/bruscaj/open-collatz/issues/21). The original 92-row task is parked pending its exact public bank, weighting and stopping rule; the rows below are mathematical questions, not available reproduction assignments. A different public bank is a distinct task. For an executable starting point see [#18](https://github.com/bruscaj/open-collatz/issues/18) and the [inverse track](tracks/inverse-dynamics.md). See PBA-40/43/46/56/57 and PPG-14 in the manuscript update.

| Question | A concrete first result |
| --- | --- |
| What are the extremal inverse-count exponents of the original 92-row bank? | Improve a checked upper or lower bound with the complete bank and stopping rule stated. |
| Which bounds hold for a specified integer root? | Separate a root-specific bound from a measure-typical one with a uniform estimate or counterexample. |
| How much can a sparse root set contribute through large inverse fibers? | Prove a pointwise fiber cap or an aggregate bound for a named family of roots. |
| Does the neutral forward–inverse correspondence extend to nonneutral slopes? | Derive one exact nonneutral slice identity and identify its normalization and shell error. |
| How large are the fibers after a common finite word? | Decide a new finite bound on the maximum, or construct compatible repeated blocks with a lower growth rate above \(4/3\). |
| Do arithmetic inverse measures have stronger regularity? | Prove an all-depth digit-entropy estimate or identify a definite obstruction to absolute continuity in one model. |

## Arithmetic bridges and critical behavior

Coordinate in [#20](https://github.com/bruscaj/open-collatz/issues/20). The original fixed-rational benchmark is parked pending its exact public inputs or an explicitly independent baseline; do not compare incompatible numerical errors. See PPG-06–10 and PPG-13/14 in the manuscript update.

| Question | A concrete first result |
| --- | --- |
| Does the quadratic rational benchmark have uniform error bounds? | Give a checked error estimate for a declared family of rational phase orbits. |
| What is the irrational critical exponent? | Improve a stated bound on the critical harmonic function or its oscillation. |
| Can the irrational pressure law be bounded above and below by quadratic terms? | Prove one side with explicit hypotheses and a range of tilts. |
| How much can a confined strip approximate the critical law? | Bound the truncation error as the strip height grows in one regime. |
| Can the short-defect expansion be ordered by exact energy? | Prove the next term past the currently covered defect types with an explicit residual bound. |

## Word edits, cycles, and denominators

Coordinate in [#14](https://github.com/bruscaj/open-collatz/issues/14). See PPG-10/12/15 and the GT cycle and denominator entries in the manuscript update.

| Question | A concrete first result |
| --- | --- |
| Can cycle multiplicity grow without bound across primitive forcing periods? | Extend a common permutation core by one certified state, preserving primitivity of the constructed words. |
| What does a target-preserving edit change away from the target? | Prove an edit theorem for a stated family of words and track its basin or inverse-bank effect. |
| How few Fourier modes can a primitive mask retain? | Give matching extremal bounds at one composite family of lengths and a fixed mask weight. |
| Which repeated affine runs have exceptional denominator cancellation? | Classify a nontrivial family of four runs or produce a sharp counterexample within a stated parameter range. |
| Do small first-return frontiers predict terminal-cycle diversity? | Compare one exact structural bound across TU and the two different seven-step words, keeping their sections distinct. |

## Synchronization and protected control

Coordinate in [#16](https://github.com/bruscaj/open-collatz/issues/16) and use the [synchronization proof](../papers/periodic_forcing/tex/synchronization.tex).

| Question | A concrete first result |
| --- | --- |
| What is the shortest all-phase reset period? | Certify an optimum for a larger finite interval or improve the logarithmic coefficient. Include every rotation and cycle closure. |
| How much delay does protection of a reference introduce? | Bound the delay for a specified family of source prefixes compared with unrestricted steering. |
| How many primitive protected reset words exist at fixed support? | Obtain a sharper counting bound in one explicit period and support regime. |
| How robust is synchronization under permitted edits? | Prove a repeatable edit family preserving a stated reset certificate or supply an exact failure family. |

## Capture, repayment, and proof limits

Coordinate proof grammar work in [#15](https://github.com/bruscaj/open-collatz/issues/15) and the full seven-step obligation in [#7](https://github.com/bruscaj/open-collatz/issues/7). The alternative routes are tracked in [#8](https://github.com/bruscaj/open-collatz/issues/8) and [#13](https://github.com/bruscaj/open-collatz/issues/13).

| Question | A concrete first result |
| --- | --- |
| Which new guarded B1 rules cover genuinely new parameters? | Exhibit a whole progression in the named complement with a strictly smaller phased partner. |
| When does a recursive repayment grammar terminate? | Establish a well-founded counter across a switch between two guarded stages. |
| How much smaller can a certificate bank be while retaining coverage? | Prove an exact tradeoff between precision, allowed partner clocks, and uncovered source classes on a named frontier. |
| What is the minimum comparison delay or witness height for a hard family? | Prove a lower bound for all witnesses in a stated format and construct witnesses of comparable order where possible. |
| Can the required phase comparisons be reduced to a smaller domain? | Prove a new exact transfer or close one restricted sign family with full scope stated. |

## Inverse progressions, basin prediction, and broader dynamics

Coordinate inverse and prediction work in [#18](https://github.com/bruscaj/open-collatz/issues/18). The [inverse proof](../papers/periodic_forcing/tex/inverse.tex), [support bounds](../papers/periodic_forcing/tex/impulses.tex), and [basin geometry](../papers/periodic_forcing/tex/geometry.tex) give public starting points.

| Question | A concrete first result |
| --- | --- |
| How large is the guaranteed inverse count in one progression? | Improve an exponent or give explicit bounds at a fixed onset for a stated map and phase. |
| How accurately can a basin label be predicted from growing digit precision? | Bound error and abstention at a specified precision versus height scale. |
| How well can inverse statistics distinguish two forcing words? | Bound the minimum separation of two fixed-length residue laws and give near-extremal examples. |
| How fast does the ordered-domain width grow under iteration? | Prove zero exponential growth or a positive lower rate for one primitive mixed word. |
| What are the last exceptional periods at higher impulse support? | Certify one remaining period range or improve an upper bound with a signed closure argument. |
| How large can mean excursion time per impulse pair become? | Prove a support-uniform bound or construct a family with diverging mean length and explicit access and exit. |
| Can the certified smooth basin geometry be extended? | Extend one real interval or certify a new relevant critical point, with explicit error bounds. |

## Independent review of public open-problem claims

| Task | Starting issue |
| --- | --- |
| M4 draft candidate. Check the rung domain, variational characterization, and computability. | [#11](https://github.com/bruscaj/open-collatz/issues/11) |
| R8 draft candidate. Audit the pressure limit and the critical differentiability step. | [#10](https://github.com/bruscaj/open-collatz/issues/10) |
| R9 draft candidate. Check the coefficient, limit order, and uniformity of the error. | [#12](https://github.com/bruscaj/open-collatz/issues/12) |
| O3′ public machine-checked package. Compare the formal scope with the source and reproduce one package. | [#9](https://github.com/bruscaj/open-collatz/issues/9) |
