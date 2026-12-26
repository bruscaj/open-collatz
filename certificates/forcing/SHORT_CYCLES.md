# Exact one-lap cycle multiplicities for primitive words of lengths 2–20

**Review candidate for [Issue #14](https://github.com/bruscaj/open-collatz/issues/14).**
Source pin: [de3d64a09fa3031ec3ce967fe72804fd4cf0cea5](https://github.com/bruscaj/open-collatz/tree/de3d64a09fa3031ec3ce967fe72804fd4cf0cea5).

## Result

In the nonzero conservative admissible integer forcing model, the least
primitive period that permits eight distinct one-lap cycles is **8**.
The result holds even when all eight cycles are required to have strictly
positive physical values at every phase. The least period for six safe
one-lap cycles is 5; if all six must be strictly positive physically,
it is 8. The full table below gives the exact maxima, by period, for
all periods from 2 through 20. No cutoff on orbit height is assumed;
the completeness bound is derived below.

The public OPR-69 summary (DRAFT-69-CYCLES, DRAFT-69-PTC-07-08 in
[claims.json](../../claims.json)) reports constructions with at least eight
synchronized cycles in specified long-period families and counts for
two constructed words of periods 46 and 65. This is a different, finite
classification of *all* primitive short words, including sharp minima
and strictly positive physical cycles. It is not a reconstruction of
the unavailable OPR-69 verifier, an assertion that its longer-period
families were minimal, or a priority claim. Issue #16's finite reset
problem requires common capture instead of coexistence; the scopes differ.
No ordinary Collatz convergence result follows.

## Model and meaning of the count

Use the shortcut map T(n)=n/2 for even n, T(n)=(3n+1)/2 for odd n.
The physical update is n'=T(n)+d_i followed by phase i+1 mod p.
By the admissibility theorem and height conjugacy in
[foundations.tex](../../papers/periodic_forcing/tex/foundations.tex),
every nonzero conservative admissible word is represented uniquely by a
nonconstant binary height word h, d_i=h_(i+1)-h_i (cyclically).
The primitive periods of h and d agree. The safe domain is n>=h_i and
the normalized coordinate z=n+1-h_i is a positive integer. The height
h_i=1 applies T to z and h_i=0 applies U, where U(z)=3z/2 for even z
and U(z)=(z+1)/2 for odd z.

A **one-lap cycle** here returns to its initial augmented state after
exactly p physical ticks. Since the phase clock is primitive with
p phases, a one-lap cycle has least augmented period p. The scalar
response also has period p by the scalar-response observation in the
same source. Each such cycle has exactly one phase-zero value. Thus
distinct fixed points of the phase-zero lap map count distinct cycles,
not different rotations of one cycle. In a physical positive cycle
every one of its p scalar values is >=1. Safe cycles that include zero
are also counted in the broader column, not in the strictly positive
column.

Rotating h and d conjugates the augmented map, and preserves both
counts: shifting the start along a one-lap cycle is a bijection of cycle
sets for the two rotated clocks. Therefore we count one representative
per primitive necklace, using the strictly least rotation of the
low-bit-first mask (bit j is h_j). Constant words are excluded; the
smallest possible primitive nonzero conservative admissible period is 2.

## Exact upper bound for the phase-zero seed

For a normalized trajectory, let g_j be 1 for its growing branch and
0 for its shrinking branch; let e_j be its input parity. Either map
satisfies

    2 z_(j+1) = 3^g_j z_j + e_j,   e_j in {0,1}.

After p updates,

    2^p z_p = 3^k z_0 + B,
    k = sum_j g_j,
    B = sum_(j=0)^(p-1) 2^j 3^(sum_(l>j) g_l) e_j.

At a positive one-lap cycle (2^p-3^k)z_0=B>=0. Since p>=1,
2^p and 3^k are unequal (the former is even and the latter odd).
Thus 2^p>3^k. For each such k, the number of later growing branches is
at most min(k,p-1-j), and e_j<=1. It follows that

    z_0 <= H(p) =
      max_(0<=k<=p,3^k<2^p)
      floor[ sum_(j=0)^(p-1) 2^j 3^min(k,p-1-j) / (2^p-3^k) ].

This is valid at every choice of launch phase, for all one-lap cycles,
including arbitrarily large candidate seeds. It does not bound longer
cycles that close only after multiple laps. The independent dynamic
bound in the C++ checker maximizes the affine intercept with e_j=1
allowed at every step: start M(0,0)=0, then for valid k use

    M(j+1,k)=2^j+max(M(j,k),3 M(j,k-1)),

omitting out-of-range terms. Induction bounds all intercepts with k
growing steps. This second bound agrees with H(p) at every tested period.

## Exhaustive results

These are the numbers of **rotation classes of primitive mixed height
words**, and the maximum one-lap cycle count attained by a single word
at that period. Full count histograms and maximizing seeds are in
[short_cycles_receipt.txt](short_cycles_receipt.txt).

| p | H(p) | Primitive necklaces | Safe max | Strictly positive max |
|--:|--:|--:|--:|--:|
| 2 | 5 | 1 | 1 | 1 |
| 3 | 2 | 2 | 1 | 0 |
| 4 | 6 | 3 | 2 | 1 |
| 5 | 31 | 6 | 6 | 5 |
| 6 | 9 | 9 | 2 | 1 |
| 7 | 23 | 18 | 2 | 2 |
| 8 | 260 | 30 | 8 | 8 |
| 9 | 26 | 56 | 2 | 2 |
| 10 | 73 | 99 | 5 | 3 |
| 11 | 33 | 186 | 3 | 2 |
| 12 | 70 | 335 | 3 | 3 |
| 13 | 248 | 630 | 4 | 4 |
| 14 | 83 | 1161 | 3 | 2 |
| 15 | 188 | 2182 | 4 | 3 |
| 16 | 1145 | 4080 | 8 | 7 |
| 17 | 207 | 7710 | 4 | 3 |
| 18 | 528 | 14532 | 5 | 4 |
| 19 | 259 | 27594 | 4 | 3 |
| 20 | 523 | 52377 | 5 | 4 |

In total: 111011 primitive necklaces, representing 2094956 oriented
primitive words, 115081 (necklace, cycle) pairs in the safe domain,
50906 strictly positive pairs. These are sums over different schedules,
not orbit counts for a single schedule. For at least k=1,...,8 cycles,
the least primitive periods (safe) are (2,4,5,5,5,5,8,8), and for
strict physical positivity are (2,5,5,5,5,8,8,8). These minima need
only the complete p<=8 census; no untested larger period can invalidate
a minimality assertion at a smaller period.

### Explicit eight-cycle witness

Take h=(1,1,0,1,0,1,0,0) and d=(0,-1,1,-1,1,-1,0,1).
The three nonzero positive and three nonzero negative impulses alternate
cyclically and sum to zero, so the forcing is admissible and conservative.
The height word has none of the proper periods 1,2,4 (which are the only
proper divisors of 8), hence both words are primitive. At phase zero h_0=1,
so physical n_0=z_0. The following rows give each complete physical
cycle; applying the last impulse to the final entry returns to the first.

| n0 | phase 1 | phase 2 | phase 3 | phase 4 | phase 5 | phase 6 | phase 7 |
|--:|--:|--:|--:|--:|--:|--:|--:|
| 2 | 1 | 1 | 3 | 4 | 3 | 4 | 2 |
| 27 | 41 | 61 | 93 | 139 | 210 | 104 | 52 |
| 29 | 44 | 21 | 33 | 49 | 75 | 112 | 56 |
| 39 | 59 | 88 | 45 | 67 | 102 | 50 | 25 |
| 45 | 68 | 33 | 51 | 76 | 39 | 58 | 29 |
| 54 | 27 | 40 | 21 | 31 | 48 | 23 | 35 |
| 65 | 98 | 48 | 25 | 37 | 57 | 85 | 128 |
| 72 | 36 | 17 | 27 | 40 | 21 | 31 | 47 |

All are strictly positive. The phase-zero values differ, so determinism
and periodicity imply that the augmented cycles are disjoint (an
intersection would give the same forward cycle and phase-zero value).
The checker verifies that the eight are the complete one-lap cycle set
for this word. This does not exclude cycles of longer lap lengths.

For comparison, h=11110 (p=5), d=(0,0,0,-1,1), has phase-zero
values (1,3,6,7,9,12). Exactly the first cycle includes zero, so
there are six safe and five strictly positive cycles.

## Reproduction and cross-checks

1. C++ method A starts each positive z<=H(p) and branches on both
   normalized letters to depth p. The only early pruning uses the fact
   that every step is >=z/2: if the current value exceeds
   z_0 * 2^remaining, closing in the remaining steps is impossible.
   At depth p retain exact returns for canonical words, recording each
   seed and the physical-positivity flag (a zero occurs precisely when
   the normalized input is 1 and the input height is 0).
2. C++ method B separately computes canonical rotations in the opposite
   direction, derives the signed physical impulses, checks conservative
   admissibility, and literally iterates n for every seed up to its
   dynamic intercept bound, without pruning. All canonical fixed-seed
   lists and flags, not just the maxima or totals, must match method A.
   The count of necklaces is independently checked via
   P(p)=2^p-sum_(d|p,d<p)P(d), with p distinct rotations per
   primitive representative, i.e. number of representatives P(p)/p.
3. The Python checker uses a separate signed-physical affine formula
   with parity e and affine intercept recurrence
   B_(j+1)=3^e B_j+2^j(e+2d_j). It enumerates every parity word for
   every canonical primitive h up to period 8, solves the integer
   fixed point (2^p-3^sum e)n=B exactly, and checks safety, input
   parities, closure and positivity by literal replay. It does not
   assume the normalized height bound. All short-period maxima agree,
   as do the eight strictly positive witness seeds.

All C++ arithmetic fits 64-bit: p<=20; the largest H(p) is 1145;
each normalized or safe physical step increases the state plus 3
by at most a factor 2, so even a full 20-step trajectory is below
(1145+3)*2^20+3 < 2^31. Powers/intercept sums are bounded above
by 20*2^20*3^20 < 2^57. Python uses unbounded integers. The
search enumerates finite complete domains, not a height-limited sample.

From the repository root (C++17, Python standard library):

    g++ -std=c++17 -O3 -Wall -Wextra -Werror certificates/forcing/check_short_cycles.cpp -o /tmp/check_short_cycles
    /tmp/check_short_cycles > /tmp/short_cycles_receipt.txt
    cmp /tmp/short_cycles_receipt.txt certificates/forcing/short_cycles_receipt.txt
    python3 certificates/forcing/check_minimum_periods.py

The main output ends in

    necklaces=111011 cycle_pairs=115081 strict_pairs=50906
    first_at_least=2,4,5,5,5,5,8,8,
    first_strict_at_least=2,5,5,5,5,8,8,8,

Compiled and executed with GCC 14.2.0 and Python 3.12.16.
The checked receipt is an output summary, not a proof by itself;
the code enforces equality of every list before printing it.

## Attribution, scope and next step

Original source: Open-Collatz contributors, *Periodic forcing of the
shortcut Collatz map*, research update 29 November 2026, foundations and
research-update sections at the pinned commit above. The original
height conjugacy, parity-affine method (including the Terras and
Bernstein–Lagarias antecedents cited in the source) and OPR-69 construction
summary are credited; they are unchanged.

Submitted by soRaX-dot-curiou5; ChatGPT materially assisted mathematical
derivation, code writing, calculations and preparation of this review
candidate. No independent human verification or agreed new author
byline is claimed. This is an exact finite census backed by a written
completeness argument, not a Lean-checked result. No whole-repository
release or CI success is claimed. Only the track link and candidate
artifacts are added; no accepted claim is promoted. The next step is
review of the completeness argument and of the independent parity
enumeration, followed if warranted by a larger-period or multi-lap
search. The full question of arbitrary-word cycle multiplicity remains
open; the unbundled OPR-69 checker was not reconstructed.
