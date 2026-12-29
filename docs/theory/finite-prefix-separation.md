# How far can finite orbit tests constrain a proposed component list?

A limitation result for [#115](https://github.com/bruscaj/open-collatz/issues/115).
Use the [catalogue](../../research/programs/ordinary-components/LEADERBOARD.md),
[baseline countermodels](../../research/programs/ordinary-components/LOGIC_AND_BASELINES.md)
and [CCA03](../../research/programs/ordinary-components/CCA01_CCA05_STRUCTURAL_BRIDGES_AND_LIMITS.md)
at de3d64a09fa3031ec3ce967fe72804fd4cf0cea5.
CCA03 already permits arbitrary ordered labels under numerical sparsity.
Here the proposed locations additionally have long **actual positive shortcut
trajectories**, with a specific unequal-clock inverse test at every prefix.
This is one obstruction, not a collection of solved catalogue targets.

## Test and construction

Write T(x)=x/2 for even x and (3x+1)/2 for odd x. At a proposed
minimum m, test strict ascent for k ticks, disjointness of the observed
paths at arbitrary pairs of observed clocks, and the following two tests:

1. Every positive preimage of m at any depth is at least m.
2. At each observed clock j, no smaller positive start reaches T^j(m)
   in any number of ticks from 0 through j.

For each even k≥2 take m=2^k r−1 for odd positive r congruent to 1
modulo 3. Then m is 3 modulo 12. Through j=k,

    T^j(m) + 1 = 2^(k−j) 3^j r.

The input is odd before each tick, proving the formula and strict ascent.
At one fixed k the 2-adic valuation on the right determines j and
then the value determines r. Thus even unequal-clock intersections
are excluded for distinct r. Since m is divisible by 3 and no odd
input maps to a multiple of 3, the entire inverse tree at m is the
single chain 2^d m. Finally T(x)+1 ≤ (3/2)(x+1), with equality along
the chosen prefix. If T^l(y)=T^j(m) then

    y+1 ≥ (3/2)^(j−l) (m+1).

This excludes y<m for l≤j. In fact, an earlier-clock partner l<j
must have y+1≥3(m+1)/2. All tests are simultaneous. The argument
does not exclude l>j at positive j, or a merger after the observation
window. The test at clock zero alone is much stronger than any fixed
inverse-depth test there.

## Two placement choices

**S.** Take r=1 and choose increasing even k so each next m exceeds
the preceding entire observed path and the preceding m raised to
the rank plus two. This gives disjoint paths, arbitrarily strong
power gaps, and arbitrary finite or infinite free C/D strings. The
horizon is exactly log₂(m+1). One may impose CCA03's numerical
lower spacing and decaying-weight conditions by increasing k at each
stage, since each stage involves finitely many eventual lower cutoffs.

**P.** In block i≥1 put k=2^(i+3), r=2^(2i+4)+3 and take r and r+6,
labelled C,D. Both have the required residues. Each next block starts
above the last endpoint because 2^(2k)>3^k and the next r exceeds r+6.
Within each block the two starts lie strictly between 2^(k+2i+4)
and twice that power. Their ratio tends to one and their log ratio
(log of the larger divided by log of the smaller) tends to one.
Here k/log₂(m+1) tends to one. Thus imposing a horizon of any fixed
fraction below one of the binary length still allows the paired example
after deleting finitely many blocks.

## Scope audit by catalogue ID

Every statement below concerns logical insufficiency of **only the tests
above** with free labels. C and D do not assert a cycle or divergence.
The following index groups related endpoints to avoid double counting.
No actual conjecture about component minima is refuted.

| IDs | Witness and precise limitation |
|---|---|
| OS01 | S realizes every binary string, so imposes no extra pair-frequency law beyond binary combinatorics. |
| OS02, OS03 | Repeat any specified mixed word of length q. Its occurrence frequency is at least 1/q. |
| OS04, OS06, OS08, OS13, OS14 | Alternation in S gives arbitrarily long alternating factors, runs of length one, limiting switch density one and nonconstant periodicity. |
| OS07, OS09, OS10, OS11, OS12 | Concatenate all binary words in increasing length. Every length-j word occurs in arbitrarily late longer words, giving recurrent complexity 2^j, entropy log 2 and unbounded runs of both types. |
| FR01 | Alternation gives 1/2. More generally differences of floor(nα) prescribe a frequency α for every 0<α<1 by telescoping. |
| FR02 | Alternate homogeneous blocks of lengths 2^(2^j). The last block dominates all earlier ones, giving subsequential extremes 0 and 1. |
| FR03, FR04, FR05, FR06, FR07 | Alternation has minority floor(n/2), defeating all stated sublinear rank bounds simultaneously. |
| MX07, MX08, MX09, MX10, MX11 | P gives cross-type ratios and log ratios arbitrarily near one on every tail, with both labels infinite. |
| SC04 | In P every occupied dyadic shell is mixed, so the occupied-shell fraction is one. Empty shells are excluded from this denominator. |
| AR01, AR02, AR06 | Alternating S gives joint infinity with both additive and power gaps diverging, including within each type. |
| AR03 | If a prescribed mixed word of length ≥3 contains a doubled letter, repeat runs of length one for that letter and two for the other. If it is strictly alternating use CCDD repeated. Both constructions avoid the word and bound alternating runs. |
| AR04, AR05 | Place D only at square ranks in S. Switch and minority proportions tend to zero. Both integer counting dimensions are zero since the total count is O(log log X). This addresses a positive dimension floor or gap, not every weaker floor. |
| AR07, AR08, AR09, AR10, AR12 | A singleton S of either label passes the tests without forcing any second representative. |
| AR11 | Use only one label on infinite S, in either orientation. |
| K02, K03, K04, K05, K06, K07, K08, K09, K10, K11, K12, K13 | Alternating S violates every finite count corner or exclusion here at the level of formal labels. For K09 this concerns unweighted counts only. None of these is an ordinary cardinality theorem. |

## Reproduction

Run the Python 3 block with assertions enabled. It checks paired blocks and fixed-depth families on samples, including unequal-clock disjointness. The
inverse inequalities and unbounded constructions use the proofs above.
AI-assisted derivation, writing and testing. No independent review,
Lean verification or priority claim.

```python
from itertools import combinations

def T(n):
    return n//2 if n%2==0 else (3*n+1)//2

def check(k,r):
    m=2**k*r-1
    assert m%12==3 and m%3==0
    x=m
    seen=set()
    for j in range(k+1):
        assert x==2**(k-j)*3**j*r-1
        assert x>=m and x not in seen
        seen.add(x)
        x=T(x)
    for j in range(32):
        y=m<<j
        assert y%3==0 and T(2*y)==y
    return seen

last=0
for i in range(1,10):
    k=2**(i+3)
    r=2**(2*i+4)+3
    A,B=[check(k,u) for u in (r,r+6)]
    assert not A.intersection(B) and last<min(A)
    assert min(A).bit_length()==min(B).bit_length()
    last=max(A|B)
for k in range(2,22,2):
    rays=[check(k,r) for r in range(1,100,6)]
    assert all(x.isdisjoint(y) for x,y in combinations(rays,2))
print("PASS")
```
