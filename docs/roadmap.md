# Research roadmap

Open Collatz welcomes work on the original conjecture, related maps and mathematical tools. Prioritize [public usefulness, frontier contribution, and collaboration](research-priorities.md), rather than the amount of earlier local work. Our independent [literature library](../library/literature/README.md) is a shared starting point for classical and generalized mathematics. The first proposed community research cycle should offer accessible independent classical and computational tasks alongside specialist options; select an active pilot with consenting participants and review capacity.

The [research track index](README.md) brings together the papers, certificates, and contribution issues for each area. The [open research catalogue](open-questions.md) lists individual proof targets and reviews within each track, with links to the issues where contributors can coordinate.

For other classical and generalized questions, see [research directions](research-directions.md). New [program proposals](propose-program.md) are welcome and do not have to use the existing forcing or basin approaches.

## Public-first initial priorities

1. Make established independent mathematics discoverable and source-linked: fill gaps in the literature, exact statements and proof maps.
2. Choose bounded frontier-oriented tasks in classical descent, inverse-tree counts and sufficient sets, cycles and termination methods. Review existing recent manuscripts and formalizations before duplicating them.
3. Offer reproducible learning/experiment routes across symbolic, polynomial and generalized models; make negative results and model distinctions accessible.
4. Maintain existing specialized research as optional investigations. Promote a local result or program based on a specific mathematical contribution, not its origin or archival backlog.

See the [proposed portfolio and selection rubric](research-priorities.md). These are provisional priorities, not a claim of a ranked probability of proving Collatz or active staffing.

## Collatz Counterexample Structure

The [ordinary-component program](../research/programs/ordinary-components/README.md) is a principal research direction on the original conjecture. Its [target catalogue](../research/programs/ordinary-components/LEADERBOARD.md) connects concrete questions about sparsity, gaps, type patterns, dynamics, capacities and cardinality to exact statements and existing evidence. The intermediate target K02 excludes simultaneous infinity of nontrivial cyclic and divergent full components. It remains open, and would not by itself prove Collatz.

The [program proposal #115](https://github.com/bruscaj/open-collatz/issues/115) records a bounded initial DY08 review, then candidate gap, word and shared-capacity targets. Each investigation must distinguish physical orbit parity, virtual phase words and ordered full-component types. Independent mathematical review and result-specific attribution remain separate from code checks. Promote the program as an entry point, not a staffed pilot or a promise of a proof; the public-value selection process and independent research remain available.

## Existing specialized research programs (optional)

The following sections preserve the previously developed periodic-forcing and related tasks. Their mathematical targets and evidence are unchanged.

## Capture for the seven-step word

The public Lean reduction leaves one explicit obligation on the B1 parameters outside five sufficient guards. Work on this direction can establish a new guard, show precisely what the guard adds to a named existing cover, or prove a limitation of a proposed rule. Start with one residual family and look for a phase-correct common future with a smaller original B1 parameter. The long-term milestone is a proof that covers every parameter in the exact complement. [Manuscript](../papers/periodic_forcing/tex/frontier.tex) · [Lean obligation](../lean/frontier/Collatz/SevenStepCertificate/B1FinalObligation.lean) · [B1 proof task #7](https://github.com/bruscaj/open-collatz/issues/7)

The manuscript gives several ways to approach the same capture question. Each issue records the implication to check and a bounded first task. [Phase-two affine criterion #13](https://github.com/bruscaj/open-collatz/issues/13) · [Interval, digit-language, and restricted-sign criteria #8](https://github.com/bruscaj/open-collatz/issues/8)

## Perturbation distance and nearby trajectories

Develop exact ways to track how two or more launches separate and merge under a prescribed schedule. Start by independently deriving the one-step ratio and offset recurrence, including parity and swaps of the two arms. Then identify which estimates survive a change of phase or schedule and state the population or domain to which they apply. [Paired recurrence](../certificates/frontier/paired_recurrence/PROOF.md) · [Starter task #5](https://github.com/bruscaj/open-collatz/issues/5)

## Basin algebra

Build reusable rules for composing affine branches, finding common futures at unequal clocks, and tracking the inverse families generated by those rules. Start with one whole-ray merger. Check its residue guards, clocks, common phased endpoint, and strict rank comparison. Later milestones include composing guards without double-counting overlap and understanding how unresolved roots relate to the sizes of their inverse families. [Basin frontier](../certificates/frontier/basin_frontier/PROOF.md) · [Starter task #4](https://github.com/bruscaj/open-collatz/issues/4)

## Other established directions

The manuscript also develops inverse counts in arithmetic progressions, synchronization of finite seed sets, and sharp bounds at small impulse support. Contributors can independently replay a certificate or test which hypotheses carry over to a new forcing word. [Manuscript](../papers/periodic_forcing/paper.pdf) · [Claim and evidence map](../claims.json)

## Independent review of public open-problem work

The public register identifies three draft candidates and a separate machine-checked package that would benefit from human source review. Each review issue names the claim, its current evidence, and a specific piece of argument or reproduction to check. [Public source register](../papers/external_problems/README.md)

- Check the rung entropy bounds, variational formula, and computability for M4. [Issue #11](https://github.com/bruscaj/open-collatz/issues/11)
- Audit pressure convergence and critical differentiability for R8. [Issue #10](https://github.com/bruscaj/open-collatz/issues/10)
- Check the order of limits, proposed coefficient, and error estimates for R9. [Issue #12](https://github.com/bruscaj/open-collatz/issues/12)
- Compare the O3′ source requests with the formal package and independently reproduce one result. [Issue #9](https://github.com/bruscaj/open-collatz/issues/9)

## Standing priorities

- Formalize established public results in Lean. For conjectures, state the precise proposition and formalize supporting lemmas while tracking the open proof. [Standing issue #23](https://github.com/bruscaj/open-collatz/issues/23)
- Split large Lean files along mathematical boundaries. Preserve declaration statements and verification coverage, and document any import changes. [Standing issue #24](https://github.com/bruscaj/open-collatz/issues/24)
- Invite independent human review of claims, assumptions, and evidence. Record the reviewed version and findings alongside the appropriate claim. [Standing issue #22](https://github.com/bruscaj/open-collatz/issues/22)

Use the [contributor guide](../.github/CONTRIBUTING.md) to take on a task or propose a new one.
