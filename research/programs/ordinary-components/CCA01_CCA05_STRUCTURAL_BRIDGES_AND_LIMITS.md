# CCA01–05: implication bridges, sharp abstraction limits and new arithmetic receivers

**Review draft, December 6, 2026.** The packages below concern ordinary positive shortcut T except the explicitly abstract comparison model. See the [target catalogue](LEADERBOARD.md) and [logic baseline](LOGIC_AND_BASELINES.md). The historical literature checks are inherited from the source snapshot, not freshly independently revalidated. No nontrivial positive exception is exhibited. No new global cardinality or worldwide priority claim.

## CCA01. Stronger consequences of uniform representative sparsity

Primary source checked: Garcia–Tal, Acta Arith. 90 (1999), Theorem 1 and inequality (6), p.249, https://matwbn.icm.edu.pl/ksiazki/aa/aa90/aa9033.pdf (page visually inspected). Their equal-clock representative bound transfers to all sets of distinct full-component labels because equal-clock merging implies full-component equality. It gives uniform local power saving after absorbing the log factor in any slightly larger exponent <1. The actual numerical exponent is not specified there.

Let S be any such ordered representative set and A(H) a common upper bound for #S in intervals of H consecutive integers, with A(H)=o(H). For a fixed h≥1 let L_h be a bound on the number of consecutive gaps ≤h. Such a finite bound follows from r+1≤A(rh+1), since A(rh+1)/(r+1)→0 as r→∞. If A(H)≤K H^q with q<1, L_h=O(h^(q/(1−q))) as previously proved.

**Additional consequence:** for every fixed h, gaps >h are syndetic in rank: every L_h+1 successive gaps of an infinite representative set contains one. In particular, in ANY long consecutive rank block the lower fraction of gaps >h is at least 1/(L_h+1)−o(1) uniformly in starting rank. Also, for any r≥1, among r consecutive gaps at least one has size ≥c r^((1−q)/q) (divide the lower span bound ((r+1)/K)^(1/q)−1 by r; adjust small r). This earns a direct consequence in GP02/03/10, not the open GP05 (almost all gaps grow) or GP06 (all gaps grow). Close isolated pairs can occupy half the successive gaps even at arbitrarily low integer-scale density.

One can refine an exact converse for *uniform Banach sparsity*: it is equivalent to the uniform mean span per consecutive-rank block tending to infinity as its rank length tends to infinity. Proof: forward from r+1≤A(span+1); reverse if a length-H interval contains ≥epsilon H representatives for arbitrarily large H, take its extreme representatives to contradict uniform span/r→∞. Merely L_h finite for every h is strictly weaker: a periodic-in-rank hierarchy of rare large gaps can have bounded mean gap. Example gaps g_j=1+v2(j), mean bounded by 2, yet gaps >h occur at bounded rank intervals. Multiplying by 48 puts all representatives into a fixed admissible congruence. This is an abstract counterexample, not ordinary labels.

## CCA02. Cross-type separation controls switches in transformed scale

Notation of master registry: S_C,S_D full minima; S their union; T_sw(X)=#adjacent opposite-type pairs in the ordered prefix S∩[1,X]. Finite prefixes count only internal edges. Let phi be any strictly increasing real function on [1,∞), phi→∞. For a cutoff Y define

d_phi(Y)=inf_{c,d≥Y}|phi(c)−phi(d)|

over opposite types, empty infimum infinity. For fixed Y the crossing pairs before Y contribute a finite number F(Y) (including one crossing of Y). The remaining adjacent cross-pair intervals are disjoint except endpoints, so summing their phi lengths gives

T_sw(X) ≤ F(Y) + [phi(X)−phi(Y)]/d_phi(Y)

when 0<d_phi(Y)<∞, and the second term is zero when there are no pairs. In particular positive eventual separation gives O(phi(X)), divergence of d_phi(Y) gives o(phi(X)). Use phi shifted by a constant if needed, for loglog restrict Y>e.

| Tail minimum separation | Switch count up to integer X |
|---|---|
| Fixed multiplicative ratio ≥1+epsilon (MX07) | O(log X) |
| Diverging multiplicative ratio (MX08) | o(log X) |
| Power separation max≥min^(1+delta) (MX09) | O(loglog X) |
| Arbitrarily large power separation (MX10) | o(loglog X) |

These are implications, not proofs of the hypotheses. Conversely, positive limsup T_sw(X)/phi(X) forces a bounded phi-distance for infinitely many opposite-type pairs at unbounded minima. In particular a lower switch rate on log or loglog scale provides precise complementary recurrence targets AR02/04. A high switch rate per rank alone need not imply a high switch rate per log X; absolute sparsity can be arbitrarily strong.

If C-runs uniformly bounded L_C (count terminal run), C(X)≤L_C(T_sw(X)+1) and similarly D. Thus MX07+OS07.C gives C(X)=O(log X); MX09+OS07.C gives C(X)=O(loglog X); the diverging variants yield little-o. Both run bounds yield same statements for total N. This includes exact growth-class transitions SP06/07, conditional on structural hypotheses that could be studied independently. More generally if max run length in first n letters≤g(n), n≤g(n)(r(n)+1). If g(n)=O(n^a), a<1, then n=O((T_sw(X)+1)^(1/(1−a))). This is a quantitative receiver for weaker run-control; n means N(X), not X.

Cross-separation also forces gaps **bracketing the other type**. If c_i<d<c_{i+1} and both cross ratios≥L, then c_{i+1}/c_i≥L². For power separation ≥1+delta on log ratios, log c_{i+1}/log c_i≥(1+delta)². Under joint infinity and MX08, BOTH types have unbounded multiplicative consecutive gaps (choose d→∞ and finite bracketing cyclic neighbors, and conversely). Strengthens the weaker disjunctive consequence SC08; not all within-type gaps must grow.

### Sliding vs fixed-grid shells (SC06/07)

Use log coordinates x=log c, y=log d. A single fixed grid period t=log L can miss pairs straddling every boundary. Two grids of the SAME period shifted by t/2 cover every interval of length <t/2 in at least one cell. Thus for unbounded choices of t, eventual absence of mixed occupied cells in both shifted grids is sufficient for MX08 (and necessary). This is a practical replacement for all sliding windows.

Stronger exact equivalence: eventual absence of mixed cells in the unshifted grids for **every real period t>0** is equivalent to MX08. Suppose contrary that arbitrarily high pairs have x_j≤y_j and y_j−x_j≤D, D>0. In reciprocal period s∈[1/(4D),1/(2D)], the event {s x_j}<1/2 puts both points in one grid cell. Its Lebesgue measure is at least half the parameter interval minus O(1/x_j). The limsup of these events has positive measure (bounded reverse Fatou), so some fixed s sees infinitely many mixed cells at arbitrarily high indices. The reverse implication is immediate. In fact a.e. grid-period absence suffices by this positive-measure argument. The universal assertion over one **countable** family of unshifted periods is not sufficient in the abstract: take log-coordinate pairs surrounding simultaneous approximate multiples of the first j periods (simultaneous Dirichlet/pigeonhole approximation), with fixed width 2D and arbitrarily large centers, then round to allowed integer residues. For each fixed grid all sufficiently late pairs straddle a boundary; choose spacing so no unrelated pairs share a cell, while cross ratio bounded. Two shifted grids per unbounded period avoid this ambiguity.

## CCA03. Arbitrary ordered language under even very strong numerical sparsity

**Abstract realization theorem (no ordinary dynamics claimed).** Fix any infinite binary word w (each letter is C or D), a nondecreasing unbounded local-count envelope f(H)≥1 (H integer), countably many nonnegative weights v_i(m)→0, any strictly positive nonincreasing tail mass envelope g(M)→0, and any prescribed increasing lower bound on successive min locations. There exist increasing positive integers m_j in a fixed allowed residue class (e.g. 7 mod144), with labels w_j, such that every interval of H consecutive integers contains at most f(H) minima, every sum Σ_j v_i(m_j) converges, successive minima eventually satisfy m_{j+1}≥m_j^j, and positive abstract masses w_j' sum to ≤1/2 and satisfy Σ_{m_j>M}w_j'≤g(M) for all M≥1.

Proof: choose integer H_j nondecreasing with f(H_j)≥j. Inductively choose m_j far enough to satisfy m_j−m_{j−1}≥H_j (j≥2), desired location/spacing, prescribed finite floor, and v_i(m_j)≤2^(−j) for i≤j. A rank block of r≥2 points has last index j≥r, includes the gap H_j, and hence f(H)≥j≥r in any interval containing the block. Singletons allowed. Each v_i sum has finite initial segment and summable tail. Choose w_j'=2^(−j−1)min(1,g(m_j−1)), with all m_j≥2. For any M<m_j, monotonicity gives g(m_j−1)≤g(M) for integer cutoffs, and summing gives the desired tail. For real cutoffs use g(floor M) or left limits explicitly. Positive masses do not supply a uniform floor.

Thus **no restriction at all on the ordered C/D word** follows solely from these numerical sparsity, gap *lower* bound, and positive mass upper/tightness conditions, unless that restriction holds for every binary word. This includes even arbitrary superpower mixed separation and all specified decaying moments. No rank frequency, forbidden word, entropy, run or compulsory proximity result follows from those inputs alone. This is a sharp information-limit result for the stated relaxation, not just one counterexample to a particular exponent. It does not apply to exact Collatz arithmetic, minimum-specific lower density laws or any lower growth requirement.

Block version: prescribe finite motifs of bounded or growing size, each already obeying f(H) for its internal translated intervals and the chosen modular guards. Place their copies in a common modular translate class so guards remain true; space each block from its predecessor by H where f(H)≥total cumulative number of points up to that block, and choose arbitrarily far locations to pay all moments. Every interval spanning at least two blocks includes the last interblock gap, hence respects f. Any admissible close-pair motif can recur infinitely often; e.g. 39,43 mod144 has gap4 and satisfies mod12/16/9 guards. Disjoint repeated gap-four pairs give positive relative frequency of close pairs even at extremely sparse scales. This is a precise limit of independent packing on GP04/05, MX02/03/LC02, not actual exception construction. Arbitrary words and arbitrary close-block requirements are separate versions; do not assert simultaneously superpower gaps and recurring bounded close pairs.

## CCA04. An actual arithmetic receiver: gap four and all one-run inverse guards

Use inverse E(y)=2y, O(y)=(2y−1)/3 when y≡2 mod3 and result positive. A full minimum m forbids any legal inverse word giving a smaller positive vertex. E^k followed by r≥1 consecutive O steps has endpoint

z+1=(2/3)^r(2^k m+1).

Legality is equivalent to 3^r | 2^k m+1: every intermediate integral endpoint is positive (the final quotient≥1), odd, and replays to its previous target. Let kappa=log₂(3/2). If k<kappa r, z<m (strict slope contraction, additive term (2/3)^r−1<0). Consequently a true full minimum necessarily avoids

2^k m≡−1 mod 3^{r_k},  r_k=floor(k/kappa)+1, k≥0.

This gives infinite, explicit modular guards. k=0 excludes m≡2 mod3; k=1 excludes m≡4 mod9 via EOO, with smaller predecessor (8m−5)/9. Thus a gap-four pair a,a+4 of true minima must have lower member a≡3 or6 mod9 (a≡0 mod3 from the prior mod12 guard) and, combining prior mod16 constraints, a∈{39,75,87,123} mod144. These are necessary type-blind conditions, not exclusion of gap four and not a new conceptual result if already contained in a stronger full-minimum sieve. Check CC/IG existing modular guards before claiming priority.

**All-depth limitation of the one-run inverse screen:** for every fixed K≥4, a positive natural density of integers b in b≡−1 mod2^K, b≡1 mod9 have a=b−4 such that both a,b survive the first K forward steps without descending below themselves, and neither has a smaller ancestor by ANY one-run inverse E^k O^r, for sufficiently large b. The theorem counts actual positive integers and finite-forward candidates; it does NOT produce independent components or true minima.

Proof: the forward parity words lift the negative cycles −5→−7→−10→−5 and −1→−1, exactly as the previous gap-four proof (write b=2^K t−1). For K fixed, as t grows every nonzero prefix homogeneous multiplier is >1, so the finite correction cannot cause descent. Lower a is divisible by3, so no O step is legal after any E run; E alone grows.

For b≡1 mod9, a contracting residue guard can hold only for odd k divisible by3 (k=0 fails mod3, k=1 fails mod9). For k≥3, r_k≥k+1 since kappa<1. The conditional proportion forbidden by that guard in the fixed CRT progression is at most 3^(2−r_k) (or zero if inconsistent). For b≤X, if 3^{r_k} divides 2^k b+1, then 3^{r_k}≤2^k X+1; with r_k>k/kappa this forces k=O(log X) (positive difference log 3/kappa−log 2). So counting union by CRT gives error O(log X) and relative upper proportion at most Σ_{k≥3}3^(1−k)=1/6. At least 5/6 of the progression in lower relative density avoid *all* contracting one-run guards, not merely finitely many. No fresh parity independence.

To rule out smaller endpoints with noncontracting slope, use the published log-form input (Fan–Queffélec–Queffélec, The Furstenberg set and its random version, Theorem 2.1, p.71, DOI 10.4171/LEM/1040, https://ems.press/content/serial-article-files/47663?nt=1; statement and definition visually/line checked). They state the bound in the convention alpha=log 2/log 3: ||q alpha||≥c q^(−4.117). For rho=1/alpha=log₂3 the same exponent holds by reciprocal transfer (nearest p≈rho q; ||p alpha||≤|p alpha−q|=alpha |p−rho q|). In particular |k−kappa r|=|k+r−rho r|≥c' r^(−4.117).

If a legal one-run endpoint z<b, then λ=2^k(2/3)^r<1+1/b, so k≤kappa r+1. Legality gives rho r≤k+1+log₂ b, hence r≤log₂ b+2 and k=O(log b). If λ≥1 (equality impossible for r≥1), λ−1≥c''(log b)^(−4.117) >1/b for sufficiently large b, contradiction. Thus every smaller one-run endpoint at large b has contracting slope, already excluded by the density sieve. All E-only words grow. This completes the actual finite-forward/all-one-run-inverse limitation.

**Significance:** the earlier negative-cycle gap-four construction only controlled forward clocks and short merger; some of those specific 2^k−1 lifts fail EOO (e.g. k≡5 mod6). The CRT version simultaneously handles every one-run inverse depth, not just a bounded number of inverse steps. This goes beyond the earlier scoped screen, but does not establish a real pair of exceptional minima. Mixed inverse paths, multiple alternating E/O runs and inverse branches of later forward endpoints are outside the theorem. An actual gap exclusion must exploit at least one of those or a fundamentally different interaction. Status W with published Diophantine input, not independently audited. No all-graph rigidity claim.

## CCA05. Uniform shrinking relative recurrence of actual seeds, and boundary counts

This gives an actual positive result on DY04, distinct from minima. It strengthens the earlier qualitative phase-net construction uniformly in the root scale.

**Theorem.** There are absolute constants C,R0 such that any full component A of minimum m has a seed in every real interval

[X, X(1+C/(log(X/m))^(1/4.117))],  X/m≥R0.

Log base changes constants. The constants are independent of m and component type; only the published Diophantine lower bound in CCA04 is used. With elementary integer separation instead of that bound, a weaker C/loglog(X/m) relative rate follows. The claim is not a lower bound on mass/density, recurrence of component minima, or shrinking relative windows of width X^(−epsilon) for high-minimum roots.

Proof: choose unit a≤2m (a=m if 3∤m, else T(m), which is a unit). Set a_0=a. Since 2 generates units mod9, for each j choose k_j∈[4,9] with 2^{k_j}a_j≡4 or7 mod9, and set a_{j+1}=(2^{k_j}a_j−1)/3. It is a positive odd unit, with legal T^{k_j}(a_{j+1})=a_j. Growth 5a_j≤a_{j+1}<171a_j. Thus every a_j belongs to A. Write rho=log₂3. Logarithmic phases satisfy

log₂ a_j = log₂ a + Σ_{i<j}k_i − j rho + Σ_{i<j} e_i,

where e_i=log₂(1−1/(2^{k_i}a_i)) and |e_i|≤C_0/(a 5^i). Their sum converges to E with tail ≤C_1/(a 5^j). Modulo1 the phases thus equal a common translate of −j rho plus exponentially decaying error.

Let J=floor(log(X/a)/log171), so a_j≤X for j≤J. Take j from ceil(J/2) through J. If q is largest continued-fraction denominator of rho no larger than the number L of such indices, the next denominator q_next>L and q_next≤c^(−1)q^nu from the Diophantine lower ||q rho||≥c q^(−nu), nu=4.117. Hence q≥c' L^(1/nu). A block of q consecutive multiples of rho is within 1/q of a translated uniform q-grid (convergent |rho−p/q|<1/(q q_next)); its largest circular gap≤3/q. The phase error increases mesh by at most O(5^(−J/2)/a). So the actual unit phases have largest circular gap ≤C_2 J^(−1/nu). For any log₂X choose the next phase in that circular interval and multiply its a_j≤X by a nonnegative power of2 to enter [X, X 2^(C_2 J^(−1/nu))]. Since X/a comparable to X/m up to factor2, the claimed window follows after increasing constants. If only elementary separation ||q rho||≥c3^(−q) used (distinct integer powers), then q_next≤C 3^q, so q≥c log L and mesh O(1/log J), as claimed.

**Uniform finite family recurrence:** for any M and all X≥R0 M, every such window with m replaced by M contains at least K(M) distinct component labels (one for each full minimum≤M, including known basin). Their onsets no longer depend on a selected finite family beyond M. If several labels coexist, every partition cut of these labels with both sides nonempty has an adjacent physical label transition in each such window. For a dyadic shell [Y,2Y] with Y/M≥R0', partition into disjoint intervals of length O(Y/(log(Y/M))^(1/nu)) with sufficiently large constant. Every window contains all selected labels, hence at least K(M)−1 internal adjacent label changes (a sequence visiting k distinct labels needs at least k−1 changes, including any third labels). Thus the total physical boundary count in a shell is

B([Y,2Y]) ≥ c (K(M)−1)(log(Y/M))^(1/nu).

Summing disjoint dyadic shells gives cumulative ≥c'(K(M)−1)(log(X/M))^(1+1/nu) for X/M sufficiently large. A cut separating two fixed nonempty families has the same estimate with k−1 replaced by 1. No direct C–D contact follows when known basin/third labels may mediate. For every fixed positive integer h, Monks sufficiency (https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf, Theorem 1.1, published 2006) ensures each fixed component has a multiple of h; dyadic doubling then places that residue in every sufficiently high [Y,2Y]. Hence physical h-step boundary crossings across each nontrivial invariant cut on multiples of h are at least logarithmically numerous. The shrinking-rate theorem above is for h=1 seed windows, not an asserted uniform arithmetic-progression shrinking rate.

**Complementary upper, conditional on BC.** Petojević–Tamura arXiv:2611.39424v1 (Nov29 2026) reports the balanced fixed-shift noncoalescence probability bound f_n(h)≤C sqrt((1+log(2+|h|))/(n+1)), matching n^(−1/2) lower for fixed h in its residue/probability space. Equal counted merger within n is determined by the residue mod2^n, and implies same full component for actual lifts. Cover any translated interval of length H by ≤H/2^n+2 full residue periods, n=floor(log₂ H). Therefore the number of n in that interval with different full-component labels at n,n+h is at most O(H min(1,sqrt((1+log(2+h))/log H))) for positive h (if both vertices positive). All cuts inherit this; for fixed h the boundary set has zero upper Banach density. This is a transfer of reported BC, not a new proof of BC. Its lower bound is on finite noncoalescence, NOT different actual labels.

For consecutive physical blocks of length L, if not monochromatic there is an adjacent boundary within it; union bound gives at most O(L H/sqrt(log H)) such starting points within length-H windows for L≤H (enlarge interval by L). Thus for L=o(sqrt(log H)), uniformly almost all physical blocks are monochromatic, conditional BC. With PD from Mazur reported positive lower fixed-target density, a fixed component of lower mass w>0 has a positive fraction of starts of monochromatic blocks of length c(w) sqrt(log X), for sufficiently large initial X, by subtracting boundary windows from starts in that component. No uniform c(w) if masses small. This concerns physical seed label runs, not the OS ordered minimum word.

Limit: Combining recurrence lower with BC upper yields only K(M)−1 ≲ X/[sqrt(log X)(log(X/M))^(1+1/nu)] (choose X≥R0'M). Choosing fixed X/M gives a weaker bound than the classical X^eta upper; optimizing X/M cannot change that asymptotic disadvantage. For a single cut, polylog lower vs X/sqrt(log X) upper are compatible with many distinct labels. A receiver needs *label-pair selected*, source-conditioned or rare-relative boundary control, rather than total physical boundary. In particular GP/MX gap-four candidate populations have integer-scale power exponents <1; unconditional-in-source BC upper is too large to control their relative frequency. Earlier #98 selected-parity obstruction warns against substituting its average after conditioning.

Related mathematical work: source lane #98 OCM25 exact-target bounded pattern blocks (uniform linear root cost, but one-block packing cannot beat linear); #94 LC6 short-clock high-root localization barrier at polynomially tiny windows; #97 coalescence and density transfer; #89 BA type-cut energy lower. This theorem uses actual inverse arithmetic at log-scale shrinking widths with X/m large, outside a uniform polynomial-width high-root claim. No full search for prior equivalent recurrence theorem; N1 candidate application, not certified worldwide novelty.

## Subsequent attribution and scope correction

The later CCA13–16 evidence snapshot credits CT43 with the antecedent actual inverse phase nets of mesh O(L^(-1/13.3)) and boundary lower counts. CCA05's claimed relative refinement is uniform X/m control with the inherited stronger Diophantine exponent 4.117, not the inverse-net mechanism itself. The quantitative Diophantine specialization and the reported boundary hypothesis must be reviewed at their precise scope. See the [evidence register](EVIDENCE.md) and [connector-capacity draft](https://github.com/bruscaj/open-collatz/pull/110) for complementary, language-restricted witness constructions.

## Decision

CCA01 and CCA02 are rigorous consequences / bridges; CCA03 is a complete limitation of numerical abstraction; CCA04 is an arithmetic finite-forward/all-one-run inverse sharpness package; CCA05 is a positive uniform seed recurrence with conditional physical boundary upper and a proved limit of their scalar combination. None gives an unrestricted new type-word or minimum-separation theorem, C15, or a new unrestricted counting record. Preserve distinction between prior art and new consumer. Next actual gap-four work: add inverse paths with two or more E-runs, especially at forward endpoints, test whether their forbidden congruence sets cover the surviving CRT classes; require proof for all actual minima, not just finite samples. For recurrence, use fixed known h and actual cycle/old-ray labels to seek relative boundary gains, and test whether root-dependent density lower can compete with upper tails. Independent proof/novelty audit remains.
