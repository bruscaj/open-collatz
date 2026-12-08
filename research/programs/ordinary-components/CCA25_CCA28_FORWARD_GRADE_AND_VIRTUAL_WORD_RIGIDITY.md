# CCA25–28 — Forward-grade rigidity, high-run virtual realization, and uniform digit-capacity endpoint

**Review draft, December 6, 2026.** Continuation of [CCA21–24](CCA21_CCA24_VIRTUAL_CORRECTION_AND_DIGIT_RIGIDITY.md). These statements concern actual ordinary divergent-component minimum-amplitude sheets, not ordered full-minimum C/D words. CCA25 closes the earlier actual eventual virtual 110 class and extends the isolated-zero realization theorem to at least two intervening ones. Independently derived CE112 and IG109 cover the same family; retain them as corroborating arguments. No observed exceptional component, unrestricted cardinality theorem or global full-minimum exponent record. The large-zero-budget relaxation of CCA28 is subsequently superseded at actual-sheet scope by CCA29–32.

## 0. Mathematical dependencies and attribution

- CE106–110 (source revision `967f20bb993628c1a2e0838878dfe608c9dbd7e9`, proof blob `8ce0156dc03316644d7c76c6e5d58bc989c94351`; [public review draft #110](https://github.com/bruscaj/open-collatz/pull/110)) provides exact low-even collision orientation, finite maximal-grade counterfamilies and two-sided sheet-strand birth/exit restrictions. Finite maximal grade is not all-depth minimum amplitude. No assumed sparse-even entry grammar for arbitrary counted pairs.
- IG104–108 (source revision `152a081a2e64f4764f0bcbe6a9b8a1b12028d3b1`, source successor blob `4acbcf6469e90e38312ba3af5c30a74429d0fbd3`) includes sheet-preserving no100, cohort exits and a restricted full-minimum early-break-free count. The high-run realization subclass here is narrower and not an extrapolation of IG106. IG109's independent separated-zero proof and later IG110 exact safe-tail sheets are complementary; original IG notes pending public migration.
- CSP-ISC (source revision `6fdab767c58083db90acb310896fda808fbdcb78`, proof blob `12dc0cd3c54a6d738bfe500420739a56ecc74736`) supplies unit-minimum shape and inverse-capacity constraints, with numerical reduced unit selectors distinct from true amplitude minima. CRW rewind and MP2–4 calibrated caps do not provide compulsory mixed shape matching. Incoming mass and generic affine overlap do not imply selected future-phase coverage.

- Classical Terras/Everett and [Bernstein–Lagarias, The 3x+1 conjugacy map, CJM 1996](https://websites.umich.edu/~lagarias/doc/bernstein.pdf), parity residue bijection and rational periodic words. Used classical elementary affine divisibility proof, not a new theorem on parity coding. The source records statement-level checks of [Tu paper168/v1](https://rstation.ai/problems/collatz/papers/168/v1), Mahler-type rational-base survival, and [paper170](https://rstation.ai/problems/collatz/papers/170), binary-window measure rigidity does not constrain parity density. [Paper172/v1](https://rstation.ai/problems/collatz/papers/172/v1) reports restrictions on sparse periodic physical parity skeletons; [paper139/v2](https://rstation.ai/problems/collatz/papers/139/v2) concerns division-minimal balanced inverse words, not our all-time amplitude sheet. [Paper205](https://rstation.ai/problems/collatz/papers/205) concerns physical phase rules for consecutive odds. Do not infer our theorem from these different scopes. Also recent [Mechanized Pade... m-Cycles m<=100](https://hexagonmath.org/2612.00599v1) reports Lean-certified exclusion conditional on finite verification through 2^71; relevant DY06 external report, not independently rebuilt and not a D virtual word theorem. Statement/abstract-level literature review, no worldwide priority audit. No external preprint, BC, PD, ND, NT, strict compression, log-form or peer analytic proof is needed for CCA25–28. Foundation is CCA21's elementary phase packing, affine formula and parity bijection, recapitulated below. Candidate novelty N1 for actual high-run sheet realization/exclusion, generalized digit receiver; standard affine/renewal counting credited. 

## CCA25. Full isolated-zero tail theorem: >=2 odd steps suffice

### Foundation and notation (CCA21 rechecked)

T(x)=x/2 even, (3x+1)/2 odd. Synchronous phase = equal-clock eventual merge; T induces bijection by adding one tick and doubling. Actual divergent component D has phase line Z and distinct phase labels along every physical ray. Elementary phase packing F(H)=O(H^eta/sqrt(log(2H))), eta=H2(log_3 2)<1: select one per phase at <=2^k, send low-odd words after k ticks to distinct phases at <=2^(k-1) using affine upper 2*3^g; high words g>=log_3(2)k-O(1) have binomial-tail count O(2^(eta k)/sqrt(k+1)). Sum dyadic recurrence. Thus sum reciprocal ranks of any distinct phases is finite with uniform high-floor tail, and actual divergent correction E(x)=sum odd log2(1+1/(3T^j x)) converges. A(x)=x2^E(x), exact A(Tx)=3^b A(x)/2. Uniform A/x<=C0, S_t=min phase amplitude attained, proper S_t->infty at either end. All amplitudes in phase t have A/S_t=3^e, e nonnegative integer, by actual equal-clock merge. S_(t+1)/S_t=3^nu_t/2, nu_t in{0,1} (T and doubling inequalities plus exact lattice). Min sheet F_t={x:A(x)=S_t}. At virtual1 every member odd maps to next sheet. At virtual0 all doubled next-sheet members are exactly the even members. After virtual0, no next-sheet member y≡2 mod3, since its legal O inverse would reduce previous minimum by3.

Write D(x)=A(x)-x (additive correction, not population D). For actual trajectory from x with A(x)=3^e S_t, let e_j>=0 be its grade relative to S_(t+j) (e_0=e, increment physical parity minus virtual bit). From M_j=2^j/3^g_j=A(x)/A(T^j x), exact telescoping D(x)=(1+sum_{j>=0}M_j)/4 (M_j->0). Hence
 U_t=(1+S_t sum_{j>=0}1/S_(t+j))/4,
 1<D(x)<=(1+3^e S_t sum_{j>=0}1/S_(t+j))/4
              =3^e U_t-(3^e-1)/4.                         (25.1)
Lower strict because any positive integer eventually has an even departure (all-odd prefix forces x≡-1 mod2^k for arbitrary k). For min source equality at e=0 iff every subsequent grade zero. Virtual U recursion U_t=nu_t/3+(2/3^nu_t)U_(t+1). At initial r virtual ones F_t in half-open interval [S_t-U_t,S_t-1) and one residue -1 mod2^r; width <=2^r implies singleton. These are actual all-time statements, no numerical approximation.

### General high-run hypothesis and digit reduction

Assume an infinite future virtual tail consists of blocks 1^r_n 0 with every r_n>=2, at successive run starts t_n. Write S_n=S_(t_n), U_n=U_(t_n). Each block multiplies amplitude by (3/2)^r_n/2>=9/8. Let a_n=(2/3)^r_n<=4/9. Exact U recurrence gives
 epsilon_n=U_n-1=a_n(1+2 epsilon_(n+1)).
Boundedness follows directly by summing virtual block correction with homogeneous inverse gains <=8/9 per block (the within-block additive inverse correction <=1), so iterate to obtain 0<epsilon_n<=4. Thus EVERY run-start sheet singleton x_n, with x_n=2^r_n m_n-1, m_n positive integer. Let z_n=D(x_n)-1 in(0,epsilon_n]. Amplitude identity supplies integer d_n by
 2^(r_(n+1)+1) m_(n+1)=3^r_n m_n+d_n,
 d_n=(3/2)^r_n z_n-2z_(n+1).                             (25.2)
Bounds give -8<d_n<9: upper <=1+2epsilon_(n+1)-2z_(n+1)<9; lower >-8. Odd d implies m_n odd, and after r_n actual odd steps state 3^r_n m_n-1 is even; actual virtual zero takes it into singleton next sheet, forcing d=1. If 3|d then 3|m_next, x_next≡2 mod3, forbidden after zero. Therefore exactly the same NECESSARY alphabet as CCA23:
 d in {-4,-2,1,2,4,8}.
Unlike that previous finite projection, now follow all actual sources FORWARD.

### Affine offset states and exact absorbing restrictions

At every run start n, call h an actual grade-one offset if some physical source in same true phase has A=3S_n and is w=3x_n+h. Equation (25.1) with e=1 and U_n<=5 gives
 h=3D(x_n)-D(w)>=3D(x_n)-3U_n+1/2 > -11.5,
 hence h>=-11.                                            (25.3)
We use only this lower bound. Whenever a followed source's grade returns to0 at a run start, its value MUST equal singleton x_n. At intermediate phases grade cannot become negative. All subsequent trajectories exist and are in the same true phase as the corresponding virtual phase by exact physical clock; no assumption of parity independence.

If digit d even, m_n even, physical x_n follows r_n odds and an extra odd at virtual zero. At next run start this gives a genuine grade-one source with offset
 h=2-3d/2.                                                (25.4)
For d=-4,-2,2,4,8 respectively h=8,5,-1,-4,-10. We now prove the first four possibilities impossible, using a few exact affine transitions and the fact the tail continues indefinitely.

**(A) Offset -1 cannot occur.** For current r>=2, w=3*2^r m-4 divisible4. Two physical evens at the first two virtual ones take initial grade1 to -1. Thus digit2 impossible.

**(B) Offset 8 cannot occur.** If r>=3, w=3*2^r m+5≡5 mod8, first three actual bits100, two evens during virtual ones, negative grade. If r=2 and m even (any even d), actual word100 has grade0 at end and output (9m+4)/2; equality with x_next=(9m+d)/2-1 forces d=6, not allowed. If r=2 and m odd (d=1), actual word101 has grade1 at end and preserves h=8, by exact output (27m+13)/2=3x_next+8. Thus this state forces every future block r=2,d=1. Then 8(m_next+1)=9(m+1) forever; integrality forces 8^k|(m+1) for every k, impossible for fixed positive m. Hence digit -4 impossible.

**(C) Offset 5 forces r=2,d=1 or4.** If r>=3, w=3*2^r m+2 follows 010 for first3: E gives 3*2^(r-1)m+1 odd, O gives 9*2^(r-2)m+2 even, E makes grade negative. If r=2 and m odd, actual word011 preserves h=5 (output (27m+7)/2). If m even, word010 gives grade0 and output (9m+2)/2, equality forces d=4. Therefore if digit -2 ever occurs it is followed by a (possibly empty) string of r=2,d=1 blocks and then r=2,d=4, unless r=2,d=1 forever (already impossible).

**(D) Offset -4 forces precisely (r,d)=(2,4) or (3,-2), with respective new offsets -10 or -4.** Already removed d=-4 and2 globally. Write w=3*2^r m-7. For r>=5 the first five physical bits10110 (lift of negative -7 reference; low r bits fixed) cause two evens during virtual ones. For the remaining r use exact block affine formulas:
- r=2, m odd: word100, grade0 output (9m-5)/2 different from x_next for d1. m even: word101 grade1, new h=-4-3d/2. For d=-2 gives -1 (impossible A), d=8 gives -16 (violates25.3), d4 gives -10.
- r=3, first3 bits101, state after them 27m-7 and grade0. If m odd, zero tick E -> (27m-7)/2 vs x_next=(27m-1)/2 (d1), impossible. If even, zero tick O -> (81m-20)/2 grade1, new h=-7-3d/2. d4,8 give -13,-19 (25.3); d=-2 gives -4.
- r=4, first4 bits1011, state 81m-10 and grade0. If m even, zero tick E gives grade0 and equality would require d=-8 outside allowed range. If m odd (d1), final O yields grade1 h=-13, impossible by25.3.
This proves D by elementary parity and exact integer arithmetic for ALL r>=2, not finite word search.

**(E) The option (2,4) after offset -4 is itself impossible.** It leaves an actual source h=-10 from the older trajectory AND an actual h=-4 from the newly exited minimum source (25.4). At the following run start, the latter permits only (2,4) or (3,-2) by D. For h=-10, w=3*2^r m-13, with m even. If (2,4), physical 110 gives grade1 new h=-17, impossible by25.3. If (3,-2), physical 1100 gives grade0 output (27m-14)/2 whereas x_next=(27m-4)/2, impossible. Both check actual forward states, not arbitrary formal offset sets.

Thus a digit4 (offset -4) MUST be followed by (r=3,d=-2), leaving h=-4 from older ray and h=5 from newly exited x. Next block satisfies both D and C, hence necessarily (2,4). Iterate: every subsequent block alternates (3,-2),(2,4). At starts of r3 blocks the exact integer recurrence over two blocks is
 8 m_next=27m-2, 16 m_nextnext=9m_next+4,
 so 128 m_nextnext=243m+14.
Consequently 128^k|(115m+14) for all k (iterate 128(115m''+14)=243(115m+14), gcd(128,243)=1), impossible positive m. This excludes digit4, and C then excludes -2. Together A/B remove all negative digits and 2. Note no actual trajectory is assumed to stay in grade1 indefinitely: every use of an offset follows its actual continuation and rejects an inconsistent return/grade bound.

### Close the limiting slack, not merely the digit alphabet

All remaining d>=1. Put s_n=epsilon_n-z_n>=0. Subtract (25.2) from virtual recurrence:
 (3/2)^r_n s_n-2s_(n+1)=1-d_n<=0.
Iterate to get s_n<=(S_n/S_(n+k))s_(n+k)->0 since s<=4 and S grows >=(9/8)^k. Hence s_n=0 and d_n=1 for every n. Equality in (25.1) for x_n forces grade0 forever. This proves:

**Theorem (ordinary unconditional at stated structural hypothesis).** Every actual divergent component whose virtual minimum tail has isolated zeros with at least TWO ones between zeros has singleton run-start sheets and a single actual trajectory realizing its whole such tail. In particular NO eventually periodic virtual word with this property can occur in a D, including (110)^infty, any periodic combination of arbitrary 1^r0 with r>=2, and all CCA22 r>=3 words. A tail with no zeros also impossible by all-odd congruence. Eventual physical periodic parity of a positive expanding word is impossible: a period affine multiplier 3^G/2^P>1 and positive offset B gives 2^(kP)|((3^G-2^P)x+B) for all k, contradiction. No proof that such aperiodic high-run physical trajectories cannot diverge.

This supersedes CCA23's unresolved virtual110 rational digit survival at actual ordinary scope. Its fractional-only recurrence, old restricted onset exponent <.8 and compulsory fixed-gap3/5 pairs were conditional necessities on a class now proved EMPTY. Do NOT continue treating that conditional collision bank as a compulsory nonempty subclass for #100. CCA20/24 general break bank, #100 CE109 finite optimality and #96 IG106 near-min collision-bearing complement remain open and useful.

## CCA26. Consequences and finite/scope endpoints of CCA25

### Restricted counting by real seeds, and a true full-min subclass

Let lambda2>1 solve lambda^3=lambda^2+1. Binary words with zeros separated by >=2 ones have O(lambda2^k) prefixes of length k (split first1 vs first0 requiring next2 ones; boundaries constant, or renewal blocks 1^r0). By parity residue bijection and CCA25 realization, distinct actual D labels having a qualifying run-start x<=X number O(X^xi2), xi2=log2 lambda2≈.551463. This is a genuine restricted onset upper, improves CCA22's coverage from r>=3 to r>=2 (not a numeric improvement of that narrower class), not general divergence count.

If a component's virtual word has this property from its global amplitude minimum phase, then actual run-start x<=S_min<=C0 m_D for full min m_D. Global minimum cannot begin with zero (would halve) or with single1 then0 (gain3/4), so it is already a valid run start. Thus **full-minimum count** for this precisely specified early high-run subclass is O(X^xi2). More generally a qualifying phase t with tail avoiding 00 and 010 either begins a run >=2, or can advance <=2 ticks to first qualifying run start, of amplitude <=max(1,1.5) S_t. All-one tail impossible. Hence onset bound applies also to first qualifying phase amplitude, not only a run-start seed. With qualifying onset rank <=C m^b, count exponent b xi2; without onset control no global count. #96 IG106 covers a broader no-break-near-min complement with a different weaker bound; no claim surpass that theorem at its scope.

Qualitative corollary: **if an actual D has no eventual eternal min-sheet strand, its virtual tail must contain infinitely many occurrences of 00 or 010.** Otherwise CCA25 constructs the strand. Also any eventually periodic virtual word of D must contain at least one of these motifs in its repeated period. CCA25 gives singleton sheets at every run start and existence of an eternal min strand, not necessarily singleton sheets at intermediate phases. Other members can be born and exit between starts; CE110(A) excludes a smaller companion to an eternal strand, but larger companions can exit before merging. In particular do NOT assert that infinitely many breaks by ANY member imply no eternal strand, or that this high-run class automatically belongs to IG106's no-break bank.

### Failure diagnosis of CCA23 and finite-boundary limit

Discovery used full fractional feasibility of digits 8f'=9f-d and the exact forward-grade and singleton return tests at all prefix block anchors (known m0 residue mod8^k fixes their physical prefix bits). k=1..6 full fractional words counts 6,30,141,635,2769,11813; survivors after forward grade/return tests 5,12,21,30,40,51. This dramatic reduction revealed persistent affine offsets. These finite counts are NOT proof of impossibility; indeed strings of 1 of arbitrary finite length pass, with integer m0+1 divisible8^k. The all-time argument closes via divisibility of a FIXED positive anchor and backward contraction of correction slack. Important scope: a long finite prefix of high-run virtual words does not itself give U_t<=5; later virtual returns may increase U. Exact recursion for L complete high-run blocks,
 U_n-1 <= 4+(S_n/S_(n+L)) max(0,U_(n+L)-5).
A terminal correction bound or tail reciprocal control is necessary to use finite-width sheet constraints; no claim of uniform local exclusion from arbitrary finite prefix. Thus do not turn CCA25 into a fixed finite forbidden-pattern theorem about arbitrary virtual words. Finite survivals of all-one digit prefixes are compatible with actual arithmetic constraints to fixed precision, not actual D existence. The endpoint theorem is direct rather than extrapolating finite tests.

## CCA27. Multi-zero high-run digit reduction and new periodic family exclusions

A different family allows virtual even runs of length up to S>=1 (capital S in this section denotes fixed MAXIMUM EVEN-RUN LENGTH, not phase amplitude S_t). Suppose virtual tail consists of blocks 1^r_n 0^s_n, r_n>=R, 1<=s_n<=S, where R chosen with
 (2/3)^R 2^(2S)<1.
Write kappa=log2(3/2), choose R(S)=floor(2S/kappa)+1 (strict integer inequality 2^(R+2S)<3^R can be used instead; independent of floating evaluation).
The block multiplier (3/2)^r/2^s>1 uniformly. Virtual correction obeys
 epsilon_n=U_n-1=a_n(2^s_n-1+2^s_n epsilon_next), a_n=(2/3)^r_n.
Geometric sum gives
 0<epsilon_n<2^(-S).
Indeed boundedness from inverse homogeneous block gain <=2^S (2/3)^R<1 and within-block correction <=1; the stationary upper (2^S-1)a0/(1-2^S a0) is <2^-S by the strict guard. Hence run-start F singleton x_n=2^r_n m_n-1. Put z_n=D(x_n)-1∈(0,epsilon_n]. Integer digit now
 2^(r_next+s_n) m_next=3^r_n m_n+d_n,
 d_n=(3/2)^r_n z_n-2^s_n z_next.
Bounds -1<d_n<2^s_n give d_n∈{0,...,2^s_n-1}. If s_n=1, d=0 prohibited by after-zero odd-inverse guard, so d=1. If s_n>=2, for every y in terminal F after zeros, both y and 2y (which belongs to preceding sheet by doubling) are NOT2 mod3 from the two virtual zero guards; so y divisible3. Then 2^r_next m_next=x_next+1≡1 mod3, and d≡2^s_n mod3. This yields alphabet
 a_1=1 (only digit1),
 a_s=floor(2^s/3) for s>=2 (digits 0<=d<2^s, d≡2^s mod3).
These are necessary, not sufficient. This reduction uses actual full phase minima and the exact accumulated virtual correction; not a statement that arbitrary integer rational-base orbits lift to D.

### Complete case S=2 (R=7 suffices)

Exact 2^(7+4)=2048<3^7=2187. For s=1 or2 alphabet is singleton d=1. Thus every virtual tail of odd runs >=7 and even runs1 or2 has deterministic affine integer boundary recurrence
 2^(r_n+s_n)(x_next+1)=3^r_n(x_n+1)+2^r_n.
If this virtual word is eventually periodic, compose one period (P total bits, G odds) to obtain 2^P z'=3^G z+B, z=x+1, B positive integer, 3^G>2^P. Repetition implies 2^(kP)|((3^G-2^P)z+B) for every k. Contradiction for positive fixed z. **Thus an infinite family of virtual periodic words including TWO consecutive zeros is also excluded**, with arbitrary variable run lengths and mixed 1/2 zero runs at the stated high-run threshold. Distinct from CCA25 (which permits r>=2 but only single zero). Aperiodic tails not excluded.

There is also explicit actual physical realization at controlled grade:
- For s1, min x follows O^r E and reaches x_next; source 3x+2 follows O^r E and reaches 3x_next+1.
- For s2, d1 implies 3^r m≡-1 mod4. Min x follows O^r E O (the second virtual E is physical O); source 3x+2 follows O^r EE. Both arrive at 3x_next+2 at the same physical clock, odd counts differing by1.
- For source 3x+1 (even), first E then r-1 odds gives 3^r m-1, exactly the same state as x after r physical ticks; then follow same s-tail as x.
Check formulas directly: x=2^r m-1, after r O equals 3^r m-1; 3x+2=3*2^r m-1, after r O equals 3^(r+1)m-1. For s2, min z≡2 mod4 and lifted z divisible4; both endpoints (3^(r+1)m-1)/4. For s1 lifted endpoint (3^(r+1)m-1)/2. This is an exact three-state transition system in grades0/1 (interior never exceeds1 for these paths). Starting from actual x0 in D, every visited state is actual. The lift 3x_n+2 belongs to D because it shares that exact time merge for s2, or reaches 3x_next+1 then shares a subsequent merge; for the latter, one additional block suffices using the third formula. Thus for pure s2, the grade-one lift follows the ENTIRE virtual parity tail physically and has bounded rank 3x0+2 (in same D). Mixed s1/s2 has an explicit finite-state actual path; do not claim exact physical word match in grade0 for s2. This is a useful actual morphology beyond scalar periodicity exclusion. No relation to #100's equal-odd-count collision bank when starting grades differ.

For S>=3, d not necessarily unique (s3 has d2 or5). General periodic virtual tail forces aperiodic digits: if digits also eventually periodic, compose common period of r,s and d; affine numerator B>=0 and multiplier>1 forces integer divisibility contradiction. But aperiodic digits may remain, no theorem all such periodic virtual words impossible. This is the next algebraic obstruction, not an invitation to enumerate all long words. CCA25 succeeded because forward grade and singleton return closed a finite offset transition argument. For S>=3, possible higher grade states may proliferate; need new structural upper on their allowable offsets/grades. Also S=2 with r=4,5,6 may have larger correction and multiple digits; not covered by R=7. No claim optimal r threshold.

## CCA28. Uniform multi-zero high-run counting endpoint and cross-lane receivers

### Counting actual restricted onset populations

For fixed S and R=R(S) above, define lambda_S>1 by
 sum_{s=1}^S a_s sum_{r>=R} lambda_S^(-(r+s))=1,
 equivalently lambda_S^-R (sum_s a_s lambda_S^-s)/(1-lambda_S^-1)=1. 
Full block descriptors include (r,s,d); number C_l of descriptor strings with total physical length l satisfies renewal recurrence with C_0=1, so C_l<=lambda_S^l by weighted induction. For each sequence of complete blocks (length L), recurrence in z=x+1 reads 2^L z_end=A z_start+B, A odd, thus fixes z_start mod2^L. In a prefix of k virtual bits, final partial block can be:
- a ones only: z_end divisible2^a (one further residue);
- r complete ones and b visible zeros, 1<=b<=s<=S: requirement 3^r z_end+2^r d≡0 mod2^(r+b), at most 2^b possible residues for z_end, since d mod2^b may vary. This also covers a final complete zero-run whose true end is not known until next odd bit.
For a fixed S this gives O_S(lambda_S^k) possible source residues (sum over partial lengths; for long partial with only ones or with fixed b<=S, geometric weight). For each x<=X take k=ceil(log2 X), each residue occurs at most once. Distinct actual D labels cannot share actual x. Thus restricted onset count O_S(X^log2 lambda_S) (for S=1/2, the singleton digits yield sharper direct virtual prefix injectivity, no dependence on actual physical parity). For S2, lambda^9=lambda^8+lambda+1, log2≈.370932; for pure s2 lambda^9=lambda^8+1, log2≈.278758. These are restricted ONSET bounds; if qualifying virtual tail begins from global amplitude minimum, x<=C0 m_D and we obtain corresponding full-min subclass bound. If some initial incomplete block, either begin at qualifying run start or provide actual rank control; do not equate arbitrarily late onset with full min.

### Exact limit-space of this numerical envelope, with uniform union control

R(S)/S->2/kappa, a_s=floor(2^s/3) for s>=2. For any fixed 1<lambda<2, the sum in defining renewal has exponential order:
 lim_(S->infty) (1/S) log2 [lambda^-R * sum_s a_s lambda^-s/(1-lambda^-1)]
 = 1 - (1+2/kappa) log2 lambda.
Proof upper by geometric series in 2/lambda>1, lower by last s=S term. Therefore roots converge, without assuming monotonicity,
 **lim log2 lambda_S = beta_* = kappa/(kappa+2) ≈.226294.**
(The exact expression is primary; decimal diagnostic.) This is limit of derived counting envelope, NOT sharp actual component exponent. No actual lower bound of same order.

Avoid hidden constants for union over large budgets: fix any lambda in(2^beta_*,2), choose S0 so full-block weight sum at lambda<=1 for every S>=S0 by the strict limiting negative rate. Then C_l<=lambda^l uniformly. For partial block of t bits with b zeros, r>=R(S), b<=S, so b/(r+b)<=S/(R+S)<beta_* and 2^b<=lambda^t. Sum over at most k choices of b (plus all-one partial): O((k+1)lambda^t). Sum over L=0..k yields O((k+1)^2 lambda^k) possible residue words UNIFORMLY in S. To have onset x<=X at run start, r_0<=log2(x+1), hence R(S)<=log2(X+1) and S=O(log X); union over all S>=S0 costs another O(log X). Therefore for every eps>0 there exists S0 and uniform C_eps such that
 count of D with a qualifying onset x<=X for SOME S>=S0, with EVERY r>=R(S) and 1<=s<=S,
       <= C_eps X^(beta_*+eps).
Choose lambda with log2 in(beta_*,beta_*+eps) and absorb polynomial logarithms. Same for full min if qualifying starts at global amplitude-min phase (uniform C0). This is a real endpoint bound on a nested large-budget restriction, not merely a sequence of fixed-S estimates with uncontrolled constants. Does not permit S unbounded within ONE component tail: each qualifying word has a single finite bound S and corresponding high odd-run minimum. Union cannot be used to infer any unrestricted D count. Scope of limit: as S grows, condition r>=R(S) gets increasingly strong; even ideal counting at beta_* cannot force finite cardinality (infinite very sparse components remain compatible). Meaningful next receiver is actual onset/coverage or type-specific constraint implying membership, not further exponent tweaking.

### Mixed receiver and actual limitations

CSP-ISC's unit profile inverse dominance and CRW2 long interval occupancy remain independent. Our actual virtual-word theorem is not a proof every old D has a high-run tail, or that arbitrary D imitates an actual cyclic word at comparable rank. In fact actual cyclic periods have odd fraction Q/P<theta<2/3 (closing defect positive), so a complete cycle word cannot consist only of the CCA25 expanding high-run blocks. Similarly CCA27 high-run words have much higher odd fraction. They cannot be simply used as actual cyclic templates to satisfy CCA24 prolonged mixed matching. They do give a **structural split**: if D virtual behavior lacks an actual eternal minimum strand, recurring low-odd motifs 00 or010 are compulsory (CCA25); if it is eventually periodic, it lies outside both new excluded families. For CCA24's break/grade resource, actual high-run tails of CCA27 have an explicit bounded-grade trajectory, but applicability to mixed cycle matching must be proved separately. 

#96 IG106 gives actual near-min compulsory counted break or a restricted full-min count. CCA25/27 constrain certain virtual regimes and clarify what actual witnesses they can supply; they do not bound the collision-bearing sector in general. In particular CCA23 fixed-gap3/5 compulsory pairs for virtual110 are vacuous after CCA25; do not direct #100 to search for nonempty such class. General minimum-sheet birth/exit and selected counted-collision upper (CE110, IG104–108) remain. Finite no100 language and inverse-bank bounds do not cover arbitrary high-excursion phase gaps. CCA24 calibrated numeric/amplitude boundary count transfer retains matching translated packing hypothesis. No new unweighted mixed-label count, no K02.

## Verification and successor

Exact verifier [verify_cca25_28.js](verify_cca25_28.js) checks affine transitions and their rejection criteria on positive finite lifts, exact forward-grade finite 110 digit control, virtual rational correction bounds and digit alphabets, deterministic s1/s2 affine recurrence and physical grade-state lifts, and numerical diagnostic root convergence. All infinite results proved in text at stated scopes, not inferred from finite sampling. No exceptional positive D or cycle sample, no formal/referee/worldwide priority audit, no external proof rebuild. 
- CCA25 closes an entire virtual periodic family including 110 and extends CCA22's real realization from >=3 to >=2 odds. 
- CCA26 gives actual restricted full-min/onset count and explicit finite correction-tail guard; corrects distinction between any-member breaks and absence of eternal strand.
- CCA27 gives general multi-zero correction/digit mechanism, closes periodic high-run S2 family, actual three-state grade lift.
- CCA28 gives true uniform union counting bound and exact asymptotic counting-envelope limit, not actual lower or unrestricted theorem.

Next priority: general collision-bearing sector and actual phase supply, not further work on now-closed 110. For new local extension, target S2 with r4–6 or S3 with R11 and digits2/5, seeking a bounded-grade affine state argument or explicit obstruction to it. Keep high-run onset and full-min rank separate; use IG106 on actual early break-free subclass and aim at independent selected collision bank upper. For K02 continue CRW2/ISC3 high-excursion/thin-core complement at correctly calibrated cap along realized cycles; new virtual structural exclusions do not ensure their coverage. Need actual arithmetic coupling of independent labels, not pure upper sparsity. General graded affine automata and rational-base digit relations remain exploratory. Stop A finite execution and independent audit, B general collision bank/phase coverage and shorter-run/multi-zero arithmetic, scoped C actual eventual virtual110 and all stated periodic families now excluded, digit-only/finite grammar without full-grade constraints not sufficient. 

## Successor correction and extension (CCA29–32)

[CCA29–32](CCA29_CCA32_UNIVERSAL_VIRTUAL_GRAMMAR_AND_COLLISION_AGE.md) proves that every actual divergent virtual word avoids 0000, so all even runs have length at most3 without a growth hypothesis. CCA31 reduces the two-zero high-run threshold from r>=7 to r>=5 by actual grade/companion propagation. CCA32 therefore replaces the old large-even-budget relaxed envelope beta_* with arbitrarily small positive exponents on the same increasingly restrictive nested high-run families, with uniform constants as stated there. The old beta_* computation is a valid limit of the relaxation, not the strongest actual-class envelope. Onset/full-min rank guards remain essential. CCA25 independent CE112 and IG109 corroboration and IG110 exact safe-tail companion grammar should be credited. No unrestricted count or K02.
