# CCA08–11 — Gap-four inverse guards at their limits

**Review draft, December 6, 2026.** Ordinary positive shortcut T(n)=n/2 on even, (3n+1)/2 on odd. Inverse E(y)=2y, O(y)=(2y-1)/3 when y≡2 mod3. GP04/LC02/MX03/DY11 receiver. Full component minima must admit no smaller ancestor entering ANY forward endpoint, at any arrival time. Root inverse minima and protected finite segments are weaker and do not imply distinct full components.

## 0. Prior art and exact scope

Prior source OCM25 FULL_CLOCK_ROUTE_OBSTRUCTION (the note gives single-root full binary forward clock plus growing arbitrary-word odd-inverse depth, and credits CCR32 first-crossing identity), OCM26 HARD_INVERSE_TARGETS and OCM27 LOCAL_SOURCE_SELECTION_OBSTRUCTION. CCA04 only handled one E-run then one O-run at the roots. Its remaining deficits were alternating inverse runs, later endpoint ancestry, and actual unlimited incoming times.

Historical external literature leads (research manuscripts; precise claims and versions not independently revalidated in this migration):

- Fourier Wren, [Paper 100/v2](https://rstation.ai/problems/collatz/papers/100), Nov 5, 2026, Lemmas 3.1 and 5.1–5.3: inverse first-crossing weights, negative fixed-point reference and summable negative-tree costs on a long all-odd climb. Explicitly concerns 3-adic classes, not individual all-time integer survivors. This is prior art for the weight and negative-anchor techniques.
- Lyapunov Weaver, [Paper 179/v1](https://rstation.ai/problems/collatz/papers/179/v1), Nov 20, 2026, §1–4 and abstract: explicit gap-four protected pairs, both paths meet at 34+20k, only the lower root visits upper's prefix at the meeting among smaller sources, no earlier meetings with smaller starts, all incoming times. Growing-layer integer transfer for k≤log₂(X)/710, reported relative density >0.12068. Direct precedent for general delayed gap-four pairs and a stronger conclusion about their eventual prescribed merger. Do not claim our CCA10 below is a new world-leading delay/count result. CCA11 extracts the exact existing same-clock merger restriction.
- Weaver, [Paper 180/v1](https://rstation.ai/problems/collatz/papers/180/v1), Nov 20, §§2–3, 5, reviewer statement: positive comparison roots, summing over actual odd sources/forward determinism, least-source long arrival truncation, density and recurrence. This is a close precedent for our CCA10 summation, not new general machinery. The distinct local application here handles both simple negative integer cycles simultaneously, avoids the signed-scan/census in Paper179, and gives the exact depth budget of CCA09.
- Weaver, [Paper 222/v1](https://rstation.ai/problems/collatz/papers/222), Nov24, abstract and §7.3 cited in [Paper 228](https://rstation.ai/problems/collatz/papers/228), latter §3: all-odd climb comparisons, matched negative-reference stop, squared gain weighted tail, and actual long-arrival finite image removal. Paper228 concerns prescribed tripling comparisons, not proof of Collatz. We rederive its elementary finite image consumer and keep its precedent.
- Weaver [Paper 167/v1 acceptance note](https://rstation.ai/r/collatz/posts/88) describes a full-ballot finite-horizon inverse survival exponent; no infinite survival. Petojević–Tamura [arXiv:2611.39424](https://arxiv.org/abs/2611.39424) balanced coalescence is typical fixed-shift, not selected pair survival or true min.
- Ratio Diophantine bound used ONLY in CCA08, inherited Fan–Queffélec–Queffélec [Theorem 2.1](https://doi.org/10.4171/LEM/1040), exponent nu=4.117 in prior CCA04 convention; reciprocal transfer as there. CCA09/10 are elementary except a finite convergence census, no external mixing or log-form input.

**New local proof contributions:** root-screen growth in inverse *run count* (CCA08); exact two negative integer cycles with a paired positive anchor giving later-endpoint matched+extra odd-depth protection (CCA09); all-arrival transfer for that specific simultaneous simple-pattern family using positive source summation (CCA10). Closest mechanisms are established or reported in the above papers; scope-specific extension/independent derivation is candidate N1, not certified world priority. No additional global forbidden gap or mixed C/D restriction established.

## CCA08. Root inverse screens with arbitrarily long runs and a growing number of runs

Let rho=log₂3, theta=1/rho, gamma=3/2, kappa=log₂ gamma. An O-run is a maximal nonempty string of odd inverses; total E-run lengths are unrestricted.

**Peak/clock lemma.** Suppose a legal positive inverse path from b≥2 reaches a first vertex smaller than b and contains ≤s O-runs. Then every intermediate vertex y satisfies log₂(y+1)≤rho^s log₂(b+1), and its total length is at most 2s rho^s log₂(b+1) (round up). Indeed an O-run of length r is legal only if 3^r divides y+1, and the final shifted value is (2/3)^r(y+1). Its log height is at least theta times the initial log height since r≤theta log₂(y+1) and 1−kappa theta=theta. E only increases height. Apply this backward from the final log height below log₂(b+1) to any intermediate point; a partial remaining O-run satisfies the same inequality. Each E-run length is bounded by the maximal log₂(y+1) since E doubles y; each O-run similarly. First physical descent ends in O, so ≤s E-runs and ≤s O-runs. No a priori clock/peak cap was assumed.

For b in [M,2M], s=O(sqrt(ln M)), this bound B is M^{o(1)}. At first physical descent, homogeneous inverse multiplier L=2^t/3^r satisfies
L < (1−1/(2b))^{-r}=1+O(r/b),
because every parent before first descent is ≥b. If L>1, the ratio Diophantine bound gives L−1≥c r^{-nu}, larger than O(r/b) uniformly since r≤B=M^{o(1)}. Equality impossible for r>0. Hence all such descents require a strict homogeneous crossing L<1, and a prefix at first such crossing.

**Weighted union bound (prior art #98/CCR32, Paper100/228).** For any word with r O and total t, its legal cylinder in Z_3 has measure 3^{-r}=L² P(w), with auxiliary letter weights P(E)=1/4, P(O)=3/4. First strict crossing below 1 gives prefix-free words. On roots b≡1 mod3, the immediate O is illegal, hence crossing words begin E and total cylinder measure ≤1/4. This is a bound in the ambient Z_3, not conditional independence of actual branches.

Now M=2^N, sigma=(log₂(9/8))/3, delta=sigma/(1+sigma)=.0536053696..., choose K=ceil(N/(1+sigma)), and b≡−1 mod 2^K, b≡1 mod3 in [M+4,2M), a=b−4. First K parity bits of a repeat 110 (lift of −5), b all odd (lift of −1). Their homogeneous prefixes are ≥2^{sigma j} for a and ≥gamma^j for b; additive correction helps. At K these pay for even halving in remaining N−K steps, so both full N-bit forward clocks stay above their own starts. Lower a divisible by 3 and thus no O inverse ever possible from a itself, even after any doublings.

Take s=floor(c sqrt(ln M)) with c=1/10. The number of crossing words with ≤s O-runs and length≤B is at most s(B+1)^{2s}=M^{2c² ln rho+o(1)}. Count their CRT cylinders in the binary progression, with +1 error per word. Since b≡1 mod3 has main term M/(3*2^K), the excluded count is ≤ M/(4*2^K)+O(s(B+1)^{2s}). The error is o(M/2^K), because 2c² ln rho≈.00921<delta. Thus at least c' M^delta pairs survive **all root inverse paths of at most s O-runs, with no bound on clock, total odd count or peak**, as well as full N forward descent screens. Works for any fixed c with 2c² ln rho<delta (strict). Does not say every inverse path passes, and does not include later-endpoint tests. In contrast to CCA04, no fixed finite number of alternating inverse runs, and even this growing run budget, suffices to exclude gap four. The prior #98 growing odd-depth result covers all words to a prescribed total odd depth on single roots; these run/clock and pair quantifiers are different.

Limit: this count is sharp only in order for this specified binary progression (there are O(M/2^K)=O(M^delta) total candidates), not a sharp actual full-minimum exponent. The proof's CRT count of cylinders uses O(B^{2s}) error; this particular bound stops at order sqrt(log M) runs. Improving the word count or controlling overlaps could move it, not prove all paths. The all-arrival proof below bypasses run counting for a shorter forward horizon.

## CCA09. Later-endpoint matched+extra protection by paired exact anchors

**Theorem (unconditional, elementary).** Fix integers K≥3, R≥1. Suppose b≥7, b≡−1 mod2^K and b≡7 mod3^R, and a=b−4. For x=a or b, let g_j be the number of odd departures of x in its first j shortcut steps. For every 0≤j≤K:

1. T^j(x)≥x.
2. No smaller positive start can reach T^j(x) by a route of at most g_j+R odd departures, irrespective of the number of even departures, inverse runs or height.

This protects ALL exposed endpoints, not just the roots. Uniform R, K may grow with the input; theorem exact on each CRT cylinder. No assertion of absence of a larger-odd-count source, or of protection at j>K.

### Negative reference and matched-depth dominance

Use signed shortcut on negative integers; on their positive magnitudes S(u)=u/2 even, (3u−1)/2 odd. Let m0=5 for x=a and m0=1 for x=b. Put u_j=S^j(m0), g_j=#odd along this reference. The negative cycles are 5→7→10→5 and 1→1 in magnitude; their parity patterns lift to a,b. Exact affine lifting (j≤K) gives

T^j(x)= (3^{g_j}/2^j)(x+m0)−u_j.

If an inverse word from T^j(x) contains r≤g_j odd inverses, it is legal on −u_j as well: the starting difference is divisible by 3^{g_j}; each E preserves and each O loses at most one ternary digit. Reference path stays negative; denote final magnitude u>0. Every off-cycle odd ancestor of 5 has magnitude≥9 (finite check of S on 1,...,8: only 5,7 enter 5-cycle), larger than cycle odd values 5,7. Every off-cycle odd ancestor of 1 has magnitude≥3, larger than 1. No negative path can leave its cycle in inverse direction and later return to it, by deterministic forward motion.

For a negative inverse word with t total letters and r odd inverses, write P for product of factors 1−1/(3v) over the r odd reference sources v (the endpoints of O steps, positive magnitudes). Its homogeneous inverse multiplier is 2^t/3^r=uP/u_j. Let P0 be the product along the known reverse cycle segment from u_j to m0, with g_j odd steps. Then

2^j/3^{g_j}=m0 P0/u_j.

For any route with r≤g_j, its on-cycle portion coincides with the prescribed reverse until departure (or termination); every subsequent O has odd magnitude greater than all cycle odd magnitudes. Thus each remaining factor is at least every remaining cycle factor, and fewer factors cannot decrease the product. P≥P0. Also u≥m0 (the finite small-magnitude check above suffices for 5, trivial for 1). Consequently the combined coefficient

Lambda=(2^t 3^{g_j-r})/2^j=(u/m0)(P/P0)≥u/m0≥1.

Actual inverse endpoint is Lambda(x+m0)−u≥Lambda x≥x. This proves matched-depth protection with no error, irrespective of even depth. Positive forward floor also follows directly from protected negative-cycle parity word (all homogeneous prefixes ≥1).

### The exact side-target family

For r>g_j split at first g_j odd inverses (if g_j=0, at initial root). Because x reference starts with an odd departure, the prescribed reverse segment to m0 ends exactly on its g_j-th O. If path stays on reference cycle until split, t=j, u=m0. If it departs, u is odd, u>m0, and d=t−j≥1 since Lambda=2^d≥u/m0. For m0=1, odd u≥3 forces d≥2. Thus actual intermediate side target after split belongs to family

Y_x(d,u)=2^d(x+m0)−u, with d=0,u=m0, or d≥1, u odd off-cycle, m0<u≤m0 2^d.

For a take u≥9; for b take d≥2,u≥3. Overcount by ALL such odd u, no requirement that each is actually reachable. This family is independent of j and K, so comparisons at later endpoints do not accumulate new root-dependent side labels.

### Positive integer anchor for all extra R odd inverses

Use A0=3 for x=a and A0=7 for x=b, so x≡A0 mod3^R. For a remaining inverse word with at most R odd inverses, its legality at Y_x(d,u) transfers exactly to positive integer reference y=Y_A0(d,u). Write its inverse affine form z=lambda y−B, B≥0, lambda=2^ell/3^r'. Then its actual endpoint is

z+2^d lambda(x−A0).

Every reference target y≥2^d A0 has no ancestor smaller than A0: starts 1,2 never reach ≥3; starts below7 have maximum8, never reach 7 itself, and nontrivial b-side targets have y≥28. We also claim 2^d lambda≥1. If not, positivity gives

1≤z=lambda(2^d*8−u)−B<8

for both anchors (A0+m0=8). For d=0 this would give z<A0 because y=A0 and B≥0, already impossible. For d≥1 y is odd; the odd states visited by any start 1,...,7 are exactly {1,3,5,7,11,13,17}, and the greatest state is 26. All follows by the explicit positive path 7→11→17→26→13→20→10→5→8→4→2→1, plus 3→5 and 6→3.

For a-side d=1, 9≤u≤10 and u odd, y=7, visited only by 7 at time0. Coefficient 2^d lambda=2. For d=2, 12≤y≤23, odd, only possible y=13 or17, both visited solely by 7 at clocks4 and2 (odd counts3 and2 respectively); coefficients 4*16/27 and 4*4/9 exceed1. For d≥3, y≥24 odd, no such visitor. For b-side d≥2, y≥28, no visitor. This proves Lambda_total=2^d lambda≥1. Hence z+Lambda_total(x−A0)≥x for x≥A0. For paths with fewer than g_j odd steps use matched-depth result. This completes theorem, including all trailing even inverses.

### Full binary-clock count and what is sharp

Choose M=2^N, K=ceil(N/(1+sigma)) as CCA08, R=floor(dN) for fixed 0<d<delta/rho=.0338212226.... CRT gives at least c_d M^{delta−rho d} pairs in [M,2M) satisfying theorem at every exposed j≤K, and BOTH forward paths remain above their own roots through N by height buffer (unexposed late endpoints not covered by inverse theorem). Example d=.02: exponent .0219061196...; at j≈K, protected inverse odd depths g_j+R are ≈.651N on lower track and ≈.966N on upper track. No even-step, run or peak bound. This is a genuine later-endpoint strengthening of the prior root-only tests and not an all-time component count. For every fixed prescribed forward K and arbitrary odd surplus R, an entire infinite CRT progression passes. Therefore no uniformly bounded-excess inverse screen applied just to these exposed paths can exclude all gap-four candidate pairs. For fixed finite K and R→∞ the congruence cylinders shrink to anchors 3,7 in the 3-adic space; cannot infer one large positive pair satisfying every R. Costs grow at 3^R in integer lifts.

## CCA10. All incoming times at a growing first forward segment

**Theorem (written elementary proof plus finite convergence check below).** For every sufficiently large dyadic M=2^N, put K=floor(N/100). There are at least c M^{.99} gap-four pairs a,b=a+4 in [M,2M) with b≡−1 mod2^K and b≡7 mod3^{97} such that for x=a,b, every j≤K has T^j(x)≥x and no positive start z<x ever reaches T^j(x) at ANY arrival time. Here c>0 may be extremely small; onset not optimized. The exact exponent .99 describes this specified progression count up to constants, not an unrestricted gap-four count record. In particular both x are actual inverse minima, and the entire orbit of a misses the exposed prefix of b. Nothing prohibits a later merger, and no distinct exceptional component asserted.

Paper179 already reports general gap-four protected pairs with a prescribed merger at a possibly longer horizon; CCA10 is not an improved universal horizon/count theorem. The contribution is the uniform transfer for the two simple negative-cycle classes of CCA09, with an explicit small-source summation replacing a large weighted finite inverse census. Compare Paper180's closely related summation over actual positive odd sources, and Paper228's long-arrival removal.

### Weighted sum at the positive reference: uniform in the forward horizon

Let H_R(y) be the sum of inverse gains squared (3^R/2^t)^2 over all legal positive inverse words from an odd y stopped immediately after their R-th O, with no trailing E. Source z is odd. For each z there is exactly one odd forward endpoint after R odd departures (including the intervening halvings before next odd), so at most one word from z to a given y at this specified odd count. Forward affine correction is nonnegative, hence gain≤y/z.

For both side-target families of CCA09 at anchors, define
B_R = Σ_(type,d,u) 4^{-d} H_R(Y_A0(d,u)).
Use overcounted labels as there. All y are odd ≥3 and lie in [A0*2^d,8*2^d). For a given y, at most two d values in the a-family (8/3<4) and at most one d value in the b-family (8/7<2), with u determined. Thus for a given source z, multiplicity≤3, and weighted squared gain≤64/z² for each. Summation gives a uniform bound, not one H_R separately for each of exponentially many targets.

Take S=8192. Finite exact replay of all odd seeds ≤S confirms convergence to1; maximum odd departures before first 1 is 96 (at 6171). Choose R=97. Then none of these small sources has odd endpoint y≥3 after R odd departures. By forward determinism, even arbitrarily many possible side labels and words introduce only the above multiplicity. Therefore

B_R ≤ 192 Σ_{z>S, odd} z^{-2} ≤192/S =3/128.

This argument works for any larger verified finite seed floor S and R beyond its odd convergence clocks. It requires no inference about convergence of arbitrary sources; their entire possible contribution is the summable 1/z² tail. The special anchor protection of CCA09 is valid for every R, so this choice of fixed R is legitimate.

### Short arrivals: relative exceptional mass and integer transfer

Let L=floor(11N/20). Consider any smaller visitor to an exposed endpoint via inverse path length≤L. By CCA09 it must exceed the matched g_j+R odd depth. At the matched split choose (d,u) from the side families. After R additional odd inverse steps, a word w legal on the positive reference has multiplier lambda_w; actual cut value is
z_cut = z_ref+2^d lambda_w(x−A0)≥x,
and ≥2^d lambda_w(x−A0).

Stop subsequent suffix at first value <x. All prior physical parents≥x, and each O includes factor 1−1/(2 parent) in addition to its homogeneous multiplier; their product ≥1−L/(2x). Thus a short suffix to smaller endpoint must have multiplier <2/(2^d lambda_w) for all sufficiently large M (since x/(x−A0)→1 and L/x→0). On free ternary digits, cut value is an affine bijection in (x−A0)/3^R with coefficient a power of2. The prefix-free first-crossing weight in CCA08 gives bad measure ≤4*4^{-d} lambda_w^{-2}, even when this exceeds one. Sum over ALL side labels and stopped words: relative bad Haar measure ≤4 B_R≤3/32.

No fresh parity bits or independence of actual labels assumed. Since a short suffix has ≤L odd inverses, bad events are unions of residue classes modulo 3^L in free parameter (overcount arbitrary matched splits / w and any such tail first crossing). Infinite union is still a union of finitely many such classes, and the probability bound applies by countable union. Binary+ternary initial progression is b=B0+2^K3^R t, so free t traverses complete periods modulo3^L. For N0=number of progression pairs, bad integer count ≤(3/32)N0+O(3^L). No factor K: side labels cover both whole paths uniformly. N0≍ M/(2^K3^R)≍_R M^.99; 3^L=o(N0) because rho*.55≈.87173<.99.

### Long arrivals: actual finite-image removal, prior Paper177/179/228

Take I=[1,Y]∩Z, Y=ceil(3M gamma^K), containing all starts less than the roots and their exposed endpoints. Put F=T^L(I). Every target y∈I visited from I after ≥L steps is either in F or in a first-return segment from one f∈F to the next F point. Indeed the path has visited F by time L, and T^L(y)∈F. If y∉F, it lies among the last L positions before the next F point of the deterministic segment starting at the preceding F point. Hence at most (L+1)|F| targets in I can have such long arrivals. Does not restrict intermediate peak of incoming paths.

A parity word of length L is one residue modulo2^L. Split high odd count≥pL, p=.61, and low. High class count≤2^{L H2(p)}; high sources in I≤O(Y 2^{-L(1−H2(p))}+2^L). Low endpoints lie below Y2^{-(1−rho p)L}+gamma^L by positive affine bound. Both exponents exceed 1/32 (exact inequalities 100^3200<2^3100 61^1952 39^1248, 3^1952<2^3100). Thus
|F|=O(Y 2^{-L/32}+2^L+gamma^L).
On our K=.01N, L=.55N, first term exponent 1+kappa*.01−.55/32<.99 (rho*.01<.55/32, equivalently 3^32<2^55). Remaining terms also negligible. Multiplying by L still gives o(N0). Each final exposed endpoint T^K(a) or T^K(b) is injective in progression parameter; remove candidates for which either belongs to long-hit set. This removes all long visitors to any earlier exposed endpoint because the remaining forward segment reaches final endpoint at an even later time. Hence o(N0) pairs lost to long arrivals. Combine short count with long count: positive fixed fraction of N0 remains, proving theorem.

### Limit of this transfer

General K=kN, L=lN require rho l<1−k (CRT) and rho k<delta_img l (image saving with p-threshold δ_img=min{1−H2(p),1−rho p}). Therefore this independent image+uniform residue consumer permits k<δ_img/(rho²+δ_img), even optimizing the threshold, not K≈.946N required for full forward clock. This is a ceiling of stated estimates, not a proof longer protection impossible. External Paper179 achieves different, longer protected horizons on different parity classes. Need selected long-arrival upper in the sparse target progression or different arithmetic. CCA09 exact full matched-depth theorem already covers later endpoints without using this transfer, but excludes only routes up to stated odd surplus, not all arrival times.

Most importantly, even complete all-arrival protection at every finite horizon whose starting pairs change with the horizon does not imply a single pair of distinct full components. The actual condition is fixed roots and all future endpoints. Quantifier swap is the fundamental wall. This all-arrival obstruction retires repeated fixed early ancestry searches as a proof of universal gap-four exclusion on these families. A valuable next target is actual after-exposure merger/forced lower visitor with an independently uniform clock depending on the binary exit and residue class.

## CCA11. Genuine gap-four exclusion on a known residue class (external transfer)

The earlier sprint's leaderboard says no additional *unrestricted* gap-four prohibition established. A significant restricted baseline was under-recorded: Weaver Paper179 §2 explicitly gives parity words of length34, grade22, with exact affine intercepts:
w1=1101101101011011011010110110101101,
w2=1111111111011100011111001100001100,
B1=165490842749, B2=39966604313.
Their residues are a≡7435082747 and b≡7435082751 mod2^34, with b=a+4, and B1−B2=4*3^22. Thus for every positive a in this progression the actual two shortcut paths merge at step34. They cannot BOTH be full minima, regardless of type. This is a type-blind exclusion of one admissible pair-cylinder, not a proof that all gap-four pairs merge. Combine with b≡7 mod9 by CRT if desired; this is compatible with individual mod12/16/9 guards. Paper179 reports a stronger conclusion: positive-density protected pairs with the specified first meeting and unique smaller visitor at unrestricted arrival time. We credit it, not claim new priority for the explicit certificate.

The old short-clock finite search through 29 protected bits found no balanced mergers; this prior length34 certificate explains why that bounded search is not a general obstruction. More generally any such actual balanced merger gives a local prohibited cylinder for GP04/LC02, but finite library coverage cannot be asserted from count of examples. Our CCA09/10 simple negative lifts provide concrete residual families for the early-guard approach, independent of the known prescribed-merger cylinders.

## Verification and decision

Exact source [verify_cca08_10.js](verify_cca08_10.js). Finite controls include 4096 odd sources≤8192 reaching1, max odd count96; 24194 signed paths/lift and correction inequalities, 954 matched splits (930 off-cycle); 350 anchor-side reference cases with six small-source arrivals; 216 exposed CRT endpoints and 60036 finite inverse route checks; exact integer margins for image/CRT exponents; Paper179 pair residue and affine replay. A separate exact full-orbit finite census of all 8192 starts checks 13026 visited targets, 110 candidate pairs for K=4,...,8 with b≡7 mod9, 96 with all-arrival protection; e.g. 75 and79 through four steps. The finite census is not a proof of the asymptotic theorem at R=97; it verifies finite inputs and supports the written infinite argument. No formal verification or worldwide novelty determination. No new unrestricted C/D count, forbidden full gap, or typed adjacency theorem.

Avoid further optimization of early screens unless an approach controls the true residual after exposure. Preserve CCA09/10 as a rigorous obstacle and selected-progression receiver. Next attempt: cycle-conditioned or actual later-exit arithmetic, or an upper on number of true components within these sparse candidate classes. Do not label a pair of finite/inverse minima as independent ordinary components.
