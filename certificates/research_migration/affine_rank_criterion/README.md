# A finite affine-menu criterion for eventual rank decrease

**Status:** Public draft for mathematical and attribution review; not an accepted curated result. Project-level credit: Open-Collatz contributors (collection). Result-specific authorship and contribution credit remain subject to confirmation before merge. Material AI assistance was used in proof development, synthesis and computation; no independent human acceptance or new Lean proof is asserted. Proposed reuse follows the [project policy](../../../community/reuse-and-credit.md), subject to confirmation of rights and byline before curated inclusion.

This theorem decides a specific rank ansatz for a supplied finite bank of legal transfers; it does not construct that bank.

## Statement

Let I be a nonempty finite type set of size n. A selected edge e:i->j has affine target f_e(x)=a_e x+b_e with rational a_e>0 and b_e, on an unbounded source domain. For actual capture use, each edge must separately prove positivity, guard legality and that capture of the target implies capture of the original source. The theorem below is algebraic and tests the selected inequalities even if the guards cannot concatenate.

A rank R_i(x)=w_i x+c_i, w_i>0, strictly decreases eventually on e exactly when

    w_i>a_e w_j, or
    w_i=a_e w_j and c_i-c_j>w_j b_e.

This is just the sign of the affine rank difference on an unbounded positive domain. Compose every edge-distinguished simple directed cycle C in traversal order, x->A_C x+B_C.

**Theorem.** The following are equivalent:

1. A positive-slope real phase-affine rank decreases eventually on all selected edges.
2. Every simple directed cycle has A_C<1, or A_C=1 and B_C<0.
3. Such a rank exists with positive integer slopes and nonnegative integer offsets.

## Proof

Necessity: each inequality gives w_i>=a_e w_j. Multiply along a cycle to obtain A_C<=1. If A_C=1 then every leading inequality on that cycle is equality. The strict offset inequalities sum to 0>sum_e w_target(e)b_e = w_start B_C, using w_i=a_e w_j on the cycle. Thus B_C<0.

Sufficiency: choose w_i as the maximum product of gains of any directed path starting at i, including the empty path of product one. Removing a cycle cannot lower the path gain, since all simple-cycle products are <=1. The maximum is attained by a path of length <=n-1, is rational and >=1. Prepending an edge proves w_i>=a_e w_j.

Restrict to tight edges with equality. Every tight simple cycle has gain one and negative sum of weighted biases w_j b_e, by the same cycle identity. Let D>=1 be a common denominator of all tight weighted biases (D=1 for none). Shift each tight edge bias by epsilon=1/((n+1)D). A negative simple-cycle sum was <=-1/D, and gains at most n epsilon, so is still negative. Choose c_i as the maximum sum of shifted biases over tight paths starting at i, allowing the empty path. Removing a closed subwalk cannot lower that sum, so a path of length <=n-1 attains the finite nonnegative rational maximum. Prepending a tight edge gives c_i>=w_j b_e+epsilon+c_j, which is the strict offset inequality. Other edges already have strict leading decrease. Multiply all w_i,c_i by a common denominator to obtain the integer rank. This also handles isolated vertices. The empty graph with no vertices has vacuous rank conditions.

## Exact decision algorithm and finite exceptions

Synchronous max-product path relaxation starting from ones computes the weights in at most n-1 improvement rounds if all gain cycles are nonexpanding; improvement on round n rejects an expanding cycle. On tight edges perform max-sum relaxation with shifted biases starting from zero. A nonnegative original tight-cycle sum becomes positive after the shift, whereas negative simple-cycle sums stay negative. Improvement on round n rejects. Each stage uses O(n |E|) rational arithmetic edge relaxations. For binary-encoded rational data the bounded path lengths and common denominators give polynomial bit lengths. This is a fixed-policy decision algorithm, not an efficient search of all alternative policies.

For finitely many available options on each atom, one common rank eventually decreases on some available option at every sufficiently large launch iff a single option per atom can be selected that passes the test: beyond a common threshold every affine rank difference has fixed sign, so an eventually successful choice must be among the eventually decreasing options. The statement does not extend to infinite, parameter-dependent menus.

On a legal ray x=M t+r, t>=t0, if a selected rank difference is P t+Q with P>0, exactly the integers t0<=t<=floor(-Q/P) can fail strict decrease. A constant positive difference has no exceptions. Check finite boundaries separately. Well-founded induction on the integer rank can use the verified transfer implication only after all residual domains, finite exceptions and an ambient entry theorem are supplied.

## Neutral cycle and physical merger

For i->j by 2x+1 and j->i by (y-3)/2, the composite is x-1. R_i=2x+2, R_j=y drops by one per edge on the positive legal domains. Changing -3 to -1 gives identity composite, which fails the criterion. A graph obstruction may be purely algebraic when guards prevent following the same cycle physically.

In the positive T/U coordinate (T grows on odds, U grows on evens, map (m z+e)/2 with m=3 or 1, e=z mod 2), use the fixed chronological word UUUTUUT, phases 0 through 6. At phase 3, start at z=96t+30 and z'=96t+27 for t>=0. The respective five-step affine paths are

    (96,30),(48,15),(24,8),(36,12),(18,6),(27,9)
    (96,27),(144,41),(72,21),(36,11),(54,17),(27,9),

where each pair denotes coefficient and intercept in t. Every input coefficient before a step is even, so parity is fixed throughout each ray, and the two paths end at the same positive phased state (phase 1). In coordinates z=3m the original launch m=32t+10 has the smaller partner m-1. This is a legitimate neutral transfer in this positive model, with slope one and negative bias. The reverse transfer is also a common-future implication but cannot be required simultaneously by a strictly decreasing rank.

## Reproduce and limits

Run node verify.mjs. The exact rational relaxation is compared to separate cycle enumeration on 10,000 exhaustive two-type graphs, 2,048 deterministic seeded graph cases (not claimed distinct or uniformly sampled), and two neutral controls. Every accepted integer rank is checked directly; both physical paths are propagated symbolically, not inferred from samples. The algorithm implements the displayed mathematical criterion, not an independently human-certified proof.

Difference-constraint path relaxation is classical, e.g. MIT 6.046J notes on difference constraints, https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/. This note generalizes the scope of particular public direct-return rank barriers, not the actual physical classification. The uniform-clock compiler, optimal menu selection, and precision-rate questions are outside this note. No new Lean run or external priority claim.
