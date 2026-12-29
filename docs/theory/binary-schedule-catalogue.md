# Five catalogue questions about binary schedules and their affine branches

These are scoped results against five separately listed questions in
[Open research questions](../open-questions.md) at de3d64a09fa3031ec3ce967fe72804fd4cf0cea5.
The headings use the catalogue wording. The results do not close the
standing tracks or establish ordinary Collatz convergence.

Use the [paired recurrence](../../certificates/frontier/paired_recurrence/PROOF.md)
and [forcing conventions](../tracks/forcing-words.md). For binary heights h,
physical impulses are successive cyclic differences. Positive coordinates
z = n+1−h give the tick G_h(z) = (m z + (z mod 2))/2, with m=3 for
z mod 2 = h and m=1 otherwise. A grow tick has m=3. Read words left to right.

## How few Fourier modes can a primitive mask retain? (#14)

For each fixed prime p, length L=p^a with a≥2 and binary weight p,
the exact minimum number of nonzero DFT coefficients (including DC)
among masks of least period L is **L − (p−1)p^(a−2)**.

Indeed, write the mask polynomial as a sum of p monomials. Vanishing at
one root of exact order p^j forces the cyclotomic factor Φ_(p^j) by
irreducibility over the rationals. Two distinct such factors would make
the value at 1 divisible by p², impossible. Order L is impossible too:
a multiple of Φ_L of degree below L repeats the same block of length
L/p exactly p times, by the explicit formula
Φ_L = 1 + X^(L/p) + ... + X^((p−1)L/p).
Thus at most φ(L/p) modes vanish. Take ones at i·p^(a−2), 0≤i<p.
At a primitive (L/p)-th root these terms sum to zero. The cyclic gap
after the last one is uniquely largest, ruling out a proper period.
If DC is excluded subtract one. Taking cyclic differences removes
only DC from the nonzero spectrum.

## How robust is synchronization under permitted edits? (#16)

Use the [all-phase reset criterion](../../papers/periodic_forcing/tex/synchronization.tex)
with N=2 and nonconstant cyclic binary heights. Put
A=0100101001 and B=0110100001. **Any concatenation of at least two
blocks from {A,B} resets in one lap**, even after any block substitutions.
The following facts prove this without a bound on the number of edits.

| Block | z before its ten ticks starting at 1 | Full image of 1..5 | Union of suffix endpoints |
|---|---|---|---|
| A | 1 1 2 3 2 1 1 2 3 2 | {1} | {1,2,5} |
| B | 1 1 2 1 1 2 3 2 3 2 | {1} | {1,2,5} |

Each block ends at 1 from 1. The table follows by G above. For a suffix
starting at i use every 1≤z≤3−h_i, exactly physical h_i through 2.
The first suffix leaves z≤5. At least one full block follows before
the return to the launch phase, so the path joins the boundary state 1.
The remaining prefix follows the indicated response. Its physical
values z+h−1 belong to {0,1,2} and include zero at every boundary.
For primitive examples replace the final A of A^k B by B, k≥2.
The marker 0000 occurs once per B and nowhere else. Initially it is
unique, and afterwards its two cyclic gaps are 10 and 10k. Neither
marker arrangement admits a nonidentity rotation. This proves robustness
for this family, without assuming arbitrary edits preserve primitivity.

## How does a change of forcing affect shadowing? (#17)

Take positive-coordinate starts 1,2 (displacement one) at phase zero.
For any k≥1 compare the repeating schedules U^k V and V^(k+1), where
U=01001 and V=01111. Only slots 3 and 4 (one-based) differ in each
of the first k blocks. Under U the two paths are
1,1,2,3,2,1 and 2,3,5,3,2,1. Under V they are
1,1,2,1,2,1 and 2,3,5,8,4,2. Thus the first schedule coalesces at
tick three and remains together. The second never coalesces, since
the pair returns exactly every five ticks with no interior equality.
The first schedule is primitive by its unique run of four ones.
For the second, five is the least period. This is a deterministic
comparison, without a random-seed assertion.

## Can simultaneous counted fusion be proved for several arms? (#17)

Use phase zero of 0001001 and starts x,x+1,x+2. On the entire cylinder
x=21+32t, t≥0, the three arms fuse with equal counts at tick five.
Their representative heights and cumulative grow counts are

```
21 11  6  9 14 21       0 0 0 1 2 3
22 33 17  9 14 21       0 1 1 1 2 3
23 12 18 27 41 21       0 0 1 2 3 3
```

At tick j the added height is 2^(5−j)·3^count·t, by induction since
the added term is even before each tick. Thus all three end at 21+27t
in phase five. The count spread never exceeds one, including the common
future. The exhaustive check below proves no whole binary cylinder of
depth 1 through 4 fuses with equal counts and this is the only depth-five
residue, since the same lifting argument applies to every representative.

For a separate uniform finite-horizon estimate take x uniform modulo 2^m
using positive representatives. For each pair the count difference is
a martingale under successive low bits: at step j<m the two lifts of
each prefix flip each arm's parity, since the endpoint shift is an odd
power of three (possibly 1). Each marginal grow probability is 1/2.
Differences have increments in [−1,1]. The exponential supermartingale
bound gives crossing probability at most exp(−u²/(2m)) for one ordered
pair: stop exp(λD_j−jλ²/2) at first crossing or m and choose λ=u/m.
Union over six ordered pairs bounds the probability of spread ≥u at
any tick through m by 6 exp(−u²/(2m)), u>0. This does not prove
almost sure simultaneous fusion. See the [previous common-digit work](https://github.com/bruscaj/open-collatz/pull/90)
for the joint recurrence.

## What is a canonical form for a guarded affine branch? (#19)

Use the [basin algebra setting](../tracks/basin-algebra.md). For positive
whole-ray correspondences write the graph as
(a t+b, c t+r), t≥0 integral, with a,b,c,r positive integers.
Retain the launch phases and witness clocks separately. This graph form
is unique: the first two points in increasing source order recover
both intercepts and both increments. Inversion swaps the two rows.

To compose with (d u+s, e u+f), put g=gcd(c,d). If g does not divide
s−r the graph is empty. Otherwise solve (c/g)t=(s−r)/g mod D=d/g.
For D=1 start at zero. From the least nonnegative solution advance by
D until c t+r≥s. Call this t₀ and set u₀=(c t₀+r−s)/d.
The full composite graph is

    (a t₀+b + a D v, e u₀+f + e(c/g)v), v≥0 integral.

Indeed these are exactly the nonnegative solutions of the middle
equality. Restriction to a target ray is composition with its identity
graph and source restriction follows by inversion. Strict descent for
all v holds exactly when the target intercept is smaller and the target
increment is no larger. Dropping the lower cutoff fails even for
2t+1=2u+5, whose first two congruence solutions t=0,1 give negative u.

For deterministic phased merger witnesses require identical middle
launch state including phase. If the two clock pairs are (i,j) and
(k,l), advance the middle trajectory to max(j,k). The outer clocks
become i+max(j,k)−j and l+max(j,k)−k by determinism, with equal
phase and endpoint. This requires legal forward evolution along those
extra ticks. It holds on the invariant positive domain here.
Canonicality concerns the parameter graph, not uniqueness of witnesses.

## Checks and limits

Run the block with Python 3 and assertions enabled. The Fourier tests
use integer coefficient equality in the explicit cyclotomic blocks.
The finite examples supplement the arguments above. No Lean build,
independent human review or literature priority is claimed. OpenAI
ChatGPT assisted with derivation, writing and computation.

```python
from itertools import combinations
from math import gcd

def primitive(w):
    return all(w != w[j:]+w[:j] for j in range(1,len(w)))

def step(z,h):
    return ((3 if z%2 == int(h) else 1)*z+z%2)//2

def trace(x,w):
    a=[x]; b=[0]
    for h in w:
        b.append(b[-1]+(x%2 == int(h)))
        x=step(x,h); a.append(x)
    return a,b

# Exact vanishing test by counts on each prime-power quotient.
for p,k in [(2,4),(3,3),(5,2)]:
    n=p**k
    best=n
    for S in combinations(range(n),p):
        if not primitive(tuple(int(i in S) for i in range(n))): continue
        support=n
        for j in range(1,k+1):
            m=p**j
            v=[0]*m
            for i in S: v[i%m]+=1
            if all(v[i]==v[i%(m//p)] for i in range(m)):
                support-=m-m//p
        best=min(best,support)
    assert best==n-(p-1)*p**(k-2)

A,B='0100101001','0110100001'
for w in (A,B):
    a,_=trace(1,w)
    assert a[-1]==1 and all(x+int(h)<=3 for x,h in zip(a,w))
    assert {trace(x,w)[0][-1] for x in range(1,6)}=={1}
    assert {trace(x,w[i:])[0][-1] for i,h in enumerate(w)
            for x in range(1,4-int(h))}=={1,2,5}
for k in range(2,31):
    assert primitive(A*k+B) and primitive(A*(k-1)+B+B)
for w,y in [('01001',1),('01111',2)]:
    assert primitive(w) and [trace(x,w)[0][-1] for x in (1,2)]==[1,y]
for j in range(1,6):
    hits=[]
    for x in range(1,2**j+1):
        T=[trace(x+i,'0001001'[:j]) for i in range(3)]
        if len({(a[-1],b[-1]) for a,b in T})==1: hits.append(x)
    assert hits==([21] if j==5 else [])
for c in range(1,13):
    for r in range(1,13):
        for d in range(1,13):
            for s in range(1,13):
                g=gcd(c,d); D=d//g
                actual=[t for t in range(50) if c*t+r>=s and (c*t+r-s)%d==0]
                if (s-r)%g:
                    assert not actual
                    continue
                t0=next(t for t in range(D) if (c*t+r-s)%d==0)
                while c*t0+r<s: t0+=D
                assert actual==list(range(t0,50,D))
print('PASS')
```
