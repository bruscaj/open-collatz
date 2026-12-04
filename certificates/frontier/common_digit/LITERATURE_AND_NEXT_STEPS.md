# Shared digits: literature sweep and the next quantitative question

Research checkpoint: 2026-12-02. Related task: [#17](https://github.com/bruscaj/open-collatz/issues/17).
Read the [local derivation](PROOF.md) and [handoff](HANDOFF.md) for the contribution's exact scope.

## What this contribution supplies

The public NPR-01 register already states common-digit dynamics and one-step
rank-one covariance. This contribution reconstructs that interface from public
definitions and supplies its own finite checks. It does not claim priority for
parity coding, a new coalescence theorem, or a joint limit law. Its immediate use
is to make a multi-arm experiment preserve the actual shared source.

The subsequent [first-arm quotient benchmark](QUOTIENT_BENCHMARK.md) now supplies
an exact finite-horizon joint law through fourteen ticks for `(u,u+1,u+2)`.
It proves the quotient's transition sufficiency, checks the full projected law
against two integer-affine baselines, and compares a streaming event-only
baseline. The quotient compresses retained state layers but is slower; the
streaming baseline also uses much less memory for fusion probability alone.

The [growth-summary follow-up](GROWTH_SUMMARIES.md) identifies further
recoverable observables: relative growth differences plus known binomial
marginals determine covariance and the exact total-variation distance to the
diagonal binomial law. Its depth-fourteen distance is `6915/8192`, a quantitative
rejection of using that synchronized law as an accurate approximation at this
horizon. These are elementary deductions and exact checks, not a new asymptotic
or performance claim.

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

There are three direct baselines:

- Enumerate all source cylinders to a stated depth using exact arithmetic, and
  compare with direct physical trajectories. This gives an exact finite-horizon
  probability without a numerical linear solver.
- Aggregate genuinely identical complete states before propagation. A proposed
  smaller state description must first be proved sufficient for its transition
  law and the observable; deleting intercept or phase information is not free.
- Stream the cylinder tree depth first when only an event probability is needed.
  Stop a fused subtree and add its exact remaining cylinder mass. This saves
  storage without supplying a full state distribution or distinct-state count.

For this named triple, qualitative almost-sure fusion is already supplied by
the existing written [pair argument](../paired_recurrence/PROOF.md): the two
first-arm pair events each have probability one, and equality persists after
fusion. Their finite intersection gives triple fusion. The written pair tail
and a union bound also give a bound of order
`C*log(n+2)^(3/2)/(n+1)^(1/4)`, with potentially very large, uncalibrated constants.
This is not a fresh audit of that argument or a new Lean theorem. The useful
remaining quantitative targets are finite-time joint probabilities and
effective tail/truncation constants, not establishing eventual probability one
again. The general odd-slope quotient does not extend the pair theorem to
arbitrary slope ratios by itself.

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
and bounds should be stopped at that same horizon, using time-indexed backward
recursion or a state augmented by remaining time. For the named triple the
eventual probability is already one, so approximating that scalar alone is not
the proposed numerical contribution; the displayed stationary equation states
the truncation contract for other relevant hitting observables.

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

For the compatible fixed triple, the separate growth-summary note derives a
diagonal joint CLT conditionally on the earlier written pair theorem. It also
bounds normalized covariance error by parity-occupation and truncated fusion
time. This special consequence does not require a diffusion approximation and
does not supply practical convergence constants. Do not label this particular
qualitative joint limit as an unresolved general multi-arm problem.

This mathematical process also does not model an LLM workforce. Its value for
CCA is a concrete warning and a possible test fixture for population objectives:
correct marginal probabilities can coexist with incorrect joint success
predictions. Applying it to proof agents would require observed agent data and
a justified model of their dependence.

## Next bounded handoff

The original depth-six physical replay and covariance checks remain unchanged.
The new depth-fourteen comparison gives exact fusion probability `205/2048`
and unresolved mass `1843/2048`. Complete-state aggregation retains 15,700
states; the first-arm quotient retains 6,114. Three local timing repetitions
nevertheless find the quotient slower than all integer baselines, including
streaming traversal. The [report](QUOTIENT_BENCHMARK.md) records the separate
output contracts and memory measurements; no generic speed or memory advantage
is claimed.

The next mathematical obstruction is an effective bound for omitted joint
states, or further exact aggregation that demonstrably changes the feasible
horizon. Count construction, arithmetic and checking costs against the exact
baselines, including streaming with fused-subtree stopping. Do not extend the
present horizon or add a linear solver merely to produce more digits. Neither
the finite experiment nor the existing qualitative theorem supplies practical
long-horizon constants automatically.

AI assistance: ChatGPT performed this source sweep and formulated the scoped
numerical follow-up under Jake S. Brusca's direction. This is a research note,
not independent human review or a change in the claim catalogue.
