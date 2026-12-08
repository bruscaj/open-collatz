# Exact positive inverse fibers and forcing-word recovery

**Status:** Public draft for mathematical and attribution review; not an accepted curated result. Project-level credit: Open-Collatz contributors (collection). Result-specific authorship and contribution credit remain subject to confirmation before merge. Material AI assistance was used in proof development, synthesis and computation; no independent human acceptance or new Lean proof is asserted. Proposed reuse follows the [project policy](../../../community/reuse-and-credit.md), subject to confirmation of rights and byline before curated inclusion.

A finite-time theorem for a declared positive-coordinate map, not a theorem of universal capture.

## Model and complete image rays

Choose a chronological word of length k with letters T or U, and known odd multipliers a_j >= 3. For a positive input x let e=x mod 2. At tick j use f_j(x)=(m_j x+e)/2, where m_j=a_j on odd inputs for T, on even inputs for U, and m_j=1 otherwise. For all a_j=3, T is the positive shortcut map; U is the complementary positive-coordinate map. The forcing schedule is fixed before the seed is selected. These maps are not an arbitrary additive-impulse model without the coordinate conjugacy.

For every grow mask S, set A_S=prod_(j in S) a_j. There are unique least positive representatives 1<=x_S<=2^k and 1<=y_S<=A_S for which the entire branch is the bijection

    x_S+2^k t -> y_S+A_S t, t=0,1,...

Proof: begin with the ray 1+t -> 1+t. For a ray x+D t -> y+A t, split t=2u+b, b=0,1. A is odd, so the two lifts have opposite input parity. Exactly one realizes each prescribed grow/shrink choice. The new source stride is 2D, and the target stride is m_j A. Since 1<=y+bA<=2A, an even input gives m_j(y+bA)/2<=m_j A; an odd input is at most 2A-1 and gives (m_j(y+bA)+1)/2<=m_j A. The new target is positive. The source representative remains in [1,2D]. Induct to k. This establishes the complete ray, not merely a congruence of its endpoint.

## Exact counts, mean and minimum precision

Let A=prod_j a_j and I_S(Y) be the indicator of Y=y_S mod A_S. Each accepting ray contributes exactly one positive preimage. Thus F(Y)=sum_S I_S(Y) is the exact fiber cardinality. Average over a complete target period A:

    E sum_S I_S(Y) prod_(j in S) t_j = prod_j (1+t_j/a_j),
    E I_S I_H = 1/lcm(A_S,A_H) if gcd(A_S,A_H) divides y_S-y_H,
                  0 otherwise.

The first follows from the progression densities 1/A_S. The second is the generalized CRT. Summing ordered pairs computes E F^2. The same means arise from positive-integer averaging as the window tends to infinity.

For k>=1 the least positive period of F is exactly A. Choose a primitive A-th root of unity zeta. The Fourier sum sum_(Y=1)^A F(Y) zeta^Y receives zero from every proper mask: its modulus A_S is a proper divisor of A and the geometric sum vanishes. The sole all-grow mask contributes the nonzero zeta^y_full. A period D preserves the sum and also multiplies it by zeta^D (or its inverse, depending on shift direction). Therefore A divides D. This is a precision theorem for exact counts at every target, not for aggregated measurements.

For a_j=3 the mean fiber size is (4/3)^k. Uniform selection of a target/preimage pair across one target period makes each grow bit independent with probability 1/4. Uniform target followed by uniform preimage is a different experiment. With multiplier 3, the nested image moduli also imply that the maximum is attained at a least positive branch target: replace a maximizing target by the least representative of a deepest accepting ray, retaining every previous accepting shallower congruence. No global maximum census is included in this package.

## Recovering chronological letters from coarse counts

Assume the known multipliers all share an odd divisor b>=3. Let A_j=prod_(i<=j) a_i and C_j=prod_(i<=j)(a_i+1), with empty products one. F_j is the positive inverse count at depth j. For j>=1 define

    V_j(r)=sum_(1<=y<=A_j, y=r mod b)(F_j(y)-1), 0<=r<b,
    V_0=0.

If the last letter is T let e=1, and if U let e=0. Then

    V_j(r)=a_j V_(j-1)(2r-(1-e) mod b)+C_(j-1) 1_(2r=e mod b).

Indeed the shrink parent is 2y-(1-e); over the class r its excess count repeats the old class sum a_j times (zero for j=1). The grow parent is (2y-e)/a_j when integral, and lies in the required positive parity class. All grow-eligible targets occur in the indicated residue mod b. Their parents visit a complete residue system modulo A_(j-1), since they step by two and the modulus is odd, giving total C_(j-1).

Reduce V_j modulo b. The old contribution vanishes and C_(j-1)=1 mod b. The sole coordinate with residue one identifies e. Subtract its marker, divide by a_j and undo the residue permutation to recover V_(j-1). Recursion determines the entire chronological word. Since sum_r V_k(r)=C_k-A_k for k>=1, b-1 coordinates suffice. For constant a=b=3, any two named conditional means determine the word at known length, but a fixed single class does not: class 0 collides for TTU and UTU, class 1 for T and U, class 2 for TT and UT. This is an exact-data theorem.

A single integer H=sum_r r V_k(r) also suffices. Each marker injected at time j ends at a residue r_j in the final vector after subsequent permutations, with mass C_(j-1) A_k/A_j. Thus H=sum_j r_j C_(j-1) A_k/A_j. Modulo b extract r_k, subtract r_k C_(k-1), divide by a_k, and repeat. Rebuild V_k from the recovered final marker locations and apply the vector decoder. The encoding does not imply robustness to arbitrary noise.

## Weighted residue laws and memory

Weight each inverse pair with mask S by A_S^s for real s. Over a common period lcm(m,A), where m is an odd observation modulus, its aggregate mask share is proportional to A_S^(s-1), so grow choices are independent with probabilities

    p_j(s)=a_j^(s-1)/(1+a_j^(s-1)).

Conditional on S the target is uniform on its congruence class modulo gcd(m,A_S) within the residue space modulo m. This is also the pushforward of a uniform residue by the affine composite modulo m, because its coefficient is 2^(-k) A_S and its offset agrees with the ray. Therefore the weighted target law is exactly obtained by iterating the corresponding finite stochastic affine matrices on a uniform initial residue. The affine choices here define a counting ensemble, not a randomization of a deterministic integer's actual parity path.

Couple two initial residues using the same branch decisions. Their difference after k ticks is 2^(-k) A_S times the starting difference. For m=3^d and all a_j=3 the composite is constant precisely when at least d grows occurred. For any two initial laws their final total variation distance is at most Pr(Bin(k,p(s))<d). The probability is exact for a nonconstant composite, not necessarily the total variation distance itself.

For a prescribed periodic schedule the infinite backward sequence of branch choices reaches its d-th grow almost surely; all earlier residues have then been forgotten. Composing the retained segment forward gives a phase-dependent consistent law. The coupling bound tending to zero proves uniqueness of the periodic family. The number of backward choices has mean d/p(s). Neither this nor the finite matrices prove a real-height stationary tail or capture of every integer.

## Reproduction and context

Run node verify.mjs (Node.js 18+, no packages). The literal inverse enumeration is separate from the ray compiler. Finite controls cover varying multipliers, exact first and second moments, minimal periods, vector/scalar identification, weighted laws and modular coalescence conditions. Compare receipt.json. Counts are finite comparisons, not separate theorems. No maximum-fiber census or original Python/full Lean suite rerun.

These results extend the positive ray and fixed-time counting perspective beyond the already-public parity-lift and inverse-growth records. Classical parity cylinders and inverse trees have established antecedents; see Terras (1976), and D. Applegate and J. C. Lagarias, On the Distribution of 3x+1 Trees, author copy https://websites.umich.edu/lagarias/doc/3x%2B1trees.pdf. The original literature analysis notes a different pruned ordinary-map ensemble. No exhaustive novelty audit, independent human review, or new Lean certification is asserted.
