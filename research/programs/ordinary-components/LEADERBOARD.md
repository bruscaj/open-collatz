# Component configuration target catalogue

**Research draft — source snapshot v1.10, December 6, 2026.** The principal target is K02, excluding simultaneous infinity of nontrivial cyclic and divergent full components. This catalogue is a partial order of 139 qualitatively distinct target families, not a ranking of theorem counts or a claim that the open statements are true. All target rows and IDs below are preserved verbatim from the pinned source; status text is a historical scope-specific assessment, not fresh independent verification. Read the [logic and baselines](LOGIC_AND_BASELINES.md), [evidence register](EVIDENCE.md), [implication and limit audit](CCA07_COVERAGE_IMPLICATIONS_AND_LIMITS.md), [machine-readable target index](TARGET_INDEX.json) and [coverage matrix](COVERAGE_MATRIX.json). The source sequence discusses CCA01–44; [CCA01–05](CCA01_CCA05_STRUCTURAL_BRIDGES_AND_LIMITS.md), [CCA06](CCA06_FORBIDDEN_LANGUAGE_ENDPOINT.md), [CCA08–11](CCA08_CCA11_PAIRED_INVERSE_PROTECTION.md) and [CCA12](CCA12_FREQUENCY_POLYTOPE_AND_COMPACTNESS.md) are available as source review drafts; [CCA13–16](CCA13_CCA16_PHASE_DENSITY_AND_ACCESSIBILITY.md) and [CCA17–20](CCA17_CCA20_CALIBRATED_PHASE_WITNESSES_AND_COLLISIONS.md) are now included as well. [CCA21–24](CCA21_CCA24_VIRTUAL_CORRECTION_AND_DIGIT_RIGIDITY.md), [CCA25–28](CCA25_CCA28_FORWARD_GRADE_AND_VIRTUAL_WORD_RIGIDITY.md) and [CCA29–32](CCA29_CCA32_UNIVERSAL_VIRTUAL_GRAMMAR_AND_COLLISION_AGE.md) are now included as source review drafts. [CCA33–36](CCA33_CCA36_RECIPROCAL_OCCUPATION_AND_SHORT_RUNS.md) and [CCA37–40](CCA37_CCA40_MIXED_ADIC_STRAND_LIFETIMES_AND_COLLISION_FLUX.md) complete the pinned CCA01–40 source sequence. [CCA41–44](CCA41_CCA44_CRITICAL_ENTROPY_PAIRED_AFFINITY_AND_OUTGOING_CLOCKS.md) extends the sequence at source revision `26ffcdf2f555db299b0e0e667603a9ea86cffd7a`. Five target evidence rows were updated, with all 139 IDs and qualitative coverage dispositions unchanged. For the first publicly reviewable CCA06/21/29 arguments see [proofs](proofs.md); related connector proofs are in [Open Collatz PR #110](https://github.com/bruscaj/open-collatz/pull/110). Neither draft is an accepted theorem registry.

## Read this dashboard first

| Track | Baseline | Next genuinely new capability | Principal endpoint |
|---|---|---|---|
| SP: representative sparsity | Published zero density / strict power saving; translated interval bounds | Improve the external record, then actual survivor-conditioned or subpower control | Finite population |
| GP: gap geometry | Residue guards, unbounded gaps, bounded close clusters | Additional fixed-distance exclusion; asymptotically rare close neighbors | Growing minimum separation |
| MX: cross-type separation | Inherited type-blind geometry only | Conditional, nonredundant fixed-distance or local mixed exclusion | No high-minimum mixed pair (C15) |
| LC: local configurations | Arithmetic guards and uniform interval occupancy | Exclude one admissible triple or constrain mixed clusters | No recurring mixed local configurations |
| OS: ordered type language | Exact combinatorics only | Exclude recurrent 3-letter mixed word, bound run behavior or pattern complexity | Eventual constancy (C15) |
| FR: frequencies | Absolute density zero, not relative rank imbalance | Nontrivial limiting frequency or relative imbalance | Bounded minority (C15) |
| SC: scale recurrence | Ordinary integer gaps; relative recurrence of physical vertices | Genuine restrictions on mixed births in fixed relative windows | No mixed pairs at arbitrarily large scales |
| BD: basin density | Published log tightness; stronger natural and positive-density reports | Root-dependent upper/lower, exact density, type-sensitive interactions | One type's tail has zero mass (conditional on PD: C15) |
| DY: physical dynamics and complexity | Restricted cycles, physical recurrence, actual witness counts | Control complements, same-clock and old-ray interactions | Uniform control of independent components |
| CP: shared capacity and rank | Actual lower charges, exact identities, restricted upper bounds | New independently controlled shared upper / accumulation | Finite shared capacity |
| AR: anti-sparsity and proliferation | No ordinary global growth-gap or amplification theorem | Force one nontrivial pattern/recurrence or second independent component | Complementary contradictions |
| K: qualitative cardinality | At most countable, no known exceptional component | Exclude joint infinity or another independent weaker portfolio | Collatz |

### Status, scope, and novelty key

- E = elementary, proved in [logic note](LOGIC_AND_BASELINES.md) or direct consequence of stated published theorem; P = published baseline; R = external research report/preprint (including reported formal artifacts, not independently rebuilt); W = internal written proof at source scope; C = conditional transfer with named dependency; O = open target; NEG = scoped barrier, not a positive upper; F = finite control only, never all-scale proof.
- A row can have P/E baseline, R/W quantitative refinements, or W restricted scope while its intended unrestricted target remains O. This is not a single score. Each row states what would earn completion.
- N0 = rediscovery/direct consequence; N1 = candidate new application or combination; N2 = demonstrated same-scope improvement over specified predecessor; N3 = improvement past a proved sharp limit of a stated abstraction, with additional information; N4 = previously unresolved conceptual milestone. These are **claim categories, not a novelty ladder**. Independent priority review separate; an N3 result need not be new worldwide. A better constant/exponent goes in the evidence record, unless it crosses a mathematical threshold.
- Suffixes .C/.D/.U/.M mean cyclic/divergent/union/minority; .CC/.CD/.DC/.DD refer to pair orientation where applicable; .both and .either distinguish simultaneous vs disjunctive targets. Use the smallest exact scope. Do not infer unrestricted completion from a subclass.
- Status is anchored to the evidence snapshot dated 2026-12-06, not automatically refreshed when peer branches advance.

## Definitions

Shortcut T(n)=n/2 (even), (3n+1)/2 (odd). Full components identify integers whose forward orbits meet at possibly unequal times. Let C,D be the numbers of nontrivial cyclic and divergent full components, respectively; K=1+C+D. Denote their sets of full minima by $S_C,S_D$, union S, increasing minima $m_i$ of S. Write $c_i,d_i$ for within-type minima. Cycle-core minimum a can exceed full minimum m. $N_i(X)$ counts minima at most X, $N=N_C+N_D$, $M=\min(N_C,N_D)$.

For any infinite family S_i, $g_i(j)=s_{j+1}-s_j$. For a finite family, tail statements quantified over all sufficiently large members hold vacuously; assertions of infinitely many events explicitly require infinity. Mixed tail statements automatically hold if C or D is finite unless otherwise indicated. For all pair statements specify adjacency in the **combined** ordering vs arbitrary pairs; .CC/.DD can also mean successive within that type, explicitly qualified. Physical seed gaps are different from minimum gaps.

Let word w have letters C/D, ordered by combined minima (finite word if finite exceptional count). $b(n)$ is minority count among first n, $r(n)$ is switches among first n; when finite extend counts constantly, but frequency statements explicitly assume N=infinity. For any fixed word u define occurrence counts among first n letters (overlaps allowed). For symbolic complexity use $p(k)$ = number of distinct length-k factors, and $p_\infty(k)$ = number occurring infinitely often, distinguish them. For X>1 use log-scale births (dyadic fixed grid or sliding windows as specified). Basin $A$ is a full component, $w^-(A),w^+(A)$ its lower/upper natural density, $w_\ell(A)$ its logarithmic density if it exists. $U_i(M)$ is union of type-i full components with full minimum >M, $\rho_i^+(M)=\overline d(U_i(M))$, analogous lower/log quantities. Joint tail uses density of the union, not sum of upper densities (which may not be additive).

## SP — Representative counts and summability (same classes for each type, total, minority)

| ID | Target family / completion condition | Current evidence and gap |
|---|---|---|
| SP01 | Zero natural density of minima / representatives | P: Terras–Everett; Korec–Znám/García–Tal. Distinguish all seed populations. |
| SP02 | Uniform zero upper Banach density of representatives | P: García–Tal synchronous transversal transfers to unequal-clock components. |
| SP03 | Strict power count $O(X^{1-\delta})$; separate uniform translated-interval version | P classical initial $\eta=H_2(\log_3 2)$; W/R uniform translated $\eta$, log gains, strict power. E01–03. |
| SP04 | Endpoint summability $\sum m_A^{-q}<\infty$ at current critical upper exponent, log refinements | W/R log gain at eta; strict power gives this too. Actual critical abscissa unknown. No zero-power inference. |
| SP05 | Subpower growth: every positive-power upper | W restricted cycle families; unrestricted O. |
| SP06 | Polylogarithmic growth | Restricted only, O unrestricted. |
| SP07 | Subpolylogarithmic growth, e.g. loglog | W restricted, O unrestricted; not finite. |
| SP08 | Same growth classes along an unbounded subsequence; separate liminf/limsup | O nontrivial variants; bounded subsequence equivalent to finite by monotonicity. |
| SP09 | Explicit near-zero moment control; log/iterated-log weights | E identities; O unrestricted near-zero rate. |
| SP10 | Uniform bounded count or moment as s→0 | Equivalent to cardinality, not a weaker proof; O. |

Numeric values, logarithmic improvements, constants, onset, and quantitative records belong in EVIDENCE.md under SP03/04, not ten new rows. Inverse population/effective cycle height/finite launch counts must retain their own weights and scopes.

## GP — Within-family spatial gaps and difference sets

Run each target for C, D and U; disjunction of the C/D properties is a weaker separate target automatically satisfied by C15 for hereditary tail properties. For single-family assertions not implied by C15 do not label them as weaker than C15.

| ID | Target / quantified property | Status and strongest input |
|---|---|---|
| GP01 | Positive separation; exact residue restrictions on full minima | E: exceptional m≡3 or 7 (mod 12), separation ≥4; additional mod16 and one-run inverse mod9 guards. CCA04 gives gap-four residue set; not exclusion. |
| GP02 | Unbounded successive gaps in each infinite family; average gap diverges | E from zero density; not all gaps diverge. |
| GP03 | Uniform bounded size of connected h-neighborhood clusters for each fixed h; quantitative as h grows | E from uniform local sparsity; r≪h^{q/(1−q)} under uniform power bound; large gaps syndetic in rank (CCA01). |
| GP04 | An additional admissible fixed difference h absent entirely or eventually (separate variants) | O unrestricted. CCA11 imports known protected gap-four merger cylinder (Paper179); CCA08–10 strengthen early guard limits, including exposed endpoints and unrestricted incoming times on a growing segment. |
| GP05 | For each fixed h, close consecutive pairs are o(number of minima) | O; natural-density-zero of pairs trivial and insufficient. |
| GP06 | Every fixed h has only finitely many close pairs; successive gaps→infinity | O; disjunctive .either weaker than C15. |
| GP07 | Eventually all consecutive minima have ratio ≥1+epsilon (fixed positive epsilon) | O; implies GP06, not conversely. |
| GP08 | Successive ratios→infinity | O; may still be infinite. |
| GP09 | Eventually next minimum ≥ previous minimum^(1+delta), delta>0 | W restricted OCM30 clock-direction anchors, not full minima. O general. |
| GP10 | Gap-spectrum restrictions: recurring differences, normalized gap distribution, density of large vs small gaps | Partial: syndetic large gaps from CCA01; actual close-pair rarity and type-sensitive distribution O. |
| GP11 | Infinite population cannot have arbitrarily large additive / multiplicative / power gaps | Additive bounded-gap version is false IF family infinite by GP02; multiplicative and higher anti-lacunarity targets AR. |

GP04–10 include oriented adjacent CC/CD/DC/DD and same-type successive variants where meaningful; MX targets cross-type comparisons beyond these shared bounds.

## MX — Cross-type minimum separation (all-pair tail)

Let $D_h(X)$ count pairs (c,d) with c,d≤X and |c−d|≤h, and $D_h^{tail}(Y)$ mean such pairs with both minima≥Y. Define $\Delta(Y)=\inf |c-d|$ over the latter unrestricted pairs; inf empty = infinity. Define $R(Y)=\inf \max(c,d)/\min(c,d)$ and $P(Y)=\inf \log\max(c,d)/\log\min(c,d)$ over same pairs, Y≥2. Frequency of close pairs normalized by component count, not X.

| ID | Target (weaker than C15 except endpoint; some incomparable) | Status |
|---|---|---|
| MX01 | Type-sensitive residue pair constraint not implied by GP01 and separate guards | O. |
| MX02 | Some admissible fixed oriented difference h occurs with zero relative frequency, e.g. $D_{=h}(X)=o(N(X))$ when N→infinity | O. Fixed h incident degree bounded; direct from finite minority but not vice versa. |
| MX03 | A specified admissible fixed cross-type difference occurs only finitely often | O type-specific; type-blind merger cylinder Paper179/CCA11 excludes both full minima there, no global fixed-distance theorem. |
| MX04 | All cross pairs within some fixed nontrivial h eventually absent | O; choose h≥4, not trivial h<4. |
| MX05 | All fixed h eventually excluded: $\Delta(Y)\to\infty$ | O. |
| MX06 | Growing additive threshold h(Y)→infinity with specified quantitative rate | O; existence of some rate equivalent to MX05, record rates within level. |
| MX07 | $\liminf R(Y)>1$ | O; uniform relative separation. |
| MX08 | $R(Y)\to\infty$ | O; fixed multiplicative proximity eventually absent. |
| MX09 | $\liminf P(Y)>1$ | O; power separation. |
| MX10 | $P(Y)\to\infty$ | O; arbitrarily large power separation. |
| MX11 | For some Y there are no cross pairs with both minima≥Y | O, exactly C15. |
| MX12 | Pair/triple constraints conditioned on actual cycle geometry and divergent record history, stronger than separate estimates | W restricted #93 MP/CRW/ISC/MADC/SCC; CCA29 four-even true-phase nontracking; CCA36 published 14/29 inverse certificate with actual floor-safe transfer improves same-scope MADC2 gap exponent to .832429; no compulsory alignment/high-excursion upper. CCA37–39 new actual D strand receiver under compatible floor/phase guards; CCA40 exact multi-odd pair, not itself mixed exclusion. CCA43 same-component outgoing clock transfer is not distinct-component mixed contact or compulsory alignment. |

MX11→MX10→MX09→MX08→MX07→MX05→MX04→MX03→MX02 for chosen admissible h with MX04 threshold containing it. MX06 adds a prescribed rate only. Each finite separation level admits two infinite very lacunary families. Do not infer separation of physical seeds.

## LC — Local clusters, higher-order motifs and packing

Graph on full minima with edges between points within h (or max/min≤L on log axis). A cluster is a connected component of this *auxiliary* graph, not a Collatz component. Distinguish all points of a cluster from fixed r-tuples with bounded diameter; define counts by max member ≤X.

| ID | Target | Status |
|---|---|---|
| LC01 | Fixed h: local occupancy / bounded cluster cardinality | E, trivial finite interval bound strengthened by GP03. |
| LC02 | Type-blind forbidden admissible finite translate pattern not implied by separate residue constraints | Restricted pair-cylinder prohibition from Paper179/CCA11, beyond separate residue guards. General forbidden gap/triple O; CCA08–10 exact residual protection. |
| LC03 | Forbid a specified admissible mixed triple (e.g. C,D,C at offsets 0,h1,h2), with all-pair vs consecutive requirement explicit | O. |
| LC04 | Mixed cluster bound strictly below strongest separate occupancy benchmark for same neighborhood | O; ensure a genuine gain, not substitution. |
| LC05 | Uniform bound on number of opposite-type neighbors in expanding windows, stronger than separate power packing | O. |
| LC06 | Relative fraction of minima participating in any fixed-size mixed cluster tends to zero | O; C15 implies this if total infinite. |
| LC07 | Large homogeneous vs mixed clusters must have systematically different gap/height profiles | O, formulate a fixed parameter inequality. |
| LC08 | Mixed clusters eventually vanish for each fixed h / L | Equivalent to MX05 / MX08 for those metrics. |
| LC09 | Mixed graph has bounded matching number at unrestricted tail or at an actually forced neighborhood scale | Unrestricted complete bipartite version equivalent C15; fixed h bounded matching much weaker. O arithmetic. |

## OS — Ordered language, homogeneous runs, and switches

Only ranks, not numerical distances. For a fixed finite word u use eventual prohibition (only finitely many occurrences), global prohibition (never), and relative frequency separately. Nontrivial mixed forbidden-word questions should initially use length ≥3 and be checked for hidden equivalence to C15.

| ID | Target | Status |
|---|---|---|
| OS01 | Nontrivial constraints on pair frequencies CC/CD/DC/DD beyond binary flow identity | E binary flow identity; CCA12 exact cycle-frequency polytope for finite hypothetical bans. O ordinary arithmetic gain. |
| OS02 | Specified mixed word u of length≥3 has zero asymptotic frequency | O; C15 sufficient. |
| OS03 | A specified mixed word length≥3 occurs only finitely often | O arithmetic. CCA06 finite-SCC criterion; #98 OCM32 and CCA12 establish countable eventual-ban and closed local-frequency finite-witness endpoints. |
| OS04 | Eventually no arbitrarily long alternating blocks (bounded alternating run length) | O; C15 implies tail form. |
| OS05 | Restrictions on shortest recurring homogeneous run; e.g. no isolated D at large ranks (CDC eventually forbidden) | Same statement as OS03 for CDC, alias not new theorem. |
| OS06 | Under joint infinity, homogeneous runs of at least one type / both types have unbounded length | O; conditional on joint infinity and may be vacuous under C15. |
| OS07 | Uniform upper on C-runs / D-runs / both, including terminal infinite run | O; complementary proliferation condition, NOT implied by C15. |
| OS08 | Switch density $r(n)/n$ has zero liminf or zero limit (separate) | O arithmetic; CCA12 exact minimum switch-cycle mean under finite bans, zero-density vs finite switches distinct. |
| OS09 | Tail/recurrent factor language has a forbidden word; full factor language variant separately | O arithmetic; CCA06 finite-SCC, #98 OCM32 countable eventual-ban endpoint and CCA12 closed local-frequency extension. |
| OS10 | Zero symbolic entropy, $\lim \log p(k)/k=0$ | O; subexponential (strict entropy <log 2 is weaker). |
| OS11 | Polynomial then linear factor complexity (distinct rate classes) | O; upper bound alone not arithmetic progress. |
| OS12 | Bounded factor complexity, equivalently eventual periodicity for infinite one-sided sequence | O; standard combinatorics, no ordinary theorem. |
| OS13 | Exclude nonconstant eventual periodicity under joint infinity | O; complementary to OS12; CCA12 identifies four minimal nonvacuous mixed-triple pairs forcing eventual alternation conditional joint infinity. |
| OS14 | Finitely many type switches / eventual single type or finite word | O, C15. |

Record shortest/longest recurring run length by type, maximal length up to n, run-count distribution, transitions and factor counts; never confuse with odd/even parity word complexity or run length *within an orbit*. OS07 both + OS08 zero liminf forces finite total; OS12 + OS13 gives C15. See logic note.

## FR — Rank frequencies and population balance

For infinite N let $f_C(n)=\#C/n$, $f_D=1-f_C$, $b(n)=n\min(f_C,f_D)$. Finite total explicitly qualifies for tail restriction variants. Numerical exponents remain metrics within a class.

| ID | Target | Status |
|---|---|---|
| FR01 | Exclude convergence to a specified interior frequency (e.g. 1/2), or restrict frequency limit set | O ordinary; CCA12 completely characterizes limiting frequency vectors in finite allowed word graphs. |
| FR02 | Rank frequency converges (to unspecified value) | O, distinct from imbalance. |
| FR03 | $\liminf b(n)/n=0$ | O; allows oscillating dominance. |
| FR04 | $b(n)/n\to0$ | O; then one fixed type has zero relative frequency, since fractions change O(1/n). |
| FR05 | Minority rank count has a power saving | O. |
| FR06 | Minority rank count subpower, polylog, subpolylog (record class) | O. |
| FR07 | Bounded minority rank count | O, C15. |
| FR08 | Both integer-scale upper counting dimensions cannot be positive | O, CSP R8; distinct from rank imbalance and not inferred from FR03/04. |
| FR09 | Type-switch frequency vs minority frequency, asymmetry, oscillation | E switch/minority relation; CCA12 robust bound on switches in terms of forbidden occurrences for decisive finite mixed bans. O arithmetic gain. |

## SC — Scale births, recurrence and gaps on log axis

For L>1, call [X,LX] mixed if it contains minima of both types. For grid version use [L^j,L^{j+1}) and index j. Distinguish sliding windows vs fixed grid and occupied-shell conditioning vs all shells. Empty scales alone do not imply finite counts.

| ID | Target | Status |
|---|---|---|
| SC01 | Uniform integer-shell occupancy | P/W type-blind bound, SP02/03. |
| SC02 | Bounds on mixed births in fixed multiplicative shells beyond independent estimates | O. |
| SC03 | Infinitely many unmixed shells for a specified L | O; includes empty shells, weaker than SC04. |
| SC04 | Among occupied shells, mixed shells have zero frequency (liminf vs limit) | O, define denominator; no implication from integer density zero. |
| SC05 | Mixed shells have zero asymptotic grid/log-time frequency among all shells | O; different from SC04. |
| SC06 | Only finitely many mixed fixed-grid shells for each specified fixed L | O; for all real periods equivalent to MX08 (CCA02); one fixed grid can conceal nearby pairs. |
| SC07 | Every fixed sliding relative window eventually unmixed | O, equivalent MX08. |
| SC08 | At least one type is finite or has unbounded multiplicative successive gaps | O; MX08 under joint infinity forces unbounded multiplicative gaps in BOTH types bracketing opposite-type births (CCA02). |
| SC09 | Restrictions on bursts/recurrence across scales; joint occupancy in multiple windows | O; quantify shell gaps or finite motifs. |
| SC10 | Restrict higher/lower cutoffs of actual old rays conditional on a new cycle birth | W #93 MP/CRW/ISC/MADC/SCC; CCA34 bounded reciprocal occupation implies O(log H) future phases; CCA35 near-critical old-record labels supply deep virtual return or many true future phases. Reduced-period coverage/independent sparse-label complement O. CCA39 subpower-cap multiple distinct exits or virtual return; reduced phase coverage open. CCA43 comparable/polylog cap, not CCA39b square-root-log expanded cap; no new mixed-birth theorem. |

## BD — Basin mass and density geometry

Track natural upper/lower density, log density, upper Banach density and finite-X counts separately. Stronger statements use the SAME measure and cutoff. PD = reported Mazur positive lower density for predecessors of each fixed unit target; ND = named natural-density transport or direct theorem; NASH = reported uniform fixed-barrier power bound. Do not treat reports as independently audited.

| ID | Target | Status |
|---|---|---|
| BD01 | Each full component infinite; polynomial lower growth for fixed target | E doubling; P Krasikov–Lagarias fixed-unit ≥X^.84 eventually, onset depends on target. |
| BD02 | Every fixed component positive lower natural density | R (PD), no uniform constant; E transfer because every component contains unit. |
| BD03 | Existence of log densities / canonical component measure | R/W canonical full-basin log law; CCA13 forward-phase-bounded-below D sets log-null from published Tao; CCA14 fixed phase quotient allocation C on BC. Keep full and phase density distinct. |
| BD04 | Existence of natural densities of all invariant unions / component distributions | R/C natural basin distributions; CCA15 fixed finite phase quotient natural allocation conditional BC without assuming component density existence. Whole future D half-set natural-null conditional NT. |
| BD05 | Total exceptional seed upper density strictly below one | R/C from positive density of known basin (PD or explicit convergence). |
| BD06 | High-minimum tail mass tends to zero | P logarithmic via Tao; R natural power via NASH. |
| BD07 | Quantitative tail decay (power, superpower, faster scales); uniform finite-X versions separate | R NASH exponent ~3.5e−6; stronger R Wren transfer, no cold audit. |
| BD08 | Individual mass upper/lower as function of full min and structural geometry, uniform target constants | R/C root bounds; CCA13–15 phase-mass geometry; CCA36 conditional J05 positive-log-mass consumer bounds backward amplitude growth rate. Uniform full-min relative lower O. |
| BD09 | Bound number of components of mass ≥epsilon | E using sum of lower densities≤1. Upper densities cannot simply sum; for natural density existence use exact additive masses. |
| BD10 | Restrict ratios of successive masses in minimum order (monotonicity, bounded ratios, decay) | O; specify each type, .either and mixed adjacency. |
| BD11 | Type-sensitive mass-vs-minimum laws and density ranking | Partial C CCA13–15 type-specific phase density; CCA36 under J05 and positive log mass, backward virtual odd density liminf>=1/2, high incoming grades if smaller backward expansion. Full-min density law O. |
| BD12 | Additional density-space separation: cross-type ratios eventually bounded away from one /→infinity, for high minima | O; use positive weights and ratio max/min. Avoid absolute gaps→infinity for masses≤1 (impossible for infinite population). |
| BD13 | Joint density tradeoff beyond separate or additive bounds, or geometry-conditioned cap | W/C CCA14/15 joint phase concentration and deficient-quotient mass upper (BC); full-basin mixed density tradeoff O. CCA16 no future-phase lower from PD. |
| BD14 | Uniform positive mass floor for specified type or disjunction of types | O; implies corresponding finite count. Under PD, finite family also has positive floor (if nonempty). |
| BD15 | One type has zero tail density at some fixed minimum cutoff | C on PD exactly C15 for upper or lower natural density; O. |
| BD16 | Both types eventually zero tail mass / all exception mass zero | C on PD finite total / Collatz respectively; O. |
| BD17 | Density anti-sparsity: under joint infinity arbitrarily small comparable cross-type positive masses or specified compulsory decay constraint | O; complementary to BD12. |

Sum of individual lower densities≤1 by finite disjointness and supremum. Upper densities may not be additive. Tightness, exact density, mass conservation and positive mass separately do not prove finite support.

## DY — Actual trajectory geometry, physical interaction and complexity

| ID | Target | Status |
|---|---|---|
| DY01 | Every progression meets every full component; thickness | P Monks sufficiency; W OCM25 relative thickness (review scope); does not imply min residues or density. |
| DY02 | Each fixed full component intersects every sufficiently high relative interval of ratio 1+epsilon; finite families simultaneous | E logarithmic phase construction, logic note. |
| DY03 | Each divergent ray crosses every large height with bounded overshoot | E actual shortcut ratio≤3/2+o(1), no min-birth frequency. |
| DY04 | Uniform shrinking-window recurrence and target-dependent onset | W CCA05/CT43 shrinking windows; CCA18 distinct future phases and common-clock banks (credit CE98/IG99); CCA19 full quotient recurrence at exponential onset. Polynomial width/period-cap coverage O. |
| DY05 | Arithmetic relation among closely placed independent physical seeds/branches, especially cross-type | W local conditional/finite mergers; O general. |
| DY06 | Restricted cycles by period/number of descents/extrema | P restricted published cycle exclusions (Hercher corrected <=91 local minima); R recent Lean m<=100 report conditional finite verification, not independently rebuilt. Unrestricted period/profile coverage O. |
| DY07 | Global restrictions on effective cycle height, period, defect, shape; actual divergent excursion/run/return classes | W/R restricted. Distinguish core-min/onset vs full-min; see E06–07. |
| DY08 | Quantitative control of growing complexity, locked profiles and scale-aware witnesses | W CCA29 universal no0000; CCA25 separated-zero realization; #100 CE116/117 stronger high-run multiple-zero exclusion; CCA33 isolated-zero short r1 allowed if all run-start U−1<=2, actual realization and new periodic family exclusion. General nonuniform-width virtual words O. CCA37 floor-conditioned long minimum-strand population bound; CCA40 exact double-zero birth/exit multiplicity and compulsory multi-odd pair. |
| DY09 | Decompose all components into controlled classes with a bounded/count-sensitive residual | O; cannot union infinitely many fixed-parameter estimates. |
| DY10 | Actual independent ray occupation/record burden, recurring old rays at new cyclic births | W #93 restricted actual profiles; CCA34 exact reciprocal occupation endpoint and fast-growth equivalence; CCA35 compulsory high-occupation duty cycle and return/phase alternative outside smaller selected count. Compulsory normalized low-rank share O. CCA39 subpower-cap return or multiple distinct actual strand exits, not merely phase supply. |
| DY11 | Whole-component (not arbitrary target) selection with good witnesses or bound the complement | W IG106 near-min break or restricted count; CCA29/30 actual short pairs/young births; CCA34 actual full-min fast-sector power saving; CCA35 near-min high-occupation or return/phase witness. General collision-bearing upper and late onset O. CCA37–38 actual two-ended birth/exit clocks O(loglog M) and polylog rank outside arbitrary log-power exceptional count; CCA40 compulsory multi-odd pair and finite-sieve obstruction. CCA41–43 W: actual whole-sheet outgoing counted merger clock O((loglog M)^3) at comparable/polylog rank outside arbitrary log-power exceptions relative to elementary envelope. Short-bank capacity and larger subpower cap remain O. |
| DY12 | Physical adjacency label graph: infinitely recurring boundary edges, fixed-pair edges vs moving labels, finite-family type contacts | W CCA05 (credit #78 CT43 inverse phase nets) actual shrinking-window boundary lower; CCA14/15 C on BC joint timing-phase concentration upper. Direct arbitrary mixed contacts O. |

## CP — Shared capacity, arithmetic coupling, rank

| ID | Target | Status |
|---|---|---|
| CP01 | Fixed-target lower cost and finite family additive disjoint packing | P/E and W relative variants. |
| CP02 | Uniform relative root-dependent lower cost, all finite families and controlled onset | W/C KL relative consumers; verify exact hypotheses. |
| CP03 | Normalize repeated visits / overlap within one component; independent labels counted once | W CCA29/30 collision receiver and age, CCA34 exact tail and ghost-boundary criterion, CCA35 one-label reciprocal occupation resource; large virtual U does NOT imply large actual sheet size. General selected collision incidence/upper O. CCA37–39 mixed-adic lifetime count and distinct exit witness lower; CCA40 exact birth/death flux and protected finite short-collision saturation. CCA41–44 W: paired critical affinity and independent long-merger label upper, exact fused/common-measure endpoint; short merged bank not suppressed. |
| CP04 | Same-clock cycle-conditioned actual protected path capacity, stronger than independent packing | W #93 MP/CRW/ISC/MADC/SCC restricted mixed capacity; CCA36 classical floor-safe inverse certificate strengthens compatible lattice upper; CCA34/35 calibrated phase-supply split. No uniform reduced-residue coverage or sparse complement upper. CCA38–39 actual restricted near-min and subpower-cap old-record collision supply; selector and reduced residue transfer open. CCA43 outgoing clock receiver only under matching actual D floor/cap guard; no mixed upper. |
| CP05 | Type-dependent shared charge; actual mixed constraint nonredundant vs separate strongest bounds | W #93 restricted mixed upper; CCA24 low-peak repeated-word matching; CCA36 sharper inverse-dominance near-contact upper with existing selector guards. CCA35 return/occupation alternative does not force mixed contact; arbitrary mixed upper O. |
| CP06 | Reusable conditioned contraction or rank reduction, with actual surviving labels and uniform accumulated errors | O; NEG finite prefix / fixed shift / scalar / spectral walls. |
| CP07 | Nonvanishing normalized cost per independent component or mixed pair / bounded actual rank | O; CP01 alone can decay with root. |
| CP08 | Independently finite shared capacity of same quantity, enough to bound component count / minority | O; exact kernel/cokernel dimensions not proof. |
| CP09 | Mixed product/count inequality stronger than product of separate counts | O; specify an actual additional saving, not product factorization. |
| CP10 | Paired/minority moment near zero or bounded cumulative old-ray interaction at cyclic birth scales | W exact equivalence/criterion, O actual upper. |

## AR — Anti-sparsity, compulsory patterns, proliferation

These are complementary directions. Some have hypotheses of joint infinity; others are NOT consequences of C15. Avoid tautology (e.g. CD/DC infinitely recurring under joint infinity already elementary).

| ID | Target | Status |
|---|---|---|
| AR01 | Joint infinity forces infinitely many cross pairs within a specified fixed additive distance | O; complements MX05. |
| AR02 | Joint infinity forces fixed relative proximity or one type has bounded multiplicative gaps | O; complements MX08. |
| AR03 | Joint infinity forces specified recurrent mixed word length≥3 or unbounded alternating blocks | E disjunctive recurrence of extension triples under joint infinity (CCA06); O specified word forcing. OCM32/CCA12 limit of eventual-ban catalogues. |
| AR04 | Joint infinity forces positive upper switch frequency or positive upper minority rank proportion | E/C abstract receiver: CCA12 gives positive minimum switch rate or eventual alternation from certain hypothetical bans; ordinary arithmetic antecedents O. |
| AR05 | Joint infinity forces positive counting-dimension gap for minority (or prescribed weaker growth floor) | O; complements SP05.M/FR08 where appropriate. |
| AR06 | Infinite type must have anti-lacunarity in multiplicative/power scales, or specified growth/recurrence law | Partial W universal no0000 CCA29; CCA36 published-input v>= (14/29)L−34 on every actual virtual interval; CCA34 sum 1/V diverges, CCA35 high V duty cycle in near-critical class. Full-min birth anti-lacunarity O. |
| AR07 | Any exception forces another independent exceptional component | O; inverse branches remain same component. |
| AR08 | A cyclic/divergent exception forces another of same type | O. |
| AR09 | An exception of one type forces existence of other type | O. |
| AR10 | Exception implies infinitely many total / infinitely many same-type components | O; NEG polynomial-germ amplification architecture MR. |
| AR11 | Infinity of one type implies infinity of other | O; bounded opposite run lengths imply appropriate direction. |
| AR12 | Any exception implies joint infinity | O; with C15 proves Collatz. |

## K — Qualitative cardinality endpoints (not a strict linear order)

| ID | Statement | Status |
|---|---|---|
| K01 | At most countable | E trivial. |
| K02 | NOT(C=∞ AND D=∞), equivalently min(C,D)<∞ | O; principal C15 / CSP K4.1. |
| K03 | Explicit finite mixed corner excluded: C<a or D<b, positive finite a,b | O; stronger than K02. |
| K04 | Infinite C implies D≤b (or vice versa) for a fixed finite b | O; stronger than K02. |
| K05 | No coexistence: C=0 or D=0 | O; incomparable with finite total. |
| K06 | C finite | O. |
| K07 | D finite | O. |
| K08 | Both finite | O; K06 and K07. |
| K09 | Explicit finite separate/total/weighted counts | O; parameter families, preserve exact forbidden configurations. |
| K10 | C=0 | O; not finite total. |
| K11 | D=0 | O; not finite total. |
| K12 | At most one exceptional component (C+D≤1) | O. |
| K13 | C=D=0, K=1, ordinary Collatz | O. |

## Required record when advancing any row

Record exact statement, population, map, quantifiers and finite-case convention; all restrictions; baseline and closest prior art with version; strongest same-scope estimate, constants and onset; proof dependency and evidence status; sharp abstraction limit (if proved) or merely current envelope; novelty claim/uncertainty; independent verification, actual proof links and reproducibility; any new eliminated configuration; countermodels and what remains allowed; complementary target IDs; explicit next acceptance gate. Record no-progress and scoped negatives. Keep stable IDs; variants are not new conceptual rungs. Do not rank across axes with artificial percentages.

Earlier source IDs and parameter variants retain their original attribution. Add a precise proof note or reference when advancing a row; this catalogue is not a substitute for proof notes or a union of certificate banks. See the [public program entry point](README.md) and [verification record](verification.md).
