# Sparse omissions in the first-level mixing distance

**Status:** Written elementary proof, with exact finite regression checks.
Related to [issue #102](https://github.com/bruscaj/open-collatz/issues/102)
and [the existing investigation](classical-first-level-mixing.md).
AI-assisted derivation, writing and validation; no independent human review,
Lean formalization, or novelty/priority claim.

## Statement

Use the fixed-cardinality parity-subset law of Petojević and Tamura,
[Coalescence of orbits, natural density of invariant sets and primes for
Collatz-type maps](https://arxiv.org/html/2611.39424v1), version 1,
Section 9 (9.8–9.9), Appendix A.1 and Problem 14.1. This follows the
conventions and exact-count evidence of #103/#112, as recorded in the
existing investigation at base `de3d64a09fa3031ec3ce967fe72804fd4cf0cea5`.
It concerns the ordinary shortcut clock, not an odd-only
geometric-valuation distribution.

Let n >= 1, 0 <= q <= n, S a uniform q-subset of {1,...,n},
and m_0 > ... > m_(q-1) its entries. Put
X(S) = sum_j 3^j * 2^m_j. Write M = 3^q, C = binom(n,q).
The conditional mixing distance t(n,q) is the total variation
distance of X(S) mod 3M from its translate by M. As in Appendix A.1,
for parent c mod M let N(c,d) count the words in its three top digits,
and write A(n,q) = C*t(n,q) = sum_c (max_d N(c,d) - min_d N(c,d)).

Set k = n-q, the number of omitted positions, and
G = binom(q+1,k), with the convention that this is zero if k > q+1.

**Proposition 1.** For all n >= 1 and 0 <= k <= n,

```
A(n,n-k) >= max(0, G - floor((C-G)/2)),
t(n,n-k) >= max(0, 1 - 3*k*(k-1)/(2*n)).
```

In particular t(n,n-k(n)) tends to 1 if k(n) = o(sqrt(n)).
This quantifies a nonmixing conditional tail, not the central binomial
window.

**Proposition 2.** For k <= 3, every occupied residue mod 3M contains
exactly one word (i.e. the histogram is 0/1).
The occupied parent triples contain one, two, or three words. The
numbers P and U of double and triple parents are as follows.

| k | q | P | U |
|---:|---:|---:|---:|
| 0 or 1 | all | 0 | 0 |
| 2 | all | q | 0 |
| 3 | 0 | 0 | 0 |
| 3 | >= 1 | binom(q,2)+2 | q-1 |

The number of single parents is C-2P-3U and A=C-P-3U. Thus
A(n,n)=1, A(n,n-1)=n, A(n,n-2)=binom(n,2)-(n-2) for n>=2, and
A(n,n-3)=binom(n,3)-binom(n-3,2)-3(n-3)+1 for n>=4
(the case n=3 is A(3,0)=1).

## Complement coordinates and the lower bound

Let r_1<...<r_k be the omitted positions, and put e_i=q+i-r_i.
This is the number of included positions strictly above r_i. The
bijection between omitted sets and weakly decreasing exponent
lists q>=e_1>=...>=e_k>=0 follows from r_i=q+i-e_i.

For m in {1,...,n+1}, let B_m=2^m * 3^(number of included positions >=m).
If m is included and j is the number above it, B_m-B_(m+1)=2^m*3^j.
If m is omitted, B_m-B_(m+1)=-2^m*3^j. Telescoping gives

```
X(S) = 2*3^q - 2^(n+1) + sum_i 2^r_i*3^e_i
     = 2*3^q - 2^(n+1) + 2^q*F_k(e),
F_k(e) = sum_(i=1)^k 2^i*w^e_i,  w = 3/2.
```

All rational expressions here have denominators that are powers of two,
so they may be reduced modulo any power of three. Translation and
multiplication by the unit 2^q permute parent triples and their top
digits, preserving all parent occupancy multiplicities and A.

An omitted set has no adjacent positions exactly when its exponent list
is strictly decreasing. Two distinct strictly decreasing lists give
distinct residues F_k modulo 3^q: compare the lists from the smallest
exponent upward, removing their common suffix (the coefficients 2^i
are the same for that suffix). The first differing smallest remaining
exponents have unequal values, the smaller is <q, and its term is the
unique term of that 3-adic valuation in the difference. Its coefficient
is a unit, so the difference cannot vanish modulo 3^q. The empty list
is harmless.

There are exactly G strict lists (choose k exponents from 0,...,q),
each initially occupying a separate parent with one word. Adding the
remaining B=C-G words can make at most floor(B/2) of these parents
uniform: each initially has one word, and a uniform triple containing it
must contain at least three words, requiring two further words. Every
nonuniform parent contributes at least one to A. This proves the first
bound. For n>=2 and a uniform k-subset of omitted positions, the
probability of any adjacent pair is at most
(n-1)*k*(k-1)/(n*(n-1)) by the union bound (the cases k=0,1
have probability zero). Thus B/C<=k*(k-1)/n. The first inequality
implies A/C>=1-3B/(2C), and gives the second inequality, also valid for
n=1 directly.

## Exact collision classification for at most three omissions

Write F_k^q for the multiset of values F_k(e) as the exponent lists
range over 0,...,q. Work modulo 3^(q+1), with parent congruence
modulo 3^q. For q>=1, split lists according to l, the number of trailing
zero exponents (0<=l<=k). The contribution of this group is

```
B_(k,l) + w*F_(k-l)^(q-1),
B_(k,l) = sum_(i=k-l+1)^k 2^i,
```

where F_0 is the single value 0. For l=k this is just the constant.
Multiplication by w=3/2 embeds the smaller modulus into the larger
one, and the analogous embedding on parents preserves the triple
occupancies and distinguishes the three digits. The group lies in the
single residue B_(k,l) modulo 3.

**k=0,1.** The case k=0 is immediate. For k=1 the valuations of
2*w^e are e=0,...,q, so all q+1 parents are distinct.

**k=2.** Put Q=q-1. The l=0,1,2 groups are respectively
w*F_2^Q, 4+w*F_1^Q, and 6. The middle group is alone in residue
1 modulo 3, and the two others are in residue 0. The constant 6 joins
the parent of precisely the entries of F_2^Q congruent to 4 modulo
3^Q, after dividing by w. For Q>=1, such a value
2*w^a+4*w^b (Q>=a>=b>=0) must have b=0 (otherwise it is divisible
by 3), and then a=Q. It is a singleton parent, and its difference from 4
is 2*w^Q, nonzero modulo 3^(Q+1). Thus the join creates a double
parent with distinct digits. At q=1 the three residues mod 9 are
6,7,0; the first and last form a double parent. Starting at q=0
with one word, this gives exactly q double parents and no triples.

**k=3.** For q=1 and q=2 the following table gives the parent
occupancies directly by listing residues in F_3^q modulo 3^(q+1).
The groups in each row are separated by parentheses.

| q | Groups of occupied residues |
|---:|---|
| 1 | (5,8), (6,3) |
| 2 | (14,5), (15), (3,21,12), (17,8), (9,18) |

At q=0 there is just one word. Proceed by induction for q>=3,
and put Q=q-1>=2, R=Q-1>=1. The four groups are

```
l=0: w*F_3^Q
l=1: 8+w*F_2^Q
l=2: 12+w*F_1^Q
l=3: 14
```

Groups 0 and 2 lie in residue 0 modulo 3; groups 1 and 3 lie
in residue 2. We check all cross-group parent collisions.

*Group 1 versus 3.* The constant 14 joins just the parent
F_2^Q = 4 mod 3^Q after subtracting 8 and dividing by w.
The k=2 argument above shows that this is the unique entry at
(a,b)=(Q,0), a singleton, and the difference 2*w^Q is nonzero
at the next level. This creates one double parent.

*Group 0 versus 2.* Divide by w. The candidate from group 2 is
Z_A=8+2*w^A for 0<=A<=Q. These candidates have distinct parents
modulo 3^Q by the k=1 valuation argument. For A=0 the residue is
1 modulo 3, whereas F_3^Q has residues 0 or 2 from the trailing-zero
split. For A>=1 it is 2, so F_3^Q must itself come from its
l=1 or l=3 group. The latter constant is 14 and would require
2*w^A=6 mod 3^Q. This is impossible mod 9 (for A=1 the left is 3,
for A>=2 it is 0).

In the l=1 subcase subtract 8 and divide by w again. The parent
collision is now exactly

```
2*w^u + 4*w^v = 2*w^(A-1) mod 3^R,
R >= u >= v >= 0.
```

If u>v and v<R, the left has valuation v with leading coefficient
4 relative to w^v; the right has coefficient 2 if its valuation
matches. Since 4 and 2 differ mod 3 there is no equality. If u=v,
the left equals 6*w^v=4*w^(v+1); again a valuation below R cannot
match the right with a different unit coefficient. Therefore both
sides must vanish modulo 3^R, forcing A=Q and u=v in {R-1,R}.
These are exactly two entries of F_3^Q in the same parent as Z_Q.
They are a double parent: no other entries can collide with Z_Q
by the cases just checked. Their next-level residues, compared
after the two divisions by w (one from group 0, one from its l=1
subgroup), have coefficients 4, 0, 2 respectively relative to
w^R modulo 3^(R+1). They are distinct modulo 3. This joins one
double parent to form a triple with all digits distinct.

No other cross-group parent collisions occur. Old groups 0 and 1
retain their internal occupancies by embedding; group 2 has
distinct parents, and group 3 is a single word. Hence, for q>=3,

```
P_3(q) = P_3(q-1) + P_2(q-1) + 1 - 1
       = P_3(q-1) + q-1,
U_3(q) = U_3(q-1) + 1.
```

The displayed base rows give (P,U)=(2,0),(3,1), respectively.
Solving the recurrence gives P=binom(q,2)+2 and U=q-1 for q>=1.
All top-level counts are 0/1 as asserted. A double parent contributes
one to A and a triple contributes zero, proving Proposition 2.

## Verification and scope

From the repository root, run (Python 3.8+):

```sh
python3 certificates/independent_frontier/first_level_mixing/sparse_tail.py
python3 certificates/independent_frontier/first_level_mixing/sparse_tail.py --full
```

The checker compares the complement identity and parent histograms
against an independent direct append calculation (the source parity
subset recurrence), computes literal cyclic total variation, checks
the separated-parent injectivity, both lower bounds, exact parent
occupancies for k<=3, and squared masses and spread against the existing
`receipt.json` for common slices. All arithmetic uses integers. The
default check covers every slice for 1<=n<=14 and k<=3 through n=30.
Full additionally checks the complement-based enumerations for k<=3
through n=60. The local default run passed (183 slices, 67,282 words), and full
passed (303 slices, 590,562 words). Both matched 52 existing receipt
slices, including their squared masses. The general claims above are
proved by the valuation and counting argument, not inferred from
finite samples.

These tail slices carry exponentially little binomial weight in
D_n^(1): for example, the probability of at most K omissions is at
most (K+1)*n^K/2^n, exponentially small up to subexponential factors
when K=o(sqrt(n)).
Consequently near-unit conditional distance does not refute exponential
decay of the averaged distance. In particular neither the central-window
collision estimate sought in #102 nor Problem 14.1 is settled,
and no ordinary Collatz convergence/density claim is made. No
claim of historical priority is made; independent literature and
human proof review remain appropriate. The next analytic task is
to control central, rather than sparse-tail, collision multiplicities.
