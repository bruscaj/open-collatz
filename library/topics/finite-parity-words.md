# Finite parity words and affine dynamics

A long Collatz trajectory is difficult to predict, but its first few parity choices have an exact arithmetic structure. This topic explains how finite parity words select whole arithmetic progressions, why every branch is affine, and how the existing Lean lift lemma supports the written proof.

[Classical dynamics](classical-dynamics.md) · [REL-03: exact claim and formal coverage](../results/REL-03.md) · [Research investigations](../../research/README.md)

## 1. The map and its parity word

Work in the signed integer model. Fix a nonempty periodic impulse word d and starting phase i. At step j, let s_j be 0 for an even input height and 1 for an odd input height. Then

$$
n_{j+1}=\frac{3^{s_j}n_j+s_j}{2}+d_{i+j},
$$

with impulse indices read modulo the word length. The phase advances after each step. Zero and negative heights continue by the same rule. When d is identically zero this is the shortcut Collatz map, not the ordinary odd-step clock.

The finite parity word records the **input** parities s_0 through s_(L-1). The last output is not an additional parity bit.

## 2. One class, infinitely many starts

Take d = (1,0,-1), launch phase zero, and three steps. For n = 8q+5, q an arbitrary integer, direct substitution gives

$$
8q+5\longmapsto12q+9\longmapsto18q+14\longmapsto9q+6.
$$

The input parities are odd, odd, even (110), independently of q; the phase returns to zero. The source is the [worked affine cylinder in the manuscript](../../papers/periodic_forcing/tex/foundations.tex), with its separate safety qualification for q ≥ 0.

Here are all eight classes for that word and launch phase. The input is 8q+r; the output shown is the height after three steps.

| Residue r | Input parity word | Final height |
| ---: | --- | --- |
| 0 | `010` | 3q |
| 1 | `111` | 27q + 7 |
| 2 | `001` | 3q + 1 |
| 3 | `101` | 9q + 4 |
| 4 | `011` | 9q + 7 |
| 5 | `110` | 9q + 6 |
| 6 | `000` | q |
| 7 | `100` | 3q + 2 |

This table illustrates the general written theorem; it does not establish the theorem by sampling. In particular, each row represents a whole arithmetic progression, not just one trajectory. To derive a row, substitute 8q+r into each successive step and check each claimed parity.

## 3. The affine formula

For a fixed parity word, put a_j equal to the number of odd inputs before time j. Repeated substitution gives

$$
n_j=\frac{3^{a_j}n_0+B_j}{2^j},\qquad
B_0=0,\qquad B_{j+1}=3^{s_j}B_j+2^j(s_j+2d_{i+j}).
$$

The induction is direct: multiply the step identity by 2^j and substitute the formula for n_j. On a fixed parity branch, the multiplier is a power of three and the remaining information is an additive intercept.

For the 110 branch above, a_3=2 and B_3=3, so its return map is (9n+3)/8 on n congruent to 5 modulo 8.

## 4. Why every word occurs on exactly one residue class

The existing formal lemma [signed_parity_lift](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inverse/Collatz/Admissibility.lean) gives a useful bridge to the written residue proof.

Write N_j(n) for the height after j steps with the same fixed word and initial phase. For each j and reference n, the lemma supplies an odd positive integer c_j such that for all integer u,

$$
N_j(n+2^ju)=N_j(n)+c_ju.
$$

The final phases also agree. The following is a **written derivation using that lemma**, not a new checked Lean declaration.

**Prefix preservation.** Suppose the starting heights differ by 2^L q. At any time j<L, apply the lift lemma with u=2^(L-j)q. The height difference is c_j times an even integer, so the input parities at time j agree. Thus the entire length-L parity word is constant on every residue class modulo 2^L.

**Unique extension.** Suppose a length-j word is realized on exactly one residue class r modulo 2^j. Its two lifts modulo 2^(j+1) are represented by r and r+2^j. Their first j input parities agree. At time j their heights differ by c_j, an odd integer, so one has next input parity 0 and the other 1. By prefix preservation at length j+1, every seed in each lifted class has the same extended word. Each extension therefore selects exactly one class.

Start the induction at length zero, with its single empty word and the single residue class modulo 1. This proves the finite correspondence for every L, using only oddness of the lift multiplier.

## 5. The useful distinction for formalization

The [written result REL-03](../results/REL-03.md) contains both the affine formula and the residue correspondence. The existing Lean theorem proves the signed dyadic lift with an odd positive multiplier. To formalize the residue correspondence through the bridge above, the first useful missing-interface candidate is prefix preservation; the exact power-of-three multiplier is not needed for the residue-bijection route.

This separates two proof-development tasks that should not be conflated:

- Establish the prefix preservation and one-bit extension interface, then formalize the induction on finite words.
- Identify the multiplier explicitly as 3 raised to the number of odd physical inputs, which supports other affine-branch applications.

The candidate may already have an equivalent proof outside the named public inventory. Check current source and active attempts before starting. The precise first task and its limits are linked from [REL-03](../results/REL-03.md#one-bounded-formalization-candidate).

## 6. Where it leads

Finite affine branches are useful in inverse dynamics, comparing trajectories, designing certificates and reducing open problems to arithmetic progressions. The correspondence does **not** imply that every infinite parity word has a positive integer realization or that a branch family covers all seeds with a terminating descent argument.

For connections, see the [inverse dynamics track](../../docs/tracks/inverse-dynamics.md), the [basin algebra track](../../docs/tracks/basin-algebra.md), and the [seven-step capture investigation](../../research/investigations/seven-step-capture.md).

### Evidence and attribution

This page consolidates existing manuscript mathematics and gives an explicit written bridge from its source-pinned Lean lift lemma. Classical parity coding is credited in the manuscript to Terras and Bernstein–Lagarias; the particular forcing example is from the existing public exposition. The finite table was checked by exact integer replay; the general derivation above is a written argument, not an independent human review, a fresh Lean build, a new release certificate or a novelty claim.
