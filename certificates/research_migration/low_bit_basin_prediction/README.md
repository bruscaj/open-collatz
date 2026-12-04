# Limits on predicting the two known forced basins from low bits

**Status:** Public draft for mathematical and attribution review; not an accepted curated result. Project-level credit: Open-Collatz contributors (collection). Result-specific authorship and contribution credit remain subject to confirmation before merge. Material AI assistance was used in proof development, synthesis and computation; no independent human acceptance or new Lean proof is asserted. Proposed reuse follows the [project policy](../../../community/reuse-and-credit.md), subject to confirmation of rights and byline before curated inclusion.

This note counts the two established phased basins of the fixed forcing (+1,0,-1) only. It does not assume that they exhaust all safe seeds. The stronger changing-shell information theorem is intentionally excluded.

Use h=(0,1,1), normalized z=n+1-h_i>=1 at phase i, and positive T/U branch as in the whole-ray model (grow on parity h_i). The cycles through (z,i)=(1,0),(2,0) have exact periods 3 and 9. Write B0,B1 for their disjoint basins.

## Quantitative lower bound

Fix phase i, progression P of positive z congruent to r modulo M=2^b D with D odd, and G>=0. For k>=b, consider any possibly randomized rule depending on z in P intersect [1,X] only through its residue modulo 2^k, with outputs 0,1 or abstain. Let E and A be the expected number of errors and abstentions among members of B0 union B1 only.

Use the already-established inverse-growth theorem for this exact forced map ([REL-07, manuscript inverse growth theorem](../../../papers/periodic_forcing/tex/inverse.tex)): every fixed safe phased target has at least c Y^delta positive ancestors in [1,Y] in every fixed progression and launch phase, for all sufficiently large Y, with c and threshold allowed to depend on the data. The exact delta is the unique positive root of

    sum_(o=0)^8 m_o (2^24/3^o)^(-delta)=1,
    m=(1,4,17,35,57,69,53,32,13), 0.535<delta<0.536.

**Theorem (using REL-07).** There are c>0, Y0 depending on i,P,G, such that when X/2^k>=Y0,

    E+A/2 >= c sum_(j=0)^min(G,k-b) binom(k-b,j) (X/2^k)^delta.

Proof: the initial b branch choices are fixed by P. Select continuations of k-b bits with at most G grows. Each has total g<=b+G, and determines one residue s modulo 2^k, 1<=s<=2^k. Its exact ray sends s+2^k t to y_s+3^g t. In fact the [complete positive-ray theorem](../inverse_fiber_theory/README.md) bounds 1<=y_s<=3^g (the weaker bound <2*3^g suffices). The progression condition imposes t=T mod D, 0<=T<D. Endpoints form one progression modulo 3^g D with initial cutoff bounded by (D+1)3^(b+G). For eligible endpoints y<=X/2^k, their corresponding sources obey s+2^k t<=2^k(1+t)<=2^k y<=X, and preserve their basin labels under the k steps. There are only finitely many endpoint phases, moduli and residues because g is bounded. Apply the fixed-progression inverse-growth theorem to each label, absorbing the bounded cutoff uniformly by reducing the constant and increasing Y0. Each selected residue cell contains at least c(X/2^k)^delta seeds of each label. For label counts u,v, the pure decisions have losses v,u,(u+v)/2 under E+A/2; every mixture has loss at least min(u,v). Sum over disjoint selected prefix cells, whose number is the displayed binomial sum.

The result holds for varying k and varying prediction rules in the stated range. It counts mistakes/abstentions, not an estimated limiting proportion. With k=o(log X), G=0 gives X^(delta-o(1)) as a lower bound up to constants. No formula for the full basin density follows.

## Almost the full bit length is needed for perfect tables

Let K_i(X) be the least k for which some table using k low bits is correct and never abstains on B0 union B1 in [1,X]. For integer X>=1,

    floor(log2 X) <= K_i(X) <= ceil(log2 X).

Proof: 1 and 2 have opposite labels at each phase (check the two known cycles). Apply k shrinking inverse steps from destination phase i+k backwards to phase i to both. Every shrink inverse is y->2y-(1-h_j) and positive. The two sources differ by 2^k, lie in [1,2^(k+1)], and have opposite labels; they agree on the k low bits. If X>=2^(k+1) no k-bit perfect table exists. Conversely at ceil(log2 X) bits every positive source in the window has a distinct residue, so some correct table exists on the known labels. This is existence, not an efficient algorithm for labeling the window.

The same indistinguishability construction works for any fixed positive T/U system with two different labels represented by heights <=H at each phase, giving ambiguous pairs within H 2^k (when the two heights differ by an integer, the common shrink stride gives equal residue).

## Exact finite illustration

At phase zero, every z in [1,4096] reaches one of the two known cycles in the bounded replay. Each row minimizes a different objective over all low-bit tables.

| Bits | Minimum errors without abstention | Minimum abstentions with zero errors |
| ---: | ---: | ---: |
| 3 | 1940 | 4096 |
| 6 | 1818 | 4096 |
| 9 | 1480 | 4064 |
| 11 | 1044 | 2088 |
| 12 | 0 | 0 |

The checker uses signed physical shortcut dynamics with the impulses, then shifts coordinates; it independently checks cycle periods, 78 ambiguous pairs, 1533 prefix cylinders, and whole-ray lift identities. Run node verify.mjs; see receipt.json. The finite example is not used to infer the exponent. The REL-07 dependency remains at its existing public analytical and exact certificate scope, not promoted to a new Lean theorem.

No claim that all future windows classify, no claim of a limiting full label distribution or proof of classical Collatz. The stronger analytic transfer with k=O(log log X) depends on a separate uniform shell law and has not been migrated in this batch.
