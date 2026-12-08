# REL-03 — Finite parity words and affine branches

**By Open-Collatz contributors** (original manuscript byline). [Pinned citation: Periodic forcing of the shortcut Collatz map (2026), Finite parity words](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/papers/periodic_forcing/paper.tex); section locator prop:affine-parity. This is credit for the documented written result, not an inferred byline for individual Lean declarations. See the [structured formalization links](../formalization-links.md) for separately scoped artifacts, attribution and correspondence.

**Why it matters.** A prescribed finite parity word selects an arithmetic progression on which a forced Collatz iterate is affine. This is a reusable mathematical building block, not a universal capture result.

Canonical record: [REL-03 in claims.json](../../claims.json). Exact written source: [Finite parity words, proposition prop:affine-parity](../../papers/periodic_forcing/tex/foundations.tex).

## Written result

Fix a forcing word d, launch phase i and a binary word of length L. Its first L physical input parities specify exactly one residue class modulo 2^L of integer seeds. On that class the L-step iterate is

$$
F_{d,i}^{(L)}(n)=\frac{3^{s_0+\cdots+s_{L-1}}n+B_L}{2^L},
\qquad B_0=0,\quad B_{j+1}=3^{s_j}B_j+2^j(s_j+2d_{i+j}).
$$

The physical update is the shortcut map followed by the prescribed impulse, with signed dynamics continued through zero and forcing indices taken cyclically. See the manuscript for precise conventions and proof. Ordinary Collatz's finite parity coding is classical; the stated result includes the impulse-dependent affine intercept. Do not claim novelty for the underlying classical coding.

A finite parity word can have positive integer representatives even if an infinite extension is not the code of a positive integer. No assertion about all infinite words or universal capture follows.

## What Lean currently supports

The pinned [Admissibility.lean](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inverse/Collatz/Admissibility.lean) proves

```lean
theorem signed_parity_lift (w : Word) (i : Clock w) (n : Int) (k : Nat) :
    ∃ c : Int, 0 < c ∧ c%2 = 1 ∧ ∀ q : Int,
      run (step w) k (i,n+2^k*q) =
      ((run (step w) k (i,n)).1, (run (step w) k (i,n)).2+c*q)
```

This establishes a positive odd affine multiplier for dyadic lifts, with the same final phase, in the signed continued model. Its proof uses `shortcut_lift` and the recursive factor `parityFactor n`, which is 1 on even inputs and 3 on odd inputs.

The [pinned declaration inventory](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/lean/inventory.json) records the theorem as `Collatz.Physical.signed_parity_lift` with axioms `propext` and `Quot.sound`. The inverse project pins [Lean 4.24.0](../../lean/inverse/lean-toolchain). The source and historical inventory were inspected for this page; no fresh build is claimed.

The claim catalogue explicitly does not document a full formal proof of the parity-word/residue bijection or the identification of the multiplier with the exact power of 3. These are distinct targets. Other modules may contain reusable or equivalent lemmas: check current main and active work before deciding what to prove.

## One bounded formalization candidate

The [finite parity topic](../topics/finite-parity-words.md#4-why-every-word-occurs-on-exactly-one-residue-class) makes explicit a written reduction: the existing odd-multiplier lemma suffices for the finite residue-bijection argument without identifying its multiplier as a power of three.

**First interface target (mathematical specification):** Fix a signed physical forcing word w, phase i, integer n, integer q and natural j,L with j<L. The height at time j from n+2^L q has the same parity as the height at time j from n. Use the existing lift theorem at length j, rewriting the start displacement as 2^j times (2^(L-j) q). This is a small modular-arithmetic lemma; do not require a new orbit-counting definition for this task.

**Source and acceptance.** Start at the pinned `Collatz.Physical.signed_parity_lift` in `lean/inverse/Collatz/Admissibility.lean` and use the existing `Word`, `Clock`, `run` and `step` definitions. Check the named inventory and current source for an equivalent result. A source-mapping report with exact type and any mismatch is useful; a new proof must build and pass the appropriate axiom and inventory checks. No claim about the full bijection, infinite words, positivity or global capture follows. This is a proposed specification, not a compiled Lean signature.

**Overlap/readiness:** At baseline 06e8d93, the public claim explicitly records the missing full bijection, and a name-based scan of all 825 named legacy inventory entries returned 59 parity/lift/odd-count/residue/cylinder matches, including the signed lift and specialized residue results. This is not a semantic search of all declarations or private lemmas. The formalization standing issue and current open PR titles were inspected; no specific reservation is inferred. Recheck source and coordinate before claiming a task.

## Follow-on candidate: exact multiplier

Identify the multiplier in the dyadic-lift statement with the product of the parity factors along the length-k reference orbit, equivalently 3 raised to the number of odd physical inputs. Define or reuse the orbit count using the exact `step w`, phase and signed integer conventions. A possible statement is:

For every w, i, n, k and integer q, the two k-step states starting at (i,n) and (i,n+2^k q) have equal phase, and their heights differ (lifted minus original) by 3^a q, where a counts odd input heights at times 0 through k-1 of the reference orbit.

Start with `signed_parity_lift` and its induction proof. Reuse an existing exact theorem if available. Otherwise submit the strengthened lemma, with its exact elaborated type, clean build and transitive axiom audit. If the full lemma is too large for a session, identify the precise missing recurrence or counting lemma instead. The residue bijection and arbitrary infinite words are out of scope for this candidate.

Coordinate under [formalization #23](https://github.com/bruscaj/open-collatz/issues/23). This is a candidate awaiting current overlap/readiness confirmation, not a reservation. Follow the [formalization guide](../../docs/formalization/README.md) for source and inventory requirements; no new proof is being claimed here.

## A separate review opportunity

Compare the written proposition and its proof to the existing Lean declaration, naming exactly which implications it establishes and which still require a proof. A report of a precise mismatch or missing hypothesis is valuable. Coordinate under [independent review #22](https://github.com/bruscaj/open-collatz/issues/22). Recorded independent human review is absent for this claim at the inspected registry revision; this editorial crosswalk is not such a review.
