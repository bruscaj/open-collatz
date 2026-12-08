# CCA06 — Exact endpoint of finite forbidden-word approaches

**Review draft, December 6, 2026.** Abstract ordered-type audit for OS01–14 and AR03, building on [CCA01–05](CCA01_CCA05_STRUCTURAL_BRIDGES_AND_LIMITS.md). This is a combinatorial theorem/receiver about hypothetical ordered component words, not a new arithmetic restriction on ordinary Collatz.

## Finite forbidden sets: a complete algorithmic characterization

Fix any finite family F of forbidden binary words in {C,D}, with lengths at most k (take k≥2; length-one bans are allowed). Form the directed graph with vertices the length-(k−1) binary words containing no member of F, and directed edges given by length-k words containing no member of F. Edge u_1...u_k goes from u_1...u_(k−1) to u_2...u_k and has label u_k. A one-sided infinite tail avoids F exactly when it generates an infinite path in this graph (the first k−1 letters are its initial vertex).

**Theorem.** The assertion "each word in F occurs only finitely often" forces eventual single type (or finite total count) for all binary words iff no strongly connected component of this graph contains internal edges of both labels C and D. Otherwise there is a *periodic* infinite word containing infinitely many of both letters and avoiding every word in F.

Proof: a finite set of eventually forbidden words has a common tail cutoff. An infinite path in a finite directed graph eventually stays in a single SCC (condensation is a finite DAG). If both letters occur infinitely often, edges of both labels must be internal to that SCC. Conversely in such an SCC choose one edge of each label. Strong connectivity connects their endpoints to their starts in a closed walk visiting both. Repeat the closed walk, obtaining a periodic binary word avoiding F and containing both types infinitely. If no SCC has both labels, every infinite path eventually emits just one type. Empty/finite words qualify vacuously. QED.

This is a standard finite-state/subshift-of-finite-type mechanism, applied here as exact calibration of the leaderboard. A finite list of local word exclusions alone cannot force joint-infinite words to be necessarily aperiodic: if joint infinity is still compatible with the list, some periodic countermodel remains. It does not imply bounded minority count uniformly across *all* words satisfying eventual exclusions, because arbitrary finite prefixes are allowed. For global avoidance and no mixed SCC, one can uniformly bound the number of switches by the finite SCC DAG, but minority count may still be arbitrarily large due to a long monochromatic transient before a final tail.

## Complete length-three mixed-word classification

Restrict F to the six mixed triples:

CCD, CDC, CDD, DCC, DCD, DDC.

Any single such forbidden recurring triple is strictly weaker than C15 as a statement about abstract binary words: the periodic witnesses CD, CCD, CDD, CCDD cover all countercases. Enumerating all 64 subsets by SCC reachability gives exactly **39** subsets that force eventual constancy. The minimal sufficient subsets, ordered by inclusion, are exactly:

- {CDC, CDD} (ban both possible right extensions of CD);
- {CCD, DCD} (ban both possible left extensions of CD);
- {DCC, DCD} (ban both possible right extensions of DC);
- {CDC, DDC} (ban both possible left extensions of DC).

Each pair is elementary sufficient: any sufficiently late indicated two-letter transition would have one of its forbidden extensions. There are infinitely many CD and DC transitions under joint infinity. Necessity can be checked without relying on a computer: a forbidden family must hit the length-three factor sets of four periodic witnesses CD, CCD, CDD, CCDD. These sets are {CDC,DCD}, {CCD,CDC,DCC}, {CDD,DCD,DDC}, {CCD,CDD,DCC,DDC}. If F contains CDC but not DCD, hitting the CDD witness forces CDD or DDC, yielding a listed pair. If it contains DCD but not CDC, hitting CCD forces CCD or DCC. If it contains both CDC and DCD, hitting CCDD forces at least one of CCD,CDD,DCC,DDC, again yielding a listed pair. If it contains neither it misses CD. Thus no other minimal sufficient subset.

**Useful new research calibration:** proving eventual absence of CDC (no isolated D in a cyclic neighborhood) alone is a legitimate weaker OS03 theorem; proving the complementary eventual absence of CDD (D-run length≥2 following C) would immediately give C15. Likewise the other pairs. More precisely under joint infinity every arbitrarily late C→D switch is followed by either CDC or CDD; at least one of these words recurs infinitely often, an elementary *disjunctive compulsory recurrence* AR03. This is not a new ordinary arithmetic fact, but an exact target portfolio with two individually weaker steps.

Quantitative variants: for any infinite word, #CD among first n equals #CDC+#CDD up to at most one right-edge term. Same for #DC=#DCC+#DCD up to one term. Thus if both words of either right-extension pair have zero rank frequency, switch frequency is zero; if their counts are O(n^a), a<1, switch count is O(n^a). Analogous left-extension identities. With homogeneous run length uniformly bounded for both types, zero switch frequency forces finite total. Do not infer that one particular triple necessarily has positive frequency under joint infinity; switches may be arbitrarily sparse in rank.

## Limiting endpoint for the language track

- OS03 is a local structural arithmetic target; the graph theorem gives exact logical closure of any finite set of such proved targets.
- For an infinite collection of globally forbidden words, compactness alone does not preserve joint infinity: e.g. ban every word CD^jC, j≥1, globally; no joint-infinite word survives, but for each finite list repeat CD^L with L larger than all banned j. For individually eventual prohibitions the same example does NOT force constancy (grow the D-runs). There is no common tail cutoff for infinitely many individually eventual bans. The finite-SCC theorem makes no assertion about that separate infinite-language case. A finite local catalogue that leaves a mixed SCC cannot by itself prove C15; stronger global recurrence/frequency/geometry or a correctly quantified infinite-language argument is required.
- A direct conditional theorem with "only eventually periodic patterns are possible" (OS12) would interact strongly with the graph test, but is not proved for ordinary Collatz.
- The numerical embedding theorem CCA03 realizes every surviving abstract word under arbitrary representative upper sparsity and tail mass constraints. Thus using only those inputs cannot produce a forbidden mixed word. Need an actual cycle/divergence interaction or new arithmetic selecting the word.

Verification: all 64 subsets replayed by transitive closure of the four-vertex de Bruijn graph, 39 sufficient subsets, exactly four minimal as above. Written proof independent of that finite enumeration. No claim worldwide novelty, no new ordinary component exclusion, no Lean verification. This is a positive proof-portfolio and exact abstraction limit, not completion of OS03.

## Successor endpoint (CCA12, 2026-12-06)

Parallel source OCM32 subsequently gives a written proof of the finite-witness theorem for countably many individually eventual exclusions. The abstract finite-SCC theorem also appears in the [earlier public reconstruction](proofs.md); retain this source version for the full scope and later endpoint, not as a second discovery. Read [CCA12](CCA12_FREQUENCY_POLYTOPE_AND_COMPACTNESS.md) for attribution, the exact local-frequency polytope and the extension to fixed closed limiting-frequency constraints. This resolves the eventual-ban limit question at its abstraction scope; global infinite bans remain different. No ordinary word prohibition is inferred.
