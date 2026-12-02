# Architecture decision: navigation first, shared evidence infrastructure

Status: proposed, staged transition. The existing repository is the source of truth; this draft adds navigation, pilot pages and a small editorial relocation. No mathematical evidence artifacts are relocated.

## Decision

Organize the project around three user-facing layers:

- `library/`: consolidated, readable mathematical knowledge. Topic pages explain and link canonical claims and evidence.
- `research/`: programs and investigations. Programs coordinate objectives and people; investigations contain questions, studies, methods and attempts.
- `community/`: contribution, review, external result intake, synthesis and development policy.

Retain the technical roots:

| Location | Responsibility |
| --- | --- |
| `lean/` | Formal definitions, statements, proofs, reusable libraries and their pinned Lake projects. |
| `certificates/` | Exact computational witnesses, checkers and mathematical data. |
| `verification/` | Source-pinned assurance records, independent replays and receipts. |
| `papers/` | Manuscripts and their build inputs. |
| `scripts/` | Shared build, verification and orchestration tooling. |
| `.github/` | CI, forms and collaboration configuration. |

Keep `claims.json` as the existing claim-to-evidence registry. Keep historical file paths, theorem names, toolchains, hashes and public URLs intact during this phase. Root overview files, `tex/` and `docs/` remain until a scoped migration demonstrates safe replacement. The website remains on its existing gh-pages branch.

One Lean directory does not mean one Lean project. Reuse compatible definitions and libraries when justified, but do not merge incompatible pinned projects or rewrite historical assurance. External Lean projects may remain independently hosted and referenced by immutable revision.

## Formal mathematics as shared infrastructure

The [formal mathematics map](../library/formal-mathematics.md) is the maintained reading entry point to the existing Lean projects, their exact declaration inventories and assurance records. It supports direct formal research, formalization of written mathematics, independent proof registration and incremental library development. A shared library means compatible, reusable mathematical interfaces and source-linked results, not an obligation to merge different pinned projects. The claim registry continues to record written claim correspondence rather than duplicate every helper declaration. Keep research open to non-Lean contributions and distinguish precise statements of open problems from checked proofs.

## Alternatives considered

| Alternative | Benefit | Reason not to choose now |
| --- | --- | --- |
| Artifact-first only (current technical layout) | Reproducible builds | Readers must reconstruct mathematical context across artifact types. |
| Everything inside each program | Self-contained programs | Shared lemmas and checkers risk duplication; cross-program reuse and assurance get harder. |
| One evidence directory | Fewer roots | Lean is also a mathematical library, not merely evidence; moving pinned paths has real cost. |
| One repository per program | Independent governance | Review, versioning and integration overhead are premature. |
| Atomic knowledge graph/database | Structured dependencies | A small set of stable IDs and source-linked Markdown is sufficient initially. |

The chosen model centralizes maintained infrastructure while distributing research leadership. A navigation hierarchy is not a proof dependency graph: cross-links express mathematical relationships. Keep a single authoritative statement and preserve evidence scope at every link.

## Migration rules

1. Inventory public assets, IDs, build references, website links, issue references and evidence receipts before moving anything.
2. Establish the three navigation roots using links to existing canonical material. Do not copy complete mathematical arguments into new indexes.
3. Pilot one consolidated topic and one investigation (seven-step capture is a candidate); review exact statements and links. Use the current registry rather than a second independent database.
4. Move editorial material only when there is a clear owner, old-path compatibility or redirect plan, and link/build/manifest regression checks. Avoid moving mathematical source in the same PR.
5. Consider technical reorganization separately, only when actual reuse or maintainability justifies it. Preserve source-pinned receipts and run the applicable gates.

Maintain the exact-payload manifest, and extend documentation link checking to the new Markdown roots. Changes to scripts, mathematical artifacts or workflows retain the conservative full CI scope. No evidence tiers or mathematical statements are changed by this decision.
