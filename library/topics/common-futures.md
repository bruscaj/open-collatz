# Common futures and basin algebra

[Classical dynamics](classical-dynamics.md) · [Finite parity words](finite-parity-words.md) · [Seven-step capture investigation](../../research/investigations/seven-step-capture.md)

## 1. Different starts, the same future

For a deterministic map F on a state space X, say that x and y have a common future if

$$
x\sim_F y \quad\Longleftrightarrow\quad
\exists a,b\ge 0:\ F^a(x)=F^b(y).
$$

The two clocks a and b need not agree. If the trajectories meet, all subsequent iterates from the meeting state agree. For example, in ordinary Collatz, 3 reaches 5 after two updates, so 3 and 5 share a future.

This relation is an equivalence relation. Reflexivity uses zero clocks; symmetry exchanges the clocks. For transitivity, suppose F^a(x)=F^b(y) and F^c(y)=F^d(z). Advance the earlier meeting along the middle trajectory to time max(b,c). Both outer trajectories then reach the same state.

The formal cover algebra in [CoverAlgebra.lean](../../lean/frontier/CoverAlgebra.lean) supplies the corresponding named results, including `coalesces_trans` and `coalesces_via_bridge`. This is distinct from meeting at equal clocks.

If C is a forward-invariant target (for example, a specified cycle), then x and y sharing a future implies that x eventually enters C if and only if y does. Indeed, advance either orbit past both its capture time and its meeting time. The common tail enters C. Forward invariance matters: a shared future does not preserve whether an orbit visited an arbitrary non-invariant set earlier.

## 2. Phases matter

For the fixed seven-step word d=(0,0,1,-1,0,1,-1), the physical state is (n,p), where p is the current phase modulo seven. One step applies the shortcut map T, adds d_p, and advances p.

Equal heights alone are insufficient. At physical height 2, phases zero and two produce respective next heights 1 and 2 because their impulses differ. A certificate must match the whole phased state.

Use the existing normalized coordinate z=n+1-H_p, where H=(0,0,0,1,0,0,1). The safe normalized domain has z>0; a normalized step is

$$
(z,p)\longmapsto((mz+s)/2,p+1),\qquad
s=z\bmod 2,\qquad
m=\begin{cases}3&s=H_p,\\1&s\ne H_p.\end{cases}
$$

The B1 launch with positive parameter t is B(t)=(6t,1) in these normalized coordinates. Its physical height is 6t-1. Use the same coordinates and phase convention for both trajectories.

## 3. A two-clock whole-ray example

The [existing basin-frontier proof, Section 5.1](../../certificates/frontier/basin_frontier/PROOF.md#51-new-explicit-rays-against-named-difficult-parameters) gives the following family for all integers v≥0:

$$
t=268435456v+19,\quad u=204073344v+16,
$$

$$
F^{28}B(t)=F^7B(u)=(2324522934v+183,1).
$$

Here F is expressed in normalized coordinates. At v=0, the source starts at height 114 and the partner at height 96; both arrive at normalized height 183 in phase one. They have followed different clocks.

The following table shows the phase-one checkpoints. All entries are normalized heights.

| Clock | Source height | Partner height |
| ---: | --- | --- |
| 0 | 1610612736v + 114 | 1224440064v + 96 |
| 7 | 1019215872v + 75 | 2324522934v + 183 |
| 14 | 1934917632v + 147 | — |
| 21 | 408146688v + 32 | — |
| 28 | 2324522934v + 183 | — |

### Why this is a whole-ray certificate

At each step write the current normalized height as Av+B. If A is even, the input parity is B mod 2 for every integer v; therefore the same branch applies to all v. Update the affine pair by

$$
(A,B)\longmapsto(mA/2,(mB+s)/2)
$$

and advance the phase. Starting with the two B1 launches above gives these input parity words, where each bit is the normalized parity (not the grow indicator):

- Source, 28 ticks: `0101010101011010110010000010` (18 grows).
- Partner, 7 ticks: `0000011` (5 grows).

Every input coefficient is even, every coefficient is nonnegative, and every intercept is positive along both traces. Thus these steps are legal for every v≥0. Replaying the signed physical recurrence gives the same affine pairs after coordinate conversion. The last pairs are equal, and both phases return to one.

Finally,

$$
t-u=64362112v+3>0,\qquad u>0.
$$

The whole source family therefore reduces to strictly smaller original B1 parameters. This verifies a reduction rule, not unconditional capture of its partners. The source family is contained in t congruent to 19 modulo 128, but is not that entire progression.

## 4. From a rule to a global argument

Let C denote the known target cycle. If for every t≥1, B(t) is directly captured or admits a legal common future with B(u) for some 0<u<t, strong induction proves capture of all B1 launches. The formal entry reduction then supplies the global implication for the fixed forced map.

This is why rank comparison must concern the original B1 parameter, not merely an intermediate height. It is also why a cover of almost all inputs, a finite set of examples, or a collection of sound but incomplete rays does not suffice.

The [REL-21 reading page](../results/REL-21.md) separates this formal induction from the unresolved complement. The [seven-step investigation](../../research/investigations/seven-step-capture.md) records the actual open obligation.

## 5. A meaningful review and research route

The displayed ray is established in the existing written work (REL-23); a related review PR [#31](https://github.com/bruscaj/open-collatz/pull/31) already independently replays the two published rays. Use this example for learning or a distinct, coordinated review, not as an unclaimed proof task.

For a new contribution, the [basin algebra investigation #19](https://github.com/bruscaj/open-collatz/issues/19) asks for guarded composition. A bounded candidate is to choose two specific existing rules, derive the exact pullback of the second guard through the first partner map, and check the original-rank decrease of the composite. First search current work; a proof that the guards do not compose is a useful obstruction. See the [formal guarded-rule algebra](../../lean/frontier/CoverAlgebra.lean), particularly `compose_domain` and `realizes_compose`. This is a candidate pattern, not a reserved or confirmed-ready task.

### Evidence and scope

The original whole-ray identity and induction strategy are from the public [basin-frontier proof](../../certificates/frontier/basin_frontier/PROOF.md), not new claims. This editorial replay checks 35 symbolic affine steps, with parity, positivity and independent coordinate agreement. The published checker, its historical receipts and the named formal cover-algebra lemmas retain their separate scopes. No fresh Lean build, new formal proof of this ray, independent human review or proof of global capture is claimed.
