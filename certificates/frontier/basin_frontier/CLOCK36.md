# Short-clock affine joins at source clock 36

Base: 2b551d4333910c44556351ae95a7f336a5da9d55 (PR #164).
Continue the same restricted B1 residue-19 domain of 54 parent
classes, excluding the 74 from PR #143. Preserve all earlier
certificates. This is conditional descent, not global capture.

## Certificate construction

The preceding ternary pass left 5,798,843 residues t0 modulo
P=3*2^34. Split each into the disjoint whole rays with
t=t0 or t0+P and M=2P=3*2^35, source parameter M*v+t, v>=0.
The source clock is now 36. Since 6M=9*2^36 the slope
remains even before each of those 36 updates and thus
the intercept determines parity along the entire ray.
The normalized endpoint is a*v+b in phase 2.

For each admissible short partner clock l in {1,8}, let
S=2^(l-1) and r run through 1,...,S. Compute the
normalized endpoint of B(S*q+r) at clock l, denoted
s*q+y in phase 2. These finitely many rays cover all
positive B parameters, with q>=0; the even-slope
argument makes each endpoint exact for all q>=0.
If s divides a and b-y is a nonnegative multiple of s,
q=(a/s)*v+(b-y)/s is a nonnegative integer. Therefore

    c=S*a/s, d=r+S*(b-y)/s

gives a partner parameter c*v+d. Accept only if
0<c<=M and 0<d<t. Then the partner is positive and
strictly smaller than the source for *every* v>=0.
Replay both complete affine trajectories in physical and
normalized coordinates and compare both coefficients
and the matched phase. The same strong-induction
interpretation as in the preceding contribution applies
where the smaller parameters have the required label.

Test only the two indicated partner clocks; this sufficient
criterion does not establish that an unsuccessful residue
has no descent certificate. This pass performs no inverse
search. The index contains 129 representatives in total.

All initial slopes and positive normalized heights plus one
are bounded by 6M+1. Through 36 ticks they are bounded by
(6M+1)*(3/2)^36 < 2^61. Each tripled intermediate is less
than 2^63, and physical intercepts differ by at most one.
Products used to form a candidate c,d are signed 128-bit.
The separate verifier uses signed 128-bit physical replay
and no index, and checks membership/uniqueness of the
whole partition, including the remaining residues.

## Verified results

At modulus 3*2^35 the prior coverage is 328,140,938
of 339,738,624 classes. The additional disjoint certificates:

| Partner clock | Newly certified classes |
|---:|---:|
| 1 | 2,334,993 |
| 8 | 197,744 |
| Total | 2,532,737 |

Coverage: 330,673,675/339,738,624 = 97.331787%.
Residual: 9,064,949/339,738,624 = 2.668213%.
The new result reduces the preceding residual by 21.838296%.
The restricted coverage increases by 0.745496 percentage points.

Example: source 3*2^35*v+8589939731 at tick 36 and
partner 10460353203*v+871696622 at tick 1 reach the same
normalized state 94143178827*v+7845269598 in phase 2.
These formulas apply for all nonnegative integer v.

## Reproduction and disclosure

From this directory with Python 3 and GCC + OpenMP:

    python3 run_clock36.py --threads 4

Optionally add --previous-residual PATH using the exact
SHA-256-pinned residual recorded in ternary_receipt.txt.
The driver can regenerate that residual via the earlier
scripts and stops if it differs from the recorded hash.
The cached-input driver compiles and executes the search,
runs the separate all-row verifier, samples every 1000th
row in the original arbitrary-precision Python checker,
and prints exact certificate and residual SHA-256 values.
See clock36_receipt.txt for actual executions.

This is an AI-assisted exact finite certificate of additional
whole-ray descent, not a Lean formalization, independent
human review, proof of global capture, or resolution of
Issue #7. Full release-suite checks are not claimed.
No changes to preceding credit, mathematical assumptions,
or scope. AI-assisted contribution at the direction of
soRaX-dot-curiou5.
