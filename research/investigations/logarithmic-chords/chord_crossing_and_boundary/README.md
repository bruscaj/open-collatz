# Finite chord-crossing rigidity, two-sided rays and an obstruction to bounded drift corrections

Staged, scoped synthesis of CT-02 and CT-03. Use a positive normalized integer z, known initial phase i, and fixed nonempty periodic binary schedule H. At a tick put b=z mod 2 and e=1 exactly when b=h_i. Then z'=(3^e z+b)/2, advancing phase. This is the map in [exact chord observability](../chord_observability/README.md); ordinary shortcut Collatz is the single letter h=1. These results do not claim pointwise descent or classify any actual divergent orbit.

## 1. High windows have the same crossing graph

Write tau=log_3 2, alpha=1-tau, and theta(z)=log_3 z mod 1. The exact update is theta'=theta-tau+epsilon mod 1, with 0<=epsilon=log_3(1+b/(3^e z))<=1/(z ln 3). For N chords assume every input height is at least M. The j-th endpoint has angular coordinate theta_0-j tau+E_j, with E_j the sum of earlier corrections and 0<=E_j<=N/(M ln 3).

**Criterion.** If N/(M ln 3) < min_(1<=k<=N) ||k tau||, no two boundary endpoints collide during the homotopy that scales all E_j by the same s in [0,1]. Indeed, an angular collision would force some nonzero k tau to be within N/(M ln 3) of an integer. Thus cyclic order is unchanged from the ideal rotation. For two chords with distinct endpoints, a proper interior crossing occurs precisely when their endpoints alternate in cyclic order. Their proper crossing indicators are therefore unchanged. Adjacent chords sharing an endpoint are excluded.

Here is an elementary, weaker but fully explicit sufficient bound, independent of any external Diophantine estimate: M>N*2^(N+1). For k>=1 let m be the nearest integer to k tau. The numbers 2^k and 3^m are distinct positive integers and 3^m<=sqrt(3)*2^k<2^(k+1). Integrating 1/x between them shows |ln(2^k)-ln(3^m)|>=1/max(2^k,3^m)>2^(-k-1). Hence ||k tau||>1/(ln(3)*2^(k+1)). This proves the stated sufficient bound; it is not an optimized threshold.

For the ideal rotation, nonadjacent chords separated by lag k>=2 cross precisely when ||k tau||<alpha. Equivalently, if mu_k is the normalized mantissa of 2^(-k) in [1,3), the condition is mu_k<3/2 or mu_k>2. To see the angular condition, rotate the first chord to endpoints 0 and alpha (0<alpha<1/2). Its second chord is translated by the lag angle; its endpoints alternate with the first exactly when the starting angle is within alpha of either side of zero. At nonadjacent lags none of the boundary equalities occur by irrationality of tau. This crossing matrix depends only on lag, not the schedule, phase or parity word.

Arbitrarily high realizers of any finite prescribed branch word exist by the ray lemma below. In particular all-grow and all-shrink windows can have the same time-labelled proper-crossing matrix. This is a precise limitation of the discrete crossing graph as a finite observation, not a limitation of exact intersection coordinates, the order of crossings inside a chord, arbitrary unbounded observations or all geometric methods. A sharper polynomial threshold based on external Diophantine constants is intentionally not included in this staged version.

## 2. Conditional escape diagnostics

Suppose, without asserting existence, that an actual orbit escapes (z_t->infinity). Then epsilon_t->0. For each nonzero integer k let a_t=exp(2 pi i k theta_t) and lambda=exp(-2 pi i k tau). From the update,

    |a_(t+1)-lambda a_t| <= 2 pi |k| epsilon_t.

Summing and telescoping the shifted series gives |1-lambda| times the magnitude of the average of a_t bounded by 2/N+(2 pi |k|/N) sum_(t<N) epsilon_t. This tends to zero; lambda!=1 by irrationality. Weyl's criterion gives uniform angular distribution. Sampling any fixed phase yields the same argument with the period times tau and block errors. No summability of reciprocal heights is required for this conditional result.

The set of limiting tail chord points is exactly the closed annulus cos(pi alpha)<=|w|<=1: the limiting directed chord is a rotation of a chord subtending 2 pi alpha, and equidistribution supplies all starting rotations as limit points. Compactness and vanishing angular errors give the reverse inclusion. An eventually periodic trajectory instead has a finite union of tail chords. This distinction is conditional, not a criterion establishing which starts escape.

For a fixed radial ray, each limiting chord has normal distance r=cos(pi alpha) from the origin and its normal angle phi is uniform modulo 2 pi. It meets the positive radius strictly inside the chord when |phi|<pi alpha, at radius x=r/cos(phi). Thus the subprobability of proper crossings at radius at most x, r<=x<=1, is arccos(r/x)/pi, with total mass alpha. Differentiation gives density r/(pi x sqrt(x^2-r^2)) on (r,1). The excluded endpoint contacts and the caustic tangency have zero angular measure; the map of chord parameters to radial coordinates (with noncrossing recorded separately) is continuous off the endpoint events. Equidistribution and vanishing angular error therefore yield the same weak limit for escaping orbit samples. It is a conditional prediction, not an empirical observation of an escaping integer trajectory.

## 3. Exact two-sided center rays

For any full branch word of d=L+K ticks, where L past ticks and K future ticks surround a fixed central phase, there is exactly one positive source ray r+2^d j (j>=0, 1<=r<=2^d) realizing that word at the prescribed starting phase. This follows from lifting one input bit at a time: the free coefficient at each prefix is odd, so the two lifts have opposite parity. More precisely a prefix with g grows maps its source ray bijectively to a complete positive target ray of stride 3^g, with least target in [1,3^g]; the bounds follow by induction from the two positive affine branches, whose offsets are either zero or 1/2.

Apply that lemma to the past prefix. Its target ray has stride 3^g. The K remaining source bits select one subray with new stride M=3^g*2^K, because all relevant source lifts keep the past and select exactly one future branch each. The central set is therefore exactly

    c+M j, j>=0, 1<=c<=M.

There is no assumed invertibility: the ray identifies precisely those positive central integers admitting the chosen full finite history. For a positive interval [X,Y] its count is floor((Y-c)/M)-floor((X-1-c)/M), with the usual endpoint convention. It differs by at most one from the count of interval integers divided by M. Every nonempty angular interval in any sufficiently large ternary shell contains realizers of any fixed finite past and future, because its physical interval length eventually exceeds M. All heights of such a fixed finite segment can be made arbitrarily high. This is exact finite arithmetic, not a statement that an arbitrary infinite branch word has a positive integer realizer.

## 4. Uniform bounded-correction drift cannot succeed

Let V be ANY real function on positive phased integers, uniformly bounded in magnitude by B. Fix a>0 and eta>=0. Suppose for all heights above some fixed threshold the inequality

    a ln(z'/z) + V(z',phase') - V(z,phase) <= -eta

holds. For arbitrary N take a positive sufficiently high start realizing the all-grow N-word. This ray exists by the lemma, and every step is above threshold, with z'/z>=3/2. Summing the alleged inequalities gives N a ln(3/2)-2B<=-N eta, impossible for sufficiently large N. This is an elementary finite-word obstruction, stronger than the need to assume continuity of a bounded correction on a compactification. It does not rule out unbounded corrections, nonuniform domains, nonlocal variable-clock arguments, signed comparisons, or other rank constructions.

For context, the boundary observation from CT-03 can also be expressed in terms of (1/z, theta(z), residue coordinates in the profinite completion of Z, phase). At height infinity the closure contains every angle and every compatible residue coordinate: each fixed congruence meets every nonempty angular interval in sufficiently large shells, and a diagonal choice gives the full inverse-limit claim. The map extends continuously by the displayed angular law, the formula u'=2u/(3^e+b u), and residue update (3^e xi+b)/2 on the even-numerator clopen set. Division by two is continuous there (including the 2-adic coordinate). Infinite all-grow choices exist on this boundary via compatible finite parity cylinders. They do not imply an actual positive-integer divergent trajectory. The preceding finite proof does not require this compactification to derive the obstruction.

## Reproduction and attribution

Run node verify.mjs (Node.js 18+). The checker uses exact integer mantissas, comparisons and affine ray lifts, checks ideal crossing indicators, cyclic orders for high actual windows under five schedules, all-grow/all-shrink controls, central lift identities, constructive center witnesses and interval counts. It tests finite cases only; the statements above use written proofs. It does not simulate a hypothetical escaping orbit. No external novelty, all-orbit classification, new Lean proof or independent human review is claimed. Classical rotation and parity coding have extensive antecedents: Bernstein–Lagarias (1996), https://doi.org/10.4153/CJM-1996-060-x, Lagarias–Soundararajan (2006), https://doi.org/10.1112/S0024610706023131. The conditional Weyl argument and circle geometry are standard methods. Result-specific authorship, reuse and source correspondence remain review gates. Material AI assistance was used.
