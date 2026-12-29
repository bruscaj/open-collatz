# How often does the first visit to 2 modulo 9 take more than k steps?

Use the shortcut map T on positive integers, with T(n) = n/2 on even
inputs and (3n+1)/2 on odd inputs. Let H(n) be the least j ≥ 0 for
which T^j(n) ≡ 2 (mod 9). We use the residue table and the elementary
bound H(n) ≤ floor(log₂ n) + 8 from the
[project exercise](../../library/literature/modular-orbit-hitting.md)
([source revision](https://github.com/bruscaj/open-collatz/blob/de3d64a09fa3031ec3ce967fe72804fd4cf0cea5/library/literature/modular-orbit-hitting.md)).
See that source for the forward-hitting theorem of Monks, Monks, Monks
and Monks. Here we count the starting integers at each clock.

## Result

For k ≥ 0, exactly A(k) classes modulo 9·2^k satisfy H(n) > k, where

- A(0), A(1), A(2), A(3) are 8, 12, 21, 32 respectively,
- A(k) = 12k − 3 for k ≥ 4.

Consequently the natural density is A(k)/(9·2^k), and the average
of H over 1 through N is 27/8 + O((1 + log N)^2/N).

## Counting proof

Fix the initial residue r modulo 9 and prescribe the first k input parities.
Each such pair determines exactly one class modulo 9·2^k. Indeed, start
with r at k = 0. After j prescribed steps with a odd inputs the height
has the form (3^a n + b)/2^j with b fixed by the prefix. The two lifts
of one prefix class differ in starting value by 9·2^j, hence in height
at step j by the odd number 9·3^a. Exactly one lift realizes each next
parity. The residue path is determined since 2 is invertible modulo 9.

Let F_r(z) count surviving parity words by length from r, including
the empty word if r ≠ 2. Checking the initial vertex and every subsequent
vertex gives F_2 = 0. Each surviving vertex contributes 1 for the empty
word plus z times the sum for its two successors. The residue table gives

```
F_4 = 1
F_8 = 1 + z(1 + F_8) = (1 + z)/(1 − z)
F_7 = 1 + z F_8
F_5 = 1 + z(F_7 + F_8)
F_1 = 1 + z F_5
F_0 = F_3 = F_6 = (1 + z F_5)/(1 − z).
```

The last three starts stay within {0,3,6} on even steps and all move
to 5 on the first odd step. Summing the nine series gives

```
F(z) = 11 + 3z − z³ − 15/(1 − z) + 12/(1 − z)².
```

Extracting coefficients proves the count. No stochastic assumption
about a single trajectory is needed.

## Passing to the mean

For every k, the number of survivors in [1,N] differs from
N A(k)/(9·2^k) by at most A(k), by counting each class separately.
Sum over k from 0 to K = floor(log₂ N) + 8. By the cited bound this
counts the entire sum of H(n) on [1,N], with total error O((K+1)^2).
The omitted density tail is O((K+1)/2^K) by the linear formula.
Thus the limiting mean is F(1/2)/9 = 27/8 with the stated error.

## Reproduction and scope

Run this Python 3 code without optimization. It checks one complete
period for each k through 16 directly from T. The last count is 189
out of 589824. The argument above covers arbitrary k.

```python
def survivors(k):
    count = 0
    for x in range(1, 9 * 2**k + 1):
        for j in range(k + 1):
            if x % 9 == 2:
                break
            if j < k:
                x = (3*x + 1)//2 if x % 2 else x//2
        else:
            count += 1
    return count

for k in range(17):
    actual = survivors(k)
    expected = [8, 12, 21, 32][k] if k < 4 else 12*k - 3
    assert actual == expected, (k, actual, expected)
    print(k, actual)
```

This concerns a residue hit, with time zero included. It implies no
convergence result. Written proof with a finite check, without a priority
claim or independent review. OpenAI ChatGPT assisted with the derivation,
writing and computational checks.
