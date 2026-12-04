# A ceiling for one-step minimum-over-lifts inverse potentials

**Status:** Public draft for mathematical and attribution review; not an accepted curated result. Project-level credit: Open-Collatz contributors (collection). Result-specific authorship and contribution credit remain subject to confirmation before merge. Material AI assistance was used in proof development, synthesis and computation; no independent human acceptance or new Lean proof is asserted. Proposed reuse follows the [project policy](../../../community/reuse-and-credit.md), subject to confirmation of rights and byline before curated inclusion.

This is an impossibility result for one exact proof format, not a bound on every possible inverse-growth argument.

## Operator

Let P>=1, d>=1, M=3^d; phase p is modulo P. For each phase q fix an integer Q_q. Let f(p,r)>0 for residues r modulo M. For 0<=a<1 and b>0 define

    (Tf)(p,r)=a f(p-1,2r-Q_(p-1) mod M)
       +1_(3 divides r) b min_(j=0,1,2) f(p-1,2r/3+j M/3 mod M).

The minimum is over the three possible lifted residues of the grow inverse. The operator here is defined on all phase/residue types, not on a selected subset of arithmetically justified types.

**Theorem.** If a+b/3<=1, then no strictly positive f satisfies f<=Tf pointwise at any finite d.

## Proof

Let S=sum_(p,r) f(p,r)>0. The shrinking map permutes residues (two is invertible modulo M). For r divisible by three, 2r/3 modulo M/3 runs once over every residue modulo M/3. Each triple of lifted residues is therefore used once at each source phase. Replacing minima by averages gives

    sum_(p,r) (Tf)(p,r) <= (a+b/3) S.

If the coefficient is less than one, summing f<=Tf contradicts S>0.

At equality the summed inequality must itself be equality. Since b>0, the minimum equals the mean in every lift triple. Thus all three f values agree and f descends to a strictly positive function g on residues modulo M/3.

For d>=2 consider the three parent residues r=u+k M/3, k=0,1,2, representing each u modulo M/3. Their left sides and shrink values agree in the coarser function. If 3 does not divide u, all three grow terms are absent. If 3 divides u, their grow arguments in the coarser function are 2u/3+2k M/9 modulo M/3. These form the three distinct lifts because two permutes residues modulo three. The original inner minimum is immaterial after factoring through the coarser residue, since all its terms differ by M/3. Taking the minimum of the three parent inequalities therefore gives the same operator subsolution g<=Tg at precision d-1, with Q reduced to the new modulus.

Iterate to d=1. The equality condition then makes f(p,r)=c_p independent of r. On a residue not divisible by three there is no grow term, so c_p<=a c_(p-1). Multiplying the P inequalities contradicts c_p>0 and a<1. This proves the theorem, including the critical equality case.

## Application to the ideal factors

For inverse height factors 2 and 2/3 and exponent gamma, take a=2^(-gamma), b=(3/2)^gamma. At gamma=1 their sum a+b/3 equals one. Thus increasing finite ternary precision alone cannot certify this endpoint using the stated robust one-step operator. The function a+b/3 is strictly convex in gamma and equals one at 1 and 2, so the obstruction also covers 1<gamma<=2. This makes no assertion for arbitrary gamma outside that interval.

The result leaves other methods available: higher-step dependencies, nonlocal potentials, height-dependent weights, and smaller domains with a separately proved applicability theorem. It does not disprove linear predecessor growth, nor show that a single orbit fails to converge.

## Reproduction and limits

Run node verify.mjs. For the rational coefficient pairs (1/2,1) and (1/2,3/2), enumerate all f values in {1,2} at (P,d)=(1,1),(1,2),(2,1), and all relevant offsets Q modulo M. Verify the summed inequality, its equality condition and absence of a positive subsolution in these finite controls. A boundary a=1,b=0 control is feasible; the strict a<1 hypothesis matters. All tested integer operations are within the exact range of JavaScript integers. The mathematical averaging and reduction proof, not this bounded census, proves the unrestricted theorem. No new Lean proof, independent human review, or external priority claim; AI-assisted synthesis.
