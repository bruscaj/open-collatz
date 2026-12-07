# Logical calibration, baseline arguments, and countermodels

**Review draft, December 6, 2026.** Companion to [LEADERBOARD](LEADERBOARD.md). These are elementary deductions and scoped written arguments, not new ordinary cardinality theorems or certified worldwide novelty. For inherited external premises see [EVIDENCE](EVIDENCE.md). A comparison set, finite survivor, negative integer lift, or freely selected map is never asserted to be an actual exceptional positive Collatz component.

## 1. Full minima, elementary guards, and density

Use positive shortcut Collatz T. A component minimum m>1 must be odd; an even m has T(m)<m. If m≡1 mod4, T(m) is even and T²(m)=(3m+1)/4<m, contradiction. If m≡2 mod3, the positive odd integer x=(2m−1)/3<m has T(x)=m. Thus m≡3 or 7 mod12. In particular m≡3 mod4, and distinct minima differ by at least 4 (and by a multiple of 4). This guard is correct for full minima; a cycle minimum need not satisfy the incoming-edge guard. If m≡3 mod16, the first four shortcut parity bits are 1100, T⁴(m)=(9m+5)/16<m for m>1. This is an additional elementary necessary condition, not a full characterization of allowed minima.

Every exceptional full minimum never strictly descends; Terras/Everett give density zero of those starts. Every representative set of distinct full components is a transversal of synchronous orbit classes, because equal-clock meeting implies full-component equality. García–Tal uniform upper Banach sparsity therefore transfers to any such set. Classical initial count O(X^eta), eta=H₂(log₃2)=.949955527..., follows from the never-descending count (Lagarias Theorem F). Use actual full-component labels; distinct starting seeds may be in the same component.

For an infinite ordered representative set s_j with N(X)=o(X), j/s_j=N(s_j)/s_j→0; hence s_j/j→infinity. Average successive gap (s_j−s_1)/(j−1) diverges. If all sufficiently late gaps were bounded by h, this average would be bounded, contradiction. This proves unbounded gaps, not g_j→infinity. Finite-family versions are vacuous when phrased as tail properties.

If uniform local count #S∩I ≤ A H^q for integer intervals of length H≥1 and q<1 (use published translated power inequality or the reviewed CC/Weaver bound at its stated scope), then s_{j+r}−s_j+1≥((r+1)/A)^(1/q). In a chain of r+1 points with successive gaps≤h, r+1≤A(rh+1)^q, hence r=O(h^{q/(1−q)}) for h≥1 with constant independent of chain location. Even uniform Banach density zero alone bounds chain lengths for every fixed h: a long chain would give positive density ≥1/(2h) in a sufficiently long interval. These deductions apply to combined, same-type and mixed clusters but are type-blind. They do not bound every individual gap from below by a growing function.

For family F, nonnegative integration gives $Z_F(s)=\sum m_A^{-s}=s\int_1^\infty N_F(x)x^{-1-s}dx$ (include m=1 if desired). Its convergence abscissa equals limsup log(1+N_F(X))/log X. If N≤A X^q/(log X)^r with r>1, endpoint Z(q)<∞. Uniform log-weighted variants follow by dyadic summation at the stated exponents. Positive-power moments, even all positive powers and arbitrarily many specified decaying weights, can be finite for infinite lacunary sets. As s↓0, monotone convergence gives Z_F(s)→#F, so a uniformly bounded endpoint is exactly cardinality. N bounded on ANY unbounded sequence is also exactly cardinality, since N is nondecreasing.

For ordered cyclic/divergent minima c_i,d_i, pair by index until the shorter list ends. M(X)=min(N_C(X),N_D(X)), J(s)=sum max(c_i,d_i)^(-s), J(s)=s integral M(X) X^(-1-s)dX, J(s)→min(C,D). This is a paired/minority quantity, not product of independent moments. It gives no upper without additional arithmetic.

## 2. Gap-four control: why a pure finite-forward sieve is not enough

Recover the gap-four argument from the conversation; the correct scope is a two-candidate finite-forward obstruction, not a theorem on true full minima.

For odd k≥7 set a=2^k−5, b=2^k−1. They are positive, satisfy a≡3, b≡7 mod12, a≡11, b≡15 mod16, and b−a=4. On the negative shortcut map −5→−7→−10→−5 (odd pattern 110), and −1 is a fixed point (all odd). For any z in these cycles and j≤k, exact parity lifting gives

T^j(2^k+z)=2^(k−j) 3^(g_j(z)) + T^j(z),

because for j<k the shifted value has the same parity as T^j(z); g_j counts odd bits. The homogeneous factor 3^g/2^j in the −5 pattern is at least 9/8 for every j≥1 (complete blocks multiply by 9/8, remaining prefixes by 3/2 or 9/4); the additive correction T^j(−5)−(−5) is at worst −5. With k≥7 this implies T^j(a)≥a for j≤k. For b every step in the first k is odd and T^j(b)≥b. For j≤k−4 the shifted term is divisible by 16; a's negative residues are 11,9,6 mod16 whereas b's residue is 15. Thus no unequal-clock meeting between these two prefixes through k−4. Arbitrarily large candidates at distance 4 survive a full binary-clock forward descent screen and that short merger screen.

What this does NOT prove: any actual distinct positive component, any all-time minimum, any component type, any incoming-branch guard beyond the listed elementary residues, or any obstruction to later long-clock mergers. The finite-forward lower construction is a specific sharpness witness for the claim "these screens by themselves prohibit gap four." Existing #98 FULL_CLOCK_ROUTE_OBSTRUCTION proves a stronger population-level obstruction for a different inverse-depth screening question; do not conflate them. Test finite inverse histories and mixed affine certificates before trying to prove GP04/MX03.

## 3. Spatial and scale quantifiers

Let all-pair cross-tail distances Delta(Y), R(Y), P(Y) be as in leaderboard. Empty infimum infinity. If C15 holds, eventually no pairs exist; conversely no pairs beyond some Y implies a finite type. For both members≥Y>1:
- P(Y)≥1+delta implies R(Y)≥Y^delta, hence diverging R for fixed delta>0.
- R(Y)≥1+epsilon implies Delta(Y)≥epsilon Y.
- Diverging R means for every L>1 all sufficiently large sliding windows [X,LX] are unmixed. Conversely if this property holds for every L, R→∞ (strict endpoint distinctions harmless by slightly enlarging L).
- Fixed-grid unmixed shells for one L do not exclude adjacent-shell pairs arbitrarily close to a boundary. Example abstract pairs floor(2^j)−4 and 2^j+4 at sparse, nonneighboring j. If a theorem excludes mixed pairs in *all sliding* fixed-ratio windows it has stronger content.
- Delta→∞ iff there exists SOME deterministic h(Y)→∞ with no cross pair within h(Y) eventually (take half the infimum, cap by Y; handle empty). A specified h(Y) rate is stronger; do not inflate existential equivalence into new milestone.
- If one infinite type has uniformly bounded successive multiplicative ratios, then for every sufficiently large minimum of the other type there is an element of the first in a bounded relative window. Thus MX08 together with AR02 (conditional compulsory bounded-ratio recurrence) contradicts joint infinity.
- Same-type gap divergence is not implied by C15 for a specified infinite type, nor for the union. The disjunctive version (C has property OR D has property, finite qualifying) is implied by C15 for hereditary tail properties.

For fixed h each minimum participates in at most 2h other integer points; thus if one type finite, number of fixed-h cross pairs is finite even if the other infinite. A vanishing count normalized by X is already implied by representative sparsity for fixed h, not a mixed theorem. Normalize by N(X) or pair opportunities, or prove finiteness.

A bounded matching in the fixed-h bipartite graph is equivalent to finitely many edges here (max degree bounded, greedy selection). A bounded matching in complete high-tail C×D graph is just C15. Intermediate geometry-dependent edge sets may be interesting but require independent recurrence or capacity.

## 4. Ordered words, rank frequency, symbolic complexity

Assume N infinite unless explicitly finite; counts among first n. If C_n,D_n denote type counts, b(n)=min(C_n,D_n), r(n)=#switches. Each letter of minority type can meet at most two switches, so r≤2b. Directed switches alternate, hence |#CD−#DC|≤1. Both type counts unbounded iff infinitely many switches: with finitely many switches the tail is constant; if tail constant one type finite. Therefore bounded r, bounded b and eventual constancy (or finite word) are all C15. Finitely many CD occurrences alone (or DC alone) is already C15, NOT a weaker target; choose length≥3 for recurrent mixed forbidden-word attempts and check word-specific logic.

If maximum homogeneous run length≤L for all runs (including terminal infinite run), n≤L(r(n)+1); even liminf r(n)/n=0 then contradicts infinite N. Bounding only cyclic runs gives C_n≤L_C(D_n+1) for all prefixes, hence infinite C→infinite D. Bounding both types implies infinite total→joint infinity; it does not imply finite count alone, nor AR12 (which additionally forbids finite exceptions).

If b(n)/n→0 for infinite N, f_C(n) tends to either 0 or 1: since f_C changes by ≤1/(n+1), crossing from a neighborhood of 0 to a neighborhood of 1 infinitely often forces interior values infinitely often. Liminf b(n)/n=0 does not imply a limit or a fixed minority. Power-saving b implies zero limiting switch frequency; converse false. A count by absolute integer scale and rank frequency are independent.

For infinite one-sided word, p(k) counts distinct k-factors, is nondecreasing and submultiplicative; h=lim log p(k)/k exists (Fekete). If a fixed word of length l is globally absent then p(k)≤(2^l−1)^floor(k/l) 2^(l−1), giving entropy strictly below log 2, not necessarily zero. If u occurs finitely often, there is a longer globally forbidden word (e.g. more disjoint copies of u than its total occurrence count); alternatively apply block count to tail and add O(prefix length) factors. p_infty(k) uses recurring factors, not full p(k). Bounded p(k) iff eventual periodicity, standard elementary Morse–Hedlund variant: some k has p(k+1)=p(k); every k-factor then has exactly one right extension (each occurrence has a next letter), finite deterministic successor on k-blocks forces eventual cycle. Periodic tail gives bounded p. Eventual constant or finite word is C15. Eventual nonconstant periodicity allows both populations infinite, so OS12 needs OS13 to give C15. Zero entropy, zero switch frequency and eventual periodicity are not generally interchangeable. Zero switch frequency implies zero entropy of recurring patterns only with uniform local switch sparsity, not a single prefix asymptotic (rare inserted blocks can realize all words).

## 5. Density calibration and actual physical recurrence

Each component infinite by doubling. It contains a vertex a not divisible by 3: start from any vertex and halve while even; if remaining odd is divisible by 3, its odd image under shortcut is a unit. Positive lower density (PD) of predecessors of fixed unit target, if accepted, gives every fixed full component positive lower natural density; constant and onset depend on a. Fixed-target published KL inverse power is weaker and does not give positive natural density. For disjoint components lower natural densities w^-(A), sum over any finite family≤1 by liminf superadditivity, hence sum over all≤1. Consequently at most 1/epsilon components have w^-(A)≥epsilon; if infinite, masses tend to zero along minima. Upper densities cannot simply be added as an exact probability measure. Fixed-family mass upper/lower comparisons need the same notion and cutoff.

If PD holds, absence of high-minimum components of one type is equivalent to zero lower OR upper natural density of that type's tail at a fixed cutoff. If there is any such component, its fixed predecessor density provides a positive lower bound for the union. Similarly upper natural density one of known basin, or lower density zero of total exceptions, is equivalent to Collatz under PD; it is not an intermediate merely weak statistical claim. A uniformly positive component-mass floor for one type (or disjunction of types) implies finite corresponding count without PD; converse for finite nonempty families needs PD. Empty family allowed.

Tao's log-density almost-bounded theorem implies tightness of high-minimum basin tails in upper logarithmic density. Proof: if lim_{M→∞} limsup_{X→∞} log-weight proportion of starts whose forward minimum>M were ≥delta>0, choose increasing M_j→∞ and increasing cutoffs X_j→∞ where proportion >delta/2. Define slowly increasing f(n)=M_j on (X_{j−1},X_j]. For n≤X_j, f(n)≤M_j; all barrier failures at X_j fail min orbit≤f(n). This contradicts Tao (choose f+1 if strict inequality convention). Full component minimum≤forward minimum, so high-minimum components are a subset. This proves uniform tail tightness in log measure, not natural density or convergence to 1. A reported NASH uniform finite-X barrier bound gives the stronger natural upper tail ≤K M^(−alpha) if accepted. Use the exact barrier convention, adjust M by one if necessary.

If same-scope bounds w^-(A)≥c m^(−beta) and w^+(A)≤K m^(−alpha) hold for all sufficiently large members of one type with common constants and alpha>beta, then no such large members exist, because lower≤upper. If exponents equal constants/log corrections decide. This is a genuine threshold. With a collective tail upper g(M), a lower f(m)>0 gives sum_{m>M} f(m)≤g(M) (finite family then sup), and shell counts can be bounded using inf f on shell. Neither PD with unquantified root constants nor separate density tightness closes the gap.

Physical recurrence (DY02). Fix a unit target a in a component. Since 2 generates the multiplicative group modulo 9, choose arbitrarily large k with 2^k a≡4 or7 mod9. Then b=(2^k a−1)/3 is positive odd and not divisible by 3, and T(b)=2^(k−1)a, so b is in the same component. Its logarithmic phase modulo 1 is log₂a−log₂3+epsilon_k, epsilon_k→0 (negative). Choose a finite initial segment of the irrational rotation by −log₂3 forming a sufficiently fine phase net. Iteratively choose k so large at each step that the accumulated phase errors over the finite segment are less than the allowed mesh. This gives a finite set of vertices in the component whose phases form a fine net. Doubling any of these vertices preserves component and phase. Once X is above all selected representatives, an upward translate of a phase lies in [log₂X,log₂X+log₂(1+epsilon)] if the mesh was chosen smaller than that interval. Hence for each fixed component and epsilon>0, every sufficiently large [X,(1+epsilon)X] contains a vertex of that component. For any fixed finite family take max of onsets; no uniform onset over growing families. Independent components have arbitrarily small relative physical distance even if minima are power-separated. This does not imply bounded additive distance for any specified pair, shrinking-window rates, density, or recurrence of *minima*. Monks progression sufficiency is a separate published result; OCM25 full thickness is a reviewed internal derivation, not assumed in this argument.

Divergent simple ray: every large level is crossed since nonrepeating positive orbit tends to infinity. First crossing has previous state≤X and upward step≤(3X+1)/2, giving overshoot≤3/2+O(1/X). Applies to fixed old rays in all later scales, not to newly born divergent minima.

Physical adjacency graph (DY12, elementary): for any nonempty proper union A of full components, both A and complement are infinite (by doubling). Membership along the integer line must switch infinitely often, so there are infinitely many adjacent integers of different memberships across that cut. With finitely many total components, define graph of unordered distinct component pairs whose labels occur on adjacent integers infinitely often. It is connected: every nontrivial finite label cut has infinitely many crossings and finitely many pair labels, so some edge across cut recurs infinitely. With countably infinitely many labels this pigeonhole fails; no fixed pair necessarily follows. Even finite connected graph does not force a direct C–D edge, since known basin may mediate. Do not infer minimum gaps. This is a useful weaker physical interaction baseline.

## 6. Explicit logical countermodels (not ordinary Collatz)

All are configurations of numerical minima/labels/masses only. They can be placed in allowed elementary residue classes with bounded additive shifts where needed; no trajectory, inverse degree or exact ordinary legality is asserted. Stronger actual modified-map controls in #98/#94 are separate and preserve specifically stated subsets of arithmetic information.

| Model | What it separates |
|---|---|
| Increasing lacunary close pairs (M_j, M_j+4) in 3,7 mod12 and avoid 3 mod16; M_j grows doubly exponentially | Count O(loglog X), uniform translated sparsity and bounded close clusters allow infinitely many gap-4 pairs; color pairs CD for persistent mixed proximity. |
| Minima m_j = 2^(2^j)+O(1), alternate C,D | Every positive-power summable, even very sparse; rank balanced, maximal switches, both infinite. Cross ratios→infinity for alternating minima; for arbitrarily large POWER separation choose m_{j+1}≥m_j^j instead. |
| C^1 D^1 C^2 D^2 ... | r(n)=O(sqrt n), b(n)~n/2. Segregation does not imply rarity; no isolated run beyond early portion, many switches remain. |
| Put D at square ranks, C elsewhere | Minority frequency→0, D infinite. By more lacunary ranks minority count can be arbitrarily slowly unbounded. |
| Alternating increasingly dominant blocks, each dwarfing prior total | liminf minority fraction=0, limsup=1/2; no fixed limiting minority. |
| Repeat CD forever | Eventual periodicity, bounded factor complexity, positive switch frequency, joint infinity. |
| Repeat CCDD forever | CDC and DCD absent, both types infinite; homogeneous runs bounded. Thus forbidden three-letter mixed words need not solve C15. |
| Mostly growing homogeneous runs, insert at huge separated positions all binary words of length k for k→∞ | Zero prefix switch density can coexist with full factor language (positive entropy). Choose gaps dominating inserted lengths and previous switch count. |
| At each j choose a minimum c_j near 2^(2j), d_j near 2^(2j+1) in allowed residues | Infinite each, integer density zero, bounded multiplicative recurrence, fixed dyadic-grid mixed births can be absent. Can choose one C and one D in every dyadic shell instead with O(log X) counts. |
| Positive masses 2^(-j), assign alternating types, put remaining mass on known basin by scaling | All individual positive masses sum finitely, tail tight, both infinite. Arbitrarily small comparable C/D densities possible. Choose more lacunary decreasing masses for relative separation. |

Given any countable family of finite nonnegative decaying weights w_j(m)→0, choose m_k increasing so w_j(m_k)≤2^(-k) for j≤k; then each sum finite despite infinitely many minima. If positive density tail bound g(M)→0 is prescribed, choose positive masses for this abstract set small enough so tail mass obeys g(M) (for each interval between successive minima use worst cutoff just before next minimum, choose mass sequence accordingly). There is no implied anti-sparsity without a genuine lower cost. See #93 CC59 for scalar-population countermodel even at ideal linear inverse growth, #98 OCM07/13/14/22/28 and #94 MI1–5 for stronger map-specific controls; do not merge their individually preserved hypotheses.

## 7. Complementary proof portfolios (actual logical implications)

| Restriction + complementary theorem | Conclusion |
|---|---|
| MX05 + AR01 (forced fixed-h pairs under joint infinity) | K02 |
| MX08 + AR02 (fixed relative proximity or bounded successive ratios of one infinite type under joint infinity) | K02 |
| OS03 for word u + AR03 forcing recurrence of that u under joint infinity | K02 |
| OS08 zero limit + AR04 positive upper switch density under joint infinity | K02 |
| OS08 zero liminf + OS07 both homogeneous runs bounded | K08 (finite total) |
| OS12 + OS13 | K02 |
| FR04 + AR04 positive upper minority proportion under joint infinity | K02 |
| SP05.M + AR05 positive minority upper counting dimension under joint infinity | K02 |
| FR08 + compulsory positive dimensions of BOTH types under joint infinity | K02 |
| BD12 cross-type mass ratio→infinity + BD17 compulsory comparable positive masses at high minima under joint infinity | K02 |
| Uniform density upper vs lower exponent crossing for a type (section 5) | K06 or K07 |
| K02 + AR12 | K13 |
| K08 + AR10 total proliferation | K13 |
| K12 + AR07 additional component | K13 |

These are proof portfolios, not claims of easy independence, progress already achieved, or proof of either member. A statement conditional on joint infinity may be logically weaker than K02 because K02 makes its hypothesis false, but may be difficult or vacuous; compulsory behavior paired with a genuinely new exclusion can be valuable. Do not use a tautological rephrasing of the target as a purported weaker theorem.

## 8. Two earlier quantitative proposals, corrected

These are not independently reviewed, not automatically attributed to peer lanes, and no unrestricted record follows. Preserve useful ideas without overstating proof.

### 8.1 Record-clock obstruction to universal marked inverse routes

Take M=2^k. Classical finite-forward survival set S_M in [M,2M) has size at least c M^eta/(log M)^(3/2): words of length k with ceil(theta k) odd bits, theta=log₃2, rotate at minimum of centered cumulative count to obtain at least binom(k,ceil(theta k))/k words whose homogeneous partial multipliers≥1. Parity bijection realizes one integer per word, nonnegative affine correction protects the whole prefix. This is lower on finite candidates only.

Suppose each b in S_M admits an ancestor x≤C M^beta, v₂(x+1)≥c log₂M−B, reaching b at time≤H=O(M^tau) with no earlier state below b. Use first arrival so if t>0, b is a strict record low. All future of b stays≥b for next k ticks. Since each step decreases at most by factor 2, x≤2^t b<2^(t+k+1), so t+k≥floor(log₂x). Group x into dyadic shells [2^l,2^(l+1)); use protected l-bit parity prefix (NOT one fixed maximal clock for every witness), which gives O(M^(F+o(1))) eligible marked x, with

F=(beta−c) h_+((theta−c)/(beta−c)),

as in OCM25 (0<c<beta, beta≥1; h_+ capped at 1 for argument≤1/2). For shell l, odd count≥theta log₂M−O(1), since endpoint≥M, x<2^(l+1), additive logarithmic correction O(l/M); forced first v=c log₂M+O(1) odd bits. Tail entropy increases with available suffix length, so sum shells with l≤beta log₂M+O(1) yields stated exponent. Cases l<v have only O(1) potential starts (valuation ≤l+1). No independence past parity rank.

For each witness count successive strict record drops before last target in [M,2M]. If segment has ℓ ticks and g odd steps, delta=theta ℓ−g>0 by actual drop and positive affine correction. Summing delta through last target gives ≤log₃(x/M)+H/(3M ln3) by exact log product and protected floor. Choose any upper continued-fraction convergent p/q>theta, with p/q−theta<1/q². Every record interval has positive integer pℓ−qg≥1; total records at most

1 + O(q(log M+H/M) + H/q).

This explicitly retains the correction H/M omitted in the earlier conversational proof. For fixed 0<tau<1 choose dyadic M along unbounded upper-convergent denominators q so M^tau is within a constant factor of q². The bound is M^(tau/2+o(1)). Therefore all routable b ≤M^(F+tau/2+o(1)) along those scales. Universal coverage of S_M with such sublinear polynomial clock forces tau≥2(eta−F). Consequently polylog/subpolynomial clocks cannot cover the whole survivor set for F<eta. If tau≥1 this proof does NOT establish that stronger formula (the correction may grow); safe unconditional necessary lower for claimed polynomial exponent is tau≥min{1,2(eta−F)} when F<eta. For previous examples .94 and .853759, 2(eta−F)≈.019911 and .192392, within sublinear scope. A selected TRUE full-minimum set need not saturate finite candidates, so no obstruction to efficient routing there. Existing #98 later full-clock route obstruction is complementary and stronger in a different sense; audit overlap before novelty claim. Status W chat reconstruction / no finite/Lean replay here, no global result.

### 8.2 Denominator-sensitive three-root primitive-profile refinement

Read #98 JOINT_PROFILE_TRIANGLE_COUNTS and THREE_ROOT_COMPLEMENTARY_COUNTS (E06) for ordinary locking assumptions. For primitive comparable triples a_j≈L with reduced harmonic reciprocal R/S, R divides A, D divides S, decompose a_1=xyb_1, a_2=xzb_2, a_3=yzb_3, where x,y,z are pair factors outside the prime support of A, b_j supported on A. Put B=b_1b_2b_3. Erased prime cancellation gives integer W=(x b_1b_2+y b_1b_3+z b_2b_3)/(xyz), harmonic reciprocal B/W=R/S. D divides W, W≈B/L. For fixed b tuple and ordered x smallest, (xyz)^2 B≈L³ implies x≪L^(1/2)B^(−1/6). At most O(B/(LD)) eligible W values (if none, count zero). For fixed W,x, set A_1=b_1b_2, A_2=b_1b_3, A_3=b_2b_3. Then exact positive factorization

(Wxy−A_3)(Wxz−A_2)=W A_1 x²+A_2A_3.

Divisor bound gives L^o(1) solutions y,z per W,x. Thus count ≤(AL)^epsilon B^(5/6)/(D L^(1/2)); use small epsilon repeatedly. #98 pair-factor estimate ≤(AL)^epsilon L/B^(1/3) and quotient estimate ≤(AL)^epsilon B^(1/3) also hold. For fixed b combine first new estimate and pair-factor estimate with powers 2/7 and 5/7 respectively; balance gives (AL)^epsilon L^(4/7) D^(−2/7), and independently min with L^(1/2). Uniform subpower b-tuple count from #98 absorbed into epsilon. No need to sum over variable S separately. If D≥L^delta, exponent ≤min(1/2,(4−2delta)/7) for occupied ranges (D≪L² up to constants); improves uniform half exponent when delta>1/4. Compare also old D^(−1/4)L^(5/8) bound. Ordinary receiver retains all locking geometry, full cycle-core minimum versus full component distinction, and uniform size/direction/clock multiplier controls. A family with D≥L^delta and L≪m^(1−tau) gets corresponding (1−tau) times exponent (at delta=2, subpower). No claim that ordinary cycles force large D or that worldwide priority is established. Status W candidate, new estimate derived here at stated arithmetic scope; independently inspect and compare with current peer result before using. No external graph theorem sharpened as such.

## 9. Audit notes and acceptance

This document corrects the quantifier/scope mistakes of earlier preliminary sketches: zero density of representatives versus seeds, finite upper versus mean gaps, asymptotic ratios versus literal finite values, finite vs infinite ordered word, directed switches, multiplicative grid vs sliding windows, positive lower density vs exact natural density, weighted capacity vs count, conditional statements vacuous under C15, and finite screening vs actual minima. The original mod12 guard is valid; the extra mod16 guard is derived above. Do not perpetuate an earlier diagram that asserted K≤n implies no coexistence for n≥3.

New coordination-level derivations: elementary baseline and nonimplication package, finite gap-four prefix construction, physical recurrence/adjacency interface, complementary logical portfolios, corrected clock and denominator refinements recovered from chat. These are not new unrestricted Collatz count results. All asymptotic and arithmetic claims here remain written at the stated scopes; no Lean/referee/global novelty audit or repository-wide test has been run. Verification of source commits and registry consistency is separate.
