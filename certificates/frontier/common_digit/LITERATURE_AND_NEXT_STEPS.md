# Shared digits: literature sweep and the next quantitative question

Research checkpoint: 2026-12-02. Related task: [#17](https://github.com/bruscaj/open-collatz/issues/17).
Read the [local derivation](PROOF.md) and [handoff](HANDOFF.md) for the contribution's exact scope.

## What this contribution supplies

The public NPR-01 register already states common-digit dynamics and one-step
rank-one covariance. This contribution reconstructs that interface from public
definitions and supplies its own finite checks. It does not claim priority for
parity coding, a new coalescence theorem, or a joint limit law. Its immediate use
is to make a multi-arm experiment preserve the actual shared source.

The fresh randomness is one source digit. It is not a separate coin for each
trajectory. Independence between fresh digits under the specified cylinder
measure also does not make different arms independent at a fixed time.

## Sources checked and distinctions that matter

1. **Bernstein and Lagarias, *The 3x + 1 Conjugacy Map* (1996).**
   [Primary article](https://doi.org/10.4153/CJM-1996-060-x), especially the
   introduction and parity-vector formula (1.5). The paper establishes the
   classical 2-adic conjugacy context. A measure-theoretic coding result is not
   convergence of every positive integer, and a single-orbit coding does not
   justify independent coins across shifted copies of one input.

2. **Laarhoven and de Weger, *The Collatz conjecture and De Bruijn graphs*
   (2013).** [Primary record](https://arxiv.org/abs/1209.3495), DOI
   [10.1016/j.indag.2013.03.003](https://doi.org/10.1016/j.indag.2013.03.003).
   The abstract identifies the power-of-two residue graphs with binary De
   Bruijn graphs. Only the primary record/abstract was inspected in this sprint;
   no theorem from its full text is used in the reconstruction.

3. **Petojević and Tamura, *Coalescence of orbits, natural density of invariant
   sets and primes for Collatz-type maps* (arXiv v1, 29 November 2026).**
   [Version-pinned source](https://arxiv.org/html/2611.39424v1).
   Inspected the model in §13, open questions in §14, and certificate procedure
   in Appendix A.3; the whole manuscript has not received an independent audit
   here. Its fixed generalized maps differ from a phase-dependent forcing
   schedule. Problem 14.2 asks for generalized merging-time leading constants
   and effective approximation; binary leading constants are credited to
   earlier work. Problem 14.5 asks for certified basin-density intervals for
   positive `3x-1`, retaining the possibility of other basins. Appendix A.3
   independently replays successful finite reachability witnesses and treats
   exhausted search budgets as unresolved. These are useful comparators, not
   imported theorems about our seven-phase or multi-arm process.

The existing [pair supplement](../paired_recurrence/PROOF.md) retains its own
Garner/Gao/Duran/Leen/Weaver attribution and access limitations. No new review
status is assigned to those sources here.

## A genuine numerical question, if the mathematical target warrants it

One useful next target is a certified finite-horizon **joint** fusion probability
for a named initial triple, schedule and source measure. Fixing those data makes
the two exact vector transitions a countable-state Markov process. Symbolic
fusion means equality of every arm's affine slope and intercept at the same
phase and clock. Equality at one isolated source value is a different event.

There are two honest baselines:

- Enumerate all source cylinders to a stated depth using exact arithmetic, and
  compare with direct physical trajectories. This gives an exact finite-horizon
  probability without a numerical linear solver.
- Aggregate genuinely identical complete states before propagation. A proposed
  smaller state description must first be proved sufficient for its transition
  law and the observable; deleting intercept or phase information is not free.

Only if these baselines become expensive is a truncated-state numerical solve
worth considering. Let `D` be a declared finite set of nonfused states, stop at
fusion or first exit from `D`, and let `Q` be its substochastic transition
matrix. With `a(s)` the one-step probability of fusion, the probability of
fusion before exit satisfies

\[
 h=a+Qh.
\]

This is an actual discrete boundary-value problem. Its equation, boundary
conditions and transition weights come from the process; no continuum PDE is
needed. If absorption-or-exit is not almost sure, the inverse of `I-Q` may fail
to exist. In that case the hitting probability is the least nonnegative
solution, and a matrix solve alone does not select or certify it.

Under a proved transient truncation, `N=(I-Q)^{-1}` is nonnegative. For an
approximation `h_hat` with residual `r=a+Q h_hat-h_hat`,

\[
 h-h_{\rm hat}=Nr.
\]

Thus a certified nonnegative supersolution `w >= |r| + Qw` bounds the solve
error componentwise. This is a standard residual/maximum-principle certificate,
not a claimed new algorithm. The error from leaving `D` remains separate: with
exit probability `e(s)`, arbitrary behavior after exit gives only
`h(s) <= P_s(eventual fusion) <= h(s)+e(s)`. For a finite horizon, the exit event
and bounds should be stopped at that same horizon.

The substantive research obligation is a useful **outside-domain bound**, or a
state reduction that preserves the joint observable. Solving a finite linear
system to many digits does not supply either. A successful experiment would
report a certified interval width, total time and memory against exact cylinder
propagation, counting state construction and certificate checking as work.
Discard the solver approach if it costs more without tightening a useful bound.

## What rank-one covariance does and does not establish

The one-step conditional covariance from the local proof has rank one. Its
direction depends on the current intercept parities. Over multiple steps those
directions can change. Therefore one-step rank one neither proves a degenerate
diffusion limit nor guarantees that an effective long-time covariance has rank
one. The explicit triple in the local proof already has a full-rank accumulated
covariance matrix after two ticks, with determinant `1/16`; this is an exact
bounded calculation, not a new asymptotic theorem. A diffusion approximation
would additionally need a scaling, control of
the internal state, tightness and identification of the limiting covariance.
No Hamilton–Jacobi, Monge–Ampère or transport equation is derived here.

This mathematical process also does not model an LLM workforce. Its value for
CCA is a concrete warning and a possible test fixture for population objectives:
correct marginal probabilities can coexist with incorrect joint success
predictions. Applying it to proof agents would require observed agent data and
a justified model of their dependence.

## Next bounded handoff

The present contribution independently replays every common cylinder through
depth six for three explicit initial triples and checks their finite-horizon
growth covariance and spread identities. This completes a small exact baseline;
it does not estimate a long-time fusion tail. The next bounded experiment should
select one named triple and a larger horizon, record exact fusion and unresolved
mass together with state count, time and memory, and compare aggregation or
certified truncation with full cylinder propagation. Count construction and
certificate checking costs, and discard truncation if it provides no useful
accuracy or resource advantage. The open asymptotic questions remain separate.

AI assistance: ChatGPT performed this source sweep and formulated the scoped
numerical follow-up under Jake S. Brusca's direction. This is a research note,
not independent human review or a change in the claim catalogue.
