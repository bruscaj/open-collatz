# CE100–105 — Suffix-aware inverse capacity, phase clocks and descent-compression resonance

**Research draft.** Continuation of [CE96–99](one-block.md). Separate the elementary transfers, the conditional logarithmic compression input (L), and the stronger reported strict-power input (L_gamma). Earlier internal result IDs identify related work, not public claim-registry entries.

T shortcut, rho=log2 3, lambda=rho-1, theta=1/rho, eta=H2(theta). Synchronous phase means T^j(x)=T^j(y) for some COMMON j, without odd count condition. Phase shift is bijective, cyclic components have primitive-period phase cycle, divergent components a Z-orbit. Counted images additionally retain number of odd ticks. B is any actual forward-invariant physical backbone with T injective on B (e.g. cycles and one simple infinite forward ray per D).

External compression inputs are SEPARATE. L: Weaver, paper28/v1, also Theorem1 retained in current v3, https://rstation.ai/problems/collatz/papers/28, uniform counted images G_(k^2)(W)<=C W^eta/(1+log W)^1.5, k=ceil(log2 W). Prior CE87 screened proof; not independent referee certification. L_gamma: same manuscript Theorem A/P1 reports fixed gamma>0 with G_(k^2)(W)<=C W^(eta-gamma); threshold ineffective. IG42–48 has a written reconstruction; not re-audited here. Do not assume a numerical gamma, or promote to published theorem. v3 accessible via canonical URL (Oct26 2026); direct /v3 fetch failed. Ordinary prior elementary square-root-log compression also usable where stated. Classical Garcia–Tal 1999 DOI10.4064/aa-90-3-245-250, Terras/Everett parity coding, Monks et al Discrete Math313(2013)468–489, Hercher JIS26 (2023) Article23.3.5 and corrigendum, Simons–de Weger Acta Arith117 (2005) 51–70 credited. WW exponent 4.117 only inherited in CE98 quantitative rotation. No new external density input. Related IG83 mixed divisor sieve is credited for the entropy transfer in CE104.

## CE100. Counted collisions with a fixed suffix (exact arithmetic)
Fix a binary word w of length l, odd count s, numerator C, affine W(y)=(3^s y+C)/2^l on its legal domain. Define Y_w={odd y: w legal, W(y) in B}. Consider all odd sources x with maximal odd run a>=1, ensuing maximal even run b>=1, reaching odd y in Y_w. Then x+1=2^a(2^b y+1)/3^a, and v2(x+1)=a. Source entry to B uses a+b+l ticks, a+s odds.

Two different sources in this bank having a common counted image after both entries must have different entry clocks (equal clocks imply equal total prefix counts a, equal b, same B target by injectivity, then fixed affine word injectivity). Order by entry clocks, counts (a,b) then (a+d,b+e). Cancel common injective B tail: z1=W(y1) reaches z2=W(y2) in d+e ticks with d odds, so d,e>=0, d+e>0. Unlike CE96 d=0 is possible with suffix w. Write 2^(d+e)z2=3^d z1+N with 0<=N<=2^e(3^d-2^d) (N=0 if d=0).

Pull back through W:
  2^(d+e)y2=3^d y1+N',
  N'=((3^d-2^(d+e))C+2^l N)/3^s.
N' is integer by first identity, need not be nonnegative. Since 0<=C/3^s<=2^l and |3^d-2^(d+e)|<=2^e 3^d, we have |N'|<=2^(l+1)2^e3^d. Exact subtraction yields
  3^(a+d)(x2-x1)=2^a(2^b N'+2^d-3^d).
The bracket is a nonzero integer divisible by 3^(a+d) and of magnitude <2^(l+2+b+e)3^d. Hence
  b_later > rho a_earlier - l - 2.
In short-even sector b<a, for a>=4(l+2), a_later > ((rho+1)/2) a. Small a<4(l+2) contributes at most O((l+2)^2) fibre members because each pair (a,b) is unique in fibre. Large a ordered strictly; if two of them lie in interval of W integers, their difference is a nonzero multiple of 2^a_earlier. Therefore each short-even fibre has
  O((l+2)^2+1+loglog(3+W))
members in ANY translated interval of width W, uniform in actual entry depths, ranks and B. This is a genuine extension of CE96; no singleton claim. The previous 1991675/1991679 short-even pair admits common one-bit suffix O; verify both reach same counted state at tick20, with z1/z2 on a common finite ordinary forward trace. Finite trace test does not claim both belong to distinct actual components.

## CE101. Critical bank with one long run and additional growing overhead

Assume L. Put F(W)=W^eta/(1+log(2+W))^1.5. By physical injectivity #B intersect I<=C F(W). For fixed w, #Y_w intersect I<=C 2^(l+2) F(W): affine W injective, image interval length at most 2^l W+2, logarithmic denominator monotone. Bound for arbitrary parity starts of w also holds.

Short-even bank A_w: at common clock long enough for all entries and ceil(log2 W)^2, counted-image cardinality <=C F(W), CE100 gives bound C F(W)[(l+2)^2+1+loglog(3+W)].

Long-even bank (b>=a): same CE97 argument with Y_w replacing B. Set k=ceil(log2 W) (small W trivial). At most one x has a>=k (x=-1 mod2^k). For each a<k, at most one source has b>=k+ceil(lambda a)+1, since first even vertex e=(3/2)^a(x+1)-1 is in interval of width <2^(k+lambda a), and is divisible by that power of two. For remaining O(k^2) pairs, y=2^-b e lies in an interval of width <=2+W2^(-d), d=b-lambda a>=(1-lambda)a. Sum F at these widths times C2^(l+2). For d<=k/2 logarithmic denominator comparable to (1+log W)^1.5 and sum 2^(-eta d) over all a>=1,b>=a finite. For d>k/2 contribution O(k^2(1+W^(eta/2))) absorbed in F(W). Thus long-even bound O(2^(l+2)F(W)), uniform l. Combining, #A_w intersect I <= C 2^(l+2)(1+loglog(3+W))F(W), using (l+2)^2<=C2^l. Add arbitrary leading dyadic closure of A_w and Y_w (arbitrary parity for no-odd-block case): for j<k divide interval by2^j, geometric sum for j<=k/2, small-width polynomial-log remainder for j>k/2, all j>=k contained in multiples of2^k, at most one in I.

Fix additional prefix v of length i: source set T^i(x) in this leading-dyadic bank with fixed legal v. Affine injection and interval width <=2^i W+2 transport estimate, costing <=C2^(i+l+2)(i+1) times base F(W)(1+loglog(3+W)). Sum all v,w with i+l<=K: <=(K+1)2^(K+1) words pairs; conservative total:
  #S_(1,K)(B) intersect I <= C 2^(5K) W^eta(1+loglog(3+W))/(1+log(2+W))^1.5.
Here S_(1,K) consists of actual paths v E^j O^a E^b w into B, with j arbitrary, complete odd/even block (a,b>=1, following target odd), i+l<=K. Degenerate no-odd-block case v E^j w included. Does NOT claim all paths with a single long run if other unbounded even blocks before v/inside w. At K=0 contains CE97 bank by completing partial final run on forward-invariant B.

Important endpoint: select sources x whose chosen extra clock K(x)<= (1/20)log2(2+log2(x+2)). Dyadic shells W~x give overhead 2^(5K)<=C (1+log x)^.25, so count <=C W^eta(1+loglog W)/(1+log W)^1.25. Hence uniform critical eta-moment and tail O((1+loglog M)/(1+log M)^.25) for the entire growing-extra-work bank. In particular any fixed K allows critical summability. This is a positive extension beyond CE97 with same L input; not unrestricted inverse saturation. Constants uniform B, K, interval location except explicit 2^(5K). No stronger power preprint needed.

## CE102. General finite-language saturation and reported strict-power consumer

Different architecture, no B forward invariance needed. Let R be ANY set with at most one representative per actual synchronous phase. Let S_r(R) contain all integer sources admitting a genuine finite path to R whose word has at most r odd blocks (any leading/trailing evens). At width W, k=ceil(log2 W), let L_r(k)=sum_(j<=2r) binom(k+1,j) (indices above k+1 clipped). Binary words of length k with at most r odd runs have exactly sum_(s<=r) binom(k+1,2s) possibilities: append zero boundary on both ends and choose transition positions. Same bound for shorter words by padding zeros.

Split sources admitting witness of length<=k vs all remaining. For fixed short word length h and parity word, at most one source per counted image at k^2: same image implies same synchronous phase, hence targets at time h share phase, so equal by R choice, then affine word injective. Thus
  #S_r(R) intersect I <= [(k+1) G_(k^2)(W)+1] L_r(k).
Long witnesses: at most one source in W<=2^k per legal k-bit prefix, no assumption of entry-clock cap. This elementary transfer is independent of L or L_gamma. Under L fixed r gives O_r(W^eta (1+log W)^(2r-1/2)), enough for every moment above eta but not eta itself for r>=1. CE101 remains sharper for its scope.

Under reported L_gamma (retain conditional status), choose fixed c>0 sufficiently small that H2(2c)<gamma/4, with margin for rounding. For r<=c k, binomial entropy and polynomial factor imply #<=C W^(eta-gamma/2) for large W. All sources with r(x)<=c' log2(x+2) on dyadic rank shells have uniform eta-moment tail O(M^(-gamma/2)) if c'<c. Thus a growing LINEAR-in-log-rank number of odd blocks can be included, if the reported strict power compression is validated. No numerical value c claimed. This broader language-capacity theorem also applies to selecting low representatives of future phases without requiring them to form a literal backbone. It does not itself produce such representatives. No independent new compression exponent.

## CE103. Phase-resolved CE98 and height-clock obstruction

For CE98 target odd unit y<=Y and X/Y large, choose a<=A~loglog(X/Y), even length b~D/4 (D=floor(log2(X/Y))) satisfying 2^b y=-1 mod3^a. Odd x=2^a(2^b y+1)/3^a-1, leading power2^j puts n=2^j x in [X,2X). Let h=j+a+b. Exact identity
  n/y=2^(h-rho a)(1-epsilon_a),
  epsilon_a=(1-(2/3)^a)/(2^(b-lambda a)y),
0<=epsilon_a=O(2^(-D/4)). Thus
  h_a=ceil(log2(X/y)+rho a-log2(1-epsilon_a)).
For sufficiently large D, differences before rounding between consecutive a lie strictly between1 and2 (rho between1 and2), hence h_a distinct and h_(a+1)-h_a in{1,2}. Their span <=rho A+2. The CE98 subset in relative window eps supplies distinct true phases t_y-h_a in a D; modulo actual cyclic period P they remain distinct if rho A+2<P. If target t_y>=t0+ceil(log2(X/y)+rho A)+2, all supplied phases are FUTURE phases >=t0, with rank <=(1+eps)X and count >=c eps A. For several targets of one D, only add phase counts if their actual/reduced time intervals are disjoint (or explicitly bounded overlap). Across distinct full components automatically independent. These are a restricted phase-resolved lower, not new unrestricted recurrence rate. At t_y=t0 all nonzero-clock inverse witnesses go to the PAST; reducing negative phases modulo P does not magically make them accessible in future at low rank.

General exact clock ceiling. Start n<=H. Any maximal or partial run of a odd shortcut steps from u has a<=log2(u+1) and endpoint z+1=(3/2)^a(u+1)<=(u+1)^rho. Even steps cannot increase shifted height. For a physical word with r odd blocks,
  total odds g<=log2(H+1) sum_(j=0)^(r-1) rho^j.
Ordinary log2 correction C=sum_odd log2(1+1/(3x)) is <=r: within an odd run product ratio (z/u)/(3/2)^a<=1+1/u<=2. Exact physical clock h=rho g+log2(n/y)+C, y>=1, therefore
  h<=rho log2(H+1) sum_(j<r)rho^j+log2 H+r <= C0 rho^r log2(H+1).
For CE101 word one long block plus literal extra K, tighter g<=log2(H+1)+2K, C<=K+1, so h<=3log2(H+1)+5K+1. Arbitrary leading even steps already included. No peak or target-size assumption.

Consequently Q arbitrary target vertices/phase anchors can supply at most min(P,Q(1+floor(L))) different phase residues via certificates starting at n<=H and length bound L=C0 rho^r log2(H+1). Counts apply per D separately, even if target phases arbitrarily late. With H polynomial in P, bounded r or K=O(loglog P) in one-long-block model and Q=o(P/log P) cannot supply positive fraction P. For r-run model alpha P accessibility requires
  r>=log_rho(alpha P/(C0 Q log2(H+1)))-O(1)
whenever RHS positive. This does NOT restrict true phase accessibility from arbitrary late anchors or unrestricted many-run certificates. Conditional CE102 capacity permits r linear in log H, but no coverage theorem reaches the necessary clock. This is an actual proof-architecture restriction, not a component count.

## CE104. Deep ternary compression is resonant and cannot propagate cheaply

For odd local-run source u, set u+1=R2^a3^w (gcd(R,6)=1), t=a+w, a>=1 maximal odd shortcut run. Its next odd landing v after b>=1 even ticks satisfies
  2^b v=3^t R-1,
  2^b(v+1)=3^t R+(2^b-1).
Put w'=v3(v+1), L_b=v3(2^b-1)=0 if b odd, 1+v3(b) if b even (elementary LTE). If t != L_b, w'=min(t,L_b). If t=L_b, w'>=t with cancellation; w'>L_b forces t=L_b and R=-(2^b-1)/3^t modulo 3^(w'-t). This exact resonance relation complements IG72/81 run-class collapse; no prime-support assumption.

If w,w'>=h>=1, both terms must have ternary valuation>=h (t=a+w>h), hence b even and divisible by3^(h-1), so b>=2*3^(h-1). Thus
  u+1 >= 2^(b/rho) >= 2^((2/rho)3^(h-1)),
using 2^b<=peak+1<=(u+1)^rho. On any actual physical clock P, consecutive completed high-compression landings of threshold h>1+log_3(P/2) are impossible (each interposed even run <=P). For any disjoint complete run list sum 3^min(w,w') over edges with min>=1 <=(3/2)sum b. No assumption of periodicity, valid on realized cyclic clock or divergent marker at same clock; does not bound nonconsecutive charges.

Source-localized consequence: u<=M^B (B fixed) forces b<=rho log2(u+1)=O_B(log M), so L_b=O_B(loglog M). If w'>=sigma log_3 M for fixed sigma>0 at large M, then t=a+w=L_b=O(loglog M). Deep compression is preceded by a short odd run and a previously low compression exponent, and v+1<=M^B(log M)^C. Thus it cannot propagate through adjacent polynomial-rank landings. For u in [M,2M), fixed a,b determine unique cofactor c=(u+1)/2^a modulo 3^(h-a) whenever h=ceil(sigma log_3 M)>a and w'>=h: 3^a c=1-2^b mod3^h. The source modulus is 2^a3^(h-a); a<=O(loglog M), b<=O(log M). Union yields O((1+M^(1-sigma))(log M)^C) actual precursor candidates. For 0<sigma<1 and protected forward floor M from u, restart after a odds at z=3^a c-1<=M(log M)^C. Cofactor candidates form an interval progression; z progression step3^h odd. At k=ceil(log2(1+#cofactors)), parity words injective in this progression. From future floor and finite correction <=k/(3M), need g>=theta k-O(loglog M); tilted binomial upper <=2^(eta k)(log M)^C. Thus protected precursor count <=M^(eta(1-sigma))(log M)^C. This is IG83-style CRT/entropy applied to the PRECEDING source, no claim independent new power-count record. Even though landing can be strongly compressed, precursor need not be. Counts imply restricted bounds on independent labels choosing one such precursor. No universal production or coverage of this rare event. Explicit constructed actual finite transitions with b=2,a=1 allow arbitrarily large w', so resonance cannot be excluded outright. Constructed pairs with adjacent w,w'>=h and b=2*3^(h-1) show required long clock is attainable by ordinary finite arithmetic, not by observed exceptional rays.

## CE105. Correction to the current phase-accessibility calibration

A parallel exploratory phase-accessibility proposal uses cap H_P=(P sqrt(log(2P)))^(1/eta) from the elementary square-root-log phase-packing estimate. They seek positive fraction alpha P distinct FUTURE reduced phases of old D at this cap. Important cross-lane warning: under L, for ANY set of distinct true phases represented below H, take one actual integer each. At k^2 they still have distinct physical endpoints (else same phase), so
  #phases <= C H^eta/(1+log H)^1.5.
For cyclic primitive P and any finite selected distinct D, all phase-residue hits choose true representatives, hence
  V_Gamma(H)+sum_D |R_D(P,Y,H)| <= C H^eta/(1+log H)^1.5.
No floor or time cutoff; V_Gamma counts actual primitive cycle vertices <=H. At old H_P this is O(P/log P), hence o(P) even for one actual D. Thus proposed alpha P lower there would be INCOMPATIBLE with L for any actual old D as P->infty. This is a calibration obstruction/stronger inherited upper, not a disproof of K02 or D=0 theorem. It may still be used as a contradiction strategy if an independent arithmetic proof of such a lower exists; generic witness construction cannot just assume such coverage is feasible. If only elementary input is used, old cap remains the correct order for that weaker bound.

Compatible scale for L receiver is Htilde_P=(P (log(2P))^1.5)^(1/eta) (constants allowed). Positive alpha P accessibility at Htilde would give O(1/alpha) D count along a suitable realized cyclic subsequence with fixed finite families first. More generally N independent D with alpha P each require H>=c (alpha NP (log(2+alpha NP))^1.5)^(1/eta) by inversion for large NP; for fixed H, normalized occupancy bounded by right side divided by P. Under stronger reported L_gamma, even Htilde admits o(P) phases and the corresponding power-cap is order P^(1/(eta-gamma)); no numeric gamma assumed. No actual lower established. Do not silently exchange P primitive period and repeated clock, or select a cap using incompatible compression assumptions. This receiver is type-neutral arithmetic upper, but its alignment with realized cyclic periods is the current mixed target. CE103 shows controlled inverse banks alone cannot populate these caps from few anchors. This is a warning about normalization, not evidence that another research program has adopted it.

## Verification / accounting

verify_ce100_104.js: 4331 suffix targets, 40040 legal source occurrences, 3082 exact shared-suffix counted collision pairs (5 zero-d), exact pulled offsets and divisibility; broad finite short-even pair count 0, separate explicit nonvacuous shared-suffix short-even example replayed. Large-a short-fibre asymptotic branch not nonvacuously tested. 250000 ordinary ticks,31580 bounded-run clock word checks;50058 descent transitions,5561 resonances,2803 deep-valuation controls,5554 adjacent-deep controls,51 constructed deep resonances and6 constructed adjacent-deep pairs. 108 CE98 phase witnesses,306 distinct pair checks. All exact assertions passed. CE105 is analytic transfer of L/L_gamma, not numerical test. No hypothetical nontrivial ordinary cycle or D observed; no independent formal or worldwide novelty audit.

Five grouped research questions: suffix arithmetic and overhead capacity (resolved under L); general language capacity (resolved as deterministic transfer, stronger endpoint conditional L_gamma); phase-marked production/clock obstacle (resolved at stated scope, coverage open); compression resonance and precursor restriction (resolved, compulsory production open); phase-cap normalization (resolved under stated input, matched lower open). Three main constructive/structural theorem packages plus two receiver/obstruction packages; not six independent globally original results. No K02, MX12 unrestricted, global exponent or component-count milestone. Stop A finite execution, B compulsory low-rank future phase and source-locked witness incidence, scoped C few-anchor low-run proliferation, uncalibrated phase lower and adjacent-deep propagation. Not full strategic exhaustion. 
