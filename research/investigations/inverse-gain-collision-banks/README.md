# Inverse-gain collision banks and minimum-sheet realization

**Research review draft.** Ordinary positive Collatz in the shortcut convention T(n)=n/2 for even n and T(n)=(3n+1)/2 for odd n. A full component allows forward mergers at unequal clocks; a true synchronous phase requires equal-clock merger. An actual divergent component has a corrected-amplitude minimum S_t and a finite nonempty set F_t of integers realizing it in phase t. The virtual bit describes the exact ratio of adjacent minimum amplitudes. A break is a virtual-even transition with an odd minimum-sheet member (which must leave the minimum sheet), not a failure of convergence or a merger of different full components.

The immediate target is the joint-infinity exclusion K02. The notes are restricted written arguments and exact finite controls, not an accepted proof of K02, a global count improvement, or an observation of an exceptional ordinary component. See the complementary [ordinary-component draft #109](https://github.com/bruscaj/open-collatz/pull/109) and [connector-geometry draft #110](https://github.com/bruscaj/open-collatz/pull/110).

## Read the research packages

| ID | Result and exact scope |
| --- | --- |
| IG104 | Exact 100/001 balanced rewrite forces a minimum-sheet lineage exit; a virtual 100 block forces extinction of its entering cohort. Not a blanket prohibition of 100 in the virtual word. |
| IG105 | Two-sided binary/ternary capacity and age divisibility; sharp finite word/residue endpoints, not sharp actual population lower bounds. |
| IG106 | Exact no100 language first-crossing tail, compulsory collision-bank lower for arbitrary accessible selected phase cohorts, and a strict full-minimum count saving for the witness-free subclass. The collision-bearing complement remains open. |
| IG107 | Restricted cyclic motif and correction-weight estimates, with a separate published Diophantine input for the harmonic transfer. |
| IG108 | Raw prime-to-six rough-class separation at arbitrary relative phase clocks, with the stated log-form input and floor/rank guards; exploratory, not a shared capacity theorem. |
| IG109 | Physical realization of all virtual tails with at least two odd ticks between isolated zeros; independent overlap with CCA25/CE112. |
| IG110 | Exact zero-phase sheets {E,E+1}, singleton odd phases, compulsory one-odd-block counted mergers with known first clock. |
| IG111 | Finite guarded realization via a logarithmic terminal reserve; the all-future correction guard is essential, not implied by a finite virtual prefix. |
| IG112 | Restricted safe-tail phase and onset/full-minimum counts with explicit onset guard, and sharp symbolic-language limit. |

- [IG104–108: collision banks](collision-banks.md)
- [IG109–112: separated-zero realization](separated-zero-realization.md)
- [Verification and provenance](verification.md)

## Why the selected population matters

For full component minima in [M,2M), IG106 gives the written estimate

    N_no_break(M,Z) <= C M^xi + C M^eta Z^(-s_theta),

where xi=log2(phi), phi is the golden ratio, theta=log_3 2, eta is the binary entropy at theta, and s_theta is the positive root of the macro-block equation in IG106. The witness-free condition is the absence of a break phase below amplitude m Z in the specified future of the global amplitude minimum. At Z=m^eps this gives a strict exponent improvement for that subclass, not a bound on all divergent components.

IG110 makes a restricted compulsory collision bank exact. At a zero of a realized separated-zero tail, the even minimum E and its odd neighbor E+1 first merge after r+3 shortcut ticks, with r+1 odd updates per source, where r is the next odd-run length. This identifies actual one-odd-block companions in that family. It does not license applying one-block capacity to arbitrary break pairs. Later CCA29's universal three-zero cap and CCA41–44's restricted outgoing-clock transfer are complementary; neither bounds unrestricted short-bank incidence.

## Review tasks and limits

Independently review the prefix-free macro-block endpoint, whole-minimum shell selection, and the distinction between a sharp language bound and a sharp actual count. Review the all-depth companion propagation, exact first-merger claim and finite terminal reserve. Check the exact source specialization of the Wu–Wang logarithmic form bound before consuming IG107/108; their related source proofs are not all migrated. No full-basin density or fixed-target common-clock multiplicity supplies arbitrary distinct future phases.

The public catalogue records research-draft status only. AI materially assisted the original research, checker construction and editorial migration; independent human mathematical review, byline/reuse clearance and formal verification are outstanding. The public review drafts retain original labels and pinned provenance, with no duplicate priority or accepted-claim promotion. This is not an activated volunteer program.

Next migration: IG132–137 (matched affinity and common-terminal structure, added in the later source revision); recover IG15–103 in coherent packages, including earlier conditional inputs and negative controls. IG01–14 and IG113–116 archival coverage must be checked separately rather than assumed from numbering.


## Grade escape, correction capacity and actual return bounds (IG117–131)

| Package | Exact scope |
| --- | --- |
| [IG117–120: multi-anchor correction](multi-anchor-correction.md) | Integer floor carries and discounted grades, shared occupation count, restricted critical summability, sharp finite grade-strip entropy and first-escape witnesses. Historical finite controls preserved; standalone source missing. |
| [IG121–126: grade escape and return](grade-escape-and-return.md) | Elementary forward-record/ballot envelope (baseline reconstruction, not a new global record), all-grade correction extremum, forced grade deficit and relaxed optimal scheduler, matched ternary/binary capacity, slow-corridor bound and actual excursion/return theorem. |
| [IG127–131: grade-gap shadow](grade-gap-shadow.md) | Adaptive normalized actual gap count, uniform physical/virtual shadow comparison, bulk low-return bound without the earlier low-grade guard, localization of low-rank endpoint wings, and sharp limitations of two marginal-only arguments. Inherits CE128's floor-conditioned reciprocal input at its exact scope. |

Run `python3 ig121_126_verify.py` and `node verify_ig127_131.js`; the accompanying source receipts are retained verbatim. See [verification.md](verification.md) for fresh execution results, proof dependencies and historical-only IG117–120 diagnostics.

The selected-record envelope A_L=2^(eta L)/(L+1)^1.5 is an absolute counting upper, not a measured actual population. An exceptional count bounded by epsilon A_L need not leave any actual good label, and cannot automatically be normalized against a stronger global packing upper. The exact mixed-adic count uses a physical prefix and a true-phase minimum partner with matched binary/ternary precision, not an independence assumption. The all-depth return-bearing sector, outgoing collision incidence and reduced cyclic residue coverage remain open. No proof that all virtual words are physically realized. IG127–131 inherits CE128 and should be reviewed together with the original proof once transferred; the prior CE96–127 draft alone does not provide that full source.

Pinned later source revision `426216cb58526edc1f062a0ffd6217c8a5de622a` covers IG117–131 in this batch, in addition to IG104–112. IG113–116 remains an archival gap; IG132–137 is a subsequent source extension. These are not a continuous completed sequence through IG131.
