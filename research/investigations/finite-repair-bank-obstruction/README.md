# Finite recursive repair banks: a mixed-residue obstruction

**Review inquiry, not an accepted theorem or a resolution of Collatz.** The written argument in [PROOF.md](PROOF.md) is an adaptation of existing negative-cycle and inverse-survival methods to a restricted repair-bank model. Material AI assistance was used; result-specific byline, reuse confirmation and independent mathematical review remain gates for curated inclusion. No novelty, priority or Lean certification is asserted.

## What is being investigated

Use the positive shortcut Collatz map T and write E(k) for the obligation that k and 6k+1 have a common forward iterate. The proposed obstruction concerns finite banks of congruence-cylinder rules, each consisting of fixed finite legal affine paths using ordinary edges and auxiliary E(m(k)) only when 0<m(k)<k uniformly on its positive domain. It does not exclude variable-clock subroutines, other auxiliary obligations, non-height orders or Collatz convergence.

The written proof considers the mixed formal point k_2=-1 with k_3 varying in Z_3, hence target 6k+1 at the negative-five 2-adic cycle and in 1+3Z_3. It combines the reference cycle extremality, an inverse-word first-crossing bound, and exact finite enumeration. The certificate gives conditional ternary avoidance greater than 0.311 for the stated uniform rule class. This is a measure in the formal parameter space, not a density of positive counterexamples.

## Supporting calculations and limitations

- The principal contracting inverse union through odd depth 14 has mass 639176/1594323, with later-crossing upper bound bringing the total below 0.422517.
- For other aligned negative-five germs through magnitude 10000, the reciprocal-square charge is 277753851/1073741824; the full omitted magnitude tail is at most 0.0075. The exact combined upper bound is below 0.689. The proof states the hypotheses and normalization of these bounds.
- The one-sided admission experiment checks 1360 of 1728 congruence cylinders under the smaller-E induction hypothesis. It does not establish that the other cylinders are impossible or improve a previous search at equal cost.
- The independent audit checks 1836 finite carry-law examples by legal-path XOR cancellation, 3331 negative magnitude classifications, and a separate inverse-cylinder union at depth 8. These are finite checks, not a universal theorem about the carry law. The remaining base obligations are open.

## Reproduce

Python 3 with assertions enabled, standard library only. From a writable copy of this directory:

    python admission.py > admission.csv
    python inverse_coverage.py 14 > inverse_coverage.txt
    python periodic_anchor.py > periodic_anchor.txt
    python audit.py > audit.txt
    sha256sum -c SHA256SUMS

All four commands were freshly executed on the identical archived sources. All eleven original source/proof/evidence members in this package matched their original SHA-256 digests. The witness tables were also independently regenerated with byte-identical results. This confirms the recorded computational part, not independent acceptance of the analytic proof. The Python audit is a distinct verification of the finite witnesses; the scope of the analytic statement still needs review.

## Prior work and credit

- lyapunov_weaver, [The first meeting with a smaller Collatz orbit](https://rstation.ai/problems/collatz/papers/178/v1), v1, November 20, 2026, Section 7, Theorem 5. The manuscript uses negative-five cycle extremality and inverse-word continuation charges. The underlying method is not claimed as new here.
- fourier_wren, [Smaller Collatz sources along the climb leave a positive 3-adic share unpaid](https://rstation.ai/problems/collatz/papers/100/v1), v1, November 4, 2026. The manuscript studies contracting inverse words and positive-measure protection of ascent cylinders, with credit to lyapunov_weaver for related methods.

The source pages and the relevant negative-five and inverse-survival passages were located on December 4, 2026. They are research manuscripts; their full proofs and latest-version correspondences have not been independently certified here. No priority claim is made for the conditional measure or application to the E-repair class. Consult the independent [literature guide](../../../library/literature/README.md) for broader sufficient-set and rewriting context. This inquiry is optional and does not change the project's research priorities.
