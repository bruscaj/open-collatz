# Typed normalized/signed coordinate bridge

## Bounded task and source

The starter integration at `0c291176ec5ce18a2b3746db5b9a28dfe8201c86`, based on public source `0780cf9a9cd01d9fe9e4f4f36a460a2a1ad93df7`, preserved the independently developed normalized and signed shrink proofs. Its handoff correctly said that the coordinate comparison was not yet a typed equivalence between the two Lean namespaces. This follow-up closes that interface gap for the positive normalized and safe signed domains. It supports the formalization work in [#23](https://github.com/bruscaj/open-collatz/issues/23) and the existing [#30](https://github.com/bruscaj/open-collatz/pull/30)/[#33](https://github.com/bruscaj/open-collatz/pull/33) overlap review.

The sole new mathematical module is [FamilyCoverBridge.lean](../../../lean/frontier/Collatz/SevenStepCertificate/FamilyCoverBridge.lean). It imports the existing normalized `Basic` module and the independent `FamilyCoverTheory` module. Neither source implementation, original shrink proof, hypothesis, or theorem statement is modified. No outside theorem or new mathematical conjecture is needed for the bridge; the baseline is those two public definitions and their existing preservation lemmas.

## Exact contract

The conversion preserves the phase through an explicit map between the distinct phase types and sends normalized height `z` to signed height

\[
n=z-1+h(p),\qquad h(p)=1\text{ at phases 3 and 6, and }0\text{ otherwise}.
\]

`toSigned_safe_iff` proves that the resulting signed state satisfies `FamilyCoverTheory.Safe` exactly when `z > 0`. The total reverse map uses `(n + 1 - h(p)).toNat`. It is a genuine inverse on safe signed states; it maps every unsafe signed state to normalized height zero. Decoding that clamped result need not recover the original signed input: phase zero with `n = -2` is an explicit checked counterexample. Safe signed zero remains allowed in phases whose height is zero. Zero in phase three is unsafe.

The exported dynamics lemmas assume a positive normalized state or a safe signed state. These are their stated contracts; the note does not claim positivity is necessary for every possible extended identity at the zero boundary.

| Interface | Checked content |
| --- | --- |
| `toNormalized_toSigned`, `toSigned_toNormalized` | Inverse laws, with the signed-domain hypothesis explicit. |
| `toSigned_next`, `toSigned_run`, `toNormalized_run` | The same step and every same-clock iterate correspond between the typed systems. |
| `coalescence_iff` | Equality of phased states after arbitrary clocks `a` and `b` is equivalent in both systems. The clocks may differ; phase equality is retained. |
| `toSigned_onCycle_iff`, `captured_iff`, `signed_captured_iff` | The named cycles and existential eventual-capture statements correspond on the stated domains. |

The remaining public lemmas record positivity, safety, and unsafe clamping. There are twelve new named supporting declarations and five private phase-map lemmas. These are one interface formalization, not twelve new dynamical advances. Capture equivalence transfers an existing proof of capture; it does not discharge an unresolved capture obligation or prove ordinary Collatz.

## Concrete use and boundaries

The extended [frontier validation fixture](../../../lean/frontier/FrontierAdversarial.lean) derives the normalized shrink identity

```lean
run (.p2, 128*q+19) 7 = (.p2, q+1)
```

for arbitrary natural `q` by using `FamilyCoverTheory.phase_two_all_shrink_lap` through the new typed bridge. It does not invoke the normalized `phase_two_shrink_lap` proof. This is a checked reuse of the independently signed result, not a new shrink family. The fixture also checks phase-dependent safety at zero, clamping, inverse failure for a lower unsafe state, and the need for the phase-height offset.

This supplies a concrete proposed use of the signed API for the earlier overlap review. It does not by itself record maintainer acceptance of a second public theorem integration. Both contributions retain their original scope, source history, and attribution.

## Reproduction and evidence

Development verification used pinned Lean 4.24.0: the complete combined frontier target built, the frontier fixtures passed with warnings treated as errors, and the Lean inventory extraction checked all selected theorem types and transitive axiom closures. The saved frontier record is explicitly a development record. Its fields are regenerated from Lean output and source hashes, rather than guessed from the declaration count. All 626 prior frontier declarations retain every statement, axiom, source-path and source-line field. The other three project records and external historical metadata remain unchanged.

The candidate contains 34 frontier mathematical modules and 638 named frontier declarations; across the four legacy projects it has 53 modules and 839 named declarations. The complete frontier module audit covers 5,387 theorem constants, including private and generated helpers. Current overview counts are updated; the earlier integration's 827 total remains source-pinned historical evidence. Eight bridge declarations use only `propext` and `Quot.sound`. The four equivalence lemmas `toSigned_safe_iff`, `toSigned_onCycle_iff`, `captured_iff`, and `signed_captured_iff` additionally depend on the already permitted `Classical.choice`; their exact closures are recorded in the inventory. No additional axiom is introduced.

The required final gate is the candidate's own hosted verification, including the canonical clean four-project build/inventory comparison and separate external-package jobs. Its actual source revision, run URL, and outcome belong in the existing candidate PR. A development build, prior component CI, or the previous candidate's clean local report does not establish that new gate. No new independent kernel check or human mathematical review is claimed here.

```sh
# In lean/frontier, with pinned Lean 4.24.0 on PATH:
lake build
lake env lean -DwarningAsError=true FrontierAdversarial.lean
lake env lean -DwarningAsError=true Inventory.lean

# From repository root, for the final clean legacy gate:
python3 lean/verify.py \
  --toolchain-419 /path/to/lean-4.19.0-linux \
  --toolchain-424 /path/to/lean-4.24.0-linux \
  --check-inventory lean/inventory.json \
  --output /path/to/lean-verification.json
python3 scripts/verify.py --mode quick
python3 scripts/scoped_ci.py docs
```

## Credit and next acceptance step

ChatGPT developed the bridge, checked the boundary and transfer examples, reconciled the inventory, and wrote this handoff under Jake S. Brusca's direction. The original #30 and #33 disclosures remain authoritative for their respective proofs. This adds no independent human review or new authorship agreement.

The next acceptance step is to inspect the actual integrated candidate's required hosted results, review the positive/safe domain and transfer scope, and decide the publication scope in the existing PR. Retain draft status until that decision; do not merge or close the separate contributions solely because these source counts or automated checks pass. The pilot invitation remains a separate draft for Jake to share.
