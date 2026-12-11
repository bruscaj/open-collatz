# Continuous mathematical synthesis

Synthesis is a contribution, not a substitute for mathematical review. It makes the current state of a topic easier to understand while preserving complete provenance and negative results.

## A bounded synthesis task

Choose one topic or investigation and a source revision. Inspect its existing claims, relevant attempts, proof sources, reviews and open questions. Produce a concise revision that states:

- Definitions and conventions, and any incompatible formulations.
- What is established, with exact claim IDs and evidence; distinguish conditional, finite and universal statements.
- What is open, including specific obstructions and failed approaches worth preserving.
- Relationships or proposed generalizations, with proved implications distinguished from conjectural ones.
- One or more useful next tasks, with dependencies and acceptance criteria.

Link every changed substantive statement to its source. Do not strengthen a theorem, silently omit hypotheses, delete contradictory evidence, or mark a result reviewed merely by summarizing it. If a source is not public or has not been inspected, record the gap. Preserve attribution and links to older versions.

## Integrate

Submit a focused PR, identify the previous summary and the changed claims, and request a reviewer for any mathematical reinterpretation. Correct or supersede outdated summaries rather than creating another independent canonical version. Keep raw discussion and evidence accessible at immutable revisions. Mark stale summaries when the sources change; refresh them in proportion to actual activity.

Examples of valuable synthesis include identifying duplicate lemmas, proving equivalence of two formulations, consolidating several special cases under one general theorem, or isolating an exact obstruction. These mathematical changes require their own proof or evidence. A purely editorial improvement need not invent a new result.

## First completed editorial synthesis checkpoint

**Input revision:** public mathematics at [06e8d93](https://github.com/bruscaj/open-collatz/tree/06e8d93207411941a134d4dbc3608b48d49e7f8a). Inputs: the manuscript's finite-parity proposition, REL-03, the signed lift source, and the recorded Lean inventory.

**Output:** [Finite parity words and affine dynamics](../library/topics/finite-parity-words.md) now contains one readable mathematical derivation linking the existing odd multiplier lemma to the written residue-bijection argument. The result page links to it rather than copying the derivation. The [REL-03 candidate](../library/results/REL-03.md#one-bounded-formalization-candidate) is narrowed from an exact-multiplier extension to a prefix-preservation interface for this proof route. The exact multiplier remains a separate follow-on target.

**What changed mathematically:** the written crosswalk exposes which property the residue proof actually needs (oddness, not the exact power of three). No existing theorem or assurance record changed, and no new formal proof or novelty is claimed. The finite example table was checked by signed integer replay; the argument is subject to human review.

**What is still missing:** the candidate's compiled formal statement/proof, a comprehensive overlap search, a human assessment of the exposition, and a genuinely independent contributor completing a follow-on task. No readiness gate has been passed by this editorial cycle alone.

Ask an uninvolved reader to find the exact hypothesis and smallest next step using the topic and result pages. If this fails, revise the maintained pages rather than add another parallel summary. When a real contribution lands, record a concise source-linked change here or in the maintained investigation, not a second task database.

## Second editorial synthesis checkpoint

The [common-futures topic](../library/topics/common-futures.md) connects the existing formal coalescence and guarded-rule algebra, REL-23's written two-clock ray and the REL-21 conditional induction. It preserves three distinct scopes: finite replay, whole-ray identity, and universal coverage. The 35 affine steps were replayed using both normalized and signed coordinates, including symbolic parity and positivity checks. The public source already contains the identity; this is an explanatory integration, not a newly discovered theorem. The next useful research route is a scoped composition or obstruction under #19; the published two-clock replay already has related PR #31. Human review and a real follow-on contribution remain outstanding.

## Knowledge-first topic pilot — 11 December 2026

The [stopping-time and descent guide](../library/topics/stopping-times-and-descent.md) is a third editorial synthesis, following the existing two prototypes. The Library subject map connects independent classical references, exact finite parity mathematics, draft first-crossing evidence and the ordinary-component program without creating new claim IDs. The guide checks the scope of Korec, Tao and Inselmann against primary source statements, retains the previously recorded source limits for other results, and distinguishes density of representative minima from finiteness of components. No proof or review status has changed. Website presentation should derive from this maintained topic, not introduce a second independent exposition. Before extending the pattern, test whether a reader can state the four stopping quantities, compare natural and logarithmic density, and locate an exact source and useful unresolved question. Actual participant feedback and independent proof review remain outstanding.
