# B1 residue 19: a fifth-shrink obstruction and a ternary escape

**Research review draft.** The [written argument](PROOF.md) proves a restriction
on one precise certificate language in the fixed seven-step forcing system.
Its arbitrary-clock conclusion is supported by a written proof and exact
arithmetic audits; it is not a Lean formalization or independent human review.
The [seven-step capture problem](../seven-step-capture.md) remains open.

## Result and why it changes the next task

Let `B(t)=(p1,6t)` in positive normalized coordinates and assume
`t≡19 (mod128)`. A pure-dyadic affine row has source `t=2^a*q+r`,
integer-affine partner `u=c*q+d`, fixed source and partner clocks, and
`0<u<t` with equal full phased endpoints for every sufficiently large `q`.
For every input in such a row's certified domain, its source clock `k` obeys

\[
k\ge v_2(500337t+589213)+2.
\]

That is exactly the clock of the source's fifth shrink. For every cap
`K>=8`, the protected progression
`t≡-589213*500337^(-1) (mod2^(K-1))` has relative natural density
`2^(8-K)` inside `19+128Z`. Therefore **no finite bank of these rows can
cover all sufficiently large parameters in the class**. This rules out
finishing the class by finite pure-dyadic table refinement.

At cap fifteen, the protected class is `13331 mod16384`, lift 104 in the
parameterization used by [PR #143](https://github.com/bruscaj/open-collatz/pull/143).
The existing 74 verified rows remain valid. This result does not classify
all 54 unlisted lifts and does not change any accepted claim's status.

The pure-dyadic restriction matters. The whole mixed-stride ray

\[
t=384q+147,\quad u=128q+49=t/3,\quad
F^7B(t)=F^7B(u)=(p1,1458q+561),\quad q\ge0
\]

gives strict original-rank descent before the fifth shrink. The source stride
contains a factor of three. Independently, the protected point `13331` has a
pure-dyadic descent row at source clock 33 and partner clock 12, beyond its
proven lower bound 18. Both examples are replayed on entire affine rays by
the standalone checker.

## Evidence and reproduction

From the repository root, using Python 3 and its standard library:

```sh
python3 research/investigations/b1-fifth-shrink/check_dyadic_shadow.py
python3 -O research/investigations/b1-fifth-shrink/check_dyadic_shadow.py
python3 -O research/investigations/b1-fifth-shrink/audit/check_independent_audit.py
```

The [receipt](dyadic-shadow-verification.json) records the source pins and
checker hash. The checker imports no project dynamics or selector. It
checks exact constants, all three partner-type exclusions, protected
progressions, fifth-shrink successor formulas at exact valuations seven
through forty, both constructive rays, and 131,974 formal partner words at
source clocks eight through seventeen. The finite enumeration is a
consistency check; the unbounded theorem uses the written proof.

The [independent agent audit](audit/INDEPENDENT_AUDIT.md) has a separate
[checker](audit/check_independent_audit.py) and
[receipt](audit/independent-audit-verification.json). It checks 10,000
positive inputs, 16,384 formal partner words at clocks eight through fourteen,
the exact bounds and the later-clock whole-ray example. It imports neither
the project dynamics nor the principal checker. Both checkers are registered
in the existing `python3 scripts/verify_research_drafts.py` temporary-copy
replay, which compares the recorded outputs without changing the checkout.

### Formal companion and integrated audit

[B1TernaryEscape.lean](../../../lean/frontier/Collatz/SevenStepCertificate/B1TernaryEscape.lean)
proves the mixed-stride example in the existing model. Its six declarations
give the two exact endpoints, full phased merger, strict original-parameter
progress, progress for every `t % 128 = 19` with `t % 3 = 0`, and exclusion
from the five original sufficient guards. The first five depend only on
`propext` and `Quot.sound`; the outside-guards corollary also uses the existing
`Classical.choice` dependency.

The [integrated native receipt](lean-frontier-verification.json) records a
fresh clean Lean 4.24.0 build of all 33 frontier modules, the existing
adversarial fixtures, namespace axiom audit and full inventory audit. All
630 frontier public declarations and 5,321 theorem/helper constants passed.
All 825 prior public records across the four legacy projects were preserved;
six declarations were added. The other three projects' source hashes were
checked against their retained records; they were not rebuilt in this run.
The obstruction itself remains a written argument. The
[handoff](HANDOFF.md) records reproduction and remaining review gates.

## Sources, overlap and credit

- Accepted base: `18740962bd1271908032a4235423c2481181e234`.
- The [existing basin-frontier proof](../../../certificates/frontier/basin_frontier/PROOF.md)
  supplies the centered all-growth coordinates and sparse-shrink antecedents.
  The [two-clock selector](../../../certificates/frontier/basin_frontier/two_clock.py)
  supplies the established whole-ray witness language and the later-clock example.
- [PR #143 by xgbtxy](https://github.com/bruscaj/open-collatz/pull/143), source
  `569dc6a19aa805390220b23525d7336dcde2d5d8`, supplies the 74-row residue-19
  extension that motivated this localized obstruction. Its authorship and
  stated AI-assistance record remain with that contribution.
- The [earlier finite repair-bank inquiry](../finite-repair-bank-obstruction/README.md)
  concerns ordinary Collatz and different auxiliary repair rules. It is a
  related limitation on a proof strategy, not a proof of the present statement.

The underlying project mathematics and existing bylines are preserved. New
proof development, computation, formalization and independent agent audits
in this package were materially AI-assisted using OpenAI ChatGPT/Codex.
Independent agent checks are not independent human review. A result-specific
human authorship agreement and curated attribution review have not been
established; this is a review inquiry, not a curated result or a priority
claim. Project documentation/code reuse terms apply; no third-party full
text is included.

## Remaining mathematical step

The proof gives an exact full-state formula at the fifth shrink, organized
into seven phase families with unbounded valuation-dependent clocks. A
useful successor is to prove a smaller-original-B1-partner rule on those
families, or to analyze systematically how ternary source restrictions can
cover the remaining domain. Neither completion is established here.
