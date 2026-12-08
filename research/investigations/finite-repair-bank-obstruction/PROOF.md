# A restricted mixed-residue obstruction to finite recursive E-repair completion

## Statement

A finite height-decreasing affine E-repair bank consists of finitely many congruence-cylinder rules (moduli 2^A 3^B are sufficient for this statement), each valid on all sufficiently large positive parameters in its cylinder. A rule proves k~6k+1 by a finite uniformly legal path of affine integer expressions, using ordinary Collatz edges and any finite number of auxiliary edges E(m(k)), with 0<m(k)<k throughout the domain. Fixed finite iterates and fixed finite products of such operations are allowed. The conclusion does NOT cover variable-length arithmetic subroutines, other kinds of auxiliary obligations, or orders not given by the height of E's parameter.

No such finite bank covers all positive k. In fact, there is a subset of the ternary parameter space k in Z_3, of Haar measure >0.311, such that the paired profinite point (k_2,k_3)=(-1,k_3) is not in any cylinder supporting such a rule. This is an obstruction to uniform affine proof rules, not to the actual Collatz conjecture.

## 1. Negative-cycle extremality

Use U(x)=(3x+1)/2^v2(3x+1) on odd integers, and write the negative odd cycle as -5,-7,-5. Its exponents alternate 1,2. Let S_i=3 floor(i/2)+(i mod 2) be the total exponent of its first i steps starting at -5. Every nonempty prefix has positive homogeneous growth 3^i/2^S_i>1.

Take an odd inverse path of length l from -5 or -7, writing positive magnitudes v_0,...,v_l and inverse exponents e_1,...,e_l. All v_j are odd and >=5: magnitudes 1 and 3 belong to the other negative basin. Adjacent magnitudes cannot both be 5. The identity 2^e_j=(3v_j-1)/v_{j-1} gives

    2^E = 3^l (v_l/v_0) product_j(1-1/(3v_j)), E=sum e_j.

Each consecutive pair of factors is >=(14/15)(20/21)=8/9. For odd l, the extra factor is >=14/15. Using v_l>=5, and integrality of E, the minimum E is at least the exponent total of the reversed cycle of the same length and starting phase. The cycle attains the bound. For l=i starting at the phase reached from -5 after i steps, the pair estimate gives 2^(E-S_i)>=v_i/5. Equality E=S_i forces v_i=5, hence the inverse word is precisely the reversed cycle, by deterministic forward iteration.

## 2. Transfer to mixed formal arithmetic

At n_2=-5, and n_3 in 1+3Z_3, every prescribed finite forward odd prefix is the negative-cycle word. Its affine expression for U^i(n) has slope 3^i/2^S_i and value equal to the corresponding negative anchor at n=-5. Modulo 3^i the expression agrees with that anchor, irrespective of n_3. Thus the first min(l,i) odd inverses of any admissible mixed path U^i followed by l inverse blocks are legal on the negative integer phase as well.

If l<=i, the preceding extremality bound shows that its homogeneous slope relative to n is >=3^(i-l)/2^S_(i-l)>=1. Equality can occur only at l=i with the exact reversed cycle, giving n itself. If l>i, stop the inverse word at the i-th inverse. Its affine germ is

    y=a(n+5)-v, a=2^(E-S_i)>=v/5.

Here either v=5 and a=1 (the original source), or v>5 and a>=2. For each v>5 there is at most one such affine germ, independent of i: the negative trajectory from -v is deterministic, and adding an extra two-step cycle lap adds exactly 3 to both exponents E and S_i. Let h be its first hit of magnitudes {5,7}. The only eligible magnitudes have endpoint 5 for even h, 7 for odd h, i.e. aligned phase, with a=2^(E_h-S_h). If v is divisible by 3, the affine germ is divisible by 3 at n_3=1 mod 3 and admits no further odd inverse.

## 3. Bound all deeper continuations

An inverse word of length l and exponent sum F is legal on exactly one ternary cylinder of measure 3^-l. Conditioning the starting value on a prescribed residue modulo 3 multiplies this by at most 3. Put L=F-l log_2 3, and give independent exponents e the auxiliary law P(e)=2^-e. Its stopped exponential 2^-L is a nonnegative mean-one martingale: E[2^-(e-log_2 3)]=3 sum_{e>=1}4^-e=1. At a first strict crossing L<-log_2 a, the ternary cylinder measure equals 2^-F 2^L, at most a^-1 P(word). Sum the disjoint first-crossing probabilities and use the martingale maximal inequality, which bounds the crossing probability by 1/a. Hence the union of possible contracting continuations, conditional on a prescribed starting ternary residue, has Haar mass at most 3/a^2. No statistical assumption about actual integer trajectories is made.

For the principal germ y=n, n_3=1 mod 3 forces the first exponent even. Counting first-crossing words through depth K=14 gives exact union mass 639176/1594323. The later-first-crossing contribution is bounded by 3 Q(e_1 even, no crossing through K), where Q(e)=3/4^e is the change of measure with density 2^-L_K relative to P. This follows by conditioning on a surviving prefix and applying the same martingale bound to the continuation. The DP enumerates exponent totals <=200 exactly; the omitted probability under Q is <=3^K/2^201 because E_Q 2^e=3. Thus principal coverage <=0.422517 (rounded upward).

For other aligned v<=10000 not divisible by 3, the exact finite calculation gives sum 3/a^2=277753851/1073741824. All finite trajectories in the calculation were either classified to 1, aligned or unaligned to the 5/7 cycle, or found to repeat a different state. No unresolved finite classification occurs; any such classification would have been charged 75/v^2. The omitted v>10000 contribute at most 75 sum_{v>10000}v^-2<=0.0075, by a>=v/5. The combined upper bound for all strict contractions is <0.689. Therefore the avoiding subset of n_3 in 1+3Z_3 has conditional measure >0.311. The map k_3 -> 6k_3+1 sends normalized Haar measure to that conditional measure. This proof is an adaptation of the negative-cycle method that is also present in Paper 178/v1; the conditional measure and repair-bank application are the specific scope here.

## 4. Consequence for finite repair rules

Suppose a rule on a cylinder containing one of these paired profinite points starts at the target n=6k+1. The initial portion of the proposed path, up to the first smaller E edge, uses genuine Collatz equivalences only. Its terminal vertex is m(k) or 6m(k)+1 for m(k)<k, or is k itself if the path has no repair edge. In all cases this terminal integer is strictly smaller than n on the positive domain. Refine the cylinder if necessary to fix any finite parity decisions and to remove a fixed power of two from this terminal vertex. Each legal path in the functional Collatz graph gives a common forward iterate of its endpoints: concatenating finite edge witnesses and advancing the shorter arrival time establishes this by induction. The clocks can be chosen uniformly after finite refinement. Advance any even common iterate to the next odd iterate; at the negative 2-adic anchor a finite legal path cannot reach 0, since 0's forward orbit cannot meet the -5 cycle. Thus all these refinements are possible at the paired point. After odd normalization the path gives a fixed forward U^i and inverse word as considered above.

The terminal expression must have homogeneous slope <=1 relative to n, since it is smaller for every sufficiently large positive parameter in the cylinder. A strictly smaller slope is excluded by the ternary avoiding property. Slope one is possible only with l=i and E=S_i, by unique factorization; the negative-cycle extremality argument then identifies exactly the reversed cycle and the expression equals n. This too is impossible. Hence there can be no such rule at the paired point.

Finally, finitely many congruence cylinders are clopen in Z_2 x Z_3. If they cover all sufficiently large positive integers then they cover the whole product (the Chinese remainder theorem gives a positive integer in every nonempty cylinder, arbitrarily large). An avoiding paired point contradicts this. Finite exceptional base cases do not help. This does not forbid a countably infinite bank with nonuniform clocks, nor any rule using auxiliary obligations whose endpoints can exceed the target.
