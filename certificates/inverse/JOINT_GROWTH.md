# A common-residue improvement of the inverse-growth exponent (attempt)

**Target:** [Issue #18](https://github.com/bruscaj/open-collatz/issues/18), supplementing REL-06 and REL-07. Source pin: [main, de3d64a09fa3031ec3ce967fe72804fd4cf0cea5](https://github.com/bruscaj/open-collatz/tree/de3d64a09fa3031ec3ce967fe72804fd4cf0cea5). This is a written argument with an exact finite check, submitted for review, not an update of the accepted claim catalogue.

## Statement and scope

Use the shortcut Collatz map, n/2 for even n and (3n+1)/2 for odd n,
followed by the next impulse of the periodic word (1,0,-1).
Phase zero is immediately before +1. Let F denote the three-update
phase-zero return; a block is eight returns (24 physical updates).
Safe values are nonnegative at phase zero and positive at phases 1 and 2.

For every safe augmented target (v,i), every M >= 1 and a mod M, and
every launch phase j, there exist c > 0 and X0 such that for X >= X0
at least c X^(1377/2500) positive integers x <= X with x = a mod M
reach (v,i) from phase j. Here 1377/2500 = 0.5508 exactly.

This improves the exponent in the existing [inverse section](../../papers/periodic_forcing/tex/inverse.tex),
whose certified interval is 0.535 < delta < 0.536. The improvement
uses exactly the same 24-step branches, not additional branches or
a sampled average. It relies on the existing eligible attachment and
finite selector arguments. It is about the forced map, not ordinary
Collatz, basin proportions, or an unconditional global capture claim.

## Common-residue mass

Write S = 2^24, L_o = S/3^o, for o = 0,...,8. Retain all certified
children of each odd-count type from REL-06, rather than exactly
the separate minimum m_o of that type. For an eligible parent
y >= 34 with 3 not dividing y, the existing
[growth receipt](growth_certificate.json) records the exact number
N_o(r) of these children for each unit residue r mod 3^(o+1).
Every such child x satisfies F^8(x)=y, 3 not dividing x, x>y, and
x+1 <= L_o(y+1).

All the nine residue arguments must come from the **same** parent:
take R = 3^9 = 19683 and r = y mod R. Define

    Q_s(r) = sum_{o=0}^8 N_o(r mod 3^(o+1)) L_o^(-s).

The old uniform argument used sum_o min_r N_o(r) L_o^(-s).
Moving the minimum outside the sum cannot decrease the bound.
There are only 13122 unit residues modulo R, so the joint minimum
is exactly a finite calculation.

For s = p/q, choose G = 10^9 and nonnegative integers a_o satisfying

    a_o^q S^p <= G^q 3^(op) < (a_o+1)^q S^p.

Thus a_o/G <= L_o^(-s) < (a_o+1)/G. The separate checker determines
the nine integers via binary search and verifies both inequalities.
It then takes the minimum of the integer dot products on the common
grid. For p/q = 1377/2500 the lower-bound numerators are

    104863 192053 351739 644198 1179825 2160808 3957442 7247913 13274292

and the minimum numerator is 1000229136 > G, at residue 8249.
The counts there are (1,4,19,43,68,81,57,32,19). Hence Q_s(r)>1 for
every eligible parent. As a cross-check, at s=11/20 the minimum
lower numerator is 1008045280. At s=5509/10000, the minimum of the
upper numerator sums is 999256733 < G. These exact brackets imply
that the root of min_r Q_s(r)=1 lies strictly between 0.5508 and
0.5509 (the minimum of these finitely many positive strictly
decreasing continuous functions is strictly decreasing and continuous).
The upper bracket concerns only this one-block uniform weighting
method, not an upper bound on the actual inverse-growth exponent.

## Weighted stopping proof

For s=1377/2500 and each eligible vertex y, assign every retained
child of type o probability L_o^(-s)/Q_s(y mod R). The sum of outgoing
probabilities is one, and each edge probability is at most L_o^(-s).
All children are eligible, strictly larger than their parents.
Distinct children have distinct starting residues mod S, because
each starting residue fixes its parity word and forward return.
Equal-depth inverse paths cannot collide by determinism of F^8.
If two paths at different depths collided, returning forward by
the smaller depth would equate the root with a strictly larger
descendant; hence no such collision is possible either.

Fix an eligible root y0 >= 34 and X+1 >= S(y0+1). Let
W = (X+1)/(S(y0+1)). Stop each path when the product P of its
edge factors L_o first reaches W (stop at the root if W=1).
The stopping tree is finite since each L_o >= S/3^8 > 1.
Its leaves have W <= P <= SW, so their values satisfy
x+1 <= P(y0+1) <= X+1. Each leaf has probability at most
P^(-s) <= W^(-s); total leaf probability is one. The leaves are
distinct, so their count is at least W^s.

To transfer to the required progression, use the existing
phase lifts and eligible attachment of REL-07, followed by enough
applications of A(y)=8y+6 to enter y>=34. A preserves the unit
condition modulo 3. For every tree vertex z <= Y the existing
finite selector lemma produces an ancestor x at the prescribed
launch phase and residue, with x+1 <= C(z+1), in at most D
physical steps. C and D depend only on the prescribed progression
and phase, not z. A fixed output x can be assigned to at most
D+1 distinct vertices, since all are among its first D+1 forward
augmented states. Thus the count is at least
((Y+1)/(S(y0+1)))^s/(D+1), for sufficiently large Y. Taking
Y=(X+1)/C-1 gives the asserted uniform-in-X lower bound.
This adapts the stopping/selector proof of REL-07, with normalized
parent-dependent weights replacing the old constant weights.

## Independent finite census

The C++ checker traverses all 2^24 starting residues by forward
iteration, not the original inverse parity-word enumeration. For
each representative r it counts the odd inputs and calculates
c = 3^o r - S F^8(r). Induction on the 24 updates gives
F^8(r+Sk)=F^8(r)+3^o k for nonnegative integers k: before update j
the difference is a multiple of 2^(24-j), so the parities agree.
The child (Sy+c)/3^o, if integral, is congruent to r mod S.
The checker verifies both strict-growth and size inequalities for
each retained offset, so at y>=34 any integral child exceeds y
and is in the nonnegative ray r+Sk.

To count eligible children, solve Sy+c=0 mod 3^o and inspect the
three lifts modulo 3^(o+1); both parent and child must be units.
The result is identical for every parent in the corresponding
residue class. The two methods agree on all 9 group totals
and offset extrema, all 19682 unit-residue entries across the
nine group tables, and 1271626 retained formulas. No individual
minimization or float approximation is used for the new bound.

All retained offsets satisfy -34(S-3^o)<c<=S-3^o, so subsequent
products with modular inverses and parent representatives fit
signed 64-bit arithmetic. During literal replay of a representative
r<S, each nonnegative state plus 2 increases by at most a factor
2 per update; hence states are less than 2^49, before any odd
multiply. For retained rows the additional checked bound y<2^29
makes the offset product S*y fit signed 64 bits. The Python mass
check uses unbounded integers and rejects any mismatch with the
pinned receipt.

From the repository root:

    g++ -std=c++17 -O2 -Wall -Wextra -Werror certificates/inverse/joint_residue_check.cpp -o /tmp/joint-census
    /tmp/joint-census > /tmp/joint-census.txt
    python3 certificates/inverse/joint_residue_growth.py /tmp/joint-census.txt

Expected final lines (plus the weight numerators):

    Matched 9 groups and 19682 residue-count entries; 1271626 formulas
    min mass numerator=1008045280; denominator=1000000000; residue=8249; counts=(1, 4, 19, 43, 68, 81, 57, 32, 19)
    min mass numerator=1000229136; denominator=1000000000; residue=8249; counts=(1, 4, 19, 43, 68, 81, 57, 32, 19)
    min mass numerator=999256733; denominator=1000000000; residue=8249; counts=(1, 4, 19, 43, 68, 81, 57, 32, 19)

The receipt SHA-256 is ad4c4f45d45d94f4f5ff08ace7f878bdf7c118cbe702ce7ec9c04b85f7fa00ed.
The check requires an exact match of every row, not only the
minimum mass or the totals.

## Limits, attribution and next step

This candidate has a written proof and exact computational checks;
it has not been checked in Lean, independently reviewed by a
human, or integrated into the manuscript. No claim of a globally
optimal exponent, full solution of #18, or new priority is made.
Next: review the normalized weight argument and certificate
against REL-06/07, then consider state-dependent potentials
or more branch types. The exception-count upper bound required
for global capture remains open.

Original source: Open-Collatz contributors, *Periodic forcing of
the shortcut Collatz map*, research update 29 November 2026,
inverse section at the pinned revision above. The existing paper
credits Applegate and Lagarias and Krasikov and Lagarias for
residue-dependent classical inverse estimates, and Monks and
Monks et al. for modular backtracing; those methodological
antecedents are retained here. The existing receipt and theorem
are unchanged. This new review candidate is submitted by
soRaX-dot-curiou5, developed, written and computationally checked
with ChatGPT assistance; no independent human review or agreed
new author byline is claimed. The request is for scoped review
before curated inclusion, not automatic promotion of the claim.
