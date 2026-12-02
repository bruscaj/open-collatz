# Open Proof Network: isolated wire-format spike

**Experimental, local only.** The original wire spike below remains pinned to its 2026-12-01 inputs. A separate [2026-12-02 native local rehearsal](../NATIVE_REHEARSAL_20261202.md#open-proof-network-native-local-evidence) uses the current tutorial's exact graph/tooling pins and records real local gate verdicts and unsigned attestations. It uses an exported graph with `--no-diff` to avoid cache traffic; submitted Git path-diff enforcement and hosted isolation are outside that evidence. No account, claim, token, hosted proof submission, external proposal or publication was created. Keep the canonical Open Collatz state and the existing review/credit policies authoritative; do not introduce another task queue.

## Inspected upstream contract (2026-12-01)

- [Pinned graph](https://github.com/thisisanameforsure/open_proof_network_graph/tree/21713088f33a8b8098c722c65842d3d80c4a1e2a), commit `21713088f33a8b8098c722c65842d3d80c4a1e2a`.
- [Contributor guide](https://github.com/thisisanameforsure/open_proof_network_graph/blob/21713088f33a8b8098c722c65842d3d80c4a1e2a/AGENTS.md) and [tutorial gate](https://github.com/thisisanameforsure/open_proof_network_graph/blob/21713088f33a8b8098c722c65842d3d80c4a1e2a/targets/tutorial/gate-spec.json), pinning [network tooling](https://github.com/thisisanameforsure/open_proof_network/tree/38848a84291fae7d3371903b2ce20ed0156e7e2c).
- [Architecture](https://openproofnetwork.org/docs/architecture-decisions.html), version 3.52, and [API routes](https://openproofnetwork.org/docs/routes/). These web views may change; the pinned guide is the wire-contract reference for this spike.
- [Upstream licence and notice](https://github.com/thisisanameforsure/open_proof_network_graph/blob/21713088f33a8b8098c722c65842d3d80c4a1e2a/README.md): code Apache-2.0, record CDLA-Permissive-2.0. Contributions require sign-off; do not assume permission to transfer an independent author's work or identity. The tiny tutorial statement and demonstration proof in the tests reproduce upstream's tutorial for interoperability; no contributor records are copied.

The tutorial gate pins Lean `v4.33.1` and no Mathlib dependency. Open Collatz's [common-futures benchmark](../lean/common-futures-blueprint.md) pins Lean 4.24.0. This difference does not establish that all OPN targets use one toolchain. It does establish that the tutorial is not a faithful apples-to-apples execution of our existing benchmark. Do not upgrade a historical Open Collatz project to make an adapter work.

## Executable first step

`../../../scripts/research_state/opn_bridge.py` accepts an explicitly supplied local snapshot of the two tutorial files, verifies their pinned Git blob identities, preserves the exact theorem header and replaces the one known placeholder. It returns a dry-run envelope containing the native documented `POST /precheck` request (`node_id`, `bundle` mapping graph-relative path to file text). There is no transport or submission function. Its lexical body filter is deliberately narrow, not a Lean parser or a sandbox. The actual upstream gate is required to judge every artifact. The code must not be repurposed to execute untrusted proof text.

From the repository root, after obtaining the public upstream snapshot separately:

```sh
PYTHONPATH=scripts/research_state python - <<'PY'
import json
from opn_bridge import prepare_tutorial
# Replace this path with a local checkout or snapshot of the two pinned files.
preview = prepare_tutorial('/path/to/opn-snapshot',
    '  intro p q hpq\n  exact ⟨hpq.right, hpq.left⟩')
print(json.dumps(preview, indent=2))
PY
python -m unittest discover -s scripts/research_state -p 'test_opn_bridge.py' -v
```

Earlier wire-spike preflight: six unit tests passed (exact native shape, statement drift, gate drift, invalid body table, missing snapshot, symlink escape). Tests use the actual tutorial statement and a synthetic gate fixture. A separate offline smoke test used the actual fetched bytes for both pinned files, matched both Git blob IDs, and generated proof SHA-256 `994692ab1ad9a492ac28a8eb2d88053c5fdf08354dedf3e87f50aafe98725f53`. No Lean executable or direct Git clone was available in that earlier run. Neither the hosted precheck nor the authoritative gate has run. The later local pregate has its own pinned receipt; a passing format test is still not proof evidence.

## Next admission/assembly milestones

| Stage | Needed artifact and hostile control | State |
| --- | --- | --- |
| A: Wire format | Pinned tutorial proof bundle; reject statement/gate byte drift | Offline smoke tested |
| B: Native gate | Pin isolated scratch graph and tooling, run native pregate and replay its verdict; wrong header, unsupported axiom, non-vacuity failure, undeclared dependency | Tutorial local subset passed; wrong header and `sorryAx` rejected. Hosted isolation, Git path-diff enforcement, non-vacuity and undeclared-dependency controls remain pending |
| C: Target admission | Curated exact Lean root, checked definitions, witness, provenance and independent fidelity review; reject wrong model/statement | Not implemented |
| D: Partial assembly | Parent theorem with labelled holes, proved implication, correct local scopes, witnesses and explicit dependencies; reject a weakened parent and cyclic/redundant hole | Native tutorial assembly passed as `artifact-partial` with two named open holes. Common-futures admission, cyclic/redundant-hole controls and live child closure remain pending |
| E: Closure | Reproduce upstream kernel-backed closure after verified child proofs; distinguish resolved target from unchecked prose | Not implemented |
| F: Real comparison | Five common-futures theorems in the same isolated compatible environment as the GitHub baseline and Choir; compare successful checks, cost, duplicated work and reviewer effort | Not run |

The upstream guide describes a partial as an explicit named-hole assembly with approach and licence annotations, and a label and mathematical claim for each hole; the native gate extracts and closes each hole over its scope. Do not fabricate these as accepted graph nodes from our neutral research-state reductions. A speculative crux or variant is a proposed statement with a witness, dependency declarations and appropriate relation evidence, not a proof or a closed parent. Use upstream admission and assembly logic instead of implementing a competing checker.

## Open Collatz pilot decision

Do not publish REL-21 or another unresolved conjecture into an external network yet. First complete the known-mathematics common-futures comparison in an isolated project. Use REL-21 only for a local graph-reading mock: show the conditional B1 reductions, the exact remaining complement obligation, and the recorded guard gap without implying global capture. The first substantive external research trial should be a bounded, source-pinned subquestion whose statement, contribution ownership and review responsibility have been checked. An informed participant must be able to use ordinary GitHub without OPN or Choir. Preserve written arguments, computations, objections and synthesis as contributions, not just proof completions.

Do not add a public OPN button, automated claims, provider credentials, an execution service or an automatic merge policy until the relevant gates and a consenting contributor trial pass. The success criterion is a useful, auditable mathematical contribution with less duplicated effort and acceptable maintainer review cost, not the number of frameworks integrated.
