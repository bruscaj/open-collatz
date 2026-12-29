# Ten follow-up questions on the first visit to 2 modulo 9

This note extends the [survivor count](mod9-first-hit-density.md).
Use its shortcut map T, first hitting time H (including step zero),
parity lifting lemma, residue table, and A(k) = 9·2^k P(H > k).
Here P denotes limiting natural density for uniform starts in [1,N].
Write F(z) = Σ A(k) z^k as in the linked proof. An odd step means
one whose **input** is odd.

For clarity about limits, each fixed prefix has its exact class density.
The linked logarithmic bound cuts off H at K = floor(log₂ N)+8.
For every fixed positive integer p, summing the survivor count errors
against (k+1)^p − k^p up to K costs O((K+1)^(p+1)/N) in the average.
The remaining series tail tends to zero by geometric decay. This also
works within one residue modulo 9, with at most A(k) classes of
discrepancy in the numerator and denominator N/9 + O(1).
In particular the means and second moments below are limits of empirical
ones. Bounded functions converge by truncation, and quantities bounded
by H have uniformly negligible tails by the second moment bound.

## 1. How many classes hit for the first time exactly at k?

At zero there is one class modulo 9. For k ≥ 1 each survivor at k−1
has two lifts, and precisely A(k) of the lifts survive. Hence the answer
modulo 9·2^k is 2A(k−1) − A(k), giving 4, 3, 10, 19 at k = 1 through 4
and **12k − 27** for k ≥ 5.

## 2. Is the survivor period minimal?

Yes, for k ≥ 4. Put M = 9·2^k. The least period divides M by the
Euclidean algorithm on periods of the periodic extension to the integers.
A period M/2 would pair all survivors, impossible since 12k − 3 is odd.
A period M/3 would equate the counts for starts in residues 2, 5 and 8
modulo 9, since translation by 3·2^k cycles them. Residue 2 has none,
while 8 admits the all-odd word by parity lifting. Every proper divisor
of M divides M/2 or M/3, proving minimality.

## 3. Which initial residues have the longest mean wait?

Within each residue the survivor probability at k is the coefficient
of z^k in F_r divided by 2^k. Summing gives F_r(1/2). Substitution in
the linked recurrences gives the following conditional means.

| r | 0, 3, 6 | 1 | 2 | 4 | 5 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mean | 23/4 | 23/8 | 0 | 1 | 15/4 | 5/2 | 3 |

Thus the three multiples of 3 tie for the maximum.

## 4. What is the variance?

Sum 2k+1 over 0 ≤ k < H to obtain H². Taking means yields
E[H²] = (F(1/2)+F′(1/2))/9. Subtracting (27/8)² gives **1325/192**.

## 5. Is the first-hit clock more often even or odd?

Summing a finite geometric series before averaging gives
E[t^H] = 1 + (t−1)F(t/2)/9 for |t| ≤ 1.
At t = −1 this is −11/108. Thus **119/216** of starts hit at an
odd clock and **97/216** at an even clock.

## 6. What is the joint count by clock and odd steps?

Let B(k,r) count survivor classes with exactly r odd inputs among the
first k steps. Weight an odd edge by u and an even edge by 1 in the
linked recursion. With a,b,c,d the series for residues 8,7,5,1
respectively, and e the common series for 0,3,6, this gives

```
a = (1+z)/(1−uz)      b = 1+za
c = 1+z(b+ua)         d = 1+zc
e = (1+uzc)/(1−z)
Σ B(k,r) z^k u^r = 1+a+b+c+d+3e = P(z,u)/((1−z)(1−uz))
P(z,u) = 8 − z − z² − z³ − z⁴ − z⁵ + u(−3z + 6z² + 3z³ + 3z⁴).
```

The final identity follows by clearing the two denominators. Each
monomial v z^i u^h of P contributes v exactly when 0 ≤ r−h ≤ k−i,
by expanding both geometric series. This is an explicit finite formula.

## 7. What fraction of a long surviving path consists of odd steps?

For 1 ≤ r ≤ k−5 every numerator monomial contributes, so B(k,r) =
P(1,1) = 12. The at most six remaining indices each have count bounded
by the sum of absolute numerator coefficients. For any 0 ≤ x ≤ 1,
summing through floor(kx) gives 12kx + O(1) uniformly. Dividing by
12k−3 proves that the conditional odd fraction given H > k converges
in distribution to **uniform on [0,1]** as k grows. The density limit
in N is taken first.

## 8. How many odd steps occur before the first hit on average?

At clock j every surviving prefix has exactly one odd lift among its
two extensions, even if that extension hits immediately. Therefore
P(H > j and T^j(n) odd) = P(H > j)/2. Summing over j gives **27/16**
odd steps on average up to and including the transition into the target.
The expected even count is the same.

## 9. How much longer must a survivor wait?

For k ≥ 4 sum P(H > k+j)/P(H > k) over j ≥ 0. Since both Σ 2^(−j)
and Σ j·2^(−j) equal 2, the conditional mean of H−k is
**2 + 24/(12k−3)**. It decreases to two steps.

## 10. What is the scale of the longest wait in independent samples?

For fixed sample size m take m independent uniform starts with replacement
from [1,N] and let N tend to infinity first. Their maximum M_m has
P(M_m ≤ k) = (1−A(k)/(9·2^k))^m by independence.
For any fixed integer s and m = floor(2^j/j), at k = j+s the individual
tail tends to zero and m times that tail tends to (4/3)·2^(−s).
Taking logarithms gives

```
lim_{j→∞} P(M_floor(2^j/j) ≤ j+s) = exp(−(4/3)·2^(−s)).
```

This sampling statement makes no independence assumption about
successive heights of a trajectory.

## Checks and limits

The Python 3 block checks complete periods for clocks 0 through 16
against sections 1 and 6, the interior counts of section 7 and the
odd-lift identity of section 8. It also checks the arithmetic of
sections 4 and 5. Run without optimization. Limits rely on the written
proofs. No Lean verification, independent review or priority claim.
OpenAI ChatGPT assisted with the derivations, writing and checks.
The scope is a residue hit only. See the linked note for source credits.

```python
from collections import Counter
from fractions import Fraction as Q

# Rows of the numerator in section 6, indexed by (z-degree, u-degree).
terms = {(0, 0): 8, **{(i, 0): -1 for i in range(1, 6)},
         (1, 1): -3, (2, 1): 6, (3, 1): 3, (4, 1): 3}

def a(k):
    return (8, 12, 21, 32)[k] if k < 4 else 12*k-3

for k in range(17):
    counts = Counter()
    hits = odd_sum = 0
    for n in range(1, 9*2**k + 1):
        x, odd = n, 0
        for j in range(k):
            if x % 9 == 2:
                break
            odd += x % 2
            x = (3*x+1)//2 if x % 2 else x//2
        else:
            if x % 9 == 2:
                hits += 1
                odd_sum += odd
            else:
                counts[odd] += 1
    for r in range(k+1):
        assert counts[r] == sum(v for (i,h),v in terms.items()
                                if 0 <= r-h <= k-i)
    assert sum(counts.values()) == a(k)
    assert hits == (2*a(k-1)-a(k) if k else 1)
    if k >= 5:
        assert all(counts[r] == 12 for r in range(1,k-4))
    if k:
        assert odd_sum + sum(r*v for r,v in counts.items()) == 2*prev+a(k-1)
    prev = sum(r*v for r,v in counts.items())

def F(z):
    return 11+3*z-z**3-15/(1-z)+12/(1-z)**2

z = Q(1,2)
assert (1-2*F(-z)/9) == -Q(11,108)
assert F(z)/9 == Q(27,8)
derivative = 3-3*z*z-15/(1-z)**2+24/(1-z)**3
assert (F(z)+derivative)/9-(F(z)/9)**2 == Q(1325,192)
print("PASS")
```
