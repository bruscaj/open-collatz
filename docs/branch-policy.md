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
- Maintainers and authorized agents: create a central branch only when a distinct deliverable benefits from shared review, GitHub CI or coordinated integration. Create the branch from the appropriate current target revision and open one linked draft or review-ready PR when there is a meaningful artifact. If an existing PR is the same scope, update it.
- Parallel attempts: use separate workspaces and distinct scopes; deliberately independent checking of the same theorem is allowed when its independence and purpose are recorded. Never have two workers overwrite a shared branch. A fork experiment need not be published.
- Stacked work: exceptional, for a genuine dependency. Record the parent PR and exact base; do not delete its branch while a child still targets it. Prefer one scoped PR rather than a chain of speculative PRs.
- A release or integration branch is temporary and has a concrete named release or set of component PRs. Delete it after review, release and dependency reconciliation. No standing staging branch.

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
