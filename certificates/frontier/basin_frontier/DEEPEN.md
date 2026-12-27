# Extend the residual B1 descent screen (Issue #7, existing PR #164)

Base of this extension: 9cc29f2251ce821bf4128a06f7285270007e21d7.
Keep the model, coordinates, exclusions and earlier certificates of
lifts19.py and lifts19_refinement.py unchanged. This investigates only
the 468,630 residual classes of the selected 54 parent classes at
modulus 2^31; the 74 parent classes from PR #143 remain excluded.
Not a proof of global capture or ordinary Collatz convergence.

## Exact inverse-rank criterion

B(t) launches in phase 1 with normalized positive height 6t. Fix a
source ray t+Mv, v>=0, M=2^(k-1). After k ticks its normalized state
is av+b in phase (1+k) mod 7. The slope a is 3^e: the initial
slope is 6M=3*2^k and each tick divides by two and multiplies by
either one or three.

For a partner B(cv+d) at clock l with j multiplier-three ticks,
matching slopes requires 6c*3^j=2^l*3^e. For l>=1, integrality gives
j<=e-1 and c=2^(l-1)*3^(e-1-j). Restrict to 0<c<=M and
l congruent to k modulo seven. At l=0 the odd source slope cannot
equal 6c. For each admissible pair (l,j), search backwards from b
using the normalized recurrence: at phase p, a multiplier-three
step has input bit H[p], and a multiplier-one step has input bit
1-H[p]. Undo the step at clock l by (2b-H[l mod 7])/3, if integral,
or 2b-(1-H[l mod 7]), respectively. Track the exact remaining
multiplier-three count. The base intercept must be 6d with
0<d<t. This is a sufficient certificate, not an assumption
that all residual rays admit a match.

For pruning, let O[r,j] be the maximum numerator offset achievable
after r ticks with j multiplier-three steps, ignoring parity
constraints. Start O[0,0]=0. With h=H[r mod 7], append either
step: O goes to O+(1-h)2^(r-1) or 3O+h*2^(r-1).
At a backwards node (y,r,j), a start d<t would require
2^r y <= 6(t-1)3^j + O[r,j]. Reject only if that inequality fails.
No real-valued estimate is used. This bound is an optimization;
positive results do not rely on its completeness.

Every candidate is replayed on the entire affine ray in both
signed physical and normalized coordinates: check each slope is
even before the step, intercept safety, endpoint coefficients
and phase, and 0<c<=M, 0<d<t. Therefore source and partner
merge, and the original parameter strictly decreases for every
integer v>=0, including v=0. Strong induction may use the
result wherever smaller parameters have the required capture label.

At clock 32 the prior search already checked 4 and 11; the new pass
tests 18,25,32. At later clocks split only the surviving residues,
test all nonnegative phase-compatible partner clocks up to the
source clock, and accept at most one certificate per residue.
The source residues remain disjoint under binary refinement.
Only actual replayed certificates are counted, regardless of
whether the inverse search finds every possible partner.

Integer bounds: for tested clocks k<=35, normalized heights plus
one and positive slopes are bounded by (6*2^34+1)*(3/2)^35
(< 2^58); physical heights differ by at most one. A reverse node
passing the prune has the same bound for its remaining prefix,
so doubling before pruning a child is safe in signed 64-bit
arithmetic. Numerator pruning products and powers are evaluated
using signed 128-bit integers; even 6*2^34*3^35 < 2^93.
All counts and source moduli fit signed 64-bit integers.
The driver restricts the tested domain to clocks 32--35.

## Reproduction

From this directory, with Python 3 and GCC supporting C++17 and
__int128:

    python3 run_deepen.py

The driver runs the unmodified prior checker to regenerate the
residual, then invokes deepen.cpp and independently replays each
new emitted row with the earlier Python signed physical affine
checker. It checks each new row belongs to the current residual,
removes it once, refines only unresolved classes, and compares the
complete final residual against the C++ output. Large temporary
row files are removed; the receipt records counts and exact
verification outcomes. Use --limit 32, 33 or 34 for shorter runs.

No proof that all remaining classes admit descent, no Lean proof
or independent human review. The new scope uses the established
project model and PR #143 exclusion; credit and AI disclosure
from the earlier PR are unchanged. New algorithm, proof and
validation ChatGPT-assisted at direction of soRaX-dot-curiou5.

## Verified result

| Source clock | New disjoint classes at this modulus | Remaining | Cumulative coverage (restricted domain) |
|---:|---:|---:|---:|
| 32 additional partners | 14,155 | 454,475 | 6,623,413 / 7,077,888 |
| 33 | 76,262 | 832,688 | 13,323,088 / 14,155,776 |
| 34 | 40,606 | 1,624,770 | 26,686,782 / 28,311,552 |
| 35 | 347,824 | 2,901,716 | 53,721,388 / 56,623,104 |

At the common modulus 2^34, this adds
14,155*8 + 76,262*4 + 40,606*2 + 347,824 = 847,324
whole classes to the previous coverage 6,609,258*8.
The coverage rises from 93.378957% to 94.875385%; 5.124615%
of this restricted domain is undecided by the screen. A new
whole-ray example at clock 32: source 2^31*v+106643 and partner
859963392*v+42702 at clock 18 meet at 129140163*v+6414,
phase 5, for every v>=0.

The old main was rerun in full with the output residual captured;
it exactly matched the independently reconstructed prior residual
from the previous accepted rows. The C++ full run and Python audit
were executed as separate steps; see deepen_receipt.txt. Every one
of 478,847 new rows passed both C++ replays and the Python audit.
The combined driver reproduces those steps without relying on a
saved residual. No new PR is needed; this is an extension of #164.
