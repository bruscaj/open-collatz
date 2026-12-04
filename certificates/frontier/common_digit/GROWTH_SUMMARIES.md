# Growth summaries retained by the first-arm quotient

## Result, source and evidence

For the fixed normalized triple `(u,u+1,u+2)`, `u>=1`, phase zero and
`H=(0,0,0,1,0,0,1)`, the first-arm quotient retains enough information to recover
the entire growth-count covariance matrix and the exact total-variation
distance to the diagonal binomial law. It does not need an absolute
growth-count mark for these two summaries. This corrects an overly broad
observable limitation in the earlier [quotient benchmark](QUOTIENT_BENCHMARK.md).
It does not assert recovery of the full joint growth-count law from an
unmarked quotient state.

The finite formulas below follow from the public
[common-digit calculation](PROOF.md) and quotient coordinate change. The
eventual-fusion, tail and limit conclusions additionally use the existing
written [pair theorem](../paired_recurrence/PROOF.md), especially equation (10)
and persistence after symbolic merger. That argument has not been newly
formalized or independently audited here. These are elementary consequences
of the stated inputs, with no literature-priority claim.

The bounded checker compares separately calculated observables using the
existing complete integer and quotient transitions from public source
`30a925319f00395d84beb71c27bbcc62d0c3fb81`. It checks every horizon from zero
through fourteen physical ticks. This is an observable comparison using reused
dynamics, not another independent implementation of those dynamics. It does
not rerun or extend the earlier independent physical replay.

At fourteen ticks the total-variation distance is **`6915/8192`**, approximately
`0.844`. Thus the diagonal-binomial approximation is still very inaccurate at
this horizon, despite the eventual synchronization consequence. This is a
negative quantitative finding about that approximation; it supplies no speed
or memory advantage for any numerical method.

## 1. Fixed model and binomial marginals

Use the normalized branch rule, common phase and clock from [PROOF.md](PROOF.md).
The probability space is the uniform binary source-cylinder measure. A finite
cylinder represents a whole positive affine ray after its stated cutoff; this
is not a random model for the trajectory of a fixed positive integer.

Let `g_i(n)` count multiplier-three branches used by arm `i` during the first
`n` physical ticks, and let `I_i(t)` be its next growth indicator. Conditional
on the common source history through time `t`, the next bit is fair and the
current intercept parity is fixed. Therefore

\[
\Pr(I_i(t)=0\mid\mathcal F_t)
=\Pr(I_i(t)=1\mid\mathcal F_t)=\frac12.
\]

Iterated conditioning shows that, for each fixed arm, every length-`n` sequence
of its growth indicators has probability `2^-n`. Its indicators are thus iid
Bernoulli with parameter `1/2`, although different arms are dependent. In
particular,

\[
g_i(n)\sim\operatorname{Binomial}(n,1/2),\qquad
\mathbb E g_i(n)=n/2,\qquad
\operatorname{Var}(g_i(n))=n/4.
\tag{1}
\]

All initial slopes are one. Subdividing a source cylinder multiplies arm `i`'s
free coefficient by three precisely on a growing tick, so its complete-state
slope is `a_i(n)=3^{g_i(n)}`. The quotient therefore retains

\[
\alpha_i(n)=\frac{a_i(n)}{a_1(n)}
=3^{g_i(n)-g_1(n)},\qquad
d_i(n):=\log_3\alpha_i(n)=g_i(n)-g_1(n).
\tag{2}
\]

Here the logarithm denotes an exact integer exponent of a rational power of
three, not a floating computation. The checker obtains it by repeated exact
division. The restriction to the named initial slopes matters; no unadjusted
formula for arbitrary odd initial slopes is being asserted.

## 2. Covariance from relative counts

For every pair, equal means and (1) give

\[
\boxed{\operatorname{Cov}(g_i(n),g_j(n))
=\frac n4-\frac12\mathbb E[(g_i(n)-g_j(n))^2]
=\frac n4-\frac12\mathbb E[(d_i(n)-d_j(n))^2].}
\tag{3}
\]

This includes the diagonal, where the difference is zero. Thus the quotient
distribution at a known horizon, together with the proved marginal law,
determines every covariance entry. Missing the common absolute count does not
prevent this recovery.

There is also a history-based calculation without absolute marks. Let
`N_ij(n)` count times `t<n` when the two current complete-state intercepts have
different parity. The existing common-digit martingale calculation proves

\[
\mathbb E[(g_i(n)-g_j(n))^2]=\mathbb E N_{ij}(n).
\tag{4}
\]

The quotient knows this parity disagreement: since every `alpha_i` has odd
numerator and denominator, `beta_i mod 2 = b_i-b_1 mod 2` in the
odd-denominator rational ring. Therefore the current disagreement indicator is
`beta_i mod 2 != beta_j mod 2`. Propagating the quotient and summing those
expected indicators reproduces (4). The checker compares both calculations
with covariance computed directly from marked complete-state growth counts.

## 3. Exact distance to the diagonal binomial law

Write `G_n=(g_1(n),g_2(n),g_3(n))`. Let `mu_n` be its law and `nu_n` be the
law of `(B_n,B_n,B_n)`, where `B_n` has the binomial distribution in (1).
Use the convention

\[
d_{\rm TV}(\mu,\nu)=\sup_A|\mu(A)-\nu(A)|
=\frac12\sum_x|\mu(x)-\nu(x)|.
\]

Couple the diagonal variable as `(g_1(n),g_1(n),g_1(n))` on the existing source
space. The coupling inequality gives an upper bound equal to the probability
that `G_n` is off the diagonal. That same event has probability zero under
`nu_n`, supplying the matching lower bound. Equivalently, for every `k`,
`mu_n(k,k,k) <= P(g_1(n)=k) = nu_n(k,k,k)`, so there is no cancellation among
the differences on the diagonal. Hence

\[
\boxed{d_{\rm TV}(\mu_n,\nu_n)
=\Pr(\text{not all }g_i(n)\text{ are equal})
=\Pr(\exists i:\ d_i(n)\ne0)
=\Pr(\exists i:\ \alpha_i(n)\ne1).}
\tag{5}
\]

This is an exact quotient observable, not merely a bound obtained from fusion.
An L1 distance without the factor `1/2` would be twice this value.

**Equal counts are not a persistent event.** At time zero all three counts are
zero, but the arms are not fused. After one tick the two possible growth
vectors are `(1,0,1)` and `(0,1,0)`, so neither has equal counts. Equal slopes
with different offsets can separate in their later counts. Therefore
`alpha_i=1` for all arms is not a valid condition for pruning a source subtree.
The existing streaming rule stops only at full symbolic fusion, where both
`alpha_i=1` and `beta_i=0` for every arm.

## 4. Consequences conditional on the written pair theorem

Let `tau` be the first time all three affine arms coincide. The first/second
and first/third pair roots have exponent zero and offsets one and two. The
written pair result applies to these roots and to H7. Both merger events use
the same source measure, and equality persists under the common update.
Consequently `tau` is the maximum of those two pair merger times. Independence
is not needed. The existing result and a union bound give

\[
q_t:=\Pr(\tau>t)
\le\min\left(1,
C\frac{[\log(t+2)]^{3/2}}{(t+1)^{1/4}}\right)
\tag{6}
\]

for a finite constant `C` for this fixed triple. In particular `tau` is finite
almost surely. The inherited constant is not calibrated here.

On `tau<=n`, equal symbolic slopes imply equal growth counts because all
initial slopes were one. Combining (5) and (6) yields

\[
d_{\rm TV}(\mu_n,\nu_n)\le q_n.
\tag{7}
\]

For covariance, put

\[
R_n=\mathbb E\min(n,\tau)=\sum_{t=0}^{n-1}q_t,
\qquad
\Sigma_n=\operatorname{Cov}\!\left(
\frac{G_n-(n/2)\mathbf1}{\sqrt n}\right),\quad n\ge1.
\]

After fusion there are no intercept-parity disagreements, so
`0 <= N_ij(n) <= min(n,tau)`. Equations (3) and (4) give the exact identity and
entrywise bound

\[
\boxed{0\le \frac14-(\Sigma_n)_{ij}
=\frac{\mathbb E N_{ij}(n)}{2n}
\le\frac{R_n}{2n}.}
\tag{8}
\]

The diagonal error is exactly zero. This is an entrywise comparison, not a
positive-semidefinite ordering of covariance matrices. For example, the
induced Euclidean matrix norm also obeys
`||Sigma_n - (1/4) 11^T||_2 <= R_n/n`, by the two off-diagonal entries in each
row and symmetry.

Using (6) and
`sum_{k=1}^n k^(-1/4) <= (4 n^(3/4)-1)/3` gives

\[
\frac{R_n}{2n}
\le\min\left(\frac12,
\frac{C[\log(n+1)]^{3/2}(4n^{3/4}-1)}{6n}\right)
\le\min\left(\frac12,
\frac{2C}{3}\frac{[\log(n+1)]^{3/2}}{n^{1/4}}\right).
\tag{9}
\]

Thus `Sigma_n -> (1/4) 11^T` at the inherited coarse order. This does not
conflict with a full-rank covariance matrix at a finite horizon. No finite
mean for the untruncated `tau` follows from the supplied tail bound, and none
is used: all occupation sums above are finite.

Finally, (1) and the ordinary Bernoulli central limit theorem give
`(g_1(n)-n/2)/sqrt(n) => Z`, where `Z` is normal with variance `1/4`. The
coupling in (7), or eventual equality after the finite `tau`, then proves

\[
\frac{G_n-(n/2)\mathbf1}{\sqrt n}
\ \Longrightarrow\ (Z,Z,Z),\qquad Z\sim N(0,1/4).
\tag{10}
\]

This is weak convergence to a diagonal Gaussian. It is not total-variation
convergence to that continuous law: every finite-`n` growth law is discrete,
so its total-variation distance to the Gaussian is one. The total-variation
statement (7) concerns the finite diagonal **binomial** law.

Equations (6)--(10) are conditional consequences of the existing written pair
argument, not a new proof audit, Lean result or practical convergence rate.
Effective constants and a useful finite-horizon approximation remain the
quantitative questions.

## 5. Exact finite comparison and reproduction

[growth_summary_check.py](growth_summary_check.py) reuses the existing integer
transition while separately tracking the three integer growth counters. It
constructs their entire joint law, checks all three marginals against exact
binomial coefficients, and calculates covariance and TV directly from that
law. Separately, it propagates the quotient and recovers those summaries using
(2), (3) and (5). It also checks the parity-occupation identity and the finite
`R_n/(2n)` bound. All probability masses are integers over `2^n`; all moments
are exact fractions. No floating logarithm, sampled path or asymptotic fit is
used.

The [deterministic receipt](growth_summary_verification.json) contains fifteen
horizons, **45 binomial-marginal checks**, **135 covariance entries**, **135
occupation entries** and **15 exact TV comparisons**. The reused propagation
performs 31,680 marked-complete and 15,450 quotient child transitions. These
counts describe verification work, not performance measurements. The receipt
includes each full growth law's digest, state counts, exact moments and the
hash of the reused transition module.

At depth fourteen it records:

| Observable | Exact value |
| --- | ---: |
| Joint growth-count support size | `864` |
| TV distance to diagonal binomial law | `6915/8192` |
| Symbolic-fusion probability | `205/2048` |
| Equal counts but not symbolically fused | `457/8192` |
| `E[min(tau,14)]` | `6843/512` |

The direct and quotient-derived covariance matrices are both

\[
\begin{pmatrix}
7/2&4163/16384&929/4096\\
4163/16384&7/2&4163/16384\\
929/4096&4163/16384&7/2
\end{pmatrix}.
\]

The initial equal-count/nonfusion state and its two unequal-count children are
checked explicitly. Four rejection controls address a non-power-three slope,
pruning solely on equal counts, omission of the covariance factor `1/2`, and
confusion of L1 with total variation. Explicit exceptions remain active under
optimized Python.

From the repository root:

```sh
python3 certificates/frontier/common_digit/growth_summary_check.py --check certificates/frontier/common_digit/growth_summary_verification.json
python3 -O certificates/frontier/common_digit/growth_summary_check.py --check certificates/frontier/common_digit/growth_summary_verification.json
```

Both commands passed locally with the same complete receipt. No timing,
horizon extension, Lean build, new independent dynamics replay or independent
human review is claimed. The actual integrated candidate's hosted verification
is a separate gate.

This follow-up belongs to [issue #17](https://github.com/bruscaj/open-collatz/issues/17)
and the existing common-digit contribution. It does not close that broader
issue or alter historical NPR-01 attribution. ChatGPT derived the elementary
corollaries, implemented the observable comparison and wrote this note under
Jake S. Brusca's direction. Original source attribution remains in the linked
pair and common-digit proofs.
