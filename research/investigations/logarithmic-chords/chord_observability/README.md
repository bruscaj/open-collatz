# Exact trajectory reconstruction from directed logarithmic-circle chords

Staged research note, CT-01 only. This result concerns an observation model for a prescribed positive-coordinate Collatz-type trajectory. It is not a convergence theorem or a finite-precision recovery algorithm.

## Map, embedding and observation

Let H=(h_0,...,h_(p-1)) be a fixed nonempty chronological binary schedule. For a known initial phase i, set b=z mod 2 and e=1 if b=h_i, otherwise e=0. The positive integer map is z'=(3^e z+b)/2, advancing phase modulo p. This includes ordinary shortcut Collatz for the single letter h=1, and the normalized periodically forced models with their separate physical-coordinate conjugacies. Define theta(z)=log_3(z) modulo one. A directed chord observes its two ordered endpoints on the unit circle at angles 2 pi theta(z) and 2 pi theta(z'). This is not the decimal-mantissa embedding or an unlabelled chord-intersection graph.

The exact angular law is theta(z')-theta(z)=-log_3(2)+epsilon modulo one, with epsilon=log_3(1+b/(3^e z)). Since 0<=epsilon<=log_3(2)<1, the representative of the angular difference plus log_3(2) in [0,1) determines epsilon uniquely. Zero means even input. A positive epsilon means odd input, so e=h_i and

    z = 1/[3^e (3^epsilon-1)].

## Sharp observation horizon

For any z_0>=1 and known initial phase, the first odd input occurs exactly at j=v2(z_0). Before that, every step is multiplication by 3^(1-h_i)/2, decreasing the binary valuation by one. Given the ordered endpoint sequence of the first j+1 chords, decode the odd height from its nonzero correction, then invert the previous known even multipliers to recover z_0 exactly.

This horizon is sharp. Launch instead from 3 z_0 (or 3^k z_0, k>=1) with the same phase. Through all j even inputs the trajectories remain related by that factor, and log_3 angles agree. Thus the first j directed chords cannot determine the launch uniquely, even with the exact initial angle. At the odd input the corrections differ strictly, distinguishing their next endpoints. No uniform finite horizon works over all positive integers, since v2 is unbounded. Degenerate chords are allowed when their ordered endpoints are supplied.

## Exact rational formulation

Write mu(z)=z/3^floor(log_3 z) in [1,3). Each angle determines mu exactly. For adjacent mantissas normalize 2 mu(z')/mu(z) by a power of 3 into [1,3). The result equals R=1+b/(3^e z). If R=P/Q>1, then z=Q/[3^e(P-Q)]. All operations in this representation can be exact integer arithmetic. For the odd inputs z and z+2 at fixed e, the two possible rational corrections differ by 2/[3^e z(z+2)]. Hence correction-based decoding is not uniformly separated as the height grows. Do not interpret exact observability as a uniform robustness result for noisy sensors.

## Radial intersection observations at high heights

If z>=8, the positively directed angle difference (in turns) is log_3(3R/2). It lies strictly between 1/4 and 1/2: (3/2)^4>3 and (3/2)*(1+1/8)=27/16<sqrt(3). On a circle, an open arc of width greater than 1/4 contains at least two of the eight equally spaced angles j/8. Since the arc is shorter than half a turn, each corresponding positive radial ray meets the chord at exactly one proper interior point, and two such points are distinct. Two exact intersection points determine the supporting line; intersect that line with the unit circle to get the two endpoints, with orientation selected by the shorter counterclockwise arc. This requires time order, known probe rays and exact positions, not merely ray incidence. If an entire observed segment stays in this high-height range through its first odd input, the reconstruction theorem applies using these intersections. For low heights use directed endpoint observations.

## Reproduction

Run node verify.mjs (Node.js 18+, no external packages). The new exact checker receives a mantissa sequence and the known schedule, recovers the starting integer, tests shorter-horizon ambiguity with 3z_0, compares exact correction identities, and verifies the angular interval and proper radial-ray incidence counts through rational power comparisons. It includes high binary valuations through 256 and large integer seeds. The geometric line reconstruction is justified in the written argument; no numerical intersection inversion or floating-point error bound is claimed.

## Context and limits

Classical parity coding and real/logarithmic dynamics are established subject areas: Bernstein–Lagarias, The 3x+1 conjugacy map (Canadian Journal of Mathematics 48, 1996, 1154–1169, https://doi.org/10.4153/CJM-1996-060-x); Lagarias–Soundararajan, Benford's law for the 3x+1 function (JLMS 74, 2006, 289–303, https://doi.org/10.1112/S0024610706023131). The finite-resolution parity map and the exact geometric sensor are different objects. General line reconstruction from two points is elementary geometry; no external priority or novelty claim. A trajectory's recoverable starting integer does not give a bound on descent or exclusion of escape. CT-02 onward and any higher-level intersection metrics, geometry-derived capture or limiting-distribution claims are excluded. No Lean or independent human review; original byline, reuse and literature correspondence must be checked before public curated inclusion. Material AI assistance was used.
