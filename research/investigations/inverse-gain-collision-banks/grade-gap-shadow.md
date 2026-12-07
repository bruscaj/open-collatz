# IG127–131 — Grade-gap entropy, uniform physical shadowing and localization of actual virtual returns

**Research review draft, December 6, 2026.** Source revision `426216cb58526edc1f062a0ffd6217c8a5de622a`. Continuation of [IG121–126](grade-escape-and-return.md). Hypothetical actual ordinary positive divergent components at selected suffix records and marked abstract countermodels. No observed exceptional component, global component count, K02 theorem or independent formal certification.

## Dependencies and attribution

IG124 supplies the incoming affine CRT match and IG121 the elementary killed-bridge/record count. CE128 (with JV1/LC1 antecedents) supplies a sharper floor-conditioned reciprocal capacity; this is an inherited written input not independently rederived here; see the [now-included CE128–133 source note](../controlled-inverse-capacity/protected-record-bridges.md). CE132's bulk low-return result has a low-grade guard; IG128–129 controls the complement with actual normalized gaps. CCA38 strand lifetimes and CE130 marks are distinct from the selected physical trajectory's grade or outgoing merger duration. CSP-ZI (source revision `d6ff766a2acdbd826af3a79464a346b769c4d6ce`) gives two-sided zero-interface constraints. No assumption of realized cycle alignment. See [component-configuration draft #109](https://github.com/bruscaj/open-collatz/pull/109) and [connector-geometry draft #110](https://github.com/bruscaj/open-collatz/pull/110); CE128–133 is included in the integration candidate; CSP-ZI remains pending migration and both require independent review.

Historical literature leads (targeted statement/abstract screen, not independently repeated here):
* Bernstein–Lagarias, The 3x+1 conjugacy map, Canad. J. Math. 48 (1996), 1154–1169, https://doi.org/10.4153/CJM-1996-060-x — classical exact binary parity permutation. Use for CRT, no random orbit premise.
* Caravenna, A local limit theorem for random walks conditioned to stay positive, PTRF 133 (2005), https://arxiv.org/abs/math/0406182 — killed random-walk estimates; Caravenna–Chaumont, An invariance principle for random walk bridges conditioned to stay positive, EJP 18 (2013), https://arxiv.org/abs/1204.6148 — Brownian excursion scaling for test bridges. Motivates uniform bulk floor estimate; no Brownian approximation for actual D and no imported limit theorem needed for proof.
* LaDue, Clusters of integers with equal total stopping times in the 3x+1 problem, Fibonacci Quarterly 56 (2018), https://arxiv.org/abs/1709.02979 — genuine same-clock coalescence distinct from mere equal stopping time; IG127 uses grade-differing real same-phase partners and exact cancellation at equal-clock merger, not an arbitrary pair.
* Applegate–Lagarias, Density Bounds for the 3x+1 Problem I, tree-search method — inverse residue structure background, no external density or reported strict-power compression premise used. Previous AL certificate not needed here.

## 1. Framework and prior inputs

Shortcut T(x)=x/2 even, (3x+1)/2 odd. True synchronous phase t on an actual D, min amplitude S_t, F_t={actual x:A(x)=S_t}. A(Tx)=3^b A(x)/2, x<=A(x)<=C0 x. A(z)/S_t=3^g at any true phase, g>=0 integer. Virtual bit nu gives S_next=3^nu S/2. Same true phase implies an equal-clock common future. For chosen x in F_0 at actual suffix record, M<=S0<=C_* M, every S_t>=S0 for t>=0. One selected record per distinct D. Put L=ceil(log2(C_*M)), theta=log_3 2, eta=H2(theta), r=theta/(1-theta)>1, kappa=ln r, A_L=2^(eta L)/(L+1)^1.5. Physical and virtual cumulative odd counts P_t,Q_t; s_t=Q_t-theta t>=0, X_t=P_t-theta t=s_t+g_t>=0. Then S_t=S0*3^s_t, A(T^t x)=S0*3^X_t. These are actual phase amplitudes, not reduced/folded cycle selectors.

Use IG121 killed endpoint count under iid Bernoulli(theta) TEST bits only: probability of staying nonnegative for n from a>=0 and ending at attainable b>=0 is <=C(a+1)(b+1)/(n+1)^1.5. Survival <=C min(1,(a+1)/sqrt(n+1)), also for reversed increments; elementary stopped martingale/three-block argument in IG121. Each test word ending at X_n has weight 2^(-eta n)r^X_n. Protected actual record labels N<=C A_L; terminal X_L>=D has count <=C A_L(D+1)r^-D. Exact integer parity coding, not an assumption actual trajectories are independent.

CE128 actual floor-sensitive capacity: for one true phase half-line per independent D, all S>=M, sum over all such distinct (D,t) of 1/S_t <= C M^(eta-1)/(log(2M))^1.5. Review: low-odd groups at a common binary rank clock map injectively to lower true-phase labels; high-odd groups use protected physical prefix ballot count with slack log(H/M), then dyadic recursion and geometric reciprocal sum. No physical min-sheet invariance or L/P1 stronger reported premise. Hence R_t=sum_(j>=t)1/S_j, V0=S0 R0>=1 satisfy sum_selected V0<=C A_L. Virtual correction U_t=(1+S_t R_t)/4<= (1+3^s_t V0)/4. Actual corrections e(y)=A(y)-y>0 with e(y)<=U_t for y in F_t and e(z)/3^g<=U_t for grade g (IG122 gives sharper fixed-phase envelope but not needed). Thus |z/3^g-y|<=U_t.

## IG127. Adaptive normalized gap capacity and actual merger/drop receiver

At any 1<=t<=L, q=Q_t, s=q-theta t, g=g_t>=1, z=T^t x, choose ANY actual y in F_t. Let j=z-3^g y integer. Incoming physical word w length t has p=q+g odds and exact affine numerator C_w:
  2^t z=3^(q+g)x+C_w.
Hence j=2^(-t) C_w mod 3^g, and 2^t y=(C_w-2^t j)/3^g mod3^q. Quotient integer. y<=S_t<=3^q 2^(L-t). A remaining length L-t physical parity word of y fixes y mod2^(L-t). These coprime moduli have product exactly the cap, hence at most one positive y, including q=0 or t=L (modulus 1). Different labels cannot have the same y. Fixed w and bound |j|/3^g<=K, K>=1, allow <=2K+1<=3K offsets, not a ternary random-word assumption. Count possible w with floor0 and endpoint s+g, and y suffix with floor -s (actual future S>=S0), using IG121:
 N(t,q,g;K) <= C K 2^(eta L)(s+g+1)(s+1) r^-g / [(t+1)^1.5 (L-t+1)^1.5].       (127.1)
This is IG124 with **actual gap bound** instead of U guard. Selection may be existential over y; enumerate all possibilities, still count each independent label once. No min y trajectory required to remain min. All times have s in a shifted unit lattice; use sums over t,q,g, not independent witness counts.

For D>=0 choose K(s,g)= e^(-D) r^g /[(s+2)^4(g+2)^3]. If K<1, the inequality below is automatic. For K>=1, event 1+|j|/3^g<=K implies bound of (127.1). Use (s+g+1)(s+1)<=(s+1)^2(g+1), sum shifted s,g with summable inverse squares, and convolution sum_t (t+1)^-1.5(L-t+1)^-1.5<=C(L+1)^-1.5. Consequently outside C A_L e^-D selected labels, **simultaneously every t and every y in F_t of grade gap g>=1** satisfies
  1+|z/3^g-y| > e^(-D) r^g /[(s+2)^4(g+2)^3]                  (127.2)
(the non-strict inequality may be used at K=1; define exceptional event using <= as above). Direct grade exponential versus polynomial in s,g. No fixed rank, min-sheet width, local correction, or merger-clock guard.

Actual same-clock coalescence receiver: suppose T^k y=T^k z, k>=1. Their local odd counts p_y,p_z satisfy p_y=p_z+g by amplitude equality. If a_i,b_i are physical bits and p_y(i),p_z(i) prefix counts, exact affine difference (future correction cancels) gives
 j/3^g = sum_(i<k) a_i 2^i/3^(p_y(i)+1) - sum_(i<k) b_i 2^i/3^(g+p_z(i)+1).
Both nonnegative sums <=(S_t/3) sum_(i<k)1/S_(t+i) by amplitude grade and future phase floor; absolute difference <=same bound, not twice. Thus
 |j|/3^g <= B_t(k)/3,    B_t(k)= S_t sum_(i<k)1/S_(t+i).          (127.3)
For labels satisfying (127.2), ANY such merger requires B_t(k)>3(K(s,g)-1). In particular if all phases through k have S>=S_t/R, then kR>3(K-1) (R>=1). Conversely fast merger entails a real drop or sufficient reciprocal occupation before merger. This is local to the physical grade-differing pair with exact incoming record history, not a count of arbitrary grade-zero outgoing pairs or a claim high grade necessarily reaches sqrt L. For s polylog and g growing faster than log(s+g), gain can be exponential in g. For g merely O(log L) and s~sqrt L polynomial costs may swallow the lower bound. No forced outgoing upper.

## IG128. Uniform pathwise physical/virtual comparison, with critical slope endpoint

Fix c>c_*:=ln3/kappa=2.04885649... . Let d>=1 with d<=L/2. Count labels with some t in [d,L-d] at which g_t>=c s_t+D (D>=1); whole interval 1..L similarly with d=1 and terminal included. Split V0<=K or >K, K>=1. Large V0 count <=C A_L/K by CE128. On V0<=K the actual normalized gap is <=U_t<=C K3^s. Insert into (127.1), sum g>=c s+D:
 sum_g (s+g+1)r^-g <= C(s+D+1)r^(-c s-D).
Then sum s>=0 on its shifted unit lattice; because kappa*c>ln3, sum (s+1)(s+D+1)exp[-(kappa*c-ln3)s] <=C_c(D+1). Sum t: whole interval cost C/(L+1)^1.5; central [d,L-d] cost <=C/[(L+1)^1.5 sqrt(d+1)]. Thus for whole interval
 N/A_L <= C_c [K(D+1)r^-D + K^-1].
For the central interval first term gains 1/sqrt(d+1). Choose K balancing the two terms (or 1 when below1, enlarge absolute constant):
 N{exists t in [d,L-d]:g_t>=c s_t+D}
 <= C_c A_L (d+1)^-1/4 sqrt(D+1) r^(-D/2),                  (128.1)
with the factor (d+1)^-1/4 omitted for whole clock 0..L. Exact endpoint c=c_* also holds if threshold is c_* s_t+(4/kappa)ln(s_t+2)+D; then polynomial s^2 is summable against (s+2)^-4. This endpoint is a directly proved inequality, not limit c decreasing with uncontrolled constants. It is not the assertion g<=c_*s+D without logarithm. At any fixed c>c_*, excess above c s has exponential tail relative to A_L; integrated exponential moments for exponent a<kappa/2 follow by tail integration and N<=C A_L. For central times even fixed D rare excess O(A_L d^-1/4). The optimizer is a marginal-budget allocation, not claimed sharp actual rate.

Meaning: uniformly across the first rank clock of good actual records,
 X_t=s_t+g_t <=(1+c)s_t+D.
Thus low virtual phases cannot be hidden at enormous physical grade. If S_t<=R S0, the SAME original physical trajectory has A(T^t x)<=3^D R^(1+c) S0 at that clock. This is a real phase-aligned rank transfer, not equality of physical and virtual bits or membership of T^t x in F_t. At high physical surplus, s_t>=(X_t-D)/(1+c); best slope limit from this proof is kappa/(kappa+ln3)=.32799182... with logarithmic surcharge. This is stronger than IG125 first-peak alternative, and handles all clocks without bounded U. Dependence on accepted baseline matters: absolute exceptions relative to A_L do not imply actual majority if labels are sparser.

## IG129. Bulk virtual low-return count WITHOUT low-grade guard

First establish the physical killed-bridge estimate for W>=0, 1<=d<=floor(L/2):
 count protected record words with exists t in [d,L-d], X_t<=W
 <= C A_L min(1,(W+1)/sqrt(d+1)).                          (129.1)
Proof for early half: under test measure take first hit <=W after d and by floor(L/2), with survival. Probability of this stopped prefix <=C/sqrt(d+1), since survival through d necessary. At stopping height y<=W, remaining length>=L/2, killed endpoint bound to x>=0 <=C(W+1)(x+1)/(L+1)^1.5. Strong Markov at first hit, sum x over unit-spaced attainable endpoints with inverse tilt r^-x. For late half reverse the test sequence from fixed endpoint x, with increments theta-B. Survival through d costs <=C(x+1)/sqrt(d+1), first hit y<=W by L/2, remaining reverse completion to 0 costs <=C(W+1)/(L+1)^1.5. Reversed word has same product probability; impose terminal0 and sum inverse tilt across x. Union both halves, trivial N<=C A_L. No independence between actual virtual and physical, and no union cost over individual times. This removes grade from CE132's bounded-grade bulk-return guard via (128.1).

For B>=0, c>c_*, use (128.1) and W=(1+c)B+D. Then
 N{exists t in [d,L-d]:s_t<=B}
 <= C_c A_L min(1, (B+D+1)/sqrt(d+1) + (d+1)^-1/4 sqrt(D+1) r^(-D/2)).
Choose D=C0 ln(d+2) with fixed C0 large, yielding
 N <= C A_L min(1,(B+1+ln(d+2))/sqrt(d+1)).                (129.2)
Also use whole-clock comparison without d factor if desired. This is a genuine actual virtual low-phase exception count, not merely a count of low-grade returns or an abstract word count. For B=O(1) and d a fixed fraction of L, count O(A_L ln L/sqrt L). For B=O(ln L), same order. Applies uniformly to comparable full minima and selected old D suffix records; no reduced cyclic residues or arbitrary nonrecord starts. CE132's low-grade result credited; the new gain is eliminating the unrestricted grade complement at the cost shown. Not an upper on high-excursion labels.

## IG130. Entire bulk virtual excursion, and localization of low-rank physical witnesses

For 0<eps<=1/2 let zeta=1+ln(1/eps). Choose D=C zeta so whole-clock (128.1) error <=eps A_L/4. If sqrt(d+1)>=C' zeta/eps with sufficiently large fixed constant, set B=b eps sqrt(d+1) (b small fixed). By (129.1) and comparison, outside eps A_L/2 labels ALL t in [d,L-d] satisfy s_t>B. Terminal X_L<=C zeta outside eps A_L/4 by IG121. Uniform upper cap for whole physical path follows from test bridge first hitting height u (u>=4): in first half first reach u/2 before negative with probability <=C/u via stopped centered martingale; then need maximal centered fluctuation >=u/2-1 within L/2, cost exp(-c u^2/L) via exponential martingale for bounded increments. At first hit u, remaining killed endpoint bound C(u+1)(x+1)/L^1.5 cancels 1/u, sum inverse tilt. Reverse second half from fixed endpoint x<=u/4 with initial hitting probability <=C(x+1)/u and completion to0 cost C(u+1)/L^1.5; endpoints x>u/4 contribute inverse-tilt exponential tail <=C exp(-c u^2/L) for u<=L (otherwise event empty). Hence total max X>=u count <=C A_L exp(-c u^2/L). Choose u=C sqrt(L zeta), allocate final eps/4; adjust all constants so total <=eps A_L.

For good selected actual records:
  every t in [d,L-d]: S0 exp(c eps sqrt(d+1)) <= S_t <= A(T^t x) <= S0 exp(C sqrt(L zeta));
  S0<=S_L<=A(T^L x)<=S0 exp(C zeta).
Fixed eps and d=floor(delta L), 0<delta<1/2: entire interior has exp(c_(eps,delta) sqrt L) virtual excursion and true return at L; stronger spatial/time assertion than existence of a single IG126 peak. For eps=L^-a, a<1/2 and d proportional L, lower scale L^(1/2-a); arbitrary log-power tiny error does NOT preserve sqrt L bulk lower (contrast IG126 single peak). Example d=floor(L^1/2), eps=L^-1/8 gives lower L^1/8 and central fraction ->1. All statements absolute relative to A_L; no Brownian actual-law convergence or actual population majority if smaller.

At low virtual cap S_t<=R S0, R>=1, apply (129.2) or variable D comparison. For fixed eps and R=L^b, d=C_(eps,b)(1+ln L)^2 suffices to confine ALL low virtual phases of first L to endpoint wings [0,d) and (L-d,L], outside eps A_L labels. At each low virtual phase, including actual C/R marks supplied by ME1/CE130 if present, the selected physical record x is at amplitude <=3^D R^(1+c) S0. Both wings can have actual low phases: start and terminal (use terminal cap or choose R large enough). This is a two-cluster localization and phase-to-physical rank transfer; it does not assert x itself supplies the minimum-sheet marked pair or grade0, nor that it merges with that min partner in a short clock. At common cycle P~L, low-cap supply may concentrate near endpoints; never infer dense reduced residue coverage. Receiver: connect actual incoming/late marks using same record history, or price the inaccessible bulk at high rank.

## IG131. Limit-space obstruction, sharp for marginal arguments only (exploration)

Two precise countermodels to overclaiming.
(a) From only N_low(K,D)/A_L<=C K r^-D and N_high/A_L<=C/K, the optimized half exponential in D cannot be improved by further K tuning. Abstract weight w=r^-D/2 on V0=r^(D/2) saturates first-moment budget w V0=1 and satisfies all conditional count inequalities (zero below V0, otherwise w<=K r^-D). Not an actual Collatz family; stronger joint offset/reciprocal count may beat it.
(b) Marginal bulk physical-floor and exponential shadow-error bounds do not yield log-free virtual low-floor count. Let N=2^m, X uniform on {0,...,N-1}, E=X when X<=floor(m/2) else0. Then P(X<=W)<=(floor W+1)/N, P(E>=j)<=(floor(m/2)-j+1)/N<=2^-j for integer j>=1 (zero past m/2), but P(X<=E)=(floor(m/2)+1)/N. Set relaxed virtual s=(X-E)/(1+c)>=0. P(s=0) is Theta(log N/N), not O(1/N). This proves only a two-marginal architecture ceiling, not sharpness of (129.2) for actual components. Need joint rare-label coupling or actual coalescence/return arithmetic to remove the log, and still more to bound the high-excursion population. A finite test bridge shape is not a divergent component. No claim c_* intrinsically optimal; it arises from factor 3^s V0, and exploiting local tail cancellation could reduce this in actual labels.

## Ledger and acceptance / next

IG127 actual normalized gap and outgoing merger resource: W/F, DY11/CP03 restricted advance, true grade-different pair; high-grade existence/upper on general grade-zero outgoing collision bank OPEN.
IG128 actual whole-clock uniform comparison and explicit critical slope endpoint: W, DY08/DY11/CP03; new receiver for near-min physical rank and phase bounds. No unrestricted SP03/04 gain.
IG129 actual low virtual bulk-return count without grade guard: W, DY10/11/CP03; complements CE132. High-excursion labels unresolved.
IG130 direct bulk excursion and localized low-rank phase/physical wings: W, DY10/11 receiver for SC10/MX12/CP04 only with exact future-floor and clock selectors, no cyclic match asserted.
IG131 two scoped NEG architecture countermodels. Five investigations; three grouped positive theorem packages (IG127, IG128, IG129–130), one negative package; 4 scoped positive investigations/1 negative, not independent new global theorems. IG113–116 archive gap remains unresolved. All actual statements use established internal amplitude/ballot/CE128 inputs, no external contested premises; proofs need cold audit and formal review.

Exact finite verification source verify_ig127_131.js blob 3ae10120169c6e2884ecfd84302b56a5fe18f4f4; receipt ig127_131_verify.txt blob ba6bbf1cb38b88aa7166a516c176823fd6789060. Executed BigInt checker PASS: 8192 incoming affine prefixes, 78751 matched CRT reconstructions, 1200 offset progressions, 4994 real finite equal-clock grade-different pairs and same number of finite terminal amplitude reciprocal inequalities; 112 rational 5/8 proxy two-half weighted partitions; 223 marginal-model inequalities. Finite common-target trees and rational proxy are explicitly not hypothetical actual D nor proof of the asymptotic estimates. No full root suite, Lean, independent referee or comprehensive priority audit.

Next priority 1 (~40%): actual high-excursion/return-bearing label upper. Exploit two low-rank wings separated by L and same selected physical trajectory, with exact incoming min-strand C/R witnesses, true phase, and (127.3) local budget. Need mixed-adic joint incidence across wings beyond rank, not independent parity words or another finite short screen.
Priority 2 (~30%): use actual local gap cancellation with many distinct grade histories or merge-before-return to improve shared offset allowance; find conditional upper on actual high-grade escape at the early/late wing, or prove compulsory high-information interface on residual family. Do not presume high virtual U implies physical multiplicity, high grades occur at near-critical scale, or C/R marks have short arbitrary outgoing mergers.
Priority 3 (~20%): CP04/MX12/SC10 receiver at actual cycle clock P, compare high-rank inaccessible bulk and low-cap endpoint wings with protected same-clock cycle diagonal; target actual reduced residue coverage or a complementary mixed label upper. Preserve actual core/full minimum and true/eligible/folded distinctions. Prior near-min GP04/LC02 gap question remains open; no claim new forbidden minimum gap.
Priority 4 (~10%): nonlocal joint shadow-error/physical floor control, conditional killed-bridge estimates weighted by actual correction, or beyond-grade-offset architecture. Countermodels identify missing joint information, not global strategic exhaustion.

Stop A execution/independent proof audit, B actual high-excursion/return collision incidence and compulsory mixed coverage, scoped C marginal-only slope/Markov optimization and log-free inference. 
