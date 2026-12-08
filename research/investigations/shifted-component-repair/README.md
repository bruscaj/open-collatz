# Shifted component-label repair: reduction to three normalized levels

**Review inquiry.** Written conditional reductions and exact affine certificates, not a proof of Collatz. Material AI assistance was used. Result-specific authorship, reuse confirmation, literature correspondence and independent mathematical review are pending. This is not a curated accepted result.

## Model and equivalent assertion

Let T(n)=n/2 on even positive integers, (3n+1)/2 on odds. Let c be any F_2-valued invariant component label, c(T(n))=c(n), and set a(m)=c(m-1) for m>=2 and q(m)=a(m)+a(2m) in F_2. Ordinary and legal reverse edges preserve c. Hypothetical Q+ edges n -> 2n+1 incur debt q(n+1); their reversals Q- incur q((n+1)/2) on odd n with positive endpoint. These are NOT actual Collatz edges.

T(2m-1)=3m-1 gives a(2m)=a(3m) and q(2m)=q(3m) for m>=1. Normalize q(2^i 3^j u) to q(2^(i+j)u), gcd(u,6)=1; its normalized level is s=i+j. This is not a height rank.

The conjecture is equivalent to vanishing of q(2^s u) for s in {2,3,4}, all positive u coprime to 6, and **every** invariant binary label c. The forward implication is constancy of c. For the reverse implication use the next two reductions.

## Conditional contracting macros

Assume q vanishes for every normalized level at least two. In particular every Q edge whose parameter is divisible by 4, 6 or 9 preserves c.

inherited_relaxation_audit.py covers all 256 unit residues r modulo 384 with an exact affine word on n=384h+r, h>=0 except h>=1 when r=1. It checks fixed parity of T, integral positive odd G_e(x)=(2^e x-1)/3 (so T^e(G_e(x))=x), positivity of all intermediate states, and Q parameters >=2 divisible throughout each cylinder by 4, 6 or 9. The output is a positive unit modulo 3 at most 10n/11. Every affine bound is checked at the least h and at the leading coefficient, proving it throughout the infinite cylinder. Thus strong induction on the units gives c(n)=c(1). A positive multiple of 3 reaches a unit by halving to an odd integer then applying T. Taking c to be the indicator of the component of 1 proves the desired conditional connectivity: in a deterministic functional graph, undirected connectivity is equivalent to intersection of forward orbits, and 1 is periodic. The separate unit-tripling relaxation in that script is not needed for this implication.

## High-level debt elimination

multidebt_audit.py propagates the entire affine cylinder M=2^S h, h>=1, from M-1 through zero-debt ordinary edges and formal XOR Q obligations. With 128|M the endpoint is 3^6 M/128-1, which normalizes to M/2-1 using a(2m)=a(3m). The four normalized obligations give

    q(M/2) = q(144M-28) + q(2187M/8-52)
           + q(648M-124) + q(768M-140).

All four children have level 2. There are 46 macro operations, four hypothetical Q edges, and 59 actual shortcut edges counting expanded inverses before normalization.

With 64|M the endpoint 3^5 M/64-1 similarly gives

    q(M/2) = q(96M-28) + q(729M/4-52)
           + q(729M/2-104) + q(768M-220) + q(384M-104).

The levels are 2,2,3,2,3. There are 44 macro operations, five Q edges and 55 actual shortcut edges before normalization. The checker proves all positive affine guards and fixes the valuations of every debt by divisibility of its coefficient and constant.

For a normalized m=2^s u use M=2m. The first identity reduces every s>=6 directly to four level-two debts. The second reduces s=5 to levels 2 and 3. Combined with the macro system this proves the equivalence stated above. The three base levels remain open.

## Partial descending rank

For 128|M the two right-hand sides have equal XOR. Orient the nine-term relation at q(768M-140). Evaluate the second at 3M/2 and compare with the first, using q(3M/4)=q(M/2); two terms cancel, giving

    q(648M-124)+q(768M-140)+q(2187M/4-104)
      +q(1152M-220)+q(576M-104)=0.

Orient this relation at q(576M-104). Both rules strictly decrease the integer weight W(m,s)=2^(s-2)m on the normalized base levels. The critical competing rank in the first is 768M-208, 68 below its target; in the second it is 1152M-220, 12 below its target. Their leading coefficients force the level-3/level-2 constant weight ratio to be both at most and at least 2. The lexicographic rank (1_{s>=5}, W(m,s)) thus handles the high-to-base compiler and these two orientations. No coverage of every base parameter has been shown. audit.py supplies further one-debt resets and debt_rank.py checks a commuting-square relation, likewise limited to its stated family.

## Reproduction and boundaries

Run Python 3 with assertions enabled, standard library only, in this directory:

    python audit.py > /tmp/stage_transfers.csv
    cmp stage_transfers.csv /tmp/stage_transfers.csv
    python multidebt_audit.py > /tmp/multidebt_transfers.csv
    cmp multidebt_transfers.csv /tmp/multidebt_transfers.csv
    python debt_rank.py > /tmp/debt_rank.csv
    cmp debt_rank.csv /tmp/debt_rank.csv
    python inherited_relaxation_audit.py > /tmp/inherited_relaxation.csv
    cmp inherited_relaxation.csv /tmp/inherited_relaxation.csv

Four original source files and four matching receipts are included; all four stdout files were freshly reproduced byte-for-byte. audit.py also prints 4,191 compiler instances and negative-control trajectories. In the different positive shortcut 3x-1 map, 125 and 249 reach different cycles and its shifted debt q_-(124) can be nonzero. It is a negative control, not a counterexample to the 3x+1 conjecture.

The exact affine checks support the conditional identities, not universal mortality or Lean certification. Exploratory failed searches are not needed for the stated identities. A full independent mathematical review of the operation words, induction and normalization and source-specific priority assessment remains necessary. Compare the [literature guide](../../../library/literature/README.md) on sufficient sets and rewriting. This optional inquiry does not establish a research priority or displace independent classical literature.
