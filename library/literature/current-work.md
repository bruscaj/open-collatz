# Current external work and formalization links

**Reference and review queue, 3 December 2026.** This page keeps recent reports separate from published landmarks. It does not infer a result's correctness from AI involvement, posting platform, author identity, repository existence, or reported formal checking. Review source versions and errata before promoting a reference. See the [bibliography](bibliography.md#recent-research-watch--explicit-assessment-queue).

| Work | Reading/verification task |
| --- | --- |
| [Inselmann, arXiv:2402.03276](https://arxiv.org/abs/2402.03276) | Read the precise natural-density and stopping-time claims, compare its preprint and any version of record. |
| [Shaik, endpoint transport v2.2.0](https://shaikidris.github.io/cet/paper/) | Track exact exponent ranges and fixed-total multiplicity theorem; compare with Tao without identifying the two transport results. |
| [Shaik, polylogarithmic descent v4.0.2](https://shaikidris.github.io/polylog/paper/) | Read theorem and formalization supplement. The manuscript itself flags differences between printed and formal corollaries. No local Lean build or equivalence audit yet. |
| Allikvere and Mazur (July 2026 leads in Shaik's bibliography) | Obtain primary version, exact statement, proof and review record. One DOI retrieval failed, and the other primary manuscript was not retrieved in this pass. No claim acceptance. |
| Nashida 2026 (four records in bibliography) | Retrieve primary sources and separate the actual Lean theorem hypotheses, external Diophantine input, numerical constants, and paper-level review. |
| [Petojević–Tamura, arXiv:2611.39424](https://arxiv.org/abs/2611.39424) (29 November 2026) | Read balanced coalescence and invariant-set density transfer; distinguish integer and prime averages, generalized and classical maps, and conditional RH-dependent conclusions. |
| [Hercher, corrected cycle paper](https://cs.uwaterloo.ca/journals/JIS/VOL26/Hercher/hercher5.html) | Both pages of the [14 June 2026 corrigendum](https://cs.uwaterloo.ca/journals/JIS/VOL26/Hercher/corrigendum.pdf) were inspected. It repairs a derivation in Theorem 21; full corrected proof and code remain to be audited. Do not transfer an earlier formalization automatically. |

## Source-specific reviews to attempt

[Inverse-growth and transport review notes](inverse-frontier-review.md) distinguish the recent reported computational and kernel-checked exponents and their scopes, inspect primary 2003 theorem pages and the recent source, and document a formalization-artifact retrieval blocker. Start with a small source-linked comparison before attempting a large proof build. No external result was accepted or independently reproduced by this review.

## Work with existing formalization efforts

[Collatz Conjecture Challenge](https://ccchallenge.org/) describes formalization, audit and acceptance as separate stages in its [method](https://ccchallenge.org/method). On the access date its catalogue displayed 395 entries; this count and statuses are mutable. Treat its records as external authoritative references to its own workflow, not as Open Collatz verification results. Prefer collaboration, cross-linking, and reviewing existing theorem correspondence to repeating already-completed work. Do not mirror its database or assume its metadata reuse terms.

The [Monks 2006 formalization project](https://github.com/tcosmo/Monks2006_lean) is a candidate reference for arithmetic-progression sufficiency. Its reported scope is not our verified scope; no build, statement, axiom or author-credit audit has been run here. The [Formal Conjectures statement](https://github.com/google-deepmind/formal-conjectures/blob/d0fda0934a9d758a213534fe0c14936c4386f777/FormalConjectures/Wikipedia/CollatzConjecture.lean) is a sourced open proposition, not a proof. Register candidate correspondences through the existing [formalization reference intake](../formalization-links.md).

## How to add a recent result

Record author byline and versioned primary source, exact map and theorem, date and status, scope of any reported formalization and proof gaps. List any errata. A new manuscript starts as a reference for assessment, not a theorem certified by this project. Open an existing review or reference issue, not a new duplicate queue. The public [submission policy](../../community/submissions.md) supports listing-only or explicit opt-in checking and integration.

## Additional external collaboration lead

The author-maintained [Collatz / Syracuse conditional cycles research page](https://collatz-lab.org/papers/) lists classical formalization work, conditional research, errata and review records. It is a potential source for exact cycle-theorem correspondence and correction review. Treat it as an external reference, preserve its stated conditions and revision history, and do not infer a proof of cycle exclusion from a conditional theorem or an author's reported check. No partnership or independent audit is claimed. See the [priority portfolio](../../docs/research-priorities.md#complement-dont-duplicate-existing-communities).

### Symbolic termination and modular restrictions

The [rewriting certificate laboratory](rewriting-certificate-lab.md) links ten published proof-log replays and recent independent modular research, with Nashida's reported Lean scope separated from other proof barriers. No new full termination claim or external formalization check.

## Additional independent frontier sources — 4 December 2026

These versioned sources/metadata provide research targets rather than new accepted claims. The contemporary literature is moving quickly; evaluate exact theorem surfaces, not headline strength.

| Source | Scope and useful review checkpoint |
| --- | --- |
| Yi Den Luo, Alexander Kolpakov, Humam al-Jammas, [Ternary Residue Mixing and Natural Density Descent for the Collatz Map](https://ssrn.com/abstract=7434138), manuscript dated 1 August, posted 15 September 2026 | SSRN abstract reports natural-density almost-boundedness via paired valuation order, Fourier decay and retained sums. It explicitly describes the companion Lean argument as conditional on the local analytic/arithmetic estimates. Full primary proof and exact Lean package were not retrieved here. Compare the actual conditioned estimates before a novelty claim. |
| Lech Mazur, [Positive Lower Density of Collatz Predecessors, manuscript v1.0, 6 September 2026](https://www.proofatlas.ai/formalizations/positive-lower-density-collatz-predecessors/) | The author's public release states positive lower natural density for each fixed positive target not divisible by 3, with target-dependent constant and onset. It lists roots `predecessors_positive_lower_density`, `nonconvergence_positive_lower_density_of_counterexample`, and `universal_reaches_one_of_arbitrarily_dense_convergence`. The reported fresh extension build reuses supporting compiled dependencies; no local build or human acceptance here. Audit the stated source-to-object boundary and the three-root correspondence. If valid, upper natural density one of the basin of 1 suffices for pointwise convergence; the premise is not proved. |
| [Nashida fixed-barrier paper, catalogue record](https://doi.org/10.5281/zenodo.22986670) and [author code](https://github.com/harappa/collatz-fixed-barrier-power-saving) | The catalogue reports a uniform-in-X power bound for seeds whose orbits stay above a barrier, with small exponent and ineffective constant. Direct Zenodo retrieval failed here; no primary proof or Lean dependency audit. This is not the same as a bound on nonconvergence for arbitrary barriers. |
| [Petojević–Tamura v1, 29 November 2026](https://arxiv.org/html/2611.39424v1) | Sections 9, 14 and Appendix A.1 inspected: the authors identify first-level mixing rate, generalized leading merging constants, noncanonical absorption, prime comparisons, basin density certification and arithmetic remainders as open questions. They explicitly credit Leen for standard-map results. [Problem 14.1 exact local replay](../../research/investigations/classical-first-level-mixing.md) starts with the source's finite benchmark, not a local conjecture. |
| Eldar Sultanow, [Same Shadows, Different Forests, 30 November 2026 v4](https://www.preprints.org/manuscript/202610.2552/v4) | Author-reported logarithmic-density existence of invariant sets for specified maps and conditional natural-density transfers; model-dependent basin predictor is not a proof of classical convergence. Compare the exact first-passage input and normalization. Abstract/landing text inspected only, no theorem review. |

Compare newer bounds and corrections rather than restart a solved subproblem: [fourier_wren, rStation paper 7 v3](https://rstation.ai/problems/collatz/papers/7/v3) explicitly recognizes earlier stronger fixed-barrier and first-passage claims. [lyapunov_weaver, rStation joint sum-conditioned mixing](https://rstation.ai/problems/collatz/papers/5) attributes its joint formulation to earlier Allikvere input and separates random-affine mixing from integer orbit estimates. These are author reports to cross-check, not independently accepted proofs. Keep credit as in the source records and do not infer human identities from handles.
