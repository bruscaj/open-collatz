# First coefficient crossing and actual first descent

**Status:** Public draft for mathematical and attribution review; not an accepted curated result. Project-level credit: Open-Collatz contributors (collection). Result-specific authorship and contribution credit remain subject to confirmation before merge. Material AI assistance was used in proof development, synthesis and computation; no independent human acceptance or new Lean proof is asserted. Proposed reuse follows the [project policy](../../../community/reuse-and-credit.md), subject to confirmation of rights and byline before curated inclusion.

Classical Collatz; a reproducible bounded-horizon adaptation of classical stopping-time methods. No universal stopping-time, priority or novelty claim.

On positive integers let the shortcut map S be n/2 for even n and (3n+1)/2 for odd n. Let q_i count odd inputs among the first i shortcut steps. Define the first coefficient crossing tau(n) = min{i >= 1 : 3^q_i < 2^i}, and actual first descent chi(n) = min{i >= 1 : S^i(n) < n}; an empty minimum is infinity. The launch n=1 is excluded from the theorem.

## Proposition

For every integer n >= 2 with tau(n) <= 4096, chi(n) = tau(n).

This certifies an infinite union of parity classes, not every positive seed and not a bound that forces a coefficient crossing.

## Proof and finite certificate

For a fixed parity word of length i, S^i(n) = (3^q_i n + c_i)/2^i on its legal residue class. Start c_0=0; an even digit leaves c unchanged, and an odd digit changes c to 3c+2^i. Thus c_i >= 0, and chi(n) cannot precede tau(n).

An even launch descends at step one. For a first-crossing word with q>=1 odd inputs and length k, its last step is even and 2^(k-1) <= 3^q < 2^k. Set k_q = bitlength(3^q). If t_j is the zero-based position of odd input j+1, then 2^t_j <= 3^j because no earlier coefficient crossing occurred. Consequently t_j <= bitlength(3^j)-1, and the affine offset at the crossing is bounded by

    c_k <= A_q = sum_{j=0}^{q-1} 3^(q-1-j) * 2^(bitlength(3^j)-1).

Compute A_0=0 and A_(q+1)=3 A_q + 2^(bitlength(3^q)-1) exactly. A failure to descend at the first crossing implies

    n <= floor(A_q / (2^k_q - 3^q)).

There are 2,584 positive q with k_q <= 4096. Their maximum bound is 620,858, attained at q=2,301 and k_q=3,647. Thus every possible failing seed n>=2 lies in [2,620858]. The supplied exact checker enumerates that entire finite interval and compares the actual value at each first crossing against the original seed. It checks 620,857 launches and 2,165,601 shortcut steps, with zero failures; every checked seed has a first crossing, the latest at 173 steps for n=381,727. This proves the scoped proposition.

## Consequence: exact first-descent survivor counts

Every length-h parity word has exactly one residue modulo 2^h: lift a prefix residue by 0 or 2^i; the next affine value differs by the odd number 3^q_i, so exactly one lift gives each next parity.

For h<=4096 and n>=2, chi(n)>h iff tau(n)>h. Therefore every consecutive block of 2^h integers starting at >=2 contains exactly V_h actual survivors, where b_(0,0)=1, out-of-range terms are zero, and

    b_(h,q) = 1_{3^q >= 2^h} (b_(h-1,q) + b_(h-1,q-1)),
    V_h = sum_q b_(h,q).

For h=8,16,32 the counts are 19, 2114, 41347483. The exact integer V_4096 has bit length 3877, giving surviving fraction strictly below 2^(-219) in a complete period of size 2^4096. That full-period density does not bound the least surviving seed and cannot exclude all survivors.

## Reproduce

Run `node verify.mjs` (Node.js 18 or later, no packages). The checker uses exact BigInt for the envelope, finite sources, ballot counts and direct full-block comparisons. Compare its output with `receipt.json`. Earlier work included other results and a separate checker; this note makes no claim to reproduce them.

## Literature and scope

This is a classical stopping-time construction, not a new general approach or a record. Relevant references: R. Terras, *A stopping time problem on the positive integers*, Acta Arith. 30 (1976), 241–252, DOI 10.4064/aa-30-3-241-252; C. J. Everett, *Iteration of the number-theoretic function f(2n)=n, f(2n+1)=3n+2*, Adv. Math. 25 (1977), 42–45, DOI 10.1016/0001-8708(77)90087-1; O. Rozier and C. Terracol, *Paradoxical behavior in Collatz sequences*, arXiv:2502.00948v1. No priority or computational-record claim is made. External computational ranges are not dependencies of this certificate.

No Lean proof, independent human review, universal coefficient-crossing statement or proof of the Collatz conjecture is claimed. AI assistance was used for proof development, review and code; result-specific attribution is pending review.
