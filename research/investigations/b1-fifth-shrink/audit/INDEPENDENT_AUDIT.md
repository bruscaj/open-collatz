# Independent AI audit: B1 fifth-shrink obstruction

**Date:** 13 December 2026. **Reviewer role:** separate ChatGPT mathematical-audit agent, distinct from the proof-development agent. This is not independent human review, Lean verification, or a global novelty assessment.

**Outcome:** no mathematical flaw found in the written fifth-shrink obstruction under its stated pure-dyadic, integer-affine, fixed-clock certificate language. The source-clock floor is $k\ge v_2(500337t+589213)+2$. No noncapture conclusion is supported or claimed.

## Exact material reviewed

- Accepted input repository revision: 18740962bd1271908032a4235423c2481181e234.
- PR #143 head: 569dc6a19aa805390220b23525d7336dcde2d5d8; its 74-row bank uses source clock 15 and omits lift index 104.
- [PROOF.md](../PROOF.md) (original scratch filename `DYADIC_SHADOW_OBSTRUCTION.md`; identical content), SHA-256: 23f3bc9ddfd0e3bedd639644df4a2533adbf6cadb58c7caef5802c5843324e93.
- Author checker inspected, not imported or run by this reviewer: check_dyadic_shadow.py, SHA-256: 93c671c666635c0dd321c3c5235e0b0672f767350b1b1fda0c6bee0446ebb7ec.
- Existing centered-coordinate and sparse-synchronous arguments in certificates/frontier/basin_frontier/PROOF.md, plus the whole-ray compiler's precision and all-growth limitations.

## Mathematical audit

The pure-dyadic source stride and integral partner slope force $e=g_s-g_u\ge0$. Eventual parameter decrease and equal phases force $k-l=7d\ge0$. Four source shrinks leave exactly the stated three possibilities: $(d,e)=(0,0),(1,3),(1,4)$. The exclusion of all larger lags follows from $3^{10}>2^{14}$ and the increasing lap ratio.

Both one-lap ternary-valuation contradictions check out. In the one-shrink case the required valuation is equivalent to $j=v_3(Q_{1+j})$; the relevant values for $j=1,2,3,4$ are $0,0,4,0$, and all offset valuations are at most four.

For the synchronous translation $u=t-m$, $m\ge1$, the four successive upper bounds are exactly $33190,102889/3,29533,96067/3$, each below $1072540/27$. They force all four grow gaps to vanish. The resulting offset 40105 cannot equal the required nonintegral $572203/27+18531m$.

The critical extension outside a cylinder is valid: equality on an infinite ray is an affine polynomial identity. Its partner polynomial may be evaluated at the rational shadow without requiring its formal branch word to be a legal trajectory there. Fixed clocks permit finite dyadic refinement to stabilize both words around a covered integer.

Clock indexing is correct. The source agrees with the shadow through clock $\lambda+1$; the fifth shrink ends at clock $\lambda+2$. Padding a source clock below eight is legitimate because the source suffix through eight is uniform throughout the residue-19 class. The successor-state formula and explicit later clocks-33/12 certificate were also checked.

The protected progressions prove the finite-bank conclusion directly. Their relative density is $2^{8-K}$ for source cap $K\ge8$. Finite exceptional base cases cannot fill an infinite protected progression.

## Independent reproducible controls

Run from this audit directory:

    python3 -O check_independent_audit.py

**Result: PASS.** The checker writes no files and imports no project dynamics, selector or author checker. Checks remain active under optimization.

- 10,000 positive residue-19 inputs: exact fifth-shrink clock, matching prefix and successor state; maximum sampled valuation 20.
- Four exact synchronous bounds and the all-zero offset.
- 16,384 formal partner words for source clocks 8–14, including the zero-clock partner at source clock 14. These deliberately overcount legal certificates and test necessary dyadic coefficient conditions.
- Exact whole-ray replay of source $8589934592q+13331$ and partner $6530347008q+10127$ at clocks 33/12: common endpoint $(p6,2324522934q+3609)$, positive intermediate affine rays, strict original-parameter decrease, growth counts 18/5, and $\lambda(13331)=16$.

Independent checker SHA-256: 895d7a567a5e7efe9048c219499160e07cc335fc34c23ad0025d44cb7dbc4fcd.

The earlier inline audit counted 16,383 words; the persisted version adds the zero-clock partner case. These finite controls check consistency, not the arbitrary-clock theorem.

## Hypotheses and remaining boundary

“Applies to $t$” means its parameter lies in the certificate's asserted eventual domain. Broader pure-dyadic source rays can be intersected with residue 19 modulo 128, so requiring source depth at least seven leaves no escape through a coarser dyadic ray.

The argument does not exclude ternary factors in source strides, unbounded parameter-dependent clocks, countably infinite banks, different ranks or different certificate languages. The later valid ray illustrates this scope. Positive integer noncapture is not established.

The inspected repository already contains generic all-growth and sparse synchronous barriers. The distinct contribution here is the residue-19 four-shrink localization against arbitrary phase-compatible partner clocks, with its point-dependent clock floor and explicit protected progressions. No global priority claim was checked. New curated-result attribution, human review and any formal proof remain separate work.
