# Branch policy: one canonical source, scoped contributions

Proposed maintainer standard, December 2026. Use ordinary GitHub workflows, not a new branch registry or scheduler. The public project welcomes independent work and does not require permission to investigate mathematics or create branches in a personal fork. Permission to change the shared repository is separate from permission to contribute.

## Permanent references

| Branch | Role | Expected changes |
| --- | --- | --- |
| `main` | Canonical source, library, research records and project policies | Reviewed source PRs; existing scoped and release verification |
| `gh-pages` | Published website | Reviewed site PRs; existing browser and publication checks |
| `site-data` | Generated source-pinned website snapshot | Existing reviewed publisher only; preserve optimistic SHA check |
| `volunteer-state` | Reserved state for the disabled volunteer pilot | Existing bounded coordinator only after activation; preserve SHA/lease protocol |

Keep these four references. Do not create permanent dev, QA or prod branches. QA occurs on the proposed revision via CI and review; release tags pin citable snapshots. Never force-push or delete permanent branches. A merge to main does not promote a conjecture or partial argument to a theorem. Maintain exact claim scope, evidence and attribution separately.

A native Choir project belongs initially in an explicitly authorized isolated scratch repository. OPN and LEVER experiments can remain local or isolated. General algorithmic research and theoretical architecture planning belong in CCA rather than multiplying branches in Open Collatz. Do not apply Open Collatz branch names or policy to an independent project's repository.

## When to create a branch

Before publishing a branch, identify a single deliverable, its current target base, the issue/claim or concrete change, the owner of the attempt, overlap with existing work, and the relevant acceptance checks. Search open and draft PRs and existing declarations first. Reuse the current branch and PR for revisions, review fixes, CI retries, resumed sessions, handoffs and model changes. Do not create a new branch simply because another agent starts a session.

- Ordinary contributors: use their own forks and local branches/worktrees. A small correction can go directly to a PR; substantial research should be coordinated in an issue or draft PR. No separate issue is required for a typo.
- Maintainers and authorized agents: create a central branch only when a distinct deliverable benefits from shared review, GitHub CI or coordinated integration. Start the integration workspace from the appropriate current target revision and publish one linked draft or review-ready PR only when there is a coherent contribution. For formalization, follow the integrated-verification procedure below. If an existing PR is the same scope, update it.
- Parallel attempts: use separate workspaces and distinct scopes; deliberately independent checking of the same theorem is allowed when its independence and purpose are recorded. Never have two workers overwrite a shared branch. A fork experiment need not be published.
- Stacked work: exceptional, for a genuine dependency. Record the parent PR and exact base; do not delete its branch while a child still targets it. Prefer one scoped PR rather than a chain of speculative PRs.
- A release or integration branch is temporary and has a concrete named release or set of component PRs. Delete it after review, release and dependency reconciliation. No standing staging branch.

## Lean contributions: integrate results, not worker branches

A branch in the shared project is an integration and review surface, not a task queue, agent session, proof attempt, or build receipt. Default to local work. A contributor's own fork is their workspace; independent research and proof review do not require an upstream branch. The following is the default for coordinated formalization work, including our own agents:

1. Define the mathematical deliverable: exact target declarations or a cohesive batch, base commit, affected Lean project and pinned toolchain, scope/assumptions, and one integration owner. Reuse a matching existing PR. Do not start a branch for every lemma, worker, proof strategy, retry, or resumed session.
2. Workers use local commits or isolated worktrees and return a scoped patch or commit range, source pins, checks, unresolved obligations, credit and handoff. They can compile small targets repeatedly. Do not push a remote branch or open a PR for each attempt; publication requires authorization for that contribution. If a worker is using a separate machine, an agreed fork branch or a durable shared patch may be necessary to exchange the artifact. Preserve unique partial work before cleaning a workspace.
3. The integration owner reviews compatible attempts, selects the useful changes, reconciles duplicate declarations and shared imports, and assembles them in one local candidate workspace on the intended current base. Only publish one scoped integration branch/PR when the result is coherent and useful for review or verification. Avoid a giant batch that mixes independent deliverables; a standalone, meaningful lemma or independent review may be its own contribution. A draft PR is an exception when shared review or remote CI is genuinely necessary, not the default publication path for every experiment. Revisions and CI retries update that same PR.
4. Before acceptance, verify the exact integrated candidate with the relevant project-specific commands and existing CI. If the base advances or the integration changes, check the new merge candidate. A worker's isolated successful build is preliminary evidence, not evidence that all the work composes. The final branch contains reproducible source and evidence metadata; do not commit build caches, generated Lean binaries, or raw agent transcripts. Keep verification receipts linked to the exact tested commit.
5. Accept only the mathematical scope supported by the integrated checks and review. Useful partial results, negative attempts, source mappings, or explicitly conditional statements can be recorded as such; never call a target proved just because it elaborates or its file builds. Retire the candidate branch after acceptance and dependency checks.

### Final integrated verification

Use the project's existing [formalization guide](formalization/README.md) and [Lean verification instructions](../lean/README.md#reproduce-the-checks), not a replacement test harness. For the affected projects:

- Use the recorded toolchain and locked dependencies; build cleanly from the source candidate, with no borrowed ambient build products.
- Check the intended mathematical statement and assumptions, not just the declaration name. Preserve existing definitions and theorem types unless a separately reviewed change is intended. Verify coverage of new modules in imports, source registration, inventories and audit entries.
- Inspect axiom dependencies, including transitive dependencies; do not accept a completed theorem that depends on sorryAx, a new unauthorized axiom, or an unproved obligation disguised as a proved result. A theorem conditional on explicitly stated hypotheses is a different, potentially valid contribution.
- Compare the existing verified inventory and assurance baseline; run the applicable independent replays, regression and hostile checks. Regenerate inventory and manifest only through their documented procedures. The four-project legacy verifier does not replace the other package-specific gates.
- Keep one acceptance record naming the intended statement/declarations, exact candidate and base, toolchain, clean build, axiom/inventory audit, observed CI status, reviewer and limits. Record any incomplete or skipped checks as such. Preserve the existing required release checks.

For the first local pilot, practice this with a small agreed proof batch: one integration owner, local worker attempts, one candidate PR if an upstream contribution is wanted, and one final clean verification of the combined source. Reproducing already-established mathematics in the isolated framework sandbox is a workflow test, not new public research. Use Choir's native task/PR mechanism inside that sandbox as needed; it need not create a matching branch in Open Collatz. Do not add a separate permanent Lean integration branch, custom gate or mandatory central intake service at this stage.

## Names and targets

For new shared branches, use lowercase descriptive names of the form `<kind>/<issue-number>-<slug>` when a relevant issue exists, or `<kind>/<slug>` for a small standalone change. Name the deliverable, not the person, model, session, sprint number or agent. One prefix is sufficient.

| Prefix | Example | Intended PR target |
| --- | --- | --- |
| `research/` | `research/7-b1-complement-guard` | main |
| `formalization/` | `formalization/23-prefix-parity` | main |
| `site/` | `site/trajectory-clock-labels` | gh-pages |
| `docs/` | `docs/result-citation-guide` | main |
| `fix/` or `feature/` | `fix/inventory-validation` | appropriate source or website base |
| `pilot/` | `pilot/common-futures-native-check` | isolated scratch project, or main for a reviewed inert fixture/runbook |
| `admin/` | `admin/branch-policy` | main |
| `release/` | `release/research-snapshot` | main, only if integration genuinely needs it |

Names are advisory in forks. Existing names and active PRs are grandfathered; do not rename existing branches merely to satisfy a style convention. Do not create placeholder branches for prefixes. Use native framework naming where it owns the task workspace. Never submit ordinary contributions to site-data or volunteer-state.

Example for an ordinary contributor with an existing fork clone and upstream remote:

```sh
git fetch upstream
git switch -c formalization/23-prefix-parity upstream/main
# Make one scoped change, verify it and commit.
git push -u origin formalization/23-prefix-parity
```

Open a PR from the fork to upstream main, with the issue and relevant claim, baseline, evidence and limits. For website-only changes, start from upstream/gh-pages and select gh-pages as base. Do not use the example issue as a claim that the task is vacant.

## Review, retain, retire

A branch is a work surface, not the record of mathematical merit. Keep durable attempts, negative results, receipts, source pins and handoffs in the relevant PR/issue and tracked documents. Record a terminal outcome before retiring unfinished work. Preserve unique work in a durable reviewed artifact or retained archival reference before removing its last branch; a bare SHA in a note is not a guarantee of indefinite Git retention.

After merging or closing a PR, check its final head and base, any stacked dependents, references from active work and remaining unique commits. Retire only after the owner or maintainer has reconciled those dependencies. An ancestor test establishes containment in a named target; squash/rebase merges require checking the accepted PR and actual content rather than ancestry alone. Never infer abandonment or safety of deletion just from age, a stale comment, or a divergent branch. Do not bulk-delete. Ask about inactive work when reviewing open PRs; do not impose automatic age-based cleanup.

## GitHub settings to confirm before enforcement

Ordinary outside contributors work in forks. Limit shared-repository write access to trusted maintainers/agents with a concrete need. Keep existing branch protections and assurance gates; inspect them before changing settings. Review-only access and issues suffice for most contributors.

- For main and gh-pages, require PR-based review and the existing checks applicable to that target, and prevent branch deletion and force pushes. Preserve merge commits where component research histories matter; do not require linear history by default. A solo maintainer should not introduce an impossible second-person approval requirement before an independent reviewer is available. Keep mathematical independent-review status honest.
- For site-data and volunteer-state, protect against deletion and force pushes without requiring ordinary PR updates: their existing trusted workflows use direct SHA-checked writes. Verify allowed writer/automation behavior before activating restrictions. Do not broaden write privileges or activate volunteer compute as part of branch policy.
- Review automatically deleting merged head branches in GitHub Settings > General > Pull Requests. Enable it only after resolving active stacked PRs and ensuring permanent/service refs cannot be deleted. This setting does not clean existing branches or enforce deletion in a contributor's fork.
- Prefer these native access controls and review over a regex gate for fork branch names. No new CI workflow, scheduled janitor, push restriction, or paid GitHub plan is required by this policy.

The [GitHub ruleset documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) and [head-branch cleanup documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-the-automatic-deletion-of-branches) describe the relevant settings. A follow-up read-only audit of the repository's live rulesets and branch metadata on December 1, 2026 found:

| Branch | Actual ruleset | Required status checks | Remaining action |
| --- | --- | --- | --- |
| main | [Research review and verification](https://github.com/bruscaj/open-collatz/rules/28351342), active | evidence and nine external verification contexts | Retain unchanged |
| gh-pages | [Website review and browser checks](https://github.com/bruscaj/open-collatz/rules/28388957), active | browser | Retain unchanged |
| site-data | No protection indicated by branch metadata | None | Add deletion/force-push protection |
| volunteer-state | No protection indicated by branch metadata | None | Add deletion/force-push protection |

Both existing rulesets require PRs and review-thread resolution, prohibit deletion and non-fast-forward updates, have no listed bypass actors, and require zero approving reviews. The default branch is main; automatic head-branch deletion and automatic merging are disabled; merge commits are allowed. Do not replace the two rulesets or reduce existing verification checks. Classic branch protection details were inaccessible to the integration (403), but the individual active rulesets were read successfully. The two generated-state writers on main use direct Contents API PUT updates with the current blob SHA, so do not impose PR requirements, restrict ordinary fast-forward updates, or grant bypass rights to them.

### Minimal remaining settings change

A maintainer with repository administration write permission may create one additional active branch ruleset named Generated state branch safety in [Settings > Rulesets](https://github.com/bruscaj/open-collatz/settings/rules), matching exactly site-data and volunteer-state. Enable only Restrict deletions and Block force pushes. Leave bypass actors empty, other restrictions disabled, and existing rulesets untouched. Alternatively, from an authenticated local GitHub CLI session, first check for an existing rule with the same scope/name; if absent, use the [repository rulesets API](https://docs.github.com/en/rest/repos/rules#create-a-repository-ruleset):

```sh
gh api repos/bruscaj/open-collatz/rulesets \
  --jq '.[] | {id,name,enforcement}'
# Run once, only if no equivalent rule already exists.
gh api --method POST repos/bruscaj/open-collatz/rulesets --input - <<'JSON'
{
  "name": "Generated state branch safety",
  "target": "branch",
  "enforcement": "active",
  "bypass_actors": [],
  "conditions": {
    "ref_name": {
      "include": ["refs/heads/site-data", "refs/heads/volunteer-state"],
      "exclude": []
    }
  },
  "rules": [
    {"type": "deletion"},
    {"type": "non_fast_forward"}
  ]
}
JSON
```

Inspect the returned rule ID and reread its configuration. Observe the next normal snapshot-publisher run for successful update; do not enable the volunteer pilot just to test a settings change. The rule protects history but does not make these branches writable only by their automation: existing repository write permissions still apply. No need to add a creation restriction or a naming-regex rule; ordinary contributors lack upstream write access by default. Keep automatic deletion off until the open stacked and historical branches have been reconciled. These are the only proposed live settings changes at this scale. The connected GitHub tools expose ruleset reads but no ruleset mutation; the additional rule has not been created.

## Initial maintenance review (2026-12-01)

At inspection, Open Collatz had 33 branches: four permanent, twelve heads of open PRs (#30–33, #50, #68, #83–88), and seventeen other branches. Of those seventeen, the following five were contained in their intended target at the time of comparison:

| Branch | Target |
| --- | --- |
| `design/open-collatz-library-research-community` | main |
| `design/site-library-community` | gh-pages |
| `fix/external-rate-ci-resilience` | main |
| `release/research-update-2026-11-29` | main |
| `research/external-problem-audit` | main |

These are **retirement candidates, not deletions or approvals**. Recheck their heads, active references and owner intent before deletion. The other twelve diverged from the selected target; a previously squashed PR can still look divergent. Retain until each is reconciled. In particular, confirm whether ci/integration-preview is still used by a workflow. Do not clean up the component drafts #83/#85/#86 while the consolidated #87 is unresolved; #84/#88 are separate website work. This dated inventory is a baseline for discussion, not a second branch registry or a live list.

## Follow-up branch audit (2026-12-07)

Read-only classification at main `eff4ba249f793d2798b4f9395beb2c6b42ae7486` and gh-pages `001db8cce335983734f0c8590d191c3b5c0e1dfd`, using 69 upstream branch refs and the 99 returned PR records. Eight open PRs target main; seven have upstream heads and #119 is contributor-fork work. No currently open PR in the retrieved set uses another topic branch as its base. This does not check all local worktrees or external links.

| Disposition at inspection | Count | Action |
| --- | ---: | --- |
| Permanent main, gh-pages, site-data, volunteer-state | 4 | Retain. |
| Upstream heads of open PRs | 7 | Retain through review/integration. |
| Exact current head matches merged PR | 48 (34 main, 14 gh-pages) | Candidates only. Check ancestry, citations, workflow references and owner intent before retirement. |
| Other closed PR heads | 7 | Distinguish parked/superseded from integrated-through-another-release; preserve unique and stacked work. |
| No matching PR in retrieved records | 3 | Inspect provenance and purpose; do not infer abandonment. |

The first six recent maintenance candidates have individually verified containment:

| Branch | Accepted PR | Intended target | Exact branch tip |
| --- | --- | --- | --- |
| `docs/symbolic-dynamics-source-review` | #128 | main | `9c8333a7980f00c20f13934f1195d244eecfef3a` |
| `docs/project-maintenance-plan` | #125 | main | `503c35e74164135670d8ea89e0135017b81aae3c` |
| `fix/research-replay-ci-scope` | #121 | main | `11509cc9a34e40079587c7fac6b801cb36850cf7` |
| `site/refresh-literature-pinned-links` | #129 | gh-pages | `e5f023ebe8a03519b291f3668084f9594d6938a5` |
| `site/review-first-agent-briefs` | #126 | gh-pages | `0ae81ef7970273d36dfa4c0d54ad6c3f1972ddd7` |
| `site/first-contribution-discovery` | #124 | gh-pages | `bde3f5598b274749248fccde7fe354ed37abdec5` |

Each comparison of the exact tip to its target returned behind=0 and the tip as merge base. A broader per-branch comparison exceeded the available tool-call budget; do not interpret the 48 matches as a complete ancestry audit. No inbound-reference or owner-clearance audit is claimed yet. The six are the first small retirement review batch, not deletion approvals.

Closed #92 and #94 (inverse-rank and uniform-partner migration branches) are also individually contained in main through the integrated release despite unmerged status on their own PRs. Keep their stacked source links until reconciled. Closed #50, #85–87 and #90 remain historical/parked work; do not delete their references because they are closed. Of the unmatched branches, `codex/phase-two-shrink-lap` is contained in main; `ci/integration-preview` and `contribution/ollama-validation-20261129` each diverge from main (two and three unique commits respectively at the inspected tips). Inspect their workflow/validation evidence before disposition. Preserve them meanwhile.

Next: complete a branch-name inbound-link/workflow audit for the six verified maintenance candidates, replace any live links with durable accepted source pins where appropriate, recheck exact tips and owner intent, then consider retiring that small batch. Reuse native GitHub PR/branch views and this policy; do not create a parallel branch database or automated janitor. The four permanent refs and contributor forks are outside cleanup. No deletion, force-push, automatic deletion setting, or ruleset change was performed.
