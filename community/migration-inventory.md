# Migration inventory and ownership map

Baseline: public main at `06e8d93207411941a134d4dbc3608b48d49e7f8a`, before the architecture draft. The [pinned manifest](https://github.com/bruscaj/open-collatz/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/MANIFEST.json) lists 857 payload files. Counts describe tracked release material, not the number of proved results.

## Technical and release assets

| Existing root | Baseline files | Decision |
| --- | ---: | --- |
| lean/ | 505 | Retain pinned projects, source paths, toolchains, inventories and audit entry points. |
| certificates/ | 129 | Retain exact checkers, witnesses and data. Link from mathematical pages. |
| verification/ | 86 | Retain historical receipts and provenance. Never rewrite to suggest a new revision was checked. |
| papers/ | 39 | Retain manuscripts, source and build inputs. |
| scripts/ | 23 | Retain build and coordination tools; adjust only as required for navigation or checks. |
| .github/ | 15 | Retain workflows and forms; add narrowly scoped intake form as needed. |
| tex/ | 3 | Retain registers shared by overview and forcing paper until a separate build-safe migration. |
| Root payload files | 11 | Retain public entry points, overview PDF/TeX, manifest registry inputs, licence and build files. |
| docs/ | 46 | Editorial and navigation material; classify below before moving any file. |

Counts sum to 857. The manifest itself is excluded from its payload listing. Keep `claims.json` canonical; new reading pages reference its existing IDs.

## Editorial ownership

The proposed destinations below are responsibilities, not immediate renames. A file can appear in several generated views but should have one maintained home.

| Existing files under docs/ | Target ownership | Transition |
| --- | --- | --- |
| README.md | Navigation hub | Retain as a compatibility index. |
| general/README.md, general/periodic-forcing.md, general/related-problems.md, general/program-template.md | Research programs | Link existing program descriptions; later migrate or replace with redirects. |
| problems/README.md, problems/b1-capture.md, problems/capture-alternatives.md, problems/m4.md, problems/o3-prime.md, problems/r8.md, problems/r9.md, problems/attempt-template.md | Investigations | First prototype B1; preserve precise problem records and attempt template. |
| blueprints/seven-step-capture.md | Investigation proof dependencies | Keep canonical blueprint; link from dossier and result. |
| tracks/seven-step.md, tracks/perturbation-distance.md, tracks/basin-algebra.md, tracks/inverse-dynamics.md, tracks/forcing-words.md, tracks/related-problems.md | Research investigations and library cross-references | Keep track pages until the corresponding topic has a reviewed replacement. |
| theory/README.md, research-directions.md, related-projects.md | Library topic/reference views and research discovery | Separate established background from unresolved investigations without copying source statements. |
| open-questions.md, roadmap.md, research-programs-progress.md | Research status and task navigation | Keep mathematical roadmap distinct from community/product roadmap. Issues remain live tasks. |
| formalization/README.md, reproduce.md | Shared evidence navigation | Preserve technical instructions; link from Library and Community. |
| start.md, propose-program.md, review.md, reuse-and-credit.md, ai-contributors.md, agent-coordination.md, agent-handoff.md, agent-task-checklist.md, agent-tools.md | Community | Reuse existing guides and templates. Migrate in small PRs only when inbound links are accounted for. |
| quickstarts/README.md, quickstarts/agent.md, quickstarts/first-task.md, quickstarts/ollama.md, quickstarts/openrouter.md | Community onboarding | Preserve working instructions. |
| volunteer-compute.md, volunteer-pilot-progress.md | Community / infrastructure | Keep pilot disabled; retain exact progress history. |
| project-admin-progress.md, site-data-refresh.md | Infrastructure / administration | Preserve operational records and branch-specific instructions. |

The table covers all 46 manifest-listed documentation paths. It does not assert that all inbound links, GitHub issue references, or site routes have already been enumerated.

## Migration checkpoints

1. Add the navigation indexes and pilot pages; change no canonical mathematical source.
2. Inventory inbound references from main, gh-pages, public documentation, issue forms and build/CI scripts for one proposed move at a time. External URLs may need indefinite compatibility links.
3. Replace old editorial pages with clear pointers only after the canonical replacement has been reviewed and checked. Avoid parallel copies with independently maintained status.
4. Rebuild the manifest and run the documentation link checker; use the full suite for source, script, deletion, or uncertain changes per existing CI policy. Do not change verification scope to accelerate a migration.
5. Keep separate changes for the website branch and validate its data-source and navigation contracts. Do not deploy links to draft-only pages.

The current draft establishes steps 1 and the high-level inventory. A full dependency/inbound-link inventory and physical migration are still pending.
