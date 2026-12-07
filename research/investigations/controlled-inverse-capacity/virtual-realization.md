# CE111–114 — Companion propagation closes virtual 110; broader minimum-sheet and grade-one realization

**Review draft, December 6, 2026.** This is a companion-propagation proof in the elementary actual minimum-amplitude framework, not a proof that such components exist. Related CCA21–25 and IG104/109–112 independently developed overlapping realization arguments: in particular, the isolated-zero result was also obtained independently in CCA25 and IG109. Preserve the overlapping results as corroborating approaches rather than count them as separate discoveries. The wider bounded-zero and short-run cases are separate follow-up work.

Literature screened: Akiyama–Frougny–Sakarovitch, Powers of rationals modulo 1 and rational base number systems (2008), author abstract https://math.tsukuba.ac.jp/~akiyama/papers/3half_H65fullTH-060406.pdf ; rational-base overview https://doi.org/10.1080/00029890.2022.2061281 ; Mahler's classical Z-number problem, DOI10.1017/S1446788700005371. They explain why fractional-only survival is difficult, NOT a theorem excluding our digit words. Classical parity cylinder and affine iteration, Terras 1976, Garcia–Tal 1999, retained. The decisive extra input is actual all-depth sheet closure, not a rational-base entropy improvement. No external recent compression L/P1, WW, BC, PD, KL or conditional density needed for CE111–114; elementary phase packing rederived below. Actual D is a hypothesis; no observed ordinary D or nontrivial positive C. Proofs W with exact finite controls F; await independent formal/referee audit.

## CE111. Elementary foundation and general block digit law

T shortcut: O(n)=(3n+1)/2 for odd, E(n)=n/2 for even. True synchronous phase means equal future at a COMMON clock. T induces a bijection on phases (surjectivity by doubling, injectivity by adding a clock). Within actual divergent D phases index t in Z with t(Tx)=t(x)+1. All physical forward states of D occupy distinct true phases: repeated phase would give repeated state at a later common clock.

Elementary phase packing (credit CCA21/MP3, no new exponent): choose one representative per phase in [1,2^k]. For k-tick word with g odds, endpoint <=2*3^g by affine formula and N<=2^(k-g)(3^g-2^g). Low g<=(k-2)/log2 3 maps injectively as phase labels (common shift) into phase set below2^(k-1); high g parity words each specify one start in [1,2^k], count O(2^(eta k)/sqrt(k+1)), eta=H2(log_3 2)<1 by binomial tilt/Stirling. Recurrence yields F(H)=O(H^eta/sqrt(log(2H))) and uniform reciprocal summability over any distinct phase representatives. Thus on D
 A(x)=x exp(sum_future odd log(1+1/(3n)))
is finite, x<=A(x)<=C x uniformly, and A(Tx)=3^bit A(x)/2. Same-phase amplitudes differ by integral power of3; same amplitude iff equal total odd count at their eventual equal-clock merger. Define S_t=min A in phase t, F_t={x:A(x)=S_t in phase t}, nonempty finite, minimum attained by A>=x. Properness S_t->infty as |t|->infty (bounded S gives finitely many actual integer reps). Comparing forward minimum and doubling next minimum gives S_(t+1)=3^nu_t S_t/2, nu_t in{0,1}. At nu=1 all F_t members odd and enter F_(t+1); at nu=0 even part of F_t is EXACTLY 2F_(t+1). After any virtual zero F_(t+1) has no y=2 mod3: legal inverse O would have amplitude S_t/3, impossible. After >=2 consecutive virtual zeros every final min member is divisible3, since y and 2y both lie in sheets after a zero, neither=2 mod3. These are actual source statements, BA/CCA/IG credited.

For x in F_t, physical odd prefix g_j, virtual prefix v_j, excess e_j=g_j-v_j>=0. Put M_j=2^j/3^g_j=A(x)/A(T^j x), which tends0. Ordinary affine correction telescopes:
 D(x):=A(x)-x=sum_j bit_j M_j/3=(1+sum_j M_j)/4.
Last equality follows M_(j+1)=2M_j-(4/3)bit_j M_j. Therefore 1<D(x)<=U_t=(1+S_t sum_(j>=0)1/S_(t+j))/4. Strict lower because positive integer cannot remain odd forever (v2(x+1) finite) and M_j>=(2/3)^j. Upper since M_j=3^-e_j S_t/S_(t+j). U finite by uniform phase packing; equality iff all e_j=0. U_t=nu_t/3+2/3^nu_t U_(t+1). All F_t lies in half-open interval [S_t-U_t,S_t-1), pairwise gaps strictly <U_t-1. Credit CCA21.

Consider an entire future tail of virtual blocks O^r_n E^b_n with r_n,b_n>=1. At run starts t_n let W_n=U_(t_n)-1, a_n=(2/3)^r_n, so W_n=a_n[(2^b_n-1)+2^b_n W_(n+1)]. For the uniform high-growth regimes below, direct forward series for U over blocks has each unscaled odd-run correction <=1 and inter-block backwards multiplier <=q<1, hence U bounded; solve the slack recurrence by iterating and eliminating bounded terminal remainder. No assumption of arbitrary bounded tail outside those regimes.

Whenever W_n<=2^r_n, F_(t_n) singleton x_n=2^r_n m_n-1: all F members follow r_n physical odds, so residue -1 mod2^r_n and width<=spacing, strict upper endpoint. Set e_n=D(x_n)-1 in (0,W_n], S_n=2^r_n m_n+e_n. (Use this block slack e_n only in CE111–114; not the earlier prefix excess.) At virtual zero block start, actual z_n=3^r_n m_n-1 in min sheet. Also y_n=2^b_n x_(n+1) in same min sheet by even inverses. Let
 d_n=2^(b_n+r_(n+1))m_(n+1)-3^r_n m_n
     =(3/2)^r_n e_n-2^b_n e_(n+1).
Then y_n-z_n=d_n-(2^b_n-1), and
 -2^b_n W_(n+1)<d_n<(2^b_n-1)+2^b_n W_(n+1).
Physical full block from x_n to x_(n+1) iff d_n=2^b_n-1. For b_n>=2, x_(n+1)=0 mod3 by preceding double-zero guard, hence d_n=2^b_n mod3. For b_n=1, m_(n+1) nonzero mod3, hence d_n nonzero mod3. This integer block law and inverse legality extend the CCA22/23 singleton-digit setup to variable zero blocks. Main use below is not a fractional sieve.

## CE112. Full realization for isolated zeros separated by at least TWO ones

**Theorem:** If the eventual virtual minimum-amplitude word of any actual D consists of blocks O^r_n E with ALL r_n>=2, then from a suitable run start a SINGLE actual trajectory follows that entire virtual tail on the minimum sheets. Consequently NO actual D has eventually periodic virtual word with isolated zeros and at least two ones between them. In particular eventual (110)^infty is impossible. No extra hypothesis on component min, reference cycle, rank, or clock. All-ones virtual tail already impossible by parity. This strictly extends CCA22 (>=3 ones).

Proof. b=1, a_n<=4/9; W_n<= (4/9)/(1-8/9)=4 by the preceding contraction. Also W_n<=8/3 if r_n>=3, by W_n=a_n(1+2W_next). Every run-start sheet singleton. Use CE111 notation. At the zero phase the sheet has width <=1+2W_next<=9, so any pair has integer gap <9. Its unique EVEN member is y_n=2x_next=z_n+d_n-1 by the exact even part identity. If d odd then m_n odd, z_n even, so z_n=y_n, d=1. Excluding multiples3 and using strict digit interval (-8,9) leaves d in {-4,-2,1,2,4,8}, precisely CCA23's alphabet but now variable r.

Eliminate d=2. Since r_next>=2, 3^r_n m_n =-d mod8, so z_n=5 mod8 when d=2. The ordinary balanced rewrite 100 from z_n and 001 from z_n-1 gives equal endpoint and one odd in three ticks (credit IG104). Hence z_n-1 is another even actual same-phase/same-amplitude min member, whereas unique even is z_n+1. Contradiction.

### Exact companion transfer, the new ingredient

Call integer offset k a companion at zero n if z_n+k lies in its true min sheet. k=0 always; any k has |k|<9. If z_n+k is even it MUST have k=d_n-1. Any two companions differ by <9. Its first three ticks occur during the virtual word EOO (next run >=2), and reference y_n follows these bits exactly. Since source is min, its physical odd count over these 3 ticks is >=2, else its endpoint amplitude would be strictly less than minimum at that true phase. If exactly2, it returns to min at that phase. Write N for ordinary affine numerator (OOE:5, OEO:7, EOO:10). Then difference of its 3-tick endpoint from reference endpoint is
   k_3 = (9 k + N -1 -9 d_n)/8.
The remaining r_next-2 virtual O steps are ALL genuine odds for both min members, so final companion at next zero has offset k'=(3/2)^(r_next-2) k_3. If k_3 odd and r_next>2, already impossible (both sources must be odd at that intermediate phase). Any |k'|>=9 impossible by width. This is actual transport of earlier collision partners; it cannot be modeled by independently choosing each digit or resetting the entire sheet.

All required rows depend only on z_n=-d_n-1 mod8 and k mod8. Complete decisive table (g=#physical odds in first3):
| d | k | word | g | k_3 (if g=2) |
|---|---|---|---|---|
| -4 | 0 |110|2|5|
| -2 | 0 |101|2|3|
| 4 | 0 |110|2|-4|
| 1 | 3 |101|2|3|
| 1 | 5 |110|2|5|
| -2 | -4 |100|1| impossible |
| 8 | -4 |110|2|-13|
| -2 | -6 |110|2|-4|
| 4 | -6 |100|1| impossible |
| 8 | -6 |101|2|-15|

Rows follow exact T mod8 and affine formula, not statistical parity. In particular negative digit forces r_next=2 because its k_3 is odd.

### Eliminate all negative resets via a finite chain of obligations (infinite-tail argument)

(1) d=-4 produces +5 at next zero. During any subsequent d=1 block this offset propagates unchanged, forcing next run length2. If a first later d!=1 occurs, z odd (digit even), hence z+5 even and uniqueness forces d-1=5, d=6 forbidden. If no later d!=1, then actual trajectories from the two min sources at that zero remain distinct at every later zero (d=1 makes z=y and the reference physically follows to z_next), contradicting their true synchronous common future. Thus d=-4 NEVER occurs in this tail.

(2) An actual companion k=-4 is impossible anywhere. At its zero d=1 is impossible because z even and z-4 is distinct even. d=-2 gives g=1 (<2). d=8 gives k_3=-13 and no permitted final offset. d=-4 and2 already excluded. Thus d=4. This forces r_next=2 by slack: D(z)-1=d+2e_next=4+2e_next; D(z-4)-1=8+2e_next>8. Since it is in min sheet, this <=1+2W_next, requiring W_next>3.5, incompatible with r_next>=3 (W_next<=8/3). At that d=4, k=0 produces a new -4 at next zero. Inductively all subsequent d=4 and all subsequent r=2. But for r=2,d=4, e_next=(9/8)e_n-2<=e_n-1.5 since e_n<=4; impossible indefinitely with e>0.

(3) An actual companion k=-6 is also impossible. d=1 even uniqueness; d=4 gives g=1; d=8 gives k_3=-15; remaining d=-2 forces r_next=2 and the -6 row produces -4 at next zero, contradiction (2). Thus d=4 itself impossible: its k=0 row produces -4 if r_next=2, -6 if r_next=3, and magnitude>=9 if r_next>=4.

(4) d=-2 produces +3 at next zero. Through d=1 propagates unchanged; first later d!=1 must satisfy d-1=3 hence d=4, just excluded. If all later d=1, two actual distinct same-phase paths remain distinct forever, same contradiction as (1). Thus d=-2 impossible.

Only d in {1,8} remain. Now nonnegative deficit s_n=W_n-e_n obeys
 (3/2)^r_n s_n-2s_next=1-d_n<=0,
so s_n<=(8/9)s_next. Since 0<=s<=4, iterate to obtain s_n=0 identically and hence d_n=1 identically. Then z_n=y_n=2x_next, actual x_n follows full O^r_n E block to x_next and stays in min sheets, as desired. Alternatively equality D(x)=U gives exact virtual parity forever. QED.

For eventual periodic word in this family, physical realization impossible: period p with q odds has homogeneous multiplier 3^q/2^p>1 (each block gain>=9/8); ordinary affine return numerator N>0. A positive integer x following arbitrarily many repetitions forces 2^(kp) | (2^p-3^q)x-N by iterated affine formula, a fixed negative nonzero integer. Contradiction. No assumption on rational-base Z-number existence. For aperiodic tails the realization is NOT contradiction; actual D existence remains open.

This addresses the earlier CCA23 collision obligation: its required negative gap3/5 collisions do not survive the actual subsequent sheet constraints. Stronger than simply ruling out one finite reset word, because companions must have true common future and propagate across any number of variable blocks. Does not imply every D has this tail, nor any general upper on CCA20 arbitrary collision bank.

## CE113. Realization one grade above minimum: exactly two zeros and long odd runs

**Theorem:** If an actual D has virtual tail O^r_n EE with ALL r_n>=7, then there exists a genuine physical trajectory in that SAME D and same true phases, of amplitude exactly 3*S at those phases, whose actual parity follows the entire virtual tail. Consequently no eventually periodic virtual word of this family is possible.

Proof. b=2, a_n<=(2/3)^7=128/2187. Backward coefficient <=512/2187<1. Direct geometric bound on U and slack recurrence give
 W_n<=3*(128/2187)/(1-4*(128/2187))=384/1675<1/4.
Singleton run-start sheets as before. Digit law gives -1<d_n<4, so d integer in {0,1,2,3}. Double-zero guard x_next divisible3 implies d=1 mod3, hence d_n=1 identically. Then y_n=4x_next=z_n-2, i.e. z_n=4x_next+2. The actual path from x_n follows r_n O, then E (to 2x_next+1 odd), then O (to 3x_next+2). It exits minimum at the second virtual E.

Define w_n=3x_n+2. Since w_n+1=3(x_n+1) divisible2^r_n, it follows r_n O to 3z_n+2=4(3x_next+2), then two genuine E to w_next=3x_next+2. Thus w_n realizes full virtual block and both x_n,w_n meet at that same block clock, with odd counts r_n+1 and r_n respectively. In particular w_n lies in actual SAME full component and SAME true synchronous phase, and amplitude A(w_n)=3 A(x_n)=3S_n by exact cocycle. Intermediate states follow virtual bits, hence remain one grade above min. Concatenate all blocks. If eventual virtual word is periodic its homogeneous multiplier>1 (3^7/2^9>1 already), impossible for a positive physical trajectory by the same periodic congruence argument. Aperiodic high-run tail survives as a restricted physical language, not an exclusion of all D.

This identifies a new capability beyond CCA22's physical min-selector realization: virtual resets can be unavoidable but an ACTUAL higher-sheet trajectory can still realize the entire word. More general sufficient algebraic lift: singleton run starts, same integer j>=0 and 3^j d_n=2^b_n-1 at every block -> w_n=3^j(x_n+1)-1 satisfies literal O^r_n E^b_n to w_next. True component/phase of this general lift requires an actual common-future certificate (provided explicitly for b2,j1; do not assume it for other b,j). Even without label certificate, if expanding virtual tail and integer physical lift, eventual periodic excluded. For b=3 thin slack d≡2 mod3 in [0,7] permits d=2 or5, neither gives such a constant j; b>=4 also multiple digit choices. No automatic extension. For b2,r=6, slack bound exceeds1/4 and d=4 not automatically excluded; do not claim r>=7 sharp. This is a precise next arithmetic target, not a constant-tuning mandate.

## CE114. Restricted onset AND full-minimum count consumers

For actual D that admit the CE112 tail with a singleton run-start witness x<=X, there is a physical source x of that rank with parity word having at least two ones between all zeros. Prefix language count O(lambda^k), lambda>1 solves lambda^3=lambda^2+1: for k>=3 split first bit1 vs first0 followed by 11; short boundary finite. Parity-cylinder bijection length k=ceil(log2(X+1)) gives #independent components <=O(X^log2(lambda)), log2(lambda)=.5514630897... . For CE113 choose actual grade-one witness w=3x+2; prefix language 00-blocks separated by >=7 ones, start in an odd run or at first zero of pair. Count O(mu^k), mu>1 solves mu^9=mu^8+1 (first1 vs 00 followed seven1, short/truncated boundary finite). Hence actual restricted onset labels O(X^log2(mu)), log2(mu)=.2787576143... . Numeric roots for display only; count follows exact recurrences. Distinct actual components cannot share chosen witness.

Full minimum version under EXPLICIT additional guard: choose phase of global minimum amplitude S_* (attained by properness) of actual D, and its least member x_*; m_D<=x_*<=S_*<=A(m_D)<=C m_D uniformly. If its entire future virtual word FROM THAT PHASE is in the CE112/CE113 block regime (including first run length), use x_* or 3x_*+2. Thus number of actual D with full minimum <=X AND this guard has same respective count exponents .55146 or .27876. For CE112 if only forbid 00 and 010 from global min, first run cannot length1 followed zero (would drop S by3/4, contradict global min); no all-one tail. For CE113 require r_first>=7 explicitly. Arbitrary eventual onset can be arbitrarily far relative to m_D; no onset-to-min uniform relation or exhaustive coverage. These are real restricted full-minimum counts, not an unrestricted exponent improvement. Exponents below .84 also yield respective restricted reciprocal m^-s moments for s above exponent, not finite cardinality. No proof C or D finite. Positive-growth virtual regimes differ from actual cyclic negative homogeneous drift; do NOT infer that long cycle-matched finite blocks of CCA24 are excluded by infinite-tail realization theorem.

## Failed approaches, limits and next actual targets

Finite inverse-grade screens of digit histories at h<=12 found no new constraints in short fully fractional-feasible histories (consistent with CCA23). An exploratory counted-companion residue sieve initially used the WRONG parity condition at a phase where z is even, falsely suggesting an empty length8 language. Corrected: only an actual even companion z+k (not merely odd k) must equal the unique even y. Corrected h12 sieve with singleton/width guards and elementary run conditions has 11221 surviving 10-digit words, not empty. These finite explorations are NOT used as evidence for CE112. Final proof is the exact forward propagation of previously produced companions, plus mandatory common future and bounded slack; it applies at ALL future blocks and removes that finite-horizon wall. CE109 remains valid at its finite scope and does not model an entire true virtual tail. No all-depth replacement theorem for arbitrary CE109 triples; no blanket counted-collision rarity.

Strategic advance: for bounded virtual correction, track actual forced companion offsets (and permitted higher amplitude sheets) rather than independent rational-base digit cylinders. Next: extend to isolated zeros with some odd runs length1 (010 motifs), and mixed one/two-zero runs, retaining exact per-phase width and congruences. General periodic positive-drift virtual words may contain these or double-zero short-run regimes; new theorem not exhaustive. Seek general finite-offset propagation or actual grade-lift theorem with rigorous completeness, not arbitrarily long finite sieve. Main K02 still needs compulsory low future-phase supply or independent count upper on complement along realized actual cyclic clocks; CE112/113 are type-specific virtual constraints not a new mixed capacity. Preserve CE105 cap normalization, CE107 capacity and latest CSP-ISC selectors with exact distinct scope. Main barriers: prove coverage/selected incidence for remaining virtual words, bridge positive virtual-tail realization to actual finite shrinking cycle matching (boundary slack may be large; cannot silently use W<=4), actual low-rank long-clock supply. The higher-sheet lift criterion remains exploratory.

## Exact verification

Verifier [verify_ce111_114.js](verify_ce111_114.js), executed exact BigInt: 33,048 three-tick transitions across r,s=2..10, all six candidate digits, offsets -8..8; 12,960 grade-two return identities; 3,240 decisive row replays,324 balanced 100/001 rewrites. 1,641 rational periodic slack controls for isolated zeros and 1,641 for b2,r>=7; 100 constructed finite grade-one-lift recurrence families,596 blocks/13,684 literal ticks,596 integer companion identities. All assertions passed. Finite controls validate table/recurrences, not hypothetical D, actual all-depth sheets, or asymptotic count. Proof uses elementary packing; no reported L/P1 dependency. No formal/independent referee, full historical or worldwide novelty audit. Four grouped investigations: CE111 general block arithmetic (inherited foundations + new uniform scope); CE112 actual virtual realization/exclusion (main); CE113 higher-sheet realization/exclusion; CE114 restricted count consumers. No unrestricted K02, MX12, global count-exponent improvement. 
