# From orbit theorems to component populations

**Reading question:** what do established Collatz results tell us about the number, spacing and size of hypothetical counterexample components?

Published mathematics already gives substantial restrictions: representatives of distinct components are uniformly sparse, every fixed component has many predecessors, every component meets every infinite arithmetic progression, and components with very large minima collectively have small logarithmic tail mass. These conclusions concern different populations and different measures. None of the transfers below proves that there are only finitely many exceptional components.

This guide connects the [classical theorem cards](../literature/classical-theorems.md) to the [ordinary-component target catalogue](../../research/programs/ordinary-components/LEADERBOARD.md). It consolidates the existing [logic and baselines](../../research/programs/ordinary-components/LOGIC_AND_BASELINES.md) and [evidence register](../../research/programs/ordinary-components/EVIDENCE.md); it introduces no new claim IDs or changes of proof status. Read [stopping times and descent](stopping-times-and-descent.md) first if the orbit-minimum and density conventions are unfamiliar.

## 1. Specify the object being counted

Throughout, the domain is the positive integers and the clock is the shortcut map

$$
T(n)=
\begin{cases}
n/2,&n\equiv0\pmod2,\\
(3n+1)/2,&n\equiv1\pmod2.
\end{cases}
$$

There is no forcing phase. A **full component** is an equivalence class for

$$
x\sim y
\quad\Longleftrightarrow\quad
\exists i,j\ge0:\ T^i(x)=T^j(y).
$$

The clocks $i$ and $j$ may differ. This relation is transitive: if two merger equations have different times along the middle orbit, advance whichever equation reaches that orbit earlier until the times agree.

By contrast, **synchronous equivalence** requires $T^k(x)=T^k(y)$ for one common $k$. A synchronous class is contained in a full component, and a full component may contain several synchronous classes. The two relations must remain separate when applying a theorem about representatives.

| Object | Definition | What it measures |
| --- | --- | --- |
| One forward orbit | $\{T^j(n):j\ge0\}$ | States reachable from one launch |
| Fixed-target predecessor set $P_a$ | $\{n:\exists j\ge0,\ T^j(n)=a\}$ | Launches that hit the particular state $a$ |
| Full component $A$ | One class of $\sim$ | All launches sharing a future, with unequal clocks allowed |
| Orbit minimum $M(n)$ | $\min_{j\ge0}T^j(n)$ | Lowest value reached from $n$ |
| Full minimum $m(A)$ | $\min A$ | Lowest launch anywhere in the component |
| Cycle minimum, when a cycle exists | Least state on that periodic orbit | Minimum on the periodic core |
| Representative count $N(X)$ | $\#\{A\ne A_1:m(A)\le X\}$ | Number of exceptional component labels born by height $X$ |
| Basin count for a component $A$ | $\#(A\cap[1,X])$ | Number of launches in that component below $X$ |

Here $A_1$ denotes the component containing $1$. Always

$$
m(A(n))\le M(n)\le n.
$$

An incoming branch can matter to the definition of $m(A)$ even though it is absent from a particular orbit. Do not identify the full minimum with the cycle minimum without a separate argument. In particular, a restriction obtained from a smaller incoming predecessor is a restriction on full minima.

**Why there are only two component types.** If a positive orbit repeats a state, determinism makes it eventually periodic. If it never repeats, it visits each finite set only finitely often, so its values tend to infinity. Merger preserves this alternative. A full component contains at most one periodic orbit, and if it contains one, every launch in that component eventually enters it. Thus the exceptional components split into nontrivial cyclic components and divergent components.

Let $C$ and $D$ be their respective cardinalities, each in $\{0,1,2,\ldots,\infty\}$. The program's principal question is

$$
\mathrm{K02}:\qquad \neg(C=\infty\ \text{and}\ D=\infty).
$$

It asks whether at least one population is finite. It permits finitely many counterexamples, and it permits one type to be infinite. The ordinary Collatz conjecture is the much stronger $C=D=0$ (K13). Finiteness of both types (K08), finiteness of cyclic components (K06), and finiteness of divergent components (K07) are separate targets. See the [cardinality endpoints](../../research/programs/ordinary-components/LEADERBOARD.md#k--qualitative-cardinality-endpoints-not-a-strict-linear-order).

## 2. Elementary restrictions on full minima

Suppose $m>1$ is a full minimum. No iterate or valid incoming predecessor may be smaller than $m$.

1. If $m$ were even, $T(m)=m/2<m$.
2. If $m\equiv1\pmod4$, then $T^2(m)=(3m+1)/4<m$.
3. If $m\equiv2\pmod3$, the positive odd integer $(2m-1)/3<m$ maps to $m$.

Consequently

$$
m\equiv3\ \text{or}\ 7\pmod{12}.
$$

Distinct full minima therefore differ by at least $4$. There are further guards: if $m\equiv3\pmod{16}$, its first four input parities are $1100$ and

$$
T^4(m)=\frac{9m+5}{16}<m.
$$

These are necessary conditions, not a classification. For example, the named guards leave two possible lower residues for a pair $(m,m+4)$: $m\equiv27$ or $39\pmod{48}$. This calculation does not establish that either residue can contain two full minima. Stronger incoming and merger restrictions are already recorded under GP01 and in the [structural bridge notes](../../research/programs/ordinary-components/CCA01_CCA05_STRUCTURAL_BRIDGES_AND_LIMITS.md).

These deductions use both directions of the graph. A cycle's least state has no smaller state on its cycle, but it has not thereby been shown to have no smaller incoming launch elsewhere in its component.

## 3. What the source theorems actually transfer

The following are published source statements and elementary transfers, not newly proved research results. Source-statement inspection is also different from replaying an entire proof or its computational inputs.

| Source and exact scope | Consequence for components | Further conclusion that still needs an argument |
| --- | --- | --- |
| Terras (1976), Everett (1977): almost every launch has a strict first descent, in natural density; see [source card](../literature/classical-theorems.md#finite-first-descent-and-parity-coding--terras-and-everett) | Exceptional full minima have natural density zero because they never descend below themselves | Finiteness, absence, or zero density of the **union of their basins** |
| Korec (1994), Theorem 1: for every $c>\log_4 3$, $M(n)<n^c$ for natural-density-almost every $n$ | For $c<1$, the same exceptional-minimum exclusion applies; typical launches reach a power-sized region | A fixed bounded target, a conclusion about every launch, or a count of component labels |
| Garcia–Tal (1999), Theorem 1 and equation (6): synchronous representatives have zero upper Banach density, with a uniform translated-interval power bound of unspecified exponent below $1$ | Any set containing at most one representative per full component inherits the bound | Eventual absence of a particular admissible gap, or finiteness of all close pairs |
| Krasikov–Lagarias (2003), Theorem 6.1: for fixed $a>0$ with $3\nmid a$, $\#(P_a\cap[1,X])\ge X^{0.84}$ for $X\ge X_0(a)$ | Every fixed full component has this eventual lower count, after choosing a unit target inside it | Positive density from this exponent, or an estimate uniform over all component minima at one common cutoff |
| Monks (2006), Theorem 1.1: every infinite positive arithmetic progression is sufficient under common-future equivalence | Every full component meets every such progression | Every forward orbit visits every progression, or a uniform height/clock cost for finding the meeting launch |
| Tao (2022), Theorem 1.3 and Remark 1.4: logarithmic-almost all launches attain any prescribed diverging threshold; equivalently, fixed barriers capture arbitrarily large logarithmic mass | The union of full components with minima above $M$ has upper logarithmic density tending to zero as $M\to\infty$ | Existence of each component's density, natural-density transport, a zero tail at one fixed cutoff, or finitely many components |
| Classical cycle restrictions, with their precise period, local-minimum and computational hypotheses | Restrict the periodic cores of hypothetical cyclic components | A bound on the number of cyclic components, or any direct restriction on divergent components |

The [cycles and computation guide](../literature/cycles-and-computation.md) maintains the last row, including the distinction between shortcut period, odd-step count and local-minimum count. A lower bound on the size or complexity of every hypothetical cycle allows infinitely many increasingly complicated cycles unless another argument bounds their population.

### Uniform sparsity gives a real local consequence

Let $S$ contain at most one integer from each full component. Distinct elements of $S$ cannot merge at equal times, since that would also be an unequal-clock merger. Thus $S$ is a partial synchronous transversal. Garcia–Tal's collision bound applies directly to such a set; equivalently, extend $S$ to a complete synchronous transversal and use monotonicity.

In their notation, equation (6), p. 249, bounds the count in **every** interval of length $H$ by

$$
2(\lfloor\log_2H\rfloor+1)
\bigl(H^{1-\delta_1}+g(H)\bigr),
\qquad g(H)=O(H^{\delta_2}),
$$

where $0<\delta_1,\delta_2<1$ come from their Proposition 1. For any

$$
\max(1-\delta_1,\delta_2)<q<1,
$$

the logarithmic factor can be absorbed into the exponent. Enlarging a constant to cover small $H$ gives

$$
\#(S\cap[a,a+H-1])\le A H^q
\quad\text{for every }a,H\ge1.
$$

This establishes existence of some uniform $q<1$. It does not assign the best numerical exponent, and it does not replace a translated-interval argument by an initial-interval estimate. The catalogue's SP03 keeps those quantitative questions separate.

Now fix an integer $h\ge1$. An $h$-connected chain consists of ordered points $s_1<\cdots<s_r$ of $S$ with every consecutive gap at most $h$. Its containing interval has length at most $rh$, hence

$$
r\le A(rh)^q,
\qquad
r\le A^{1/(1-q)}h^{q/(1-q)}.
$$

Therefore every such chain has uniformly bounded cardinality. This is the useful GP03 conclusion: a fixed small gap cannot continue through arbitrarily many consecutive representatives. It says nothing about how often separated short chains recur.

Natural density zero alone gives a weaker fact. If $S=\{s_1<s_2<\cdots\}$ is infinite, then $j/s_j\to0$, so $s_j/j\to\infty$. Average gaps grow and successive gaps are unbounded. It does not follow that every successive gap tends to infinity (GP06). The counterexample below retains even the stronger uniform sparsity.

### A large fixed component is a different population

Every full component is infinite: if $a\in A$, then $2^r a\in A$ for every $r\ge0$. Every component also contains a state not divisible by $3$. Repeatedly halve a state to an odd state $u$; if $3\mid u$, then $T(u)=(3u+1)/2$ is not divisible by $3$.

Choose such an $a\in A$. Since $P_a\subseteq A$, Krasikov–Lagarias yields

$$
\#(A\cap[1,X])\ge X^{0.84}
\quad\text{for }X\ge X_0(a).
$$

The target-dependent onset matters. Applying this to each member of a growing family at a common $X$ requires control of all those onsets. Even if $r$ fixed components are considered beyond their respective onsets, disjointness only gives $rX^{0.84}\le X$, which is compatible with any fixed $r$ as $X$ grows.

The unit condition also matters. For example,

$$
P_3=\{3\cdot2^r:r\ge0\}.
$$

No odd shortcut step outputs a multiple of $3$, so every predecessor step into a multiple-of-three target must be doubling. Yet $3$ lies in $A_1$, since $3\to5\to8\to4\to2\to1$. A sparse predecessor set for one state and a much larger full component can coexist.

Monks's theorem likewise concerns the whole component. Its witness in an arithmetic progression may sit on a different branch and meet the original orbit later. Searching for visits to the progression along only the original forward orbit tests a stronger statement that the theorem does not supply.

### Tao gives tight tails in logarithmic density

Define the full-component tail

$$
E_M=\bigcup_{m(A)>M}A.
$$

If $n\in E_M$, then every state in its orbit exceeds $M$, because each state belongs to the same component. Thus

$$
E_M\subseteq\{n:M(n)>M\}.
$$

Tao's Remark 1.4 gives the fixed-barrier reformulation needed here:

$$
\lim_{M\to\infty}\overline d_{\log}(E_M)=0.
$$

Here $\overline d_{\log}(B)=
\limsup_{X\to\infty}(\log X)^{-1}\sum_{n\le X,\ n\in B}1/n$.
For every desired error, finitely many components with small full minima capture all but that error in lower logarithmic density. The finite set may grow as the error decreases.

This is BD06, a tightness statement. It supplies neither a single finite family of mass exactly one nor individual density limits. It also does not transport the conclusion to unweighted natural density.

## 4. Density hypotheses: what they would add

Recent natural-density and predecessor-density reports are tracked in [current external work](../literature/current-work.md) and the [inverse frontier review](../literature/inverse-frontier-review.md). In particular, the current-work entry dated 12 December 2026 records Tyler B. Hughes's arbitrary-threshold natural-density report, its pinned formalization, and the remaining independent assurance questions. Those reports are not upgraded to accepted results by this guide.

Two conditional deductions help identify the precise missing inputs.

**Individual limits plus tightness give limits for all unions.** Use one measure throughout: either natural averaging or logarithmic averaging. Suppose every full component $A$ has a density $p_A$ in that measure, and $\overline d(E_M)\to0$. For any union $B$ of components, let $B_M$ be its union of components whose minima are at most $M$. This is a finite union, so its density is the finite sum of their $p_A$. Moreover,

$$
B_M\subseteq B,\qquad B\setminus B_M\subseteq E_M.
$$

Lower and upper density of $B$ are consequently squeezed between that finite sum and the sum plus $\overline d(E_M)$. Letting $M\to\infty$ proves

$$
d(B)=\sum_{A\subseteq B}p_A,\qquad \sum_Ap_A=1.
$$

This elementary finite-approximation argument is already noted conditionally in the current-work record. It explains why BD03/BD04 (existence and allocation of densities) and BD06 (tightness) are different inputs. A tail theorem alone does not establish the individual limits.

**Positive lower density controls large masses, not all labels.** For finitely many disjoint components,

$$
\sum_{i=1}^r\underline d(A_i)
\le \liminf_{X\to\infty}
\sum_{i=1}^r\frac{\#(A_i\cap[1,X])}{X}
\le1.
$$

Hence at most $\lfloor1/\varepsilon\rfloor$ components can each have lower natural density at least $\varepsilon$ (BD09). A component-dependent positive lower bound permits an infinite family with masses tending to zero. Upper densities cannot be substituted in this summation argument.

Under the additional hypothesis that **every** component has positive lower natural density, a type-specific tail having zero lower natural density at one fixed cutoff is equivalent to that tail being empty. Indeed, any component left in it would force positive lower density. Therefore the statement “for some $M$, one of the cyclic or divergent tails has zero lower natural density” would already imply K02; the converse follows by taking $M$ beyond all minima of the finite type. The same equivalence holds with zero upper natural density. This is the conditional BD15 endpoint, substantially stronger than tails merely tending to zero as $M\to\infty$.

## 5. Countermodels that expose missing implications

These are explicit examples of abstract sets or masses. **They are not Collatz components, candidate cycles, or counterexamples to Collatz.** Their purpose is to show that a proposed deduction needs arithmetic information beyond the numerical properties named.

### Uniformly sparse doublets still have infinitely many small gaps

Consider

$$
S=\bigcup_{j\ge1}
\{48\cdot2^{2^j}+39,\ 48\cdot2^{2^j}+43\}.
$$

Every pair has gap $4$, and both points satisfy the modulo-$12$ and modulo-$16$ guards displayed above. The inter-pair gaps increase rapidly.

For every fixed $q>0$, this set satisfies a uniform bound $\#(S\cap I)=O_q(|I|^q)$ over integer intervals. To see the uniformity, separate pairs according to whether their base $48\cdot2^{2^j}$ is at most $2H$, where $H=|I|$. There are $O(\log\log(H+3))$ such pairs. Above $2H$, consecutive bases are more than $H+4$ apart, so an interval of length $H$ can meet at most one of the remaining pairs. The total is $O(\log\log(H+3))$, which is $O_q(H^q)$ after adjusting small cases.

Thus even subpower uniform sparsity and the stated elementary residue guards do not imply GP06, or eventual exclusion of gap $4$. Each fixed-$h$ chain remains bounded, consistent with GP03.

### Exact positive masses and tight tails allow both types infinitely often

Give one distinguished label weight $1/2$. For labels $A_j$, $j\ge1$, assign

$$
p_j=2^{-(j+1)},
$$

and label odd $j$ cyclic and even $j$ divergent. Every mass is positive, the total mass is one, and the tail after $J$ labels is $2^{-(J+1)}\to0$. Both types remain infinite.

These data can be realized by an actual partition of the positive integers: use the odd integers for the distinguished part and $\{n:v_2(n)=j\}$ for $A_j$. Here $v_2(n)$ is the exponent of $2$ dividing $n$. The densities are exactly those weights, and the union of all parts with $j>J$ has density $2^{-(J+1)}$. This partition is not asserted to be invariant under $T$.

An abstract distribution can also assign rapidly increasing height parameters to the same labels. These assigned heights are not the minima of the displayed dyadic partition. Positive masses, exact additivity, tightness and sparse height data still need an arithmetic relation linking types, heights and masses before they can exclude simultaneous infinity.

The same issue appears in summability. For a sequence of heights growing like $2^{2^j}$,
$\sum_j m_j^{-s}$ converges for every fixed $s>0$, although there are infinitely many labels. A bound uniform as $s\downarrow0$ would be different: monotone convergence makes

$$
\lim_{s\downarrow0}\sum_jm_j^{-s}
=\#\{j\}.
$$

This explains the difference between the SP04–SP09 refinements and the cardinality-equivalent endpoint SP10.

## 6. Where a useful new argument would enter

The stable target IDs below are links into the existing research catalogue, not a second status registry. “Open” means that the maintained public evidence does not establish the unrestricted statement; restricted drafts and external reports retain their own stated scopes.

| Question to sharpen | Existing target | What a successful contribution must add |
| --- | --- | --- |
| How many representatives fit in each interval? | [SP02–SP03](../../research/programs/ordinary-components/LEADERBOARD.md#sp--representative-counts-and-summability-same-classes-for-each-type-total-minority) | A source-justified exponent, constants and onset for the stated interval population; distinguish published existence of some $q<1$ from quantitative improvements |
| Can a specified admissible difference recur indefinitely? | [GP04–GP06](../../research/programs/ordinary-components/LEADERBOARD.md#gp--within-family-spatial-gaps-and-difference-sets) | An arithmetic merger or exclusion beyond sparsity; state whether the pair is arbitrary, adjacent in rank, same-type or mixed |
| Must the ordered type word eventually lose one letter? | [OS03](../../research/programs/ordinary-components/LEADERBOARD.md#os--ordered-language-homogeneous-runs-and-switches), K02 | A genuine constraint on the **ordered full-minimum C/D word**, plus a proved combinatorial implication |
| Do individual component densities exist, and can all unions be measured? | [BD03–BD04](../../research/programs/ordinary-components/LEADERBOARD.md#bd--basin-mass-and-density-geometry) | A density theorem in the named measure; keep any natural-density transport or formalization hypothesis explicit |
| Can a tail vanish at a fixed cutoff, or can masses have a uniform positive floor? | BD14–BD15, K06–K08 | A type-sensitive input stronger than tightness or component-dependent positivity |
| Can many independent labels be forced into one bounded resource? | [CP03–CP04](../../research/programs/ordinary-components/LEADERBOARD.md#cp--shared-capacity-arithmetic-coupling-rank) | A lower and upper bound for the same selected witnesses, counted once per label, with matching clocks, interval and normalization |

For the ordered-word route, do not substitute the parity word of one trajectory or the program's virtual minimum-amplitude word. Those are different sequences. The [CCA06 finite-language criterion](../../research/programs/ordinary-components/CCA06_FORBIDDEN_LANGUAGE_ENDPOINT.md) explains how an actual finite list of forbidden ordered words could force eventual one-type behavior; obtaining the relevant arithmetic prohibitions remains the missing input. The [program proof guide](../../research/programs/ordinary-components/proofs.md) records the separate draft status of the virtual-word results.

### Bounded contributions with explicit completion criteria

These are selectable tasks, not assignments or promises of reviewer availability. Check the linked issue and active PRs before starting.

1. **Formalize the transversal-to-cluster transfer.** Use the existing [formal mathematics entry points](../formal-mathematics.md) to choose an appropriate project; do not create a parallel Collatz package solely for this lemma. Prove abstractly that unequal-clock representatives are a partial synchronous transversal, and that a uniform interval bound $AH^q$, $0<q<1$, bounds each fixed-$h$ chain as above. Acceptance: precise domain and interval conventions, compiled named declarations with an axiom report, and explicit separation between the proved transfer and the externally supplied Garcia–Tal hypothesis. This completes a reusable interface for SP02/GP03 without claiming a formal proof of Garcia–Tal.
2. **Audit a quantitative source for translated intervals.** Start with Garcia–Tal's Proposition 1, Lemma 3 and equation (6), then the quantitative sources already listed under SP03 in the [evidence register](../../research/programs/ordinary-components/EVIDENCE.md). Select one exact version rather than claiming the latest record. Acceptance: a derivation showing which constants depend on the map, the representative set, the interval origin and the length; an exact admissible exponent; and a comparison with the corresponding initial-interval result. If an effective constant cannot be extracted from the cited input, identify the precise non-effective step. An improved number without this scope audit is incomplete.
3. **Resolve one gap-four cylinder against the existing proof record.** Begin with the two residue classes left by the displayed guards, then apply the stronger guards and known merger cylinders in [CCA01–05](../../research/programs/ordinary-components/CCA01_CCA05_STRUCTURAL_BRIDGES_AND_LIMITS.md) and [CCA08–11](../../research/programs/ordinary-components/CCA08_CCA11_PAIRED_INVERSE_PROTECTION.md). Choose one surviving cylinder and a stated clock/height budget. Acceptance: either an exact symbolic merger/descent certificate covering that entire cylinder, with both clocks and positivity checked, or a reproducible obstruction identifying which universal step fails. A finite scan, or survival through a chosen time, does not certify two distinct components.
4. **Audit one density implication at a pinned external revision.** Use the exact theorem exports and assurance gaps in [current work](../literature/current-work.md), together with [the external formalization workflow](../../docs/formalization/README.md). Choose one statement: arbitrary diverging natural thresholds, a fixed-barrier tail formulation, or individual basin density existence. Acceptance: identify the exact map/domain, quantifier order, averaging measure, theorem dependencies and reproduced checks; then state precisely which of BD03, BD04 or BD06 follows. Keep an independent kernel rebuild, a source correspondence check and human mathematical review as distinct evidence.

These tasks can produce a useful lemma, a valid certificate, an exact failed implication or a source correction. None requires assuming that a hypothetical counterexample component has actually been found.

## Sources, provenance and review boundary

**Public input revision:** [18740962bd1271908032a4235423c2481181e234](https://github.com/bruscaj/open-collatz/tree/18740962bd1271908032a4235423c2481181e234), especially the ordinary-component logic, evidence and target files, the classical theorem cards, and current-work notes. This is an AI-assisted editorial synthesis of those public materials and the primary sources below. Mathematical credit remains with the original authors. Elementary transfer proofs and countermodels are supplied for inspection; no independent human review or new Lean verification is asserted.

**Source-statement check, 13 December 2026:**

| Primary source | Exact passage used | Inspection boundary |
| --- | --- | --- |
| R. Terras, [A stopping time problem on the positive integers](https://doi.org/10.4064/aa-30-3-241-252), Acta Arith. 30 (1976), 241–252; C. J. Everett, [Iteration of the number-theoretic function](https://doi.org/10.1016/0001-8708(77)90087-1), Adv. Math. 25 (1977), 42–45 | Natural-density-one first descent | Attribution and statement corroborated on p. 85 of Korec; the original two proofs were not independently replayed |
| I. Korec, [A density estimate for the 3x+1 problem](https://dml.cz/handle/10338.dmlcz/133225), Math. Slovaca 44 (1994), 85–89 | Theorem 1, p. 85; map and Lemma 1, p. 86 | Primary theorem pages inspected; endpoint $c=\log_4 3$ is not included |
| M. V. P. Garcia and F. A. Tal, [A note on the generalized 3n+1 problem](https://doi.org/10.4064/aa-90-3-245-250), Acta Arith. 90 (1999), 245–250; [journal PDF](https://matwbn.icm.edu.pl/ksiazki/aa/aa90/aa9033.pdf) | Positive-integer model, Proposition 1 and Lemma 3, pp. 248–249; Theorem 1 and equation (6), p. 249 | Primary PDF inspected directly, including equal-clock relation and translated-interval quantifiers; the ordinary case $d=2,m=3$ is used; Heppner's input proof was not independently replayed |
| I. Krasikov and J. C. Lagarias, [Bounds for the 3x+1 problem using difference inequalities](https://doi.org/10.4064/aa109-3-4), Acta Arith. 109 (2003), 237–258; [author preprint v1](https://arxiv.org/abs/math/0205002v1) | Theorem 6.1, preprint p. 16 | Unit-target condition and target-dependent onset inspected; linear-program certificate not reproduced |
| K. M. Monks, [The sufficiency of arithmetic progressions for the 3x+1 conjecture](https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf), Proc. AMS 134 (2006), 2861–2872 | Theorem 1.1 and Corollaries 1.2–1.3, author manuscript p. 2 | Sufficiency/common-future formulation inspected; no universal forward-visitation claim |
| T. Tao, [Almost all orbits of the Collatz map attain almost bounded values](https://doi.org/10.1017/fmp.2022.8), Forum of Mathematics, Pi 10 (2022), e12 | Theorem 1.3 and Remark 1.4 in the published article | Arbitrary diverging thresholds, logarithmic measure and fixed-barrier reformulation inspected; full proof not independently reproduced |

Primary documents remain at their original locations. The [bibliography](../literature/bibliography.md), [current external work](../literature/current-work.md) and program evidence register maintain broader coverage, later reports and historical source limitations. This guide is a route through those records, not a declaration of new priority or an unrestricted finiteness theorem.
