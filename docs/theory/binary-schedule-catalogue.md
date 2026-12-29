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

### Exact answer for arbitrary length and weight

Let n≥2 and 1≤w<n. Use binary masks of length n, least cyclic period n,
with w ones. Count complex DFT frequencies separately, including DC.
Subtract one throughout for nonconstant modes, or equivalently for the
support of the cyclic first difference. Constant masks are ineligible.
For unrestricted weight take the minimum over w. This addresses the
mask question, not the subsequent affine denominator problem.
See the [programme register](../../tex/perturbation_basin_register.tex),
PPG-12 and PPG-15, for prior prime-power and top-mode results.

Here is a finite divisor formula with an attaining construction. It
uses no floating-point zero tests. For S a subset of divisors d>1 of n
with lcm(S)=n, form

    Q_S(X) = (X−1) ∏_{d in S} Φ_d(X) = Σ_{i=0}^r q_i X^i,
    r(S) = 1 + Σ_{d in S} φ(d).

Here Φ is the cyclotomic polynomial, φ the totient and q_r=1.
For each binary prefix of r bits extend to length n by

    a_(j+r) = −Σ_{i<r} q_i a_(j+i),    0 ≤ j < n−r.

Define B_S(t) as the sum of t^(sum of entries) over extensions that
remain binary and differ from every rotation by n/p for primes p|n.
Then the exact minimum is

    M(n,w) = min { r(S) : [t^w] B_S(t) > 0 }.

An extension contributing to the first feasible degree is optimal.
This is an algorithmic formula for general n. Its worst-case cost can
be exponential. For prime powers the closed answer below needs no search.

**Proof.** Let E denote cyclic forward shift. Its complex eigenbasis
consists of Fourier characters. A rational vector has support in entire
order classes, since a zero of its rational mask polynomial at one
primitive d-th root forces divisibility by Φ_d. Its least period is
the lcm of the orders present, since E^k fixes precisely those modes
whose orders divide k. Nonzero weight forces DC. Hence the exact
support of any admissible mask supplies one S with r equal to its
support size. It belongs to ker Q_S(E), so its prefix reconstructs it.

Conversely Q_S divides X^n−1. Extending the recurrence indefinitely
therefore forces a_(j+n)=a_j for every j≥0 by applying the quotient
polynomial in the forward shift. The finite extension is already
cyclically consistent. The rotation test is exact since every proper
period dividing n divides n/p for some prime p|n. Each surviving
extension thus has least period n and at most r(S) modes. Together
the two inequalities give equality, even if some candidate spaces
contain vectors with fewer modes. The all-orders choice guarantees
existence. In the implementation the cyclic equations are rechecked
and all nontrivial proper divisor shifts tested (weight excludes period
one). The initial contiguous run of w ones is primitive by its unique
rising edge and has n−gcd(n,w)+1 modes by the geometric series.
Thus only strictly smaller degrees need testing.

### Closed form at every prime power

For n=p^a, p prime, a≥1, put v=v_p(w) and L=p^(a−1−v). Then

    M(p^a,w) = p^a − p^(a−1) + L.

**Lower bound.** The top order must survive by the lcm condition.
Each missing order p^j forces a distinct cyclotomic factor of the
mask polynomial. Their monic product divides it over the integers,
so evaluating at 1 gives p per missing order. At most v orders can
vanish. The v largest eligible classes together contain p^(a−1)−L
frequencies by telescoping their totients. This proves the bound.

**Attainment.** Write w/p^v=qL+b, 0≤b<L. Then 0≤q<p. For each
0≤i<n/p put ones at i+t(n/p) for exactly the first
q + [i mod L < b] values of t starting at zero. Summing over i gives
p^v(qL+b)=w. Some column is partly filled: if q=0 then b>0,
otherwise the column at i=b has between 1 and p−1 entries.
Thus shift n/p fails and the mask is primitive. Modulo X^(n/p)−1
the column sums consist of p^v repeats of a length-L block. At any
(n/p)-th root whose order does not divide L, the geometric repetition
factor is zero. These are exactly the v desired order classes.
The lower bound now proves optimality. In particular for w=p, a≥2,
this recovers the earlier special case.

### Reproducible controls

Examples including DC: M(12,5)=8, M(18,5)=12, M(20,7)=12 and
M(24,7)=12. For the last, one witness is 100001100000110000100100.
The block below compares all 120 parameter pairs for 2≤n≤16 with
direct rotation-class enumeration. The independent support test uses
integer elimination on the matrix of all rotations: its rank equals
the number of nonzero Fourier coefficients by Fourier diagonalization.
Another 139 parameter pairs test the prime-power construction directly.
The proof, not the sampling, gives the general result. Run with Python
3.9+ and assertions enabled.

<details><summary>Exact solver, witnesses and tests</summary>

```python
from itertools import combinations
from math import gcd, lcm
from functools import lru_cache

def divisors(n):
    return [d for d in range(1,n+1) if n%d==0]

def mul(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            c[i+j]+=x*y
    return c

@lru_cache(None)
def phi(d):
    a=[-1]+[0]*(d-1)+[1]
    for e in divisors(d)[:-1]:
        b=phi(e)
        q=[0]*(len(a)-len(b)+1)
        for j in reversed(range(len(q))):
            q[j]=a[j+len(b)-1]
            for i,v in enumerate(b):
                a[i+j]-=v*q[j]
        assert not any(a)
        a=q
    return tuple(a)

def minimum(n,w):
    assert n>=2 and 0<w<n
    D=divisors(n)[1:]
    best=n-gcd(n,w)+1
    witness=(1,)*w+(0,)*(n-w)
    options=[]
    for j in range(1,len(D)+1):
        for S in combinations(D,j):
            if lcm(*S)!=n: continue
            r=1+sum(len(phi(d))-1 for d in S)
            if r<best: options.append((r,S))
    for r,S in sorted(options):
        if r>=best: break
        Q=[-1,1]
        for d in S: Q=mul(Q,phi(d))
        for h in range(max(0,w-n+r),min(w,r)+1):
            for I in combinations(range(r),h):
                a=[0]*r
                for i in I: a[i]=1
                for j in range(n-r):
                    b=-sum(Q[i]*a[j+i] for i in range(r))
                    if b not in (0,1): break
                    a.append(b)
                if len(a)!=n or sum(a)!=w: continue
                if any(a==a[d:]+a[:d] for d in D if d<n): continue
                if any(sum(v*a[(j+i)%n] for i,v in enumerate(Q))
                       for j in range(n-r,n)): continue
                return r,tuple(a)
    return best,witness

def prime_power(p,a,w):
    n=p**a
    assert 0<w<n
    v=0
    while w%p==0:
        v+=1
        w//=p
    L=p**(a-1-v)
    q,b=divmod(w,L)
    return n-p**(a-1)+L,tuple(int(i//(n//p)<q+(i%L<b)) for i in range(n))

# Independent rank test by integer row elimination on the circulant.
def rank(a):
    basis={}
    for j in range(len(a)):
        row=list(a[j:]+a[:j])
        for i in range(len(a)):
            if not row[i]: continue
            if i not in basis:
                basis[i]=row
                break
            t=basis[i]
            row=[t[i]*x-row[i]*y for x,y in zip(row,t)]
            g=gcd(*row)
            if g: row=[x//g for x in row]
    return len(basis)

def primitive(a):
    return all(a!=a[j:]+a[:j] for j in range(1,len(a)))

for n in range(2,17):
    opt={}
    for mask in range(1,2**n-1):
        a=tuple((mask>>j)&1 for j in range(n))
        if any(a>=a[j:]+a[:j] for j in range(1,n)): continue
        w=sum(a)
        opt[w]=min(opt.get(w,n),rank(a))
    for w in range(1,n):
        r,a=minimum(n,w)
        assert primitive(a) and sum(a)==w and rank(a)==r==opt[w]
for p,k in [(2,5),(3,3),(5,2),(7,2),(11,1)]:
    for w in range(1,p**k):
        r,a=prime_power(p,k,w)
        assert primitive(a) and sum(a)==w and rank(a)==r
print("PASS")
```

</details>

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

Run the block with Python 3 and assertions enabled. The final block retains the earlier weight-p checks by
integer coefficient equality in the explicit cyclotomic blocks.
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
