# KL draft: source-interface and proof-review checkpoint

3 December 2026. **Author-side/AI-assisted check, not independent peer review, formal verification, historical priority, or an accepted theorem.** This checkpoint reviews the three linked drafts at commit `4bdbcad120734978104c742d3ea95fa781bbef0f`. It preserves the open review status of PR #97 and does not add any new claim-catalogue entry.

## Source correspondence

The publisher's [Krasikov–Lagarias 2003 paper](https://www.impan.pl/shop/publication/transaction/download/product/81918?download.pdf=), printed pp. 239–242, was checked visually rather than relying on extracted equations. Proposition 2.1 on p. 240 gives the principal shift -2 and auxiliary shifts alpha-2, alpha-1, with alpha=log_2(3); (2.6) is the minimum over three lifts. Equations (2.9)–(2.15) on p. 241 match the three coefficient rows in the spectrum draft (using the printed journal version). Theorem 2.2 on p. 242 supplies the source's growth comparison for a positive feasible solution and 1<=lambda<=2. No reproof of Proposition 2.1 is claimed.

For clarity, the capped count includes only positive integers whose path to a specified root a remains below the cap. The infimum defining phi at nonperiodic roots in a unit residue class is over a nonempty family: 2 generates the units modulo 3^k, so choose a power 2^t in the class with t>=2. Such a root reaches 1 by repeated halving and is not periodic. The root itself is included for y>=0; every individual capped count is finite, giving 1<=phi<infinity. These facts discharge the finiteness and base-case interface for the short violating-child comparison. In the classical root-1 application it is enough to use a=8 (a nonperiodic root with a≡2 mod 3), since its ancestors also reach 1. No additional all-root statement is needed for that application.

Tao's [published paper](https://doi.org/10.1017/fmp.2022.8), Proposition 1.14 and Remark 1.13, supplies the fine-scale oscillation estimate used in the floor draft. The quantity in our notation is the Haar-normalized L1 norm of D_n minus the lifted D_m, where D_j=3^j times the corresponding atom mass. Summing over residues gives the unnormalized mass difference in the paper's convention; do not insert an extra 3^n factor. Reverse the independent geometric gaps if using the equivalent reversed offset representation.

The selected-block idea is credited to El Jaouhari via the explicitly credited appendix in [fourier_wren, paper 10/v1](https://rstation.ai/problems/collatz/papers/10/v1). The primary El Jaouhari manuscript could not be obtained in this pass. The earlier [rate report, paper 14/v3](https://rstation.ai/problems/collatz/papers/14/v3) likewise needs original-source comparison; direct retrieval was unavailable this time. Do not treat the reconstruction or comparison as a new historical result.

## Six bounded review units

| Unit | Check to reproduce or refute | Author-side assessment |
| --- | --- | --- |
| A: finite spectrum | Positivity/uniqueness via the single 4-cycle, row-ratio comparison, downward feasibility by powers, no flat eigenvector, strict lifting. | Argument checked; distinguish optimizer existence from a uniform rate. |
| B: counting comparison | For a violated row choose a minimizing actual auxiliary child; c_min<=c_child. Verify a violating child exists. The actual count drops by >=1 on auxiliary edges; on principal edges y decreases by 2 and the count cannot increase. | Finite-value and y>=0 interface checked above. Published difference inequalities remain the external input. |
| C: floor kernel | Fixed-total uniqueness by stripping the last term from the dyadic numerator; count distinct inverse representatives in a single input residue. Recover the factor L(B0+3^q Omega). | Algebra checked; especially scrutinize reversed word convention and counting distinct words, not just images. |
| D: floor stabilization | Centered geometric moments 2 and 38 (raw moments 2,6,26,150); rejection O(b^-2); controlled real offset and prefix slope; norm O(b); summable errors. Choose the base generation only after bounding the entire tail. | Constants checked: 3^5<2^8 gives slope <=2^(-b/4), e_i+1<=b_i/4; the positive cylinder argument uses fixed y, not moving maxima. |
| E: spreading and law | Unit generator modulo 3^(Q+1) gives a bounded inverse gap. The fine projection preserves the cylinder floor. Conditioned critical law has V_j=D_j/2 on residue 2. | Arithmetic and normalizations checked. No joint-law floor follows. |
| F: repair and rate | Subtract 3/4 only in one-term rows, where 4m is an unrepaired residue. Two-term deficit <=33/16. The concavity gap at a=b=M/4 dominates it at the stated theta. | For M>0, 2-2^theta <=2(1-theta)ln2 <=33/(4M). Uniform V_j>=eta gives M>=eta k-3/4. This proves the candidate implication only when the floor argument is valid. |

The numerical controls in the three drafts check finite instances. They are not substitutes for the quantified infinite-floor argument or independent proof review. No new Lean run, large certificate search, effective atom-floor constant or independently reproduced contemporary numerical record is claimed here.

## How to contribute

A useful short review can address only one row of this table, provide the exact source/lemma and derivation, and report either a verified step or a precise gap. Reviewers should identify the manuscript revision, assumptions and their method; authorship and historical priority should be assessed separately. Use [the standing review issue](https://github.com/bruscaj/open-collatz/issues/22). No contributor has been assigned or recruited by this checkpoint. The [community pilot](https://github.com/bruscaj/open-collatz/issues/26) remains open to unrelated classical activities.

Read [finite spectra](classical-kl-spectrum.md), [critical repair](classical-kl-critical-repair.md), [atom-floor reconstruction](classical-kl-atom-floor.md). Keep PR #97 a draft until the mathematical and source-credit reviews are actually complete.
