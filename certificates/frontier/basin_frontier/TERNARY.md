# Ternary refinement of the B1 residue-19 descent screen

Base: c89c4d3c3eb9fa7539163c964bc06fb20064e40b (existing PR #164).
Preserve all previous certificates and the established seven-step map.
This is a conditional descent result for the same selected 54 parent
residues, not a resolution of Issue #7 or ordinary Collatz. The 74
parent residues cited in PR #143 remain excluded throughout.

## New modulus, same source clock

Let M0=2^34. At source clock 35 the previous audit left 2,901,716
residues t0 in (0,M0) undecided. Replace each by three disjoint rays
with source parameter

    t + M v,    t=t0+r*M0, r=0,1,2, M=3*M0, v>=0.

Euclidean division of the old ray parameter by three proves that
these three rays partition the old ray, with no overlap. All earlier
certificates remain valid on their three subrays. The full restricted
domain therefore has 169,869,312 classes at modulus M.

At source clock 35, the initial slope 6M is 9*2^35; parity is fixed
by the intercept through the 35 updates because the slope before
each update is even. The normalized endpoint slope is thus 3^e
with 2<=e<=37. For an integer partner B(cv+d) at a clock l
congruent to 35 modulo seven, matching the slope requires

    c = 2^(l-1)*3^(e-1-j),

where j is the partner's multiplier-three count, 0<=j<=l, j<=e-1.
The admissible clocks are 7,14,21,28,35 (a zero-clock partner
cannot match the odd source slope). Unlike binary refinement,
the bound c<=3*M0 admits additional multiplier counts even at
the same source clock. Search backwards using the exact integer
offset bound of DEEPEN.md, with 0<d<t. A failed search draws no
conclusion about the associated class.

For each accepted row, both source and partner endpoints have
equal affine coefficients and phase and both replays maintain
positive normalized height. Since 0<c<=M and 0<d<t, for every
integer v>=0 the partner parameter is a strictly smaller positive
integer. The earlier conditional induction argument applies
unchanged. Each row is a whole-ray certificate, not a finite test
of example trajectories. The Python sample is supplementary.

The forward arithmetic fits signed 64-bit integers: normalized
heights plus one and slopes are at most
(6*3*2^34+1)*(3/2)^35 < 2^60, including the largest allowed
partner. Doubling or tripling a forward intermediate fits int64.
The inverse search uses signed 128-bit arithmetic; at a node
passing the prune, its value is bounded by the corresponding
forward bound for that prefix. A generated child before pruning
is at most twice that bound; the 35-bit shift and products
6*M*3^35 fit int128. For the slope array the initial exponent
e-1-min(l,e-1) is at most 29. As j decreases, the first slope
exceeding M terminates that loop; the preceding slope bound ensures
the next exponent is less than 35. The separate verifier replays
in signed 128-bit physical coordinates, without inverse search.

## Reproduction and limitations

From this directory with GCC, OpenMP and Python 3:

    python3 run_ternary.py --threads 4

The driver regenerates and audits the previous residual using the
unchanged run_deepen.py. Alternatively, supply --previous-residual
with the exact SHA-256-pinned previously audited residual file
recorded in deepen_receipt.txt. The search emits each new row
(t,c,d,l,a,b,p,0); the last field is reserved and always zero.
The independent verifier checks the entire partition of all
three children of each previous residual, including uniqueness and
membership, strict rank and both physical affine endpoints.
A deterministic sample is replayed with arbitrary-precision Python.
Large temporary certificates need not be committed.

An earlier experiment relaxed the rank only for a finite prefix of
parameters and attempted literal capture of those exceptions; it
found no new rows. We do not rely on that relaxation here (q=0).
No new Lean formalization, human review or global capture is claimed.
AI-assisted derivation, code, and tests at direction of
soRaX-dot-curiou5. Earlier attribution and certificates are unchanged.

## Verified result (2026-12-27 JST)

- Prior coverage at the new common modulus: 161,164,164/169,869,312.
- New disjoint whole-ray certificates: 2,906,305 (all partner clock 35).
- Remaining: 5,798,843; total certified: 164,070,469/169,869,312.
- Coverage 96.586292%, up 1.710906 percentage points; the residual
  fraction fell from 5.124615% to 3.413708%.
- 33.386049% of the preceding residual is now certified.

For example, source 3*2^34*v+25769808915 and partner
2^34*v+8589936305 both reach 31381059609*v+15690532935
in phase 1 after 35 ticks. The positivity, parity and rank checks
apply for all v>=0. See ternary_receipt.txt for the exact hashes
and independent all-row audit. The combined reproduction driver
was syntax-checked; its constituent local search and both audits
were run separately on the SHA-256-pinned preceding residual.
The full release suite and Lean were not run for this extension.
