# CE115–121 — Signed arithmetic carries, deterministic reset digits and bounded-zero rigidity

**Research draft, December 6, 2026.** Continuation of [CE111–114](virtual-realization.md), using the actual minimum-amplitude framework defined there. Distinguish full components, true synchronous phase minimum amplitudes, numerical unit minima, and reduced future phases. The underlying virtual-word setup and separated-zero realization were independently developed in CCA25 and IG109; CCA27 gives a mixed one/two-zero regime with odd runs of length at least seven, and IG111 gives a finite guarded realization and logarithmic terminal reserve. These overlaps are corroboration, not separate novelty claims. The extensions here are smaller run thresholds, general bounded-zero deterministic digits, bounded-grade physical transduction and common-future constraints. The explicit B=12 analysis predates the independently obtained universal no-0000 restriction (CCA29/ZG1, proposed public treatment in [PR #109](https://github.com/bruscaj/open-collatz/pull/109)); it is retained for its reusable signed-carry and synchronization mechanisms, not as a stronger ordinary virtual-grammar result. No global component-count or convergence claim.

Literature: Bernstein–Lagarias, The 3x+1 conjugacy map, https://websites.umich.edu/~lagarias/doc/bernstein.pdf ; Rozier, Parity sequences, INTEGERS 19 (2019) A8 https://www.ipgp.fr/~rozier/pub/Parity.pdf ; Akiyama–Frougny–Sakarovitch, Powers of rationals modulo 1 and rational base number systems, Israel J Math 168 (2008) 53–91 DOI10.1007/s11856-008-1056-4 ; Bell–Lagarias, 3x+1 inverse orbit generating functions almost always have natural boundaries, Acta Arith 170 (2015) DOI10.4064/aa170-2-1 (signed-map comparison and known negative cycles). Credit classical finite parity-cylinder, affine coalescence, rational-base digit and signed-map mechanisms. Our use of all-depth positive minimum sheets and signed equal-even-count companions is distinct from mere finite digit coding. Literature statements/abstract-level review, not exhaustive prior-art audit. No reported L/P1, WW, KL, BC, PD, ND or other disputed external density input for these results.

## CE115. Signed carry transport and grade-dependent additive correction

Recall CE111/CCA21 elementary phase packing F(H)=O(H^eta/sqrt(log(2H))), eta=H2(log_3 2)<1, yields uniform sum of reciprocal ranks over distinct true phases and over an injective ray. T shortcut. For actual D, amplitude A(x)=x exp(sum_future odd log(1+1/(3n))) finite with x<=A(x)<=C x uniformly. A(Tx)=3^bit A(x)/2. Same true synchronous phase amplitudes have ratio in 3^Z; equal amplitude iff balanced common-clock future. Min amplitude S_t attained, F_t finite, S proper at both ends, S_(t+1)=3^nu_t S_t/2, nu in{0,1}. At virtual1 all F_t odd and enter min; at virtual0 even part exactly2 F_next. A min member after zero never 2 mod3 (odd inverse would beat min); after two zeros every min member divisible3 (both y and 2y avoid 2 mod3).

For actual w in phase t with A(w)=3^j S_t, j>=0, let g_i physical prefix odd count, v_i virtual prefix count. Relative grade j_i=j+g_i-v_i>=0. Define D(w)=A(w)-w, M_i=2^i/3^g_i. M_i->0 since actual ray diverges. Affine telescoping gives D=sum_i bit_i M_i/3=(1+sum_i M_i)/4; D>1 since M_i>=(2/3)^i with strict somewhere (no positive all-odd ray). Set U_t=(1+S_t sum_(i>=0)1/S_(t+i))/4 (CCA21); M_i=3^(j-j_i) S_t/S_(t+i). Thus NEW useful bound on every grade:
  1 < D(w) <= 3^j U_t - (3^j-1)/4.                         (115.1)
It applies to actual higher-grade states, not just F_t. In particular F_t width strictly <U_t-1. For reference z in F_t, actual w=3^j(z+1)+c implies D(w)=3^j(D(z)-1)-c, so a sufficiently negative signed offset is impossible at bounded U.

Virtual blocks O^r_n E^b_n with run-start W_n=U_n-1, a_n=(2/3)^r_n. Exact W_n=a_n(2^b_n-1+2^b_n W_next). For r>=R,b<=B with q=2^B(2/3)^R<1, direct geometric sum over blocks bounds U (uniform each block sum because odd run contributions geometric and b<=B), and iteration gives W<=W_*=(2^B-1)(2/3)^R/(1-q). If W<=2^r, run-start F singleton x_n=2^r_n m_n-1 by residue -1 mod2^r and strict sheet width. At zero start z_n=3^r_n m_n-1 in F. Put u=x_(n+1), y=2^b u in F. Define integer d_n=2^(b+r_next)m_next-3^r m. Then
 z_n=2^b(u+1)-1-d,  y-z=d-(2^b-1).
 -2^b W_next < d < 2^b-1+2^b W_next,
 d !=0 mod3 if b1; d=2^b mod3 if b>=2. For b1, d odd makes z even and unique even member y, hence d1. For b>=2, any grade-zero arrival at next run start must be u (singleton).

Extend T to signed integers by same even/odd formulas. Purely algebraic fact: if L divisible by 2^h, T^i(L+c)=3^g_i L/2^i+T^i(c) for 0<=i<=h, with SAME parity bits as signed c. Prove inductively: remaining leading coefficient divisible by2 before each step. Use only when actual L+c>0; signed c is auxiliary, not a hypothetical positive divergent orbit. At zero n, min companion z+k has leading L=2^b(u+1), signed c=k-1-d. After b actual ticks with g odds it is 3^g(u+1)+T^b(c) at relative grade g, and after next r'=r_(n+1) virtual odd ticks its grade decreases by one for each signed even operation. If grade becomes negative anywhere, contradiction. If grade0 after b, signed offset MUST -1 by singleton next run. At next zero, if grade0, new compulsory companion offset k'=T^(b+r')(c)+1 from z_next, and |k'|<W_zero_next. If grade j>0, (115.1) tests the signed offset. Arbitrarily large actual integer ranks have disappeared from these constraints. If signed carry reaches -1, it stays -1; otherwise a consecutive signed odd run is finite (v2(c+1) finite), so a search until negative grade or -1 stops after finite allowed number of even operations. Tables below are exhaustive over variable r, not cut off at a tested finite horizon.

## CE116. Mixed one/two-zero realization with r>=4

Assume actual D has whole future tail of blocks r>=4,b∈{1,2}. q<=64/81, W_*<=48/17<3. We prove with weaker guard W<=3 at all relevant run starts (useful finite version). Singleton starts; zero width <1+2W_next<=7 (b1) or <3+4W_next<=15 (b2). Raw digit possibilities:
 b1: -4,-2,1,2,4;
 b2: -11,-8,-5,-2,1,4,7,10,13.
Apply CE115 signed carry with k0. For transparency complete surviving rows after next odd run, after eliminating grade-negative paths, grade0 nonsingletons at next run start, and grade0 offsets >=15:
(b,d) | r_next | final grade | signed c
(1,1) | any >=4 |0|-1
(1,4) |4|0|-10
(2,-8)|4|0|10
(2,1)|any >=4|1|-1
(2,4)|4,5,6|0|-5,-7,-10 respectively
For every omitted row compute b then successive odd-run positions via actual signed T; once negative grade attained never recovers within that virtual odd run. All possible longer lengths are either the -1 tail or stopped by negative grade, as recorded by exact checker. E.g. (2,-8) has c=17,grade2 after zeros; four further ticks leave c10 grade0, fifth negative. (2,4) has c=-10,grade2 after zeros; c cycles -10,-5,-7 with one even per3, grade0 at next zero only at lengths4,5,6, then negative. These are local arithmetic exclusions, not generic parity rarity.

Now use all-depth compulsory companions. With surviving digits as above:
- d=-8 at b2 produces k=+11 at next zero. Since width<7 for b1, the only legal continuation of this companion (same row procedure with k=11) is b2,d1,r_next=4, producing +14.
- +14 at a zero has only b2,d4,r_next=4 as continuation, reproducing +14. But at that SAME transition k0 produces -4. Their diameter18 exceeds15, contradiction. Thus -8 impossible.
- With -8 removed, k=-9 and k=-6 admit no continuation. k=-4 admits only b2,d4,r_next=4, which produces -9. Therefore none of these offsets can occur.
- d4 (either b) always produces one of -4,-6,-9. Hence d4 impossible.
The companion transition table is exactly:
 k11 -> (b2,d1,r4, grade0,c13);
 k14 -> (b2,d4,r4, grade0,c13);
 k-9,-6 -> none (after -8 removed);
 k-4 -> (b2,d4,r4, grade0,c-10).
No bound on actual later merger clock used. Thus **d_n=1 for BOTH b1,b2 at EVERY block.**

Construct actual physical path by CE119 carry states j=0 or1 (explicit common formulas already below). It need not follow the virtual word exactly on mixed tails; it stays at grade<=1 throughout and follows a deterministic finite-state modification. Periodic virtual tail impossible by positive integer block recurrence in CE118. This improves CCA27's r>=7 mixed one/two-zero regime to r>=4. No claim r4 sharp, or coverage of arbitrary virtual words.

## CE117. Mixed one/two/three-zero realization with r>=6

Assume r>=6, 1<=b<=3; W_*<=64/31<21/10. Use guard W<=21/10. Singleton starts. Zero width at most 7+8*(21/10)=119/5=23.8 (strict for actual gaps). Raw digits:
 b1: -4,-2,1,2,4;
 b2: -8,-5,-2,1,4,7,10;
 b3: -16,-13,-10,-7,-4,-1,2,5,8,11,14,17,20,23.
Same exact carry test yields only:
 (1,1) any r>=6, grade0,c=-1;
 (2,1) any r>=6, grade1,c=-1;
 (2,4) r6, grade0,c=-10;
 (3,2) any r>=6, grade1,c=-1;
 (3,5) any r>=6, grade0,c=-1;
 (3,8) r6, grade0,c=-10;
 (3,20) r6, grade1,c=-82.
All r>6 branches included; verifier first expected an extra d20,r7 row, corrected because grade0 gap -40 exceeds width23.8 (not a surviving case). This is recorded verification correction, not evidence of a counterexample to theorem.

Eliminate three exceptional mechanisms:
(1) b3,d2 gives z=8u+5≡5 mod8. Balanced rewrite 100 from z and001 from z-1 has same clock/odd count/endpoint (IG104). Hence z-1=8u+4 is actual min-sheet member. Two physical even operations align first two virtual zeros, producing 2u+1 on min after double zero. But u divisible3, so 2u+1 ≡1 mod3; contradiction.
(2) b3,d20 at r_next6 produces actual grade-one w=3(z_next+1)-82 at next zero. Therefore D(w)=3(D(z_next)-1)+82>82. Yet by CE115.1 and U_zero<=24.8, D(w)<=3*24.8-1/2=73.9. Contradiction. Alternatively digit20 requires W_next>13/8, already incompatible r_next>=7 under cap. Preserve higher-grade correction guard.
(3) b2,d4 and b3,d8 produce min companion -9. It cannot lie at b1 zero (width<5.2). At b2,d1 or4 and b3,d5 or8 (d2,20 excluded), the same exact signed row test from k=-9 has NO admissible next run r>=6. Thus both digits excluded.
Consequently **d1 for b1,b2; d5 for b3** at every block. As in CE119, physical trajectory from initial min x stays at grade<=1 and follows deterministic modified virtual word. Periodic virtual tail impossible. This resolves the previous CCA27 three-zero ambiguity at much shorter r than its thin-slack R11. No claim r6 optimal.

## CE118. General theorem: deterministic digits for ANY bounded zero-run length

Fix integer B>=1. For sufficiently large integer R_B depending only on B, ANY actual D virtual tail O^r_n E^b_n with r>=R_B, 1<=b<=B has deterministic reset digits
 d_b = 1 if b=1 or b even;
 d_b = 5 if b>=3 odd.
This gives exclusion of ALL eventually periodic virtual tails in that regime, for arbitrary fixed B. Not an extrapolation of B2/B3 tables.

Choose R sufficiently large that 3^R>2^(R+2B), hence W_*<2^(-B), singleton starts and -1<d<2^b, so d∈{0,...,2^b-1}. For b1 already d1. For b>=2, u=x_next divisible3 and d=2^b mod3, so d>0. Let c=-d-1<0. Across b virtual zeros followed by r_next virtual ones, signed carry has actual relative grade b-e at final zero, where e is number of signed even ticks. Therefore if e>b anywhere before final zero, impossible (during first b zeros impossible, thereafter grade negative). Stop signed c at -1 or (b+1)-st even operation. Each consecutive odd run other than -1 is finite, so for finite raw d bank there is a uniform finite maximum stop clock. Choose R_B to cover this (explicit bound below). Actual c MUST hit -1 with e<=b, and all later bits within this interval are odd.

### Full signed even-depth companion class
If negative c reaches -1 using exactly e even ticks, then |c|<=2^e: backwards along path, even inverse doubles, odd inverse magnitude (2|y|+1)/3<=|y| for negative integer y<=-1. Thus the classes for e<=3 are EXACT:
 e0: {-1}; e1:{-2}; e2:{-3,-4}; e3:{-6,-8}.
Check the 8 candidate negatives, using -5,-7,-10 cycle; no global negative convergence premise.
Any negative c' reaching -1 with same e and within horizon h=b+r_next yields ACTUAL companion
 z'=2^b(u+1)+c'
on SAME min sheet as z. Indeed choose common h (or smaller sufficient common clock), signed c,c' end -1 and have same even count; their positive arithmetic translates have same counted endpoint by CE115 and are positive because |c'|<=2^e<=2^b. Thus same phase and same amplitude. This is much stronger than a local digit constraint: the whole equal-count negative class must physically exist as translated positive sources.

For e>=4, take c'=-3*2^(e-2), reaching -1 in e+1 ticks with e evens (halve e-2 times to -3, then OEE). z' divisible4, but z'≡2^b mod3 since u divisible3, c' multiple3. It follows two real even ticks on first two virtual zeros; min after double zero must be divisible3. Contradiction. Thus e<=3.
For e>=2, use c'=-2^e, also divisible4 and same e. Double-zero guard forces 2^b≡2^e mod3, i.e. b≡e mod2. e2 then b even and d+1≡2 mod3; |c| must be3 or4, neither2 mod3. Impossible. e3 then b odd and d+1≡0 mod3; |c|=6 or8, so d5. e1 forces |c|=2,d1,b even. e0 impossible d0. This proves deterministic digits for every fixed B, not just finite small alphabet.

### Explicit uniform R, including higher grades
Write rho=log2 3, lambda=rho-1. For any negative signed c !=-1 with |c+1|<=2^L, maximal odd run length <=log2|c+1|; odd run multiplies log2|c+1| by at most rho; a signed even step does not increase |c+1|. Stop at -1 or after at most 2B even operations. At most2B+1 odd runs, so total clock <=2B+L sum_(i=0)^(2B)rho^i. Choose L=ceil(log2(max(2^B,5*3^(B-1)))) to cover rank-zero digits and all rank j<=B-1 signed seeds below. Any integer R exceeding this explicit bound and 2B/lambda works; it also covers e+1 companion clocks. Conservative, not optimal. For specific B finite exact stop clocks can provide far smaller R; no negative Collatz conjecture used, because stop only at finite even budget (no infinite all-odd signed path except -1).

### Periodic exclusion
Let u_n=x_n+1>0. Deterministic digits give exact integer recurrence
 2^(r_n+b_n) u_(n+1)=3^r_n u_n+2^r_n d_(b_n).
If virtual word eventually periodic then block sequence eventually periodic (both bits present, finite run lengths). Compose a period of blocks with length p and odds g; homogeneous multiplier 3^g/2^p>1 by uniform r/b growth, numerator C>0. Repetition forces 2^(kp)|( (3^g-2^p)u_0+C ) for all k, a fixed positive nonzero integer. Contradiction. This closes the periodic endpoint for all high-run bounded-zero languages under explicit R_B. Nonperiodic virtual sequences are not thereby impossible.

## CE119. Bounded-grade transducer AND compulsory common-future synchronization

Under CE118, consider actual canonical grade-j source w=3^j(z_n+1)-1 at zero, A(w)=3^j S_zero, j>=0. Initially j=0 actual. Since z_n+1=2^b(u+1)-d_b, signed seed c=-3^j d_b-1 with leading 3^j 2^b(u+1). Across b zeros and next r odds, if signed seed does not hit -1 before j+b+1 evens, grade negative at or before next zero, impossible. With R_B above and j<=B-1 stop is covered. If it hits -1 using e<=j+b even ticks, its next zero source is EXACTLY canonical
 3^(j+b-e)(z_next+1)-1.
Define partial grade map f_b(j)=j+b-e when valid. Since |c|=3^j d_b+1<=2^e, e>=j+1, hence 0<=f_b(j)<=b-1<=B-1. Starting actual min trajectory, inductively one single actual ray realizes a finite-state deterministic transformation of full virtual word, with grade <=B-1 at zeros and <=2B-1 at all intermediate phases. Output bits within each segment b zeros + next r ones are signed carry bits until -1 then all odds; transition independent of length r beyond threshold. Actual high-grade ray membership is by literal forward path, not a fabricated affine lift. This finite-state result applies to all fixed B sufficiently high r. For CE116/117 smaller thresholds, same proof with digits now known: for j0,1 and b1,2,3 signed seeds (-2,-4,-6,-16) hit -1 in <=4 ticks; transitions f_1(0/1)=0, f_2(0/1)=1, f_3(0/1)=0. Intermediate grade never exceeds1 (check the four words E,EE,EOEE,EEEE against virtual bits). Thus actual witness has amplitude<=3S in these improved regimes.

**All-grade obligations and common future.** At each zero n, canonical grade0 z_n is actual, regardless of previous tracked ray. Thus track a subset J_n of grades containing0, with J_(n+1)={0}∪f_b(J_n). If a map undefined on any tracked grade, that block impossible. This creates finite graph on subsets of {0,...,B-1}; start {0}, all infinite actual tails lie on paths surviving deletion of dead ends. This condition alone NOT sufficient: any two actual sources at same true phase must eventually meet. In particular at zero n, z_n and y_n=2^b x_next both in min sheet; after segment they become canonical grades f_b(0) and0. Subsequent grade maps MUST eventually identify this pair, since distinct grades at every later zero imply no common physical future. More generally all previously introduced tracked grade pairs must eventually merge. This additional constraint is missing from scalar or viability-only grade automata.

### Exact certificate: B=12, R=42 collapses zero lengths to <=3
Use R42, satisfying 3^42>2^(42+24). Exhaustively replay all raw grade0 negative seeds (2725 cases respecting elementary mod3 guard, b1 fixed), stop by b+42, and all 144 deterministic grade-map seeds for 0<=j<12,1<=b<=12, stop by b+42. No need coarse analytic threshold. The exact successful transition table:
 - j0 or1: f_b=0 for b1, b-1 for b even, b-3 for b odd>=3;
 - j6 or7: only b8,10,12 allowed, with f_b=b-7;
 - all other j: no legal transition.
Thus b4,5,6,7,10,11,12 produce from grade0 a grade with no next block, impossible. Remaining b∈{1,2,3,8,9}. b8 creates grade7, b9 creates grade6, so either b8/9 forces EVERY subsequent block to be b8 (only surviving next transition for grade6/7; each b8 again creates grade7). But z,y pair from b8 has canonical grades7,0 after first segment, then 1,7 and 7,1 alternating; b9 pair begins6,0 then 1,7 then 7,1. Distinct forever, violates true synchronous common future. Hence neither b8 nor9 ever occurs. **Every such actual tail with r>=42,b<=12 must have b<=3 throughout.** Not merely eventual periodic exclusion or "some abstract word survives" test.

Exact graph corroborates: 14 reachable grade sets,33 edges,5 live sets {0},{0,1},{0,7},{0,6},{0,1,7}. The latter three live-looking high states fail pair coalescence. The noncoalescence proof is analytic infinite iteration, not finite extrapolation. Exploratory graph computations at B32,48,64,96 gave same five live states, but no claimed r42 coverage or all-B alphabet collapse from those finite observations. For arbitrary B the signed families -3^j-1, -5*3^j-1 determine grade maps; bound e>=log2(3^j d+1) gives f_b(j)<=b-(rho-1)j (with integer slack). This does not ensure pair synchronization, and general all-B collapse requires additional arithmetic rather than indefinitely enlarging finite B. Signed c may enter negative cycles or have long paths, all finite tests use bounded even budget. No assertion of global negative Collatz dynamics.

## CE120. Actual phase-count and finite-guard receivers

For either CE116 or CE117, from any qualifying run start an actual trajectory is within amplitude factor3 of virtual min for whole future. CE119 similarly supplies factor 3^(2B-1) for general high-run bounded-zero tail. At each future qualifying phase t with S_t<=H, choose the actual witness n<=C_B H in that phase. Distinct true phases yield distinct integers. Its physical prefix is deterministic finite-state transformation of virtual prefix, with finite initial state and at most B choices of unfinished zero-block length; for partial odd run, carry either one of finitely many transient states or -1 and outputs all odd until next zero. Thus number of possible physical k-bit prefixes bounded by constant times virtual language count of k-bit substrings (bounded boundary choices). No arbitrary virtual prefix is claimed to lift; counting uses actual trajectories provided above.

For r>=R and permitted zero lengths b in finite set L, let alpha>1 solve
  sum_(b in L) alpha^(-R-b)/(1-alpha^-1)=1.
Number of concatenated full blocks of total length k <=alpha^k by induction; initial/final partial block possibilities at each length O_B(1), geometric convolution gives O_B(alpha^k) all substrings. Parity bijection at k=ceil(log2(C_B H)) yields ACTUAL global qualifying true-phase count O(H^s), s=log2 alpha. Also restricted onset component count by one representative per component, and full-min count IF virtual regime holds from global min amplitude phase (x<=C m_D). No onset-to-min uniformity claimed. Numeric exponents (diagnostic roots only):
 - R4,b1..2: alpha^6=alpha^5+alpha+1, s=.50551777496;
 - R6,b1..3: alpha^9=alpha^8+alpha^2+alpha+1, s=.44348951623;
 - R42, b initially <=12, after CE119 b1..3: alpha^45=alpha^44+alpha^2+alpha+1, s=.11919898158.
These are restricted ACTUAL phase/onset/full-min-with-guard exponents, not new unrestricted power record. At ordinary elementary/log-compression polynomial cap H~P^(1/eta) polylog P, these entire qualifying future sectors contribute o(P) distinct phases, even across all components. Under separate reported strict power gamma, compare s to eta-gamma; no numerical gamma assumed. This is a useful complementary CP04/SC10 receiver, not proof finite D.

Per-component stronger temporal restriction: any h-step interval of such virtual tail contains at most B h/(R+B)+2B even ticks (complete blocks + boundary fragments). Hence log2(S_(t+h)/S_t)>=(rho R/(R+B)-1)h-2rho B, positive slope for these regimes. Starting S_t>=Y, accessible phases with S<=H number O(1+log(H/Y)) in future. Thus these sectors cannot supply positive fraction of long P at polynomial cap. Need coverage or independent upper of unsafe complement. Actual C cycles have near-neutral/contracting homogeneous word, so no transfer of whole-tail high-growth realization to arbitrary long cycle matches.

**Finite-window extension and terminal boundary:** CE116 and CE117 local propagation proofs only use finitely many following blocks with W<=cap (3 or21/10). A conservative reserve of 8 complete following blocks plus their final run start suffices for all forbidden companion chains (CE116: +11->+14 then diameter contradiction; -4->-9 and then failure, -8 ruled out at each needed later phase; count from end backwards with at most six lookahead; CE117 -9 chain one further block after eliminations). Thus in a finite guarded interval all but last8 blocks have deterministic digits; signed state lift holds through such interior. This is different from IG111 r>=2 general isolated zero finite bound, and stronger only under high-run guard. If W bound not given, exact slack recurrence on N high-run blocks yields W_i<=W_*+q^(N-i)(W_N-W_*)_+, q=2^B(2/3)^R<1. Reserve K such that q^K(W_N-W_*)_+ <=cap-W_*. When actual future amplitude floor Y and terminal S_N<=H, elementary phase packing gives W_N<=C H Y^(eta-1)/sqrt(log(2Y)); hence reserve O(log(2+H Y^(eta-1)/sqrt(log(2Y)))). This may consume an entire low-rank high-growth interval; no automatic cycle-matching coverage. Virtual properness alone does not bound finite-prefix U: after arbitrary high-run prefix choose long contracting zero string (then rapidly growing tail), keeping amplitudes positive and ultimately proper/summable, making initial U arbitrarily large. This is relaxed virtual model, not actual D. Stop strategy of claiming finite parity guard implies bounded U. CCA24/ISC mixed actual selectors and cap normalization remain separate.

## CE121. Short odd runs: limited new actual obstruction, not full coverage
Exploratory allocation: isolated-zero virtual tail with r>=1 and uniform W<=2 at all run starts (additional hypothesis, not implied by r>=1). Singleton starts, unique even at zero, d∈{-2,1,2,4}. d2 produces signed -3 at zero; one physical O gives -4 grade1, next virtual O physically E -> -2 grade0, companion -1 at next zero. If next r>=2, second E makes grade negative. Thus r_next=1. Companion -1 forces next digit1 (if z odd, the companion is even, unique even requires d=0 forbidden). With digit1 and k=-1 same signed carry -3, so again next r=1 and companion persists. Inductively every later r=1, homogeneous growth factor3/4 each block, contradict proper S->infinity. Hence d2 excluded even when short odd runs occur, under W<=2. d=-2 or4 may impose additional companions and higher grades, but not fully closed. Uniform W<=2 allows at most two consecutive r1 blocks (three yield W>=2/3+8/9+32/27>2); arbitrary short-run mixtures or long even clusters need different width/nonlocal constraints. This is exploratory actual restriction, no claimed realization for all W<=2 or general mechanical slopes (theta,2/3). No further finite-digit screen advanced as proof.

## Verification and limitations
[verify_ce115_121.js](verify_ce115_121.js) exact BigInt executed:40 local base rows,27 companion rows (including all variable r until -1 or negative grade); 2725 raw digit seeds,203 successful signed returns,203 actual positive translated companion checks,6 small signed class members;144 grade-map checks,14 graph states/33 edges/5 live;406 carry replays;124 explicit finite integer recurrence families,658 blocks,153 b8/9 nonmerger pair blocks, total49788 physical ticks checked;2 short-run transport controls. Initial expected table contained extra B3 d20,r7 row rejected by gap bound; corrected and whole verifier passed. Finite controls supplement written universal proofs, not samples of actual D or proof of all-depth minimum-sheet membership for constructed finite examples. No observed ordinary nontrivial C/D. External proof/Lean/referee/worldwide priority and full CE01–114 audit not performed.

Seven investigation IDs, four principal grouped packages: signed arithmetic + short-run local thresholds; general deterministic digits; bounded-grade and common-future automata (explicit B12 collapse); count/finite receiver and short-run exploratory restriction. No unrestricted exponent/K02. Prior CE112/113/CCA25/IG109 remain credited. Next: (1) r1/short/mixed zero actual width control and unsafe complement, not more high-B table tuning; (2) general nonuniform virtual carry with finite boundary slack and compulsory coalescence; (3) CP04/SC10/MX12 actual future supply or independent upper on unsafe sectors at correctly calibrated realized cycle caps; (4) connect CSP-MADC and IG106 selected collision-bearing upper without conflating selectors. General B high-run theorem useful endpoint, but no reason all actual D satisfy bounded even run or high odd-run regime; unsafe complement remains primary mathematical barrier.
