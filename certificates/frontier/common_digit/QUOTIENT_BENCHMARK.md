# First-arm quotient: exact fusion benchmark and a slowdown

## Result and scope

For the three normalized arms `(u,u+1,u+2)`, starting at phase zero of
`H=(0,0,0,1,0,0,1)`, the first-arm quotient reproduces the **entire exact
quotient-state distribution** of full source-cylinder propagation at every
horizon from zero through fourteen physical ticks. At fourteen ticks the
symbolic-fusion probability is

\[
\frac{1640}{16384}=\frac{205}{2048},
\]

and the not-yet-fused mass is `1843/2048`. The latter is an exact event
probability, not a numerical uncertainty bound or evidence of eternal
noncoalescence.

For this fixed triple, almost-sure eventual symbolic fusion already follows
from the existing written [pair argument](../paired_recurrence/PROOF.md): apply
its results to the first/second and first/third arms and intersect the two
probability-one events. The source also gives a polynomial/logarithmic tail;
a union bound retains its order
`C*log(n+2)^(3/2)/(n+1)^(1/4)` for this fixed triple. The source explicitly warns
that its constants can be very large and are not calibrated practical cutoffs.
This is an application of that written argument, not a new independent theorem
audit or Lean proof. The target here is a useful finite-horizon joint law and
effective tail/truncation constants, not discovering that the eventual
probability is one.

The quotient reduces the final retained state count from **15,700 identical
complete-state classes to 6,114 quotient states**, and approximately halves the
number of child transitions. It nevertheless **slows this implementation**:
the measured median time to compute the native fusion result and counts is
`0.2468 s`, versus `0.06199 s` for complete-state aggregation and `0.05049 s`
for raw cylinder propagation. Rational arithmetic and hashing cost more than
the saved updates here. Peak traced Python allocation is lower among these
retained-layer methods. A separate integer-affine streaming depth-first
baseline computes the fusion probability with only fifteen live stack entries
at depth fourteen, a median `0.04679 s`, and only **8,296 traced bytes** in its
separate memory pass, far less than any retained-layer method.
Consequently the quotient has no demonstrated task-level memory advantage
either. These are local observations with the methodology below, not portable
runtime bounds.

This is a bounded continuation of [issue #17](https://github.com/bruscaj/open-collatz/issues/17),
using the public [common-digit derivation](PROOF.md) at source
`050e1f0f5955495035465395b6597954726ab73c`. It uses no private mathematical
inputs. The quotient is a standard change of coordinates and an exact
aggregation argument; no literature-priority claim is made. It does not
establish capture, a long-time limit, or a numerical advantage for LLM agents.

## 1. Exact quotient and its domain

The complete state is the phase together with a fixed ordered list of arms

\[
z_i=a_i u+b_i,\qquad a_i>0\text{ odd},\quad b_i\in\mathbb Z.
\]

All arms share the source parameter, schedule, phase and physical clock. The
positive domain and its finite cutoff remain as in the earlier proof. Use the
first arm as the coordinate `x=z_1` and write

\[
z_i=\alpha_i x+\beta_i,\qquad
\alpha_i=\frac{a_i}{a_1},\quad
\beta_i=b_i-\alpha_i b_1.
\]

The first arm is identically `(alpha_1,beta_1)=(1,0)`. Retain the phase and arm
order; do not sort or independently reorient the arms. Reduced `alpha_i` has
positive odd numerator and odd denominator. Every `beta_i` has odd denominator.

Work in the rational numbers whose denominators are odd. Their parity is
well-defined: for a reduced rational `c/d` with `d` odd, its residue modulo two
is `c mod 2`, since the residue of `d` is one. It is **not** the parity of its
floor or a floating approximation. For example, `1/3` is odd in this sense,
even though its floor is zero.

If `e=x mod 2`, define

\[
r_i=(e+\beta_i)\bmod 2,\qquad
m_i=\begin{cases}3&r_i=H_p,\\1&r_i\ne H_p.\end{cases}
\]

For the first arm, `r_1=e`. From the normalized branch rule,

\[
x'=\frac{m_1x+e}{2},\qquad
z_i'=\frac{m_i(\alpha_i x+\beta_i)+r_i}{2}.
\]

Eliminating `x` gives the closed quotient update

\[
\boxed{\alpha_i'=\frac{m_i}{m_1}\alpha_i,\qquad
\beta_i'=\frac{m_i\beta_i+r_i-\alpha_i'e}{2}.}
\]

The first arm remains `(1,0)` and the phase advances by one. Each `alpha_i'` is
again a positive odd-over-odd rational. The numerator of `2 beta_i'` is even
in the odd-denominator rational ring, because modulo two it is

\[
\beta_i+r_i-e=\beta_i+(e+\beta_i)-e=0.
\]

Thus `beta_i'` still has odd denominator. Exact `Fraction` arithmetic implements
this invariant and checks the denominator after each update.

### Why the quotient preserves the specified probability law

Conditional on a complete source history, the current free parameter is Haar
uniform in its remaining binary digits. Since `a_1` is odd, the map
`u -> a_1 u+b_1` is a bijection preserving that measure. The next first-arm
parity `e` is therefore fair. The map from a full-state source digit `j` to
this quotient digit is exactly

\[
e=(j+b_1)\bmod2.
\]

Two complete states with the same quotient can have different `b_1` parities;
this swaps the labels of their two equally weighted children and does not
change the destination probabilities. The displayed quotient formula depends
only on the quotient state and `e`. Hence projecting either complete-state
transition kernel gives the same quotient kernel. Induction gives equality
of the full projected distributions at every finite horizon.

This is exact aggregation for the named observable, rather than an approximate
state compression. All-arm symbolic fusion occurs exactly when every quotient
arm equals `(1,0)`. The equivalence preserves equality of affine functions at
the same phase and clock. An isolated coincidence at one source integer is a
different event.

Haar measure refers to source cylinders; it does not assert random behavior
of a fixed positive integer. For any finite horizon, the symbolic-fusion flags
have the stated frequencies over a complete binary residue block chosen above
the positive cutoff. The quotient does not retain that absolute cutoff or the
original physical coordinate, so it is not an unrestricted integer-state
simulation or a replacement for the safety proof.

### Information deliberately absent

Absolute arm slopes and offsets are discarded. In particular, an unmarked
quotient state does not contain the first arm's absolute growth count. It does
not by itself reconstruct absolute growth trajectories, first-arm height,
capture labels or fixed-integer trajectories; those require further information
and a separate justification.

Some distributional summaries can still be recovered using an additional
proved marginal law, without adding a state coordinate. For the named triple,
each arm's growth count is binomial, and relative slopes determine growth-count
differences. The [growth-summary follow-up](GROWTH_SUMMARIES.md) uses these facts
to recover the covariance matrix and the exact total-variation distance to the
diagonal binomial law. The fusion timings and output contracts in this benchmark
do not include that separate observable calculation. Equal growth counts alone
do not imply symbolic fusion and do not justify the streaming stopping rule.

## 2. Three distribution baselines and a streaming event baseline

The executable [quotient_benchmark.py](quotient_benchmark.py) compares three
methods that retain the full state distribution:

1. **Raw cylinders:** retain every full integer-affine source-cylinder state,
   with repetitions. Each tick doubles the list.
2. **Identical complete states:** merge only exactly equal phase and full
   integer-affine arm lists, adding their integer cylinder counts.
3. **First-arm quotient states:** merge exactly equal phase and ordered
   rational quotient lists, again adding counts.

At depth `k`, all masses are integers divided by `2^k`; probability propagation
itself uses no floating arithmetic. Both edges are included even when they
have the same destination. This matters already in a fully fused state: its
two children coincide, and the destination count doubles rather than being
overwritten.

The declared experiment ends at depth **14**, with hard caps of **131,072 live
entries** and **1,000,000 cumulative child transitions per method**. Exceeding a
cap raises an error; the code does not discard mass or label a partial result
exact. The observed baseline is well inside both caps. No longer-horizon
extrapolation is recorded.

These three methods retain descendants after fusion so their full canonical
state law can be compared. There is no transition cache shared across levels
or repetitions. The complete-state method is the direct aggregation baseline,
not a claim to be the best possible exact implementation.

A fourth method performs **streaming integer-affine depth-first traversal**.
It uses the same integer transition, but retains only its stack, event totals
and work counts. When all arms have fused at depth `j`, the subtree contributes
exactly `2^(k-j)` fused source cylinders at target depth `k` and is not expanded.
Unfused leaves contribute one unresolved cylinder each. The tree partition and
persistence of equality prove exactness. The stack holds at most `k+1` entries
(each with depth-dependent integer coefficients); it does not retain a full
distribution or count distinct states. This is a narrower output contract,
and the appropriate basic comparator if only fusion probability is required.

| Tick | Raw cylinders | Complete states | Quotient states | Exact fusion probability |
| ---: | ---: | ---: | ---: | --- |
| 0 | 1 | 1 | 1 | `0` |
| 2 | 4 | 4 | 4 | `0` |
| 4 | 16 | 16 | 16 | `0` |
| 6 | 64 | 64 | 58 | `3/64` |
| 8 | 256 | 255 | 196 | `17/256` |
| 10 | 1,024 | 1,003 | 623 | `11/128` |
| 12 | 4,096 | 3,959 | 1,888 | `195/2048` |
| 14 | 16,384 | 15,700 | 6,114 | `205/2048` |

All three methods agree as exact dictionaries after canonicalization at every
depth, including the intermediate odd depths omitted from this table. Their
cumulative transition counts at depth 14 are respectively **32,766, 31,680 and
15,450**. The deterministic [receipt](quotient_verification.json) records the
complete counts, probabilities and canonical distribution digests.

The streaming method independently matches the event numerator and denominator
at every depth zero through fourteen. At fourteen it visits **29,687 nodes**,
expands **14,843**, generates **29,686 child transitions**, stops at **100 fused
subtrees**, and retains at most **15 stack entries**. It reports the same
`1640/16384` fused and `14744/16384` unresolved masses. It does not supply the
canonical distribution digests in the preceding comparison.

## 3. Independent checks and rejection controls

The finite comparison is supported by separately scoped checks:

- **16,038 one-step vector edges:** all triples of slopes in `{1,3,5}` and
  intercepts in `{-1,0,1}`, at all phases of the seven-step, `(0,1,1)` and
  ordinary `(1,)` schedules. The dedicated unmarked integer transition agrees
  with the existing common-digit implementation, and quotient projection
  commutes with every checked edge after the required digit relabeling.
- **4,158 physical vector cylinders through depth six**, or **12,474 whole
  affine arm replays**, on three declared families. These include negative
  intercepts and a rational-offset family. The existing independent physical
  replay applies signed shortcuts and impulses directly; it never calls the
  quotient update. It checks the full affine coefficients on safe whole rays,
  not merely endpoint samples. Shifting the free ray parameter cancels in the
  quotient as it should.
- **Rational parity control:** the integer family
  `((3,2),(1,1),(5,-1))` has second quotient arm `(1/3,1/3)`.
  At phase zero and first-arm parity zero its next second arm is
  `(1/9,2/3)`, independently matching the complete-state transition.
- **Already-fused control:** both quotient edges share one destination;
  all mass remains fused through eight ticks. A deliberately overwriting
  update is rejected for losing probability mass. The streaming control
  accepts the same fused root with one visited node, zero child transitions
  and the exact weight of all 256 depth-eight cylinders.
- **Other rejection controls:** a corrupted quotient offset fails comparison
  with the complete-state reference; floor-based rational parity fails; an
  even denominator is rejected as outside the stated domain.

All checks use explicit exceptions and remain active under `python -O`.
The general quotient contract follows from the written argument; these finite
checks validate its implementation and examples. No new Lean result or
independent human review is claimed.

## 4. Time and memory: fewer states did not mean faster

The separate [timing observations](quotient_timing_observations.json) record
Python 3.12.16 on Linux x86-64. Three ordinary timing repetitions rotate method
order and collect garbage before each run. They use `perf_counter` without
memory instrumentation. There are no confidence intervals or hardware-wide
performance claims from three local repetitions.

Two outputs are timed separately within each run:

- **Native fusion result and counts:** initial validation/canonicalization,
  propagation, exact mass checks, fusion probability, and retained/distinct
  state counts. The raw baseline's summary includes constructing its distinct
  complete-state count.
- **Common projected-law audit:** the above work, plus final canonical
  projection and distribution hashing. This conversion is expensive for the
  integer baselines and is unnecessary if only fusion probability is wanted;
  its cost is therefore not hidden in the fusion-only comparison.

The streaming run has only the event-probability and work-count output. It
performs no distinct-state counting or canonical projection, and no projected
distribution runtime is attributed to it.

The runs exclude interpreter startup/imports, the separate correctness audit,
independent physical checking and writing JSON to disk. Those exclusions mean
the measurements are computational-kernel comparisons, not the elapsed time
of the entire verification command. Both initial preprocessing and rational
arithmetic during propagation are included.

| Method | Median native fusion result | Median with projected-law audit | Peak traced bytes before projection | Peak traced bytes including projection |
| --- | ---: | ---: | ---: | ---: |
| Raw cylinders | `0.05049 s` | `0.23397 s` | 10,646,228 | 12,953,411 |
| Complete-state aggregation | `0.06199 s` | `0.23689 s` | 10,911,152 | 13,121,043 |
| Quotient aggregation | `0.24683 s` | `0.27453 s` | 4,701,964 | 6,177,195 |
| Streaming DFS, event only | `0.04679 s` | Not produced | 8,296 | Not produced |

Each memory measurement comes from a **separate** `tracemalloc` pass, with
peaks recorded before and after the additional projection. This is peak traced
Python allocation during the operation, including overlapping old/new layers
and temporary objects. It is not process RSS or a bound on total system memory.
Instrumented runtimes are retained separately and are not used in the table's
timing comparison. All measured runs reproduce the same exact event numerator
and denominator. The three retained-layer methods additionally reproduce the
same exact final distribution digest.

For this declared case, the quotient saves more than half the traced allocation
relative to the other retained-layer methods, but takes roughly four times
the complete-state baseline's time to obtain the native fusion result. Even
after charging the integer baselines for the extra projected-law audit, the
quotient remains slower. The streaming event-only baseline uses much less
allocation than the quotient. Exact state compression is demonstrated; no
walltime improvement or general memory advantage for the fusion task is.

## 5. Reproduction and next obstruction

From the repository root:

```sh
python3 certificates/frontier/common_digit/quotient_benchmark.py --check certificates/frontier/common_digit/quotient_verification.json
python3 -O certificates/frontier/common_digit/quotient_benchmark.py --check certificates/frontier/common_digit/quotient_verification.json
```

To produce new **local observations**, separately from the deterministic gate:

```sh
python3 certificates/frontier/common_digit/quotient_benchmark.py --timings /tmp/common-digit-quotient-timings.json --repeats 3
```

Do not compare a new timing file byte-for-byte with the recorded observations.
The deterministic receipt excludes time, memory and platform fields.

The next useful numerical question is whether a validated finite truncation or
further exact aggregation can obtain a substantially longer-horizon joint
fusion probability within a specified error and total-work budget. That needs
an effective error bound on omitted states and a comparison with exact
baselines, including the streaming and fused-subtree stopping method tested
here. A finite linear solve alone supplies neither advantage. The present
experiment removes one model ambiguity and
provides an unfavorable cost baseline; it does not yet justify a numerical
solver, a continuum equation, or an LLM-agent scheduling model.

AI assistance: ChatGPT derived and implemented this bounded quotient benchmark,
independent comparisons and report under Jake S. Brusca's direction. Original
NPR-01 attribution and the earlier source sweep remain unchanged. Issue #17,
effective joint-tail/truncation questions and independent human review remain
open; qualitative almost-sure fusion for the named fixed triple already follows
from the earlier written argument as explained above.
