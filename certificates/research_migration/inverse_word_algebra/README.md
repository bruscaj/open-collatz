# Inverse words and certificate algebra for classical Collatz

**Status:** Public draft for mathematical and attribution review; not an accepted curated result. Project-level credit: Open-Collatz contributors (collection). Result-specific authorship and contribution credit remain subject to confirmation before merge. Material AI assistance was used in proof development, synthesis and computation; no independent human acceptance or new Lean proof is asserted. Proposed reuse follows the [project policy](../../../community/reuse-and-credit.md), subject to confirmation of rights and byline before curated inclusion.

The results below concern the terminating basin, not a claim that this basin is all positive integers.

## 1. The legal inverse language

Let S(n)=n/2 for even n and (3n+1)/2 for odd n. Define B={n>=1: S^k(n)=1 for some k>=0}. The inverse letters D(x)=2x and R(x)=(2x-1)/3 are read left to right; R is legal on positive x precisely when x=2 mod 3. Every legal step stays positive and is an inverse shortcut step. Any word legal from 1 therefore ends in B. Conversely reverse a shortest path to 1 to obtain an inverse certificate for any n in B. Removing the inverse edge 2→1 leaves a rooted tree of these first-hit certificates, with unique canonical word per endpoint. The full inverse graph retains the root cycle; equal endpoints and cancellation of path reversals are different quotients.

A word w of length l with r occurrences of R has rational affine action

    w(x)=(2^l x+b_w)/3^r.

The constant is integral: start (a,b,d)=(1,0,1); D changes (a,b,d) to (2a,2b,d), and R changes it to (2a,2b-d,3d). The final value is integral exactly on one residue class mod 3^r because 2^l is invertible there. This is also the condition for all intermediate states to be positive integers. Indeed, if an R first creates a noninteger whose reduced denominator is a positive power of 3, its 3-adic valuation is negative. D preserves that valuation; R decreases it by one, so no remaining letters can restore integrality. Before such a failure all legal steps preserve positivity. Consequently every word legal at 1 is legal at x exactly when x=1 mod 3^r.

This provides exact reusable guards for a certificate block. It does not yield membership certificates for arbitrary n. Totalizing an illegal inverse letter as a self-loop defines a different action; the affine residue law here concerns the legal inverse language, not that totalized map.

## 2. Why endpoint concatenation is not a monoid

For x,y in B, attempt to run the canonical inverse word of y starting at x. The guard depends on x and the R-count of the word for y. Even adjoining a failure value does not make this operation associative. Example: w_2=D, w_4=DD, w_5=DDDR. The left-associated expression (2*2)*5 is 21, whereas 2*5 is illegal (the final R is applied to 16). Thus 2*(2*5) fails. Typed path composition retains source states and is associative when the paths compose, but endpoint-only products erase those types.

## 3. An ambient multiplicative operation

For positive odd x,y define x circle y=x+y+3xy. Then

    3(x circle y)+1=(3x+1)(3y+1).

Thus the operation is associative, commutative and cancellative on all positive odd integers. If alpha(x)=v_2(3x+1) and U(x)=(3x+1)/2^alpha(x), then alpha(x circle y)=alpha(x)+alpha(y) and U(x circle y)=U(x)U(y). Adjoining 0 as identity identifies this monoid via x→3x+1 with the existing arithmetic congruence monoid M_(4,6)={1} union {m>0:m=4 mod 6}. This is not new factorization theory. E.g. 3 circle 51=7 circle 23=513 and 1 circle 83=3 circle 3 circle 3=333 demonstrate equal products.

Write B_odd for odd members of B and B_6 for members coprime to 6. U(B_odd)=B_6: for m in B_6 choose a>=1 with 2^a m=1 mod 3 and x=(2^a m-1)/3; x is positive odd, U(x)=m and x belongs to B. For a positive odd x, membership of x in B is equivalent to membership of U(x). Hence closure of B_odd under circle is equivalent to multiplicative closure of B_6. Neither closure is proved.

One genuine restricted closure: for J_a=(4^a-1)/3, a>=1, U(J_a)=1 and U(J_a circle y)=U(y). Thus the operation maps a certified y to an explicitly certified new odd seed in the same Syracuse future. It does not enlarge the range to all odd seeds.

## 4. GCD closure is a proof-equivalent goal

Using K. M. Monks's 2006 arithmetic-progression sufficiency theorem, every positive arithmetic progression contains some member of B: apply sufficiency to the orbit of 1. Suppose B is closed under ordinary gcd. For any N>=1, choose x=Na in B from the multiples of N, then y=N+xk in B from the second arithmetic progression. Since gcd(a,1+ak)=1, gcd(x,y)=N, so N is in B. Conversely if Collatz is true, B is all positive integers and is gcd-closed.

Thus universal certificate synthesis for the gcd of two certified numbers would solve Collatz. This equivalence uses an established theorem; it is not a newly established synthesis algorithm. Ordinary gcd is not the rooted-tree meet.

## Reproduce and relate

Run node verify.mjs (Node.js 18+, BigInt, no packages). The script checks the exact guard and affine action, unique congruence class, the concatenation counterexample, shifted product identities and the J_a family on finite ranges. These are regressions alongside the written proofs, not universal testing of B.

References: K. M. Monks, The Sufficiency of Arithmetic Progressions for the 3x+1 Conjecture, Proc. AMS 134 (2006), 2861–2872, author PDF https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf. N. Olsson, C. O'Neill, D. Rawling, Atomic density of arithmetical congruence monoids, Semigroup Forum 108 (2024), https://doi.org/10.1007/s00233-024-10426-w. Earlier shifted-product discussion https://math.stackexchange.com/questions/4740325/ (prior-art pointer, not a proof dependency). 

The [finite parity branch identity](../../../library/topics/finite-parity-words.md) is a related foundation. This note treats guarded reverse actions and a closure target. No originality, Lean certification, external human review or universal convergence is asserted.
