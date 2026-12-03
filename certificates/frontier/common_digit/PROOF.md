# Common-digit dynamics of several affine arms

## Scope and provenance

This note reconstructs the common-parameter calculation summarized as **NPR-01**
in the [public perturbation register](../../../tex/perturbation_basin_register.tex).
It supplies the explicit three-arm derivation requested by
[issue #17](https://github.com/bruscaj/open-collatz/issues/17), using the public
[pair recurrence](../paired_recurrence/PROOF.md#1-exact-normalized-pair-chain).
The source baseline is Open Collatz commit
`0780cf9a9cd01d9fe9e4f4f36a460a2a1ad93df7`.

The historical register already states the two-child and rank-one covariance
results. Its archived checker is not reproduced here. The present derivation
and finite checker are a public reconstruction, with different stated finite
coverage, not a claim of a new discovery. The accumulated covariance and spread
identities below are elementary martingale consequences of the one-step law;
no literature-priority claim is made for them either.

Evidence consists of a written calculation and exact finite checks. There is
no new Lean theorem, independent human review, global capture result, joint
limit law, or numerical-method performance claim.

## 1. Model, arms and positive domain

Fix a periodic binary schedule `H=(H_0,...,H_(l-1))`. At phase `p`, the signed
physical height `n` evolves by the shortcut Collatz rule followed by the impulse
`H_(p+1)-H_p`; phases are read modulo `l`. Normalize by

\[
z=n+1-H_p.
\]

For a positive normalized height, its parity `r=z mod 2` selects

\[
G_p(z)=\frac{m_p(r)z+r}{2},\qquad
m_p(r)=\begin{cases}3&r=H_p,\\1&r\ne H_p.\end{cases}
\]

One update is one physical tick. All arms below use the **same phase, schedule,
input parameter and clock**. No arm is independently resampled or reoriented.
For any finite number `d>=1` of arms, let

\[
z_i(u)=a_i u+b_i,\qquad a_i\in\mathbb Z_{>0}\text{ odd},\quad b_i\in\mathbb Z.
\]

The slopes need not be powers of three. Set

\[
U=\max\left(0,\max_i\left\lceil\frac{1-b_i}{a_i}\right\rceil\right).
\]

For every integer `u>=U`, all normalized arms are positive, so all physical
heights satisfy `n_i>=H_p`. Negative intercepts are permitted. The update
preserves this safety condition: a positive even `z` is at least two and a
positive odd `z` is at least one, so `(m_p(r)z+r)/2>=1` in either case.

## 2. The two vector children

Write the one common input parameter as

\[
u=2v+e,\qquad e\in\{0,1\}.
\]

For the `e` child take
`v>=max(0,ceil((U-e)/2))`. This is the precise positive-domain cutoff; it removes
only finitely many members of the residue class. Since every `a_i` is odd,

\[
r_i(e)=(e+b_i)\bmod 2,\qquad m_i(e)=m_p(r_i(e)).
\]

Substitution into the normalized rule gives, simultaneously for every arm,

\[
\boxed{z_i'(v)=a_i'(e)v+b_i'(e),\quad
a_i'(e)=m_i(e)a_i,\quad
b_i'(e)=\frac{m_i(e)(a_i e+b_i)+r_i(e)}2.}
\]

The numerator defining `b_i'` is even: `m_i` is odd and
`a_i e+b_i` has parity `r_i`. Every child slope is again positive and odd.
The next phase is `p+1 mod l`. This proves closure of the affine family and
allows the same calculation to be iterated.

There are **two vector children**, indexed by one shared `e`; there are not
`2^d` independently chosen parity children. After `k` steps, the chosen source
digits `e_0,...,e_(k-1)` identify exactly the cylinder

\[
u\equiv\sum_{t=0}^{k-1}2^t e_t\pmod{2^k}.
\]

Induction proves this by replacing the common free parameter by `2v+e` at each
step. Each residue occurs once, and the remaining free parameter still has odd
coefficient in every arm. All finite descendants therefore retain an exact
whole-ray interpretation after their positive cutoff.

## 3. The sampling measure and joint one-step law

Use the uniform measure on binary source cylinders, equivalently Haar measure
on the source's 2-adic digit space. Conditional on any fixed finite common
history, the next source digit `e` is fair. This describes frequencies of
symbolic residues. It does not impose a random parity sequence on a particular
positive integer, and the order condition `u>=U` is not a condition on 2-adic
numbers.

Each finite source cylinder has its stated natural density among integers
`u>=U`. A uniform finite interval with an incomplete last cylinder can have
boundary error; exact fairness is claimed for the cylinder measure, not for
every arbitrarily truncated finite interval.

Let `I_i` indicate whether arm `i` uses multiplier three at this tick, and set

\[
R=(-1)^e,\qquad \sigma_i=(-1)^{b_i+H_p}.
\]

Then

\[
I_i=\frac{1+\sigma_iR}{2},\qquad
\mathbb E[I_i\mid\text{history}]=\frac12,
\]

and

\[
\boxed{\operatorname{Cov}(I\mid\text{history})
=\frac14\sigma\sigma^{\mathsf T}.}
\]

Indeed, subtracting `1/2` leaves `sigma_i R/2`, and `R^2=1`. The covariance has
rank one, with its single nonzero eigenvalue `d/4`. Equal intercept parities
give identical growth indicators; opposite intercept parities give complementary
indicators. For `d>=2` the arm indicators are therefore not independent. These
statements are conditional on the current common history; the sign vector can
change at the next tick.

## 4. A three-arm example with impossible product outcomes

Use `H=(0,0,0,1,0,0,1)` (the seven-step schedule), phase zero, and

\[
(z_1,z_2,z_3)=(u,u+1,u+2),\qquad u\ge1.
\]

| Shared source digit | Domain | Three children at phase one | Growth indicators |
| --- | --- | --- | --- |
| `e=0` | `v>=1` | `(3v, v+1, 3v+3)` | `(1,0,1)` |
| `e=1` | `v>=0` | `(v+1, 3v+3, v+2)` | `(0,1,0)` |

Both rows have cylinder probability `1/2`. Each arm grows with probability
`1/2`, but simultaneous growth of all three has probability zero. A product of
the three marginal Bernoulli laws would incorrectly assign it probability
`1/8`. Here

\[
\operatorname{Cov}(I)=\frac14
\begin{pmatrix}1&-1&1\\-1&1&-1\\1&-1&1\end{pmatrix}.
\]

This is a precise obstruction to replacing a common-cylinder population by
independently sampled arms. It says nothing by itself about which arms will
eventually coalesce.

## 5. What accumulates over several ticks

Let `F_t` be the first `t` common source digits and let `g_i(k)` count growing
updates of arm `i` in the first `k` ticks. The current intercepts, phase and signs
`sigma_(i,t)` are `F_t`-measurable. Therefore

\[
M_i(k)=g_i(k)-\frac k2
=\sum_{t<k}\frac{\sigma_{i,t}R_t}{2}
\]

is a martingale. Its bounded increments justify the finite-time calculations
without a stopping-time or asymptotic integrability assumption. Cross-time
products have mean zero by conditioning on the later history, giving

\[
\boxed{\operatorname{Cov}(g_i(k),g_j(k))
=\frac14\mathbb E\sum_{t<k}\sigma_{i,t}\sigma_{j,t}.}
\]

In particular, each variance is `k/4`. The accumulated covariance need not have
rank one: it is the expected sum of varying rank-one matrices. For example,
the triple above after two ticks has growth-count vectors
`(2,0,1), (1,1,2), (0,1,1), (1,2,0)` on its four source residues. Its covariance
is

\[
\begin{pmatrix}1/2&-1/4&0\\-1/4&1/2&-1/4\\0&-1/4&1/2\end{pmatrix},
\]

whose determinant is `1/16`. Thus it already has full rank three after two
ticks, despite rank-one conditional covariance at every tick.

There is a useful exact spread identity. Let `N_ij(k)` count ticks before `k`
when the two **current** intercepts have different parity. With
`D_ij(k)=g_i(k)-g_j(k)`,

\[
\boxed{\mathbb E[D_{ij}(k)^2]=\mathbb E[N_{ij}(k)].}
\]

At an equal-parity tick the difference increment is zero. At a different-parity
tick it is a fair `+1` or `-1`, conditionally on the full past. Its conditional
variance is thus the active-parity indicator; summing the martingale variances
proves the formula. The random activity times are coupled to the arm dynamics;
no independence between activity and earlier increments has been assumed.

To obtain sharper growth-spread bounds or a joint scaling limit, one must now
control these occupation counts or the time-average sign matrix. The one-step
rank calculation alone supplies neither a nondegenerate diffusion limit nor
a useful numerical approximation error estimate. Issue #17 remains open.

## 6. Reproduction and finite coverage

From the repository root:

```sh
python3 certificates/frontier/common_digit/verify.py --check certificates/frontier/common_digit/verification.json
python3 -O certificates/frontier/common_digit/verify.py --check certificates/frontier/common_digit/verification.json
```

The existing full/all verification command includes both replays and receipt
comparisons. Quick mode retains its existing scope.

The checker uses only Python's standard-library integers and `Fraction`.
Explicit `ValueError` checks remain active under optimized Python. It does not
import the pair recurrence or call the normalized child formula from its
physical replay. The replay converts each whole input ray to signed physical
coordinates, applies the parity-selected shortcut and phase impulse directly,
then converts back. It checks constant parity, safety, phase, all affine
coefficients and growth counts; the comparison is for every nonnegative ray
parameter, not merely two sampled heights.

The deterministic [receipt](verification.json) records:

- All triples of slopes in `{1,3,5}` and intercepts in `{-2,-1,0,1,2}`, at every
  phase of schedules `(0,0,0,1,0,0,1)`, `(0,1,1)` and `(1,)`: **37,125 states,
  74,250 vector children, 222,750 whole affine arm replays and 334,125 covariance
  entries**. Of those states, 29,106 have a negative intercept.
- Every source cylinder through depth six for three stated initial families,
  at all those phases: **4,158 vector cylinders, 12,474 whole affine arm
  replays, 198 residue-partition checks, 1,782 accumulated covariance entries
  and 594 spread identities**.
- Rejection of a corrupted child intercept by the independent physical replay,
  rejection of an even input slope, and rejection of the independent-arm
  product support in the displayed three-arm example.

These finite checks diagnose the implementation and examples. The formulas for
arbitrary odd slopes, integer intercepts and finite horizon follow from the
written arguments above, not from extrapolating the receipt. The historical
NPR-01 counts in the register remain unchanged.

See the [handoff](HANDOFF.md) for status, credit and the next unresolved task.
