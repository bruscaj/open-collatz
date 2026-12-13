# A fifth-shrink obstruction inside the B1 residue-19 progression

## Status, scope and provenance

This is a written mathematical argument with exact independent arithmetic checks.
It concerns the repository's **fixed seven-step forcing system**, in positive
normalized coordinates, and the original B1 parameter as rank. It is not a
noncapture result or a statement about ordinary Collatz convergence. No Lean
formalization or independent human review is claimed.

The centered-coordinate identities below are inherited from
`certificates/frontier/basin_frontier/PROOF.md`, sections 3–4, at accepted main
`18740962bd1271908032a4235423c2481181e234`. PR #143 at
`569dc6a19aa805390220b23525d7336dcde2d5d8` contributes the 74-row descent bank
within the residue-19 progression. This argument isolates a structural limitation
of finite pure-dyadic banks in that same progression; it does not replace or
invalidate the contributor's verified rows. The residue-specific shadow and
three exclusions were developed and cross-checked in this AI-assisted sprint.
No global literature-priority claim has been established.
The existing all-growth and sparse-shrink arguments are antecedents. The
contribution here is the residue-19, four-shrink localization against all
phase-compatible fixed partner clocks, and its point-dependent clock bound.

## 1. Model and admissible certificate

Let `p` be a phase modulo seven, and

\[
H=(0,0,0,1,0,0,1).
\]

For a positive integer normalized height `z`, put `s=z mod 2`. A step grows if
`s=H_p`, and otherwise shrinks:

\[
 F(p,z)=\left(p+1,\frac{m z+s}{2}\right),\qquad
 m=3\text{ on growth},\quad m=1\text{ on shrinkage}.
\]

Write `B(t)=(p1,6t)`, for positive integer `t`. The first B1 step always grows,
to `(p2,9t)`.

A **pure-dyadic affine descent certificate** consists of integers

\[
 a\ge7,\quad r\equiv19\pmod {128},\quad c,d,\quad k,l\ge0
\]

and a threshold `q0`, such that for every integer `q>=q0`,

\[
 t=2^a q+r>0,\qquad 0<u=cq+d<t,
 \qquad F^k B(t)=F^l B(u).
\]

The source and partner clocks are fixed for this certificate. The source
modulus is a power of two; the partner slope and intercept are integers.
Allowing arbitrary signed intercepts and an eventual positive domain makes
the statement independent of small boundary choices.
To say a certificate applies to `t` means that `t=2^a q+r` for an integer
`q>=q0` in this certified domain. Rays with `a<7` may be intersected and
dyadically refined with `19+128Z`; requiring `a>=7` therefore loses no
finite-bank generality inside this class.

One may assume that both parity words are fixed on a certificate's domain:
for fixed clocks, finitely many binary digits determine both finite histories,
so finite dyadic subdivision of `q` makes the words constant. This subdivision
preserves the clock pair, integer-affine partner, and pure-dyadic source stride.

## 2. Results

For `t≡19 (mod128)`, define

\[
 \lambda(t)=v_2(500337t+589213)\ge7.
\]

**Fifth-shrink clock obstruction.** If a pure-dyadic affine descent certificate
applies to `t`, then its source clock satisfies

\[
 \boxed{k\ge \lambda(t)+2.}
\]

This is the clock of the **fifth actual shrink** on this source trajectory.
The assertion is about the specified whole-ray certificates. It does not
exclude isolated smaller-partner meetings using extra ternary restrictions.

**Bounded-source-clock corollary.** For every `K>=8`, every such certificate
with source clock at most `K` misses every positive integer in

\[
 t\equiv -589213\,500337^{-1}\pmod {2^{K-1}}.
\]

This progression lies in `19+128Z`, and has relative natural density
`2^(8-K)` within that progression. For `K=15`, it is

\[
 \boxed{t\equiv13331\pmod {16384},}
\]

the lift with index `(13331-19)/128=104`, absent from PR #143's 74-row bank.

**Finite-bank corollary.** No finite bank of these certificates covers every
sufficiently large positive `t≡19 (mod128)`. Finite exceptional base cases do
not fix the obstruction. In fact, any finite source-clock cap leaves the
explicit positive-density progression just given. A finite collection of
fixed-clock direct captures cannot cover a whole ray either, since a fixed
source parity word has a strictly positive affine slope while a cycle target
at a fixed phase is constant.

These conclusions do not cover source strides with ternary factors,
parameter-dependent unbounded clocks, countably infinite banks, or a different
induction order. They do not assert that any integer fails to be captured.

The ternary restriction is essential. For every integer `q>=0`, the
mixed-stride ray

\[
\begin{aligned}
 t&=384q+147,&u&=128q+49=t/3,\\
 F^7B(t)&=F^7B(u)=\bigl(p1,1458q+561\bigr)
\end{aligned}
\]

gives strict original-rank descent within `t≡19 (mod128)`, before the fifth
shrink. The source word has four growth steps and the partner has five.
The source stride `384=3*128` supplies the ternary factor that is absent
from the theorem's pure-dyadic hypotheses. The standalone checker
independently replays both affine rays, their uniform parities, positivity,
growth counts and the full phased meeting. This is a concrete escape from
the restricted certificate class, not coverage of the whole progression.

For example, the protected input `13331` has `lambda=16`, so a certificate
of this kind needs source clock at least eighteen. The existing short-partner
selector finds a valid one at clock thirty-three:

\[
\begin{aligned}
 t&=8589934592q+13331,\\
 u&=6530347008q+10127,\\
 F^{33}B(t)&=F^{12}B(u)
   =\bigl(p6,2324522934q+3609\bigr),\qquad q\ge0.
\end{aligned}
\]

The checker below independently replays this whole affine ray and verifies
`0<u<t`. This illustrates the source-clock limitation without claiming that
the displayed clocks are optimal.

## 3. The rational shadow and fifth shrink

The exact initial path for `t=128v+19` is

| Clock | Phase | Normalized height | Step just taken |
| ---: | --- | --- | --- |
| 0 | p1 | `768v+114` | — |
| 1 | p2 | `1152v+171` | grow |
| 2 | p3 | `576v+86` | shrink |
| 3 | p4 | `288v+43` | shrink |
| 4 | p5 | `144v+22` | shrink |
| 5 | p6 | `216v+33` | grow |
| 6 | p0 | `324v+50` | grow |
| 7 | p1 | `486v+75` | grow |
| 8 | p2 | `243v+38` | shrink |

Set

\[
D=2059,\quad C=(280,420,630,945,388,582,873),\quad W=Dz+C_p.
\]

Then

\[
2C_{p+1}=3C_p-DH_p,\qquad
Q_p=2C_p+D(1-2H_p),
\]

where

\[
Q=(2619,2899,3319,-169,2835,3223,-313).
\]

The centered transitions are `W'=3W/2` on growth and `W'=(W+Q_p)/2` on
shrinkage. Growth occurs exactly when `W` is even.

At clock eight,

\[
W_8=500337v+78872=\frac{500337t+589213}{128}.
\]

Thus precisely `lambda(t)-7` further growth steps occur before the fifth
shrink. The source word remains `GSSSGGGS` followed only by growth through
clock `lambda(t)+1`; the next step, at clock `lambda(t)+2`, shrinks.

The rational two-adic point

\[
t_*=-\frac{589213}{500337},\qquad
v_*=-\frac{78872}{500337},\qquad t_*=128v_*+19,
\]

belongs to `19+128 Z_2` and has `v_3(t*)=-5`. Its first eight steps have the
displayed growth word and reach `(p2,-630/D)`. Thereafter it follows the
rational all-growth phase cycle `z=-C_p/D`, with centered coordinate zero.
This rational shadow is not a positive integer counterexample.

It suffices to show that a fixed source word `GSSSGGGS` followed only by
growth cannot occur in an admissible certificate. The certificate is an
identity between affine branch polynomials, so it may be evaluated at `t*`
even if `t*` is outside its particular refined cylinder. The following
exclusions use arbitrary formal partner words; partner branch legality at
the rational evaluation point is unnecessary.

If a source clock is less than eight, append the same `8-k` steps to both
sides of its meeting identity. The source word through clock eight is fixed
on the entire residue-19 progression. The appended partner states agree
with the source states, so the same appended word is valid. Rank and affine
parameters are unchanged. We may therefore take `k>=8`.

## 4. Only three partner types can fit the slope

Let `g_s,g_u` be total growth counts on the fixed source and partner words.
Equality of the affine slopes gives

\[
 \frac{c}{2^a}=2^{l-k}3^{g_s-g_u}.
\]

The slope `c` is positive because the source endpoint slope is positive.
Since `c` is an integer and `2^a` contains no factor three,

\[
e=g_s-g_u\ge0.
\]

Eventual strict descent implies `c<=2^a`, hence `l<=k`. Equal phases imply
`k-l=7d` for an integer `d>=0`. The source word has exactly four shrinks,
so `g_s=k-4`. The partner shrink count is

\[
r_u=l-g_u=4+e-7d\ge0,
\]

and the nonexpanding-slope condition is `3^e<=2^(7d)`.

For `d>=2`, these inequalities require
`3^(7d-4)<=2^(7d)`. This is false: at `d=2`, `3^10>2^14`, and each further
increment multiplies the left/right ratio by `3^7/2^7>1`.

There are therefore only three possibilities:

| Lag | Growth difference | Partner shrink count | Parameter slope |
| --- | --- | --- | --- |
| `d=0` | `e=0` | 4 | 1 |
| `d=1` | `e=3` | 0 | `27/128` |
| `d=1` | `e=4` | 1 | `81/128` |

For the one-lap cases, `3^4<=128<3^5` supplies the upper bound `e<=4`.
All possibilities are excluded next.

## 5. One-lap all-growth partner is impossible

At the rational evaluation point the source endpoint has centered coordinate
zero. An all-growth partner can end there only if it starts at centered
coordinate zero. Thus its B1 parameter must be

\[
u_*=-70/D,\qquad v_3(u_*)=0.
\]

But the affine relation has the form

\[
u_*=(27/128)t_*+b,\qquad b\in\mathbb Z[1/2].
\]

The first summand has ternary valuation `-2`; the second has valuation at
least zero. Therefore `v_3(u*)=-2`, a contradiction.

## 6. One-lap, one-shrink partner is impossible

Let its unique shrink be at tick `j`, counted from zero at launch. The
mandatory first B1 growth gives `j>=1`. Centered affine composition with
zero final coordinate gives

\[
 6Du_*+420=-(2/3)^jQ_{1+j\bmod7},
 \qquad
 u_*=\frac{-420-(2/3)^jQ_{1+j\bmod7}}{6D}.
\]

On the other hand `u*=(81/128)t*+b`, with `b` dyadic, requires `v_3(u*)=-1`.
Since `v_3(420)=v_3(6D)=1`, the displayed fraction has valuation `-1` exactly
when

\[
j=v_3(Q_{1+j\bmod7}).
\]

All offset valuations are at most four. For `j=1,2,3,4`, the relevant
valuations are respectively `0,0,4,0`, and none equals `j`. For `j>=5`,
equality is impossible by the ceiling four. This excludes the second
one-lap possibility.

## 7. Synchronous, same-growth translation is impossible

Here `c=2^a`, so strict descent means `u=t-m` for an integer `m>=1`.
Both words have four shrinks after their compulsory initial growth.

Start after that first tick, at phase two with centered coordinate
`W_0=9Dt+C_2`. Let `a_i` be the number of growth steps preceding the
`i`-th shrink after this first tick, for `i=0,1,2,3`. Then
`0<=a_0<=a_1<=a_2<=a_3`, and the accumulated normalized shrink offset is

\[
 S=\sum_{i=0}^3 2^iQ_{2+a_i+i\bmod7}(2/3)^{a_i}.
\]

The final centered coordinate is a nonzero homogeneous factor times
`W_0+S`. Since the source endpoint at `t*` is zero, its offset is

\[
S_*=-9Dt_*-C_2=\frac{572203}{27}.
\]

For a translated partner `u*=t*-m`, zero final coordinate requires

\[
S=S_*+9Dm\ge\frac{1072540}{27}.
\]

Use `Q_p<=3319`. If `a_0>=1`, every summand has its `(2/3)^a` factor at
most `2/3`, giving `S<=33190`, below the required minimum. Hence `a_0=0`.
If the next `a_i` is positive, all later ones are also positive. This
successively gives the following upper bounds, each below `1072540/27`:

| Forced preceding zero values | Proposed first positive index | Upper bound for S |
| --- | --- | --- |
| none | 0 | `33190` |
| `a_0=0` | 1 | `3319+(2+4+8)*3319*(2/3)=102889/3` |
| `a_0=a_1=0` | 2 | `3319-338+(4+8)*3319*(2/3)=29533` |
| `a_0=a_1=a_2=0` | 3 | `3319-338+11340+8*3319*(2/3)=96067/3` |

Therefore every `a_i` is zero. But that word has

\[
S=3319-338+11340+25784=40105,
\]

an integer. The required `572203/27+18531m` is nonintegral for every integer
`m`, since `572203` is not divisible by three. This is the final
contradiction.

## 8. Consequences and useful next work

Every partner type allowed by the dyadic slope arithmetic has been excluded.
The source must therefore take its fifth shrink before an admissible
certificate can finish. The valuation formula in section 3 gives the exact
lower bound `k>=lambda(t)+2`.

If `K>=8` and `t` belongs to the stated progression modulo `2^(K-1)`, then
`lambda(t)>=K-1`; no source clock at most `K` can suffice. This directly
proves the finite-bank corollary, without drawing a conclusion about
noncapture from a failed finite search.

An equivalent topological explanation is that a finite collection of dyadic
cylinders covering all sufficiently large ordinary integers in the class
would cover the whole compact class `19+128 Z_2`; the shadow `t*` is outside
every admissible certificate cylinder. The explicit protected progression
provides the stronger quantitative statement.

This identifies a concrete next boundary. Refining a pure-dyadic fixed-clock
table indefinitely cannot finish this class with a finite bank. One must
analyze the trajectory after the first additional shrink with unbounded
valuation-dependent clocks, allow source strides containing ternary factors
(which invalidates `e>=0`), or change the certificate/rank language. No claim
that any of these alternatives succeeds is made here.

For the first alternative, there is an exact normal form. Write

\[
 n=\lambda(t)-7,\qquad
 w=\frac{500337t+589213}{2^{\lambda(t)}}\quad\text{(positive and odd)},
 \qquad p\equiv\lambda(t)-5\pmod7.
\]

Then at the fifth-shrink clock `lambda(t)+2`, the full state is

\[
 \boxed{\left(p+1,\frac{3^n w-C_p+D(1-H_p)}{2D}\right),}
 \qquad W=\frac{3^n w+Q_p}{2}.
\]

Indeed, `W_8=2^n w`; the next `n` growth steps produce `3^n w` at phase
`p`, and the following shrink gives the formula. The odd part satisfies
`2^lambda w≡589213 (mod500337)`. This presents the next obligation as seven
valuation-phase families with unbounded `n`. It is an exact state formula,
not a descent assertion.

## 9. Executable evidence

Run `python3 check_dyadic_shadow.py`. It imports no project dynamics or
selector. It checks the rational shadow, centered identities, valuation
exclusions, all synchronous bounds and protected progressions using exact
integer/Fraction arithmetic. It also checks the fifth-shrink clock and
normal form on inputs having each exact valuation from seven through forty.
Both displayed constructive scope-control rays are replayed as whole affine
rays, including even slopes at every tick and strict original-rank descent.
A separate exhaustive partner-word audit
examines **131,974** words at protected source clocks eight through seventeen,
finding no descending affine partner. This finite audit is a consistency
check, not the arbitrary-clock proof above.

The script writes `dyadic-shadow-verification.json`, including source pins,
the checker hash, exact constants, finite coverage and explicit limits.
