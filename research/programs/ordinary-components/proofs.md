# First component-configuration arguments (draft)

All statements concern the positive shortcut map defined in the [program](README.md), except the explicitly abstract binary-word theorem. The arguments are written for review, not Lean-checked or independently refereed.

## 1. Elementary guards on full-component minima

Let m>1 be a full minimum. If m is even, T(m)=m/2 contradicts minimality. If m=1 modulo 4, T²(m)=(3m+1)/4<m. If m=2 modulo 3, (2m−1)/3 is a positive odd smaller predecessor. Hence m=3 or 7 modulo 12, and distinct exceptional full minima have gaps divisible by four. This does not hold with the same incoming-edge justification for a cycle-only minimum.

## 2. CCA06: exact logical endpoint for finite local type exclusions

Let F be a finite set of nonempty words on the alphabet {C,D}. Fix k≥2 at least their maximum length. Form a directed graph whose vertices are length-(k−1) words avoiding F and whose edges are length-k words avoiding F; an edge runs from its prefix to its suffix and is labeled by its last letter.

**Proposition.** In every infinite binary word, if each member of F occurs only finitely often, then one type occurs only finitely often, if and only if no strongly connected component of this finite graph contains internal edges of both labels.

Proof. A finite family of eventual prohibitions has a common cutoff beyond which the word avoids every forbidden factor. Its successive windows form a directed path. A path in a finite directed graph eventually remains in one SCC, since the condensation is acyclic. Infinitely many of both letters requires internal edges of both labels in that SCC. Conversely, in a mixed SCC choose an internal edge of each label; use strong connectivity to join them in a closed walk. Repetition gives a periodic word avoiding F, containing infinitely many of both letters. This proves both directions.

For the six mixed triples CCD, CDC, CDD, DCC, DCD, DDC, the four inclusion-minimal decisive portfolios are:

- {CDC, CDD}
- {CCD, DCD}
- {DCC, DCD}
- {CDC, DDC}

Each pair forbids both left or both right extensions of one directed switch. If both types recur infinitely, both directed switches recur infinitely, contradicting the respective eventual exclusions. Conversely a decisive family must intersect the factor sets of each of the four periodic witnesses CD, CCD, CDD, CCDD, respectively {CDC,DCD}, {CCD,CDC,DCC}, {CDD,DCD,DDC}, {CCD,CDD,DCC,DDC}. If it contains CDC but not DCD, it must contain CDD or DDC; if DCD but not CDC, CCD or DCC; if both, one of CCD,CDD,DCC,DDC. If neither, CD survives. Hence every decisive family contains a listed pair. The exact enumeration gives 39 decisive subsets out of 64.

**Application and limit.** If ordinary Collatz arithmetic establishes both exclusions in any one portfolio for the actual ordered C/D component word, K02 follows. No such arithmetic exclusion is established here. A single ban is strictly weaker at the abstract-word level. Finite local bans that leave a mixed SCC cannot alone force K02: there is a periodic abstract countermodel, not necessarily an actual Collatz configuration. Countably many bans and nonlocal frequency/geometry constraints require separate arguments.

## 3. CCA21: exact minimum-amplitude construction

A *synchronous phase* is an equivalence class for x~y iff T^j(x)=T^j(y) for some common nonnegative j. The induced map on phases is bijective: injectivity follows by increasing the meeting clock by one and surjectivity from T(2x)=x. On a divergent full component there is no periodic phase, because a phase return would give a repeated physical integer. Its phases are therefore indexed by t in the integers, with T advancing t by one. Unequal-clock meeting guarantees that all phases in that component lie on the same two-sided line.

### Uniform phase packing (elementary foundation, not a new exponent)

Let F(H) count phases with a positive representative at most H, across all components. Let rho=log₂3, theta=1/rho, eta=−theta log₂(theta)−(1−theta)log₂(1−theta)<1.

For x≤2^k, let g be the number of odd steps in the first k ticks. The exact affine formula bounds T^k(x) by 3^g+(3/2)^g−1≤2·3^g: the homogeneous initial term is ≤3^g, and discarding even contractions from the additive part gives the geometric sum. Choose one representative per phase. Those with g≤(k−2)/rho map injectively as phase labels into phases represented by integers ≤2^(k−1). For the rest, g≥theta k−O(1); each k-bit parity history identifies one residue modulo 2^k (the standard shortcut parity bijection, obtained by induction since adding 2^k changes T^k by the odd number 3^g). Thus at most one representative in [1,2^k] has each word. Stirling's estimate and the geometric ratio of binomial coefficients above theta k−O(1), since theta>1/2, bound the number of these words by O(2^(eta k)/sqrt(k+1)).

Consequently F(2^k)≤F(2^(k−1))+O(2^(eta k)/sqrt(k+1)). Summing geometrically and using dyadic rounding proves F(H)=O(H^eta/sqrt(log(2H))) for H≥2. By dyadic summation, any set of distinct phase representatives x≥M satisfies sum 1/x=O(M^(eta−1)/sqrt(log(2M))) for M≥2. The constants are uniform; include finitely many smaller integers separately. The argument counts phases, not arbitrary seeds.

### Amplitude and its minimum

On a divergent component the forward states of any x occupy distinct phases. Define

    E(x) = sum over j≥0 of b_j log₂(1+1/(3 T^j(x))),
    A(x) = x 2^E(x),

where b_j is the parity of T^j(x). The reciprocal bound makes this positive correction series converge uniformly (log₂(1+u)≤u/ln 2); in particular x≤A(x)≤Kx for a global finite K. The first correction term cancels the +1 in an odd step, so exactly A(Tx)=3^b A(x)/2 for b the parity of x.

If two numbers are in the same phase, their amplitudes have a ratio in 3^Z by applying this identity until their equal-clock meeting. In phase t the minimum S_t of A is attained: A≥x and a finite amplitude cutoff contains only finitely many integers. Denote the nonempty minimum sheet by M_t.

An image of a minimum representative has amplitude at most 3S_t/2, hence S_(t+1)≤3S_t/2. Doubling a minimum representative in phase t+1 gives a predecessor in phase t with amplitude 2S_(t+1), hence S_t≤2S_(t+1). Since the image and the next minimum belong to one phase, S_(t+1)/S_t lies in 3^Z/2. Therefore there is a unique bit nu_t such that

    S_(t+1) = (3^nu_t/2) S_t,   nu_t in {0,1}.

This is the *virtual* minimum-amplitude word. It is not asserted to be the parity word of a single physical trajectory. At nu_t=1 every minimum representative is odd (an even one would give a smaller next amplitude), and its image is a next minimum representative. At nu_t=0 doubling every next minimum yields a current minimum. Properness holds: S_t→infinity as t→+infinity and as t→−infinity because a bounded amplitude range contains finitely many positive integers and each belongs to only one phase.

## 4. CCA29: universal virtual even-run cap

**Theorem (written argument).** In every hypothetical divergent positive full component, the virtual word nu on its entire two-sided phase line contains no factor 0000.

First, for any y in M_t and any legal positive inverse route of length L from y, let g be the number of odd inverses in that route, and v the number of virtual ones in the same preceding L ticks. The route source z is in phase t−L, with A(z)=2^L S_t/3^g. Meanwhile S_(t−L)=2^L S_t/3^v, so minimum optimality forces g≤v. This holds at every finite depth without a height cap.

If nu_t=0, no y in M_(t+1) can be 2 modulo 3: its positive odd inverse O(y)=(2y−1)/3 would have amplitude S_t/3. Write E(y)=2y for the always-legal even inverse. After two consecutive virtual zeros, every terminal minimum y is divisible by 3, since both y and 2y must pass the preceding modulo-3 guard.

Suppose a virtual run of at least four zeros occurs. It cannot continue forever to the right, because S_t would halve forever, violating properness. Choose the final four zeros and the following virtual one. Let y be any minimum representative immediately after these zeros. It is divisible by 3 by the guard, and odd because the next virtual step is one. Set q=T(y)=(3y+1)/2, a minimum representative one tick later. The following legal positive inverse route, in chronological order backwards from q, has length five:

    q -> E(q)=3y+1
      -> E(E(q))=6y+2
      -> O(6y+2)=4y+1
      -> E(4y+1)=8y+2
      -> O(8y+2)=16y/3+1.

The two odd inverses are legal positive odd integers because y is divisible by 3. This route has g=2, whereas the virtual suffix 00001 has v=1. This contradicts inverse dominance. Thus 0000 cannot occur anywhere. No rate of divergence, periodicity assumption, finite search or new external estimate is required.

**Limit.** For q=5 modulo 9 as above, a legal inverse route of length at most four has at most one odd inverse. To see this, before the first odd inverse the number of even inverses must be even (q=2 modulo 3), so the first odd inverse is at tick one or three. At tick one the result y is divisible by 3, so no subsequent odd inverse is possible after doublings. At tick three the result 4y+1 is 1 modulo 3, requiring at least one even inverse before the next odd inverse. Thus the shortest two-odd route has length five. This particular inverse test does not exclude 0001.

### Compulsory adjacent collision under two or three virtual zeros

For any run of two or three zeros followed by one, use the same terminal y. Two ticks earlier, 4y is a minimum representative by doubling twice. Moreover

    T³(4y) = T³(4y+1) = T(y).

The first three parity bits are EEO and OEE respectively, with exactly one odd step each. The amplitudes are therefore equal; 4y+1 is in the same phase and is also a minimum representative. Their initial values differ by one and they meet at clock three, not earlier (after one tick: 2y vs 6y+2; after two: y vs 3y+1). This is a compulsory actual collision in that phase whenever the motif occurs. It does not count distinct full components or force every component to encounter such a motif below a fixed height.

## 5. Review and literature context

The parity coding and finite-graph mechanisms are classical; see the public [literature library](../../../library/literature/README.md), Bernstein–Lagarias (1996), Applegate–Lagarias, *Density bounds for the 3x+1 problem I* (1995), [DOI](https://doi.org/10.1090/S0025-5718-1995-1270612-0), and García–Tal (1999), [DOI](https://doi.org/10.4064/aa-90-3-245-250). These are background, not sources asserting the virtual-word conclusion. The reconstruction carries the source research attribution in [README](README.md); no exhaustive literature priority search or independent human verification was performed. The exact checker is a finite supporting control only. The phase-line theorem is conditional on the existence of a divergent component but asserts a universal restriction for every such component; it is not evidence that one exists.
