# CCA21–24 — Virtual correction majorant, physical realization, rational digit constraints and mixed collision charge

**Review draft, December 6, 2026.** Continuation of [CCA17–20](CCA17_CCA20_CALIBRATED_PHASE_WITNESSES_AND_COLLISIONS.md). These are statements about ordinary positive shortcut Collatz, actual divergent-component minimum-amplitude sheets, and explicitly marked relaxations, not ordered full-minimum C/D words. K02 remains open. The elementary virtual correction construction and restricted exclusion overlap the earlier [public reconstruction](proofs.md) and related [connector-geometry review draft #110](https://github.com/bruscaj/open-collatz/pull/110). Read the successor correction before treating the conditional virtual-110 collision supplier as nonempty.

## 0. Mathematical dependencies and attribution

- CSP-CRW (source revision `163df92ba88590511078e84159aff58e55a0a9cd`, proof blob `ff8fc4fa36a9d093fc3257480e4b0c9e90473437`) gives restricted spatial reset expenditure, reciprocal gap bounds, rewind lengths and numerical/amplitude selector mismatch. CCA21/24 use distinct correction and occupation weights. Full original CRW note pending migration; its guards must not be conflated.
- CE100–105, available in [public review draft #110](https://github.com/bruscaj/open-collatz/pull/110), independently gives the CCA17 phase-cap correction and the bounded odd-block clock limitation. CE96–97 one-block bank capacity cannot be applied to arbitrary counted-merger histories without a grammar proof. Credit both calibration arguments without counting two discoveries.
- BTA-J01–06 (source revision `359040a92896941072a02786daeb50ee55089a4f`, proof blob `52a5b8372f2d5c5395dd1709855fda8312433e45`) supplies affine overlap and first-minimum clock results at their CSP36/37/GGM and natural UB102/ND-dependent scope. Incoming phase mass is not future-phase occupation. No direct transfer of reference affine overlap to arbitrary equal-count histories.
- IG localized counts, OCM later-merger residuals and CCR86–89 selected rank/contact results supply complementary restricted information, not the missing independent bank upper. The calibrated MP2–4 scope remains distinct. Parallel source proofs not yet public are identified by source IDs in the evidence register; this is not independent proof certification.

- Published Garcia–Tal, Acta Arith. 90 (1999) 245–250, DOI 10.4064/aa-90-3-245-250; earlier CCA01 read eq(6) and theorem. The source records a statement-level literature check; not independently repeated here. Independently rederive the elementary initial phase packing from MP3/CC and classical parity coding below, rather than rely on an unavailable paper or the recent reported compression proof. Standard Terras/Everett and Bernstein–Lagarias parity bijection, classical affine formula. For additive correction real shadows, close external antecedent [Tu paper168/v1, Mahler's reduction for the Collatz map](https://rstation.ai/problems/collatz/papers/168/v1), Nov18 2026, Lemma2 / abstract, physical tame divergent odd orbit defect >1 and rounding map; reports restriction to finite shadow, not the virtual minimum across true phases. Credit prior physical correction formula, not claim novelty. Classical [Mahler, An unsolved problem on powers of 3/2](https://doi.org/10.1017/S1446788700005371) and generalized rational-base/Z-number digit recurrences (Flatto–Lagarias–Pollington, Dubickas, [A Number System with Base](https://doi.org/10.1080/00029890.2022.2061281)). These provide historical analogue for CCA23, not an impossibility theorem for our actual digits. In particular generalized Z-number interval lower bounds do not exclude our (0,1) interval; do not claim solution of Mahler or Collatz. Source abstract/statement-level screen only, no full priority audit. No external analytic report needed for CCA21–23; CCA24 states elementary vs stronger inherited bounds separately.

Notation T shortcut, rho=log2 3, theta=1/rho, eta=H2(theta). Q=quotient of positive integers by equal-clock eventual merger (true synchronous phase); T induces bijection (injective by adding a clock, surjective via doubling). On divergent D its phases indexed t in Z. In a nontrivial actual cyclic component primitive period P and Q_odd, delta=P−rho Q_odd=sum odd correction>0. Avoid confusing phase quotient Q with odd count. All future amplitudes refer to actual D, never to cycles.

## CCA21. Exact virtual correction and bounded integer sheets

### Independent elementary foundation (prior MP3/BA ideas rederived)

Let F(H) count all true phases with any representative <=H. Choose one per phase in [1,2^k]. After k ticks with g odds, endpoint <=3^g+(3/2)^g−1<=2*3^g; the affine additive upper follows by discarding even contractions on each odd correction. The group with g<=(k−2)/rho maps injectively as phase labels into phases represented <=2^(k−1). All other representatives have distinct k-bit parity words, g>=theta k−O(1), hence count O(2^(eta k)/sqrt(k+1)) by elementary binomial tail (theta>1/2, Stirling and geometric ratio). Thus recurrence F(2^k)<=F(2^(k−1))+O(2^(eta k)/sqrt(k+1)); sum geometrically. For any real H>=2,
 F(H)<=C H^eta/sqrt(log(2H)).
This is existing type-blind phase packing, not a new exponent. Dyadic sum shows for any distinct true-phase reps of rank >=M,
 sum 1/x <= B0(M):=C M^(eta−1)/sqrt(log(2M)).
Constants uniform in arbitrary selected finite families; extend to all by monotone sup. No recent report or assumed convergence used.

On actual D forward states are distinct true phases (periodic true phase would force repeated integer). Thus E(x)=sum_{j>=0} b_j log2(1+1/(3T^j x)) converges, <=C, and <=C' B0(M) if all future states>=M. Let A(x)=x2^E(x), b=parity; exact A(Tx)=3^b A(x)/2. Uniform A(x)/x<=C0. Two sources in same phase have amplitudes with ratio a power of3 by common-time meeting; equal amplitude iff equal odd count at that meeting. Minimum S_t of A in phase t is attained by A>=x, and is unique as an amplitude (may have multiple physical reps). From T of a minimizer and doubling next minimizer,
 1/2<=S_(t+1)/S_t<=3/2,
and ratio lies in 3^Z/2, hence is exactly 3^nu_t/2, nu_t∈{0,1}. Properness S_t→infty as t→±infty since distinct true phases with bounded amplitudes have finitely many possible integer reps. Also sum_t 1/S_t finite, by the same phase packing (choose one actual x<=S_t per phase and sum 1/x). This independently recovers the needed amplitude construction from classical parity arithmetic. Credit BA226/CC61/MP3, not a new result. For sharper floor-sensitive log factors one may separately use their JV1/MP3 B_*(M) bounds, not needed for the exclusions below. For all old D at common future physical floor M, select one full ray per D to see sum_D sup E(z)<=C B0(M) over eligible future z (sup by approximation then monotone finite family). Call this common bound J_total(M); stronger JV1 yields O(M^(eta−1)/log^1.5 M) at its established floor scope.

### Exact correction identity

For actual source x in min-amplitude sheet F_t={x:phase t,A(x)=S_t}, let g_j count physical odds among first j ticks, v_j=sum_{i<j}nu_(t+i), excess e_j=g_j−v_j. Since A(T^j x)=S_(t+j)3^e_j and S_(t+j) is minimum, e_j>=0. Define M_j=2^j/3^g_j. Iterating affine rule gives
 D(x):=A(x)−x=sum_{j>=0} b_j M_j/3.
Here M_j=A(x)/A(T^j x)→0 (divergent ray). Exact identity M_(j+1)=2M_j−(4/3)b_j M_j, so telescoping finite sum gives D_N=(1+sum_{j=0}^{N−1}M_j−M_N)/4. Let N→infty:
 **D(x)=(1+sum_{j>=0}M_j)/4.**                     (21.1)
Consequently on a min sheet,
 D(x)/S_t = (1/S_t + sum_{j>=0}3^(-e_j)/S_(t+j))/4. (21.2)

Define virtual additive correction
 U_t=(1+S_t sum_{j>=0}1/S_(t+j))/4,
finite from packing. It equals the same formal positive correction sum for the virtual word and satisfies U_t=nu_t/3+(2/3^nu_t) U_(t+1). For every actual x in F_t,
 **1<D(x)<=U_t, equality on upper iff actual future parity equals virtual word at EVERY step.** (21.3)
Lower: g_j<=j implies M_j>=(2/3)^j, sum>=3; strict because no positive integer can follow all odd forever (v2(x+1) finite). Upper from e_j>=0. Equality iff all e_j=0 since positive convergent sum. This majorizes the actual integer sheets, not merely one selected orbit's relative correction.

In particular F_t subset [S_t−U_t,S_t−1), width U_t−1. If next r virtual bits all1, every member physically follows r odd ticks (since at nu=1 all minimum members must be odd and their images in next sheet). Hence each x≡−1 mod2^r. Integer cardinality satisfies
 |F_t| <= ceil((U_t−1)/2^r)
          = ceil((U_(t+r)−1)/3^r).                 (21.4)
The half-open upper endpoint is important at equality. Singleton if width<=spacing, including all cases used below. If virtual word eventually periodic with positive homogeneous drift, U_t is bounded and periodic on tail, given at each rotation by negative rational affine fixed-point magnitude B/(3^g−2^p). Since actual positive trajectory cannot have that eventual periodic word, upper inequality in (21.3) is then strict. Proof of latter elementary: positive x following repeat of word with affine numerator B>0, multiplier 3^g/2^p>1, must obey 2^(kp) | (2^p−3^g)x−B for arbitrary k by parity congruence to negative rational fixed point. Nonzero, impossible. Properness forces positive drift for any eventually periodic virtual word (zero impossible by independence of2,3).

### An additional exact inverse legality guard

If nu_t=0, EVERY y∈F_(t+1) has y not congruent2 mod3. Otherwise z=(2y−1)/3 is a positive legal odd inverse, A(z)=(2/3)S_(t+1)=S_t/3, contradicting phase-t minimum. This simple guard is the extra arithmetic not present in scalar minimum-sheet/cardinality models. It is not an arbitrary modular condition on all phase sources; only the min sheet after virtual halving. The proof reuses exact BA phase amplitude; no external assumptions.

## CCA22. Actual realization of isolated-zero virtual tails, and exclusion of an infinite family of periodic words

**Theorem.** In a hypothetical D, suppose a tail of the virtual minimum word has isolated zeros with at least THREE ones between successive zeros. Then some actual integer trajectory follows that entire virtual tail from a suitable run start onward, and attains the virtual minimum amplitude at every step. At each run start its minimum sheet is a singleton. In particular **no D can have eventually periodic virtual word whose zeros are isolated and all intervening odd runs have length >=3.** Includes every periodic 1^r0, r>=3, and arbitrary periods built from those blocks. An all-one tail is already impossible (all F members would follow all odd forever). This is a true restriction of internal virtual words, not an ordered C/D component restriction. It does not exclude an aperiodic high-odd virtual tail.

Proof by exact block/slack recurrence. Write successive virtual blocks 1^(r_n)0 with r_n>=3, run start t_n, S_n=S_(t_n), U_n=U_(t_n), a_n=(2/3)^r_n. Virtual correction recurrence:
 U_n−1 = a_n (1+2(U_(n+1)−1)).
Because a_n<=8/27 and 2a_n<=16/27<1, the actual infinite virtual correction sum over blocks converges geometrically and gives
 0<U_n−1<= (8/27)/(1−16/27)=8/11<1.
(First bound U_n<=1/(1−16/27) using within-block odd correction <=1, then iterate exact epsilon recurrence; no unjustified bounded-tail assumption.)

More generally the following argument works for ANY isolated-zero virtual tail with U_n−1<=1 at every run start, even if r_n varies or contains shorter runs. F_(t_n) is singleton x_n by (21.4); write x_n=2^(r_n)m_n−1 (m_n positive integer). The correction slack
 f_n=(D(x_n)−1)/2^(r_n)>0
obeys f_n<=(U_n−1)/2^(r_n). Then S_n=2^(r_n)(m_n+f_n), and virtual block multiplication yields
 2^(r_(n+1)+1)(m_(n+1)+f_(n+1))=3^(r_n)(m_n+f_n).
Set integer d_n=2^(r_(n+1)+1)m_(n+1)−3^(r_n)m_n. Since
 d_n = (3/2)^r_n (D(x_n)−1)−2(D(x_(n+1))−1),
virtual recurrence and 0<D−1<=U−1<=1 give −2<d_n<3 (strict because D−1>0). Hence d∈{-1,0,1,2}. Two exact ordinary guards:
- d odd iff m_n odd. After r_n actual odd steps, z=3^r_n m_n−1 is then even, so it follows the virtual zero into next minimum sheet, whose singleton is x_(n+1). Thus d=1, ruling out −1.
- d=0 implies 3 divides m_(n+1), hence x_(n+1)≡2 mod3, forbidden by CCA21 since run start follows virtual zero.
Therefore d_n>=1 for every n.

Let s_n=U_n−D(x_n)>=0, the deficit from virtual correction. Subtract actual from virtual recurrence:
 (3/2)^r_n s_n−2s_(n+1)=1−d_n<=0.
Iterate:
 s_n<= [product_{i=n}^{n+k−1} 2(2/3)^r_i] s_(n+k)
     = (S_n/S_(n+k)) s_(n+k)→0
by properness and s<=1. Thus s_n=0, d_n=1. Equality in (21.3) means the actual trajectory from x_n follows entire future virtual word (and has e_j=0 throughout). This proves the realization theorem and periodic exclusion. This direct endpoint is stronger than proving arbitrarily many finite runs: the bounded slack plus properness eliminates ALL non-realized tails in the stated regime.

### Restricted count for the surviving aperiodic high-run regime

If a D satisfies eventual isolated zeros separated by >=3 ones, choose any corresponding run-start physical singleton x at/after the onset. Count labels with such onset witness x<=X (not full-minimum<=X). Their actual infinite parity follows the restricted language. Words of length k with zeros separated by >=3 ones have count O(lambda^k) where lambda>1 solves lambda^4=lambda^3+1, by recurrence for allowed gap words (for k>=4 split first bit1 vs first bit0 forcing next3 ones; short boundaries constant). Distinct x<=X inject into k-bit words for k=ceil(log2 X); choose one actual onset witness per label. Thus restricted onset count O(X^(log2 lambda)), exponent <1/2: at lambda=sqrt2, lambda^4−lambda^3−1=3−2sqrt2>0. This is a classical parity-language count applied after our virtual-to-physical realization theorem. Without the realization step it would count words of actual trajectories, not virtual minima. For eventual >=4 ones the root of lambda^5=lambda^4+1 gives still smaller exponent; not a separate milestone. Onset may be arbitrarily far from full min; a proved uniform onset bound x<=C m^beta would transfer exponent times beta, otherwise no full-minimum count or cardinality.

## CCA23. The next obstructed case: repeating 110 and a rational digit problem

A natural boundary of CCA22 is virtual (110)^infty. It grows by 9/8 per three ticks, whereas virtual correction at run start is U=5 (negative cycle −5,−7,−10). Formula (21.4) still gives SINGLETON run-start F (width U−1=4 and x≡−1 mod4), but U−1>1 so realization argument no longer forces all d>=1.

Assume actual D has this eventually periodic virtual word. Let S_n at each run start, x_n=4m_n−1 its unique min sheet source. By (21.3) and periodic physical parity impossibility,
 S_n=4(m_n+f_n), 0<f_n<1, S_(n+1)=(9/8)S_n.
Hence
 **8 m_(n+1)=9m_n+d_n, 8 f_(n+1)=9 f_n−d_n.**     (23.1)
Integer d obeys −8<d<9. Odd d forces physical continuation after two odds (m odd -> z=9m−1 even) and hence d=1. Any d divisible by3 makes next m multiple3, x_next≡2 mod3, forbidden after virtual zero. Consequently
 **d_n∈{-4,−2,1,2,4,8}.**                         (23.2)

This is a genuine rational-base necessary condition on actual divergent min sheets, not an assumption of a random β-expansion. Classical Mahler-style integer/fractional recurrence is prior machinery; the min-sheet derivation and inverse legality filters are the contribution. No claim that every surviving scale or digit orbit lifts to a real ordinary D.

### A genuine restricted onset exponent below .8

Fractional recurrence forbids some consecutive digits even before using integer congruences. For digit d, possible f_next is interval
 (max(0,−d/8), min(1,(9−d)/8)).
Next digit e requires input f_next in (max(0,e/9), min(1,(e+8)/9)).
Nonempty intersection gives adjacency matrix A, in order D=(-4,−2,1,2,4,8):
 [0 1 1 1 1 1]
 [1 1 1 1 1 1]
 [1 1 1 1 1 1]
 [1 1 1 1 1 0]
 [1 1 1 1 1 0]
 [1 1 1 0 0 0].
This is necessary only; longer exact f constraints may remove more. Positive integer vector v=(17,20,20,18,18,11) satisfies 5 A v<=26 v entrywise, so number of k-digit paths O((26/5)^k) (iterate weighted norm; constants absolute). Each such digit word fixes m_0 modulo8^k: multiply integer recurrence to get
 8^k m_k=9^k m_0+sum_{j=0}^{k−1}9^(k−1−j) 8^j d_j.
Invert 9^k modulo8^k. For m_0<=M choose k=ceil(log_8 M) (handle M<=1), at most one m per residue. Distinct actual D labels cannot share x_0. Therefore actual D labels with (110) virtual periodic onset witness x_0<=X have count
 O(X^beta), beta=log_8(26/5)<4/5
(the exact inequality 26^5<5^5 8^4). This is an upper for actual restricted ONSET labels, not finite-prefix candidates alone; proof counts a necessary finite projection of the actual infinite condition. Not an unrestricted or full-minimum exponent. Actual virtual periodic (110) possibility remains open. Under uniform onset x<=C m^b for some b, count transfers to full minima with exponent b beta; no such theorem.

### A specific fixed-gap counted-collision obligation

Let u_n=1−f_n∈(0,1). From (23.1),
 8 u_(n+1)=9 u_n+d_n−1.
If all d>=1 from any point, u grows geometrically past1, contradiction. Thus infinitely many negative digits, each d=−2 or−4. These are ACTUAL internal collision events:
- after two odd steps from x_n the odd source z=9m_n−1 is in the virtual-zero min sheet (m_n even since d even).
- even source y=2x_(n+1)=8m_(n+1)−2=9m_n+d_n−2 is in SAME min sheet by virtual halving.
- z−y=1−d_n∈{3,5}; equal amplitude and true phase imply actual equal-clock, equal-odd-count merger.
Hence **a D with eventual virtual 110 has infinitely many actual counted-merging odd/even pairs at fixed gap 3 or 5** (at least one fixed gap recurs infinitely), at distinct phases and unbounded ranks. CCA20 only forced infinitely many shrinking-relative-gap pairs. Here the difference is fixed and oriented. No claim about gap between different components or existence of D.

Negative events in fact at least c log(N+2)−C_D through N blocks: a negative-free stretch consists initially of d=1, then at most O(1) further nonnegative digits after first d>=2 (u>=1/8 then grows by9/8 until >1). A run of d=1 of length L forces 8^L|(m+1), so L<=log_8(m+1). Since m_n<=S_0(9/8)^n/4, negative-free length O(n+log S_0), iterate geometric bounds on gaps as in CCA20. This is a scoped lower, no linear recurrence asserted.

Also d word must be aperiodic: any eventually repeated finite digit block of length k gives recurrence 8^k m_next=9^k m+B, with B fixed integer. Repeating forces arbitrarily high powers of8 to divide (9^k−8^k)m+B; nonzero impossible, zero would give constant block-boundary m, inconsistent with S_n→infty. So periodic virtual word would require a genuinely nonperiodic sequence of physical resets. Not contradicted by finite graph feasibility.

### Limit and negative investigation

The full fractional constraints alone admit periodic sequence (-2,2,2): take f0=110/217, f1=178/217, f2=146/217, all in (0,1), repeat. (Direct 9f−d over8 gives these exact fractions.) This is an abstract fractional path, NOT compatible with an infinite positive integer-part recurrence for this periodic digit word, as just proved. Thus proving only fractional language nonemptiness is no evidence of actual D. A finite path count cannot establish emptiness of the integer rational-base survival set. The rational-base/Mahler literature is direct warning about this hard endpoint.

Exploratory ternary guard search: after k past digits of (23.1), m_n mod3^(2k) is determined (earlier term 9^k m disappears). Any legal inverse word into x_n=4m_n−1 of length h with >floor(2h/3) odd inverse ticks beats previous virtual grade, impossible (preceding virtual bits from run start backward are 011 repeated). At h=13, word EEEOOOEOOOOOO has nine odd inverses vs allowed eight, and excludes certain adjacency-compatible 5-digit strings (d0 in {-2,1,4}, then 1,4,4,4). But three successive 4 digits already impossible under exact fractional recursion (f after first <=5/8, after second <=13/64, too small for third). Search after FULL interval feasibility through seven past digits, h<=3k−1, found no additional exclusions (initial floating discovery, exact verifier checks all k<=7 with rational interval bounds). This is a useful failed attempt, not a claimed all-depth obstruction theorem. Stop length-only search; next seek a structural mixed-adic relation from arbitrary prior inverse guards or actual equal-count gap3/5 pairs at nonperiodic resets. Generalized Z-number results do not automatically resolve the integer recurrence.

## CCA24. Cycle imitation charges, and transfer of calibrated phase caps

### Actual weighted excess-grade obligation, no peak restriction

From (21.2), for any x∈F_t and threshold K>=0,
 sum_{j:e_j<=K} 1/S_(t+j) <=4 ln2 *3^K E(x).        (24.1)
The right side is small at high future floor; holds for ANY finite interval of j too. Across one selected x per D, sum the RHS via joint J_total(M) (or stronger JV1 B_*). This is a genuine phase-resolved resource: it measures how long an ACTUAL path remains on or near minimum sheets, in reciprocal virtual rank. It does not charge arbitrary repeated paths from the same component to one-path budget.

Let D with eligible future starting phase t and all future sources physical floor>=M. Write J_D for sup of full corrections on its eligible half-line. For any finite virtual interval I=[t,t+L) let W(I)=sum_{j<L}1/S_(t+j), b(I)=#break phases (as CCA20: odd min-sheet member at nu=0). Partition at breaks (end each piece at break inclusive, start next at following phase). In each piece, any starting F member stays in minimum sheet through all included phase indices, since no earlier break in that piece. By (24.1) at K=0 its reciprocal sum <=4 ln2 J_D. Hence
 **(b(I)+1) J_D >= W(I)/(4 ln2).**                 (24.2)
This is a per-label break LOWER, obtained without assuming a single actual ray connects across breaks. Across labels divide by b+1, then sum J_D once per label. Valid for arbitrary intervals at any rank; no need uniform peak cap or physical cycle rank.

### Mixed-cycle application

Let actual cycle c_0,...,c_(P−1) with odd count Q_odd, delta=P−rho Q_odd in (0,1], partial correction a_j=sum_{i<j} ccor(c_i). Suppose an actual D's virtual word on r full repetitions of this cyclic parity word matches it exactly from phase t in eligible future, initial amplitude S_t. This is a genuine additional hypothesis, NOT automatically satisfied by old D or by the suffix record itself (starting at a suffix minimum and matching one shrinking homogeneous period would be impossible). Exact relation:
 S_(t+bP+j)=S_t 2^(−b delta) (c_j/c_0)2^(−a_j).
Thus W(I)=(c_0/S_t) sum_j (2^a_j/c_j) * (2^(r delta)−1)/(2^delta−1).
Since sum_j1/c_j>=3 ln2 delta, and 2^delta−1<=delta for delta<=1,
 **W(I)>=3 ln2 (c_0/S_t)(2^(r delta)−1).**          (24.3)

If S_t<=C c_0 and r delta>=d0>0, then W(I)>=c1>0 (uniform for such actual match). Combine (24.2):
 b(I)+1 >= c2/J_D.
Across arbitrary selected labels in this regime,
 sum_D 1/(b_D+1) <= C' J_total(M).
In particular #labels with <=B breaks is O((B+1) J_total(M)). As M→infty, uniform bounded number of breaks cannot accompany this prolonged virtual-cycle match. This complements CCA20 rank/parity congruence lower; now NO cap on actual cycle vertices needed, but match lasts order P/delta (not one period), and initial amplitude comparable to actual cycle starting vertex. At moving actual cycle delta→0, preserve r delta threshold; cannot import tiny-defect CSP02 or MP2 forbidden arc without coverage.

For ANY actual min-start x of this same matched interval, (24.1) forces some excess e_j>=log_3(W(I)/(4 ln2 J_D)) (round as needed). More strongly reciprocal-weighted fraction with e<=K is <=4 ln2 3^K J_D/W(I). Thus actual physical path must reach at least constant*(W(I)/J_D) times its virtual phase minimum (A/x<=C0 or high-floor correction uniform). At high floor, most reciprocal weight can lie on much higher sheets. If all actual path states in matched block <=H and S_(t+j)>=Y, then 3^e_j<=C0 H/Y, so J_D>=c W(I)Y/H. Selecting one such path per label gives #low-peak matching labels <=C (H/Y) J_total(Y/C0) when W(I)>=c. This is a restricted independent **upper** on low-peak matched labels, or a compulsory high excursion, not an upper on high-excursion complement. At cap H∼Y/J_total it is O(1), if conditions satisfied. No proof every old D has such match or comparability; no uniform relation between P and core/full minimum assumed. Cannot derive K02 by ignoring missing geometry. Related CRW1 reciprocal reset expenditure is prior but charges amplitude-selected folded spatial gaps, not excess along actual min-start path over virtual repeated word.

### Numeric/amplitude accessibility counts at calibrated caps

CCA17 and CE105: at MP4 old H0(P) stronger reported L or strict q gives o(P) total phases. CRW2 adds a longer interval length >=P/delta, so its accessible fraction upper is delta B(H)/P, for strongest accepted SAME-SCOPE phase packing envelope B. At H0 under L this is O(delta/log P); compatible critical cap for length L0=P/delta is H_L(L0)=(L0 log^1.5 L0)^(1/eta) or H_q(L0)=L0^(1/q). Direct consumer, not a new bound or new K02 proof.

A precise transfer useful for CRW/RE/MP4 (does not identify minimizing sources): take any chosen families of eligible true phase indices, optionally reduce them modulo P per label; define two accessibility counts below H, numeric if any actual representative x<=H and virtual if S_t<=H. Virtual subset of numeric because actual amplitude minimizer x<=S_t. For each numeric-but-not-virtual accessible label/residue choose one witnessing true phase and actual x<=H. Then H<S_t<=A(x)<=x2^J, where J=max eligible future E bound<=J_total(M)→0. All these distinct true-phase reps lie in interval (H2^-J,H], length W<=C H J+2. Thus if accepted translated same-scope packing B(W)=C W^q/(1+log W)^a (published weak power or reported stronger L/q),
 0<=N_numeric(H)−N_virtual(H)<=B(ceil(H(1−2^-J))+2)=o(B(H))
as H→infty, M→infty, uniformly in chosen families and reduced residue selection. Last step for W>=sqrt H uses bounded log ratio and W/H→0, for smaller W polynomial saving dominates logs. This is a **count-normalized boundary transfer** with no per-label error factor, conditional on that translated envelope. It works at CRW2's long-interval caps as well as MP4, with exact physical floor preserved. For only initial-interval elementary packing, we cannot import same B(W) on translated intervals; use separately established translated bound (Garcia–Tal or reported L) with its own normalization. Does not show equality of individual numerical and amplitude minimizers, nor critical operator/rank norm equivalence, nor positive share. It permits studying virtual sublevel counts with small aggregate threshold ambiguity at a calibrated cap, while preserving actual representatives and correction cost.

### Next gates and status

CCA21 exact majorant and modular guard, CCA22 actual realization/exclusion of infinite family of periodic virtual words, CCA23 restricted onset count and fixed-gap compulsory collision bank (110), CCA24 actual grade/reciprocal break and low-peak mixed matching upper, cap calibration and boundary transfer. CCA21–23 unconditional with elementary classical phase packing and parity bijection; CCA24 sharper normalization conditional on stronger translated packing reports, elementary J_total always available. Novelty candidate N1 for specific min-sheet arguments and transfers; standard correction/Mahler methods and all peer suppliers credited. No independent formal/referee/worldwide novelty audit.

Historical next gate at this checkpoint: exploit CCA23 fixed 3/5 gap counted pairs under its then-open conditional virtual-110 hypothesis. The following successor correction makes that particular supplier vacuous; use the general CCA20/24 collision obligations instead. Seek a structural restriction on arbitrary reset histories or exclude the rational digit recurrence with true phase selection; do not assume generalized Z-number theorem. General isolated-zero words where U−1>1 and multiple zero blocks remain open; CCA22 is an actual endpoint for U−1<=1, not merely r>=3. For K02 keep calibrated future phase coverage and CRW2 macro-reset/high-excursion complement: CCA24 forces high actual excursions during prolonged mixed matching, independent upper on that complement still missing. Need compulsory low-peak/low-grade matching or bounded number of labels lacking it along actual cyclic diagonal. If aperiodic virtual regimes remain possible, restricted count by onset alone is insufficient. Use other branches' rare language and long arrival tools only at exact scope. See exact verifier and receipt. 

## Successor correction (CCA25–28)

[CCA25–28](CCA25_CCA28_FORWARD_GRADE_AND_VIRTUAL_WORD_RIGIDITY.md) closes the actual eventual virtual 110 case left open here, and proves virtual-to-physical realization for every isolated-zero tail with >=2 intervening odds. CCA23's rational digit count and fixed gap3/5 collision consequences remain valid conditional derivations but their specific actual eventual110 class is empty under the new written proof. Do not treat them as nonvacuous suppliers. General CCA20/24 collision and mixed capacity targets remain open.
