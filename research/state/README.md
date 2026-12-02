# Research state: read-only interoperability pilot

**Draft, not production infrastructure.** Inspected Open Collatz main at `f8c41af77471fd6af2b8ab4fe9b2f42a9f83f502` (2026-11-30 America/Chicago). Initial development was local; this repository draft introduces no deployed service. The fixtures are source mappings of existing public material, not new mathematical results, independent reviews, real external submissions, or ready tasks.

## Decision

Keep [claims.json](../../claims.json), Lean declarations, assurance receipts and existing issues/PRs authoritative in their respective domains. Add a versioned, source-linked research graph only where the relationships between those objects are useful. Do not create another claim registry, replace the disabled volunteer queue, relocate proof sources, or duplicate assignment state. The [architecture decision](../../community/architecture.md), [contribution pilot](../../community/pilot.md), [review policy](../../community/review.md) and [coordination guide](../../docs/agent-coordination.md) still apply.

The canonical graph and offline previews have no third-party dependencies, credentials, network calls, write-back, scheduler, task reservations, proof acceptance, or automatic closure. The optional [native Choir wire adapter](choir/README.md) reuses Choir in a trusted local checkout with its Python dependencies. JSON is a deliberately small interchange format; evaluate reusable Open Proof Network tooling before committing to a production graph format. Existing Markdown remains the human-facing entry point.

## Version 1 data contract

| Collection | Responsibility | Boundary |
| --- | --- | --- |
| `campaign` | Question, scope, root statement IDs | Not a scheduling campaign. |
| `statements` | Precise statement or explicit candidate specification; evidence references and optional pinned formal declaration | A specification is not a proof. |
| `reductions` | Directed implication from all premises to one conclusion; alternative reductions give OR choices | `source-mapped` means mapped to a historical Lean assembly; it is not a fresh proof check. `candidate` and `rejected` never enter conditional cuts. |
| `obligations` | Work needed for a statement: research, formalization, review or replay | Candidate/open/withdrawn only. Not an assignment or acceptance decision. |
| `evidence` | Typed scope, attributed immutable repository/path/commit, optional claim ID and named declaration/receipt | A historical inventory is not a new run, and a source reference is not proof validation. |
| `attempts` | Attributed records of partial work, obstruction, reproduction or other scoped outcome | An attempt never closes a statement. The fixture includes an imported obstruction, not a newly executed attempt. |

IDs are local to a collection in a campaign; consumers must use campaign, collection, ID and immutable Git revision together. Stable IDs are not a promise of statement equivalence across revisions. Store changes through reviewed Git commits. Before introducing cross-campaign identity, independent submissions, accepted status, or write-back, define revision/supersession, evidence-to-exact-statement linkage, consent, provenance, idempotency, acceptance and conflict rules. Do not infer resolution from a merged PR, a successful build, or a task state.

The validator checks closed field sets, IDs, references, supported enums, full commit pins, lexical paths, declared historical Lean references and acyclicity of source-mapped proof directions. It does **not** fetch or authenticate the named sources, validate Lean statements/axioms, establish statement fidelity or validate mathematical implications. No automatic acceptance field exists. Existing registry IDs can be checked with `--claims claims.json` in a checkout. The test suite uses a minimal synthetic registry for this path; the actual two claim entries and four named historical inventory declarations were separately inspected from the public pinned revision.

## Pilot data

- [REL-21](pilots/rel21.json): root global normalized capture, `B1Obligation`, complementary `B1FinalObligation`, and a candidate descent approach. The historical conditional assemblies are mapped to `global_capture_of_b1_alone`, `full_b1_of_final_obligation`, and `global_capture_iff_final_obligation`. The recorded guard gap at t congruent to 19 modulo 128 does not refute capture. See the [source-linked result](../../library/results/REL-21.md) and [investigation](../investigations/seven-step-capture.md).
- [REL-03](pilots/rel03.json): the proposed finite parity prefix-preservation specification, with the recorded signed parity lift and written reduction. It is deliberately not represented as an elaborated Lean signature. The first task is an overlap search and statement freeze, not a new proof claim. See the [source-linked result](../../library/results/REL-03.md).

## Reproduce locally

From the repository root (Python 3.10+; no dependencies):

```sh
python3 -m unittest discover -s scripts/research_state -v
python3 scripts/research_state/model.py research/state/pilots/rel21.json --claims claims.json validate
python3 scripts/research_state/model.py research/state/pilots/rel21.json cuts global-capture
python3 scripts/research_state/model.py research/state/pilots/rel03.json preview choir
python3 scripts/research_state/model.py research/state/pilots/rel21.json preview opn
```

The cut command preserves the required leaf set and the assembly IDs, including direct proof choices and distinct assemblies with the same leaves. It does not close proven nodes (no trusted acceptance workflow yet), rank work, optimize cost or remove dominated routes. It rejects cyclic source-mapped edges and fails explicitly at the enumeration cap rather than silently truncating. Small DAGs only; a large production graph requires a separate algorithm and resource limits. Candidate/rejected relations are retained in the input and export, but never used for closure.

## Crosswalk and pilot plan

| Canonical object | GitHub baseline | Choir | Open Proof Network |
| --- | --- | --- | --- |
| Statement | Named source, issue/claim links | Overseer-authored typed node, exact placeholder | Target/node formal statement and gloss; fidelity admission |
| Reduction | Source-linked conditional proof | Planner/decomposition, ratified worker reduction | Kernel-checked assembly with explicit holes; alternate routes |
| Obligation | Bounded issue with acceptance scope | Task issue on the selected ready node | Frontier node, or separate review/annex route |
| Attempt | Existing attempt/PR/handoff | Worker PR, lease and review lifecycle | Postmortem, partial assembly, alternate proof or appropriate annex |
| Evidence | Claim registry, pinned source and receipt | Deterministic gate verdict plus review | Graph merge/attestation, separately tracked fidelity and evidence |
| Attribution | Existing repository/history/credit policy | Contributor account | Identity and ledger, subject to its admission and privacy policy |

This is a conceptual crosswalk, not a native wire-schema implementation. [Choir's orchestrator playbook](https://github.com/Weber-GeoML/Choir/blob/main/docs/agents/ORCHESTRATOR.md) explicitly permits an external plan representation: the orchestrator needs structure and status, and the default roadmap is not parsed by Choir code. Its native `choir orch create-task`, intake parser, lease arbitration and trust gate should be reused rather than reimplemented. Native issue creation must remain off until a pinned isolated test passes. [Open Proof Network's architecture](https://openproofnetwork.org/docs/architecture-decisions.html) documents AND/OR routes, sufficient sets, checked assemblies and attempt artifacts; its [API routes](https://openproofnetwork.org/docs/routes/) cover service operations. Its formal-first graph admissions, signed attestations, revisions, and contribution rules are stronger than this local neutral metadata. Never translate a local `source-mapped` marker into an accepted OPN proof or a Choir gate pass. [LeanArchitect](https://github.com/hanwenzhu/LeanArchitect) extracts annotated declarations and proof dependencies; assess a compatible version against the actual pinned Lean projects, without upgrading a historical proof tree simply for documentation.

The `preview` commands generate a non-native neutral handoff with all graph objects, scoped briefs and explicit blockers. They never send requests. Both Choir and OPN preview outputs are blocked; source links and human-readable specifications alone are insufficient for publication.

The [isolated OPN wire adapter](opn/README.md) can prepare a pinned tutorial precheck request offline. Native admission, assembly and gate execution remain untested. The [Lean bridge](lean/README.md) freezes the five-theorem reproduction benchmark. The [Choir adapter](choir/README.md) now implements pinned native wire serialization and intake, with the local smoke-test limitations documented there. It does not yet execute native workflow gates or publish anything.

### Execute the comparative pilot only after prerequisites

1. Inspect the current public inverse project and active #23 work for semantic overlap. Pin exact Lean and dependency versions, freeze 3–10 small signatures including shared dependencies, and construct a separate disposable project using already-understood mathematical results for the comparison. If REL-03 is already covered, select another bounded known development. Keep the unresolved REL-21 question out of benchmark proof claims.
2. Check LeanArchitect version compatibility and generate a real dependency view of that pinned project; verify actual declaration names, imports, statements and axioms. Keep this separate from the existing inventory.
3. Establish GitHub-only baseline; prepare a pinned Choir clone and use its native task builder/parser and gate in an isolated repository. With explicit authorization and consenting contributors, test claim, conflicting claim, release, wrong statement, rejected proof, partial decomposition and valid submission. Leave all main-repository automation disabled.
4. Inspect OPN's pinned public tooling schemas, admission and licensing; test an isolated compatible graph if supported. Map the same exact statement and assembly, then test alternate reductions, fidelity failure and an honest failed attempt. Do not post a live research target without authorization.
5. Compare statement fidelity, accepted proof results, duplicate work, contributor setup time, human review minutes, compute/CI usage and preservation of partial attempts. Record exact denominators and source pins. Only integrate the proven useful pieces. The current project is not yet a user-tested network.

## Integration and continuation

The three-sprint prototype was initially prepared outside the repository because direct GitHub cloning was unavailable. The publication draft adds the source-linked pilot files and a read-only regression/registry check to the existing verification entry point. Local replay discovered 61 tests (60 passed, one optional full-checkout Choir test skipped). The exact-payload manifest is updated from the pinned base and the changed bytes; full checkout manifest replay and full repository CI remain required before merge. No production navigation, workflow configuration, formal source, claim catalogue, volunteer queue or external service is changed. The draft remains a reviewable prototype, not a production deployment.

## Sprint 2: pinned Lean bridge and benchmark

See [Lean bridge and benchmark notes](lean/README.md) and the [generated declaration blueprint](lean/common-futures-blueprint.md). This addition preserves the original research pilots and distinguishes a source-inspected theorem dependency graph from conditional mathematical reductions. It prepares a disposable reproduction benchmark and a separate LeanArchitect documentation overlay, without modifying existing Lean sources. Native Lean builds and LeanArchitect extraction remain pending; the separate Choir wire smoke test is documented in the next-stage pilot.

## Consolidated source release candidate

The source release candidate in PR #87 integrates the formal-mathematics navigation (#83), research-state and Choir pilot (#85), and the isolated OPN wire-format spike (#86), retaining their source history. The [formalization relationships](../../library/formalization-links.md), [distribution design](../../community/distribution.md) and [bounded allocation pilot](../../community/allocation.md) are read-only consumers of this graph. Their output is not proof acceptance or task readiness. The research-state validator now recognizes the same uppercase canonical claim-ID families as the reference catalogue; when the canonical registry is supplied, membership is required. External references are not canonical claim IDs. All original pilot fixture bytes and mathematical evidence are retained.

The snapshot workflow now tests the installed research-state model, both actual campaigns and the full registry together with the reference, discovery and allocation tests. It no longer needs to check out a separate pilot revision. Its documentation/manifest check and metadata regression do not replace the full release gate. Native external framework gates, actual users and independent human review remain separate requirements.

## Framework-first starting point

Use the [first native framework session](START_HERE.md) for the small Choir starter, OPN tutorial and LEVER evaluation boundary. Advanced research-state and allocation experiments are not launch prerequisites. No live framework project has been activated.
