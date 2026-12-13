# Pilot release checklist

Prepared 2026-12-02; **historical cutover checklist, not the current merge queue.** The foundation and minimal source/site releases (#80, #81, #83, #84, #88, #89) have merged. The later contribution simplifications are maintained through the existing [community roadmap](ROADMAP.md) and [maintenance ledger](../docs/project-admin-progress.md). #87 remains parked, #30 is optional review work, and #68 governance adoption is deferred. Do not repeat the cutover instructions or historical theorem counts below.

The remaining participant gate is an actual consenting first-visit trial through [#26](https://github.com/bruscaj/open-collatz/issues/26), with a source-only or local result allowed. The [pilot scenarios](pilot.md), first-round stopping points and actual-use record below remain useful. Check deployed navigation and current capacity; no participant or outreach is claimed.

## The release to review

The following is the original dated plan, preserved for release provenance.

Invite a small first group to explore the mathematics and try one bounded contribution. The recommended first round is 3–5 consenting participants across reading, written mathematics, formalization and review. This is a capacity proposal; no participants or reviewers are booked.

| Component | Candidate | Release role |
| --- | --- | --- |
| Source, intake and credit | [#83](https://github.com/bruscaj/open-collatz/pull/83) | Maintained formal-mathematics guide, three intake routes, attribution and reuse guidance. Includes the governance work from #89. |
| Website and exploration | [#84](https://github.com/bruscaj/open-collatz/pull/84), integrating [#88](https://github.com/bruscaj/open-collatz/pull/88) | Accessible reading, static formalization examples and bounded interactive exploration. Must work with the minimal #83 source. |
| Existing proof contribution | [#30](https://github.com/bruscaj/open-collatz/pull/30) | Separately reviewable Lean integration. Its inclusion is optional for this pilot. Preserve the independent signed-coordinate work in #33. |
| Experimental research infrastructure | [#87](https://github.com/bruscaj/open-collatz/pull/87) | Separate research track. Native framework trials, discovery projections and volunteer execution are not prerequisites for this release. |

The foundational source and website releases, [#80](https://github.com/bruscaj/open-collatz/pull/80) and [#81](https://github.com/bruscaj/open-collatz/pull/81), are already merged. Do not restart that cutover or create another release branch. Use the existing integration owners and [branch policy](../docs/branch-policy.md).

## Evidence available before release

The PR checks and review records are the authority for their current heads. A passing earlier revision is useful evidence, but does not approve later changes.

| Checkpoint | Observed evidence | Limit or next gate |
| --- | --- | --- |
| Source baseline | At #83 revision `d1586202a7f921ad60bb7c679d7974400561b916`, `python3 scripts/scoped_ci.py docs` passed the 884-file manifest and relative Markdown target checks. `python3 scripts/verify.py --mode quick` passed the manifest and all 17 quick checks, including hostile controls. | Quick mode does not run the full Lean/manuscript suite or exhaustive impulse censuses. Recheck the manifest and links after these release documents; require the selected hosted workflow on the final source head. |
| Intake and mathematical references | All six issue forms parse as YAML. The three new routes were walked through with mock inputs. REL-03/REL-21 formalization links match the pinned source and distinguish supporting, equivalent and conditional statements. | Source inspection is not live GitHub form rendering, independent human review or an actual external intake. |
| Lean contribution | #30 at `5641a17344417ff6e2c6affa587ba84408cdd114` passed the full [verification run 46945428119](https://github.com/bruscaj/open-collatz/actions/runs/46945428119). The full-evidence job checked that exact revision, including pinned Lean builds and axiom inventory, certificates and manuscript reproduction; all nine external supporting jobs and the aggregate gate passed. | Human review of the integrated theorem and scope remains separate. Do not represent #33 as redundant merely because the normalized shrink statement is checked. |
| Website | #84 and #88 contain complementary changes; the combined candidate must pass its own required Website checks and visual inspection. | Separate green runs on their earlier heads do not verify the combined candidate. Record the final commit and result in #84. |
| Participants and reviews | Internal source walkthroughs provide mock dispositions and identify overlapping starters. | No actual participant trial, external result acceptance or independent human mathematical review is claimed. |

The pilot source at `0780cf9a9cd01d9fe9e4f4f36a460a2a1ad93df7` records 825 named legacy theorems. The [local starter integration candidate](../verification/agent_trials/starter-integration/README.md) retains the separately scoped #30 and #33 declarations, bringing its inventory at `0c291176ec5ce18a2b3746db5b9a28dfe8201c86` to 827, including 626 in frontier. Its [typed coordinate-bridge follow-up](../verification/agent_trials/starter-integration/coordinate-bridge.md) adds twelve supporting declarations, for 839 total and 638 in frontier; this remains a separate review candidate. Keep current overviews and any regenerated snapshot consistent with the source actually accepted. Preserve historical counts and source-pinned statements at their original revisions. Do not fold the proof integration into the pilot solely to make a tally larger.

## Cutover order

1. **Freeze the candidates for review.** Check the latest source and website bases, preserve the merged contribution histories, and record the exact candidate SHAs in their existing PRs. Confirm all required checks pass, resolve review threads, and have the maintainer accept the release scope and available initial triage capacity. The CI scope selector must keep its existing conservative behavior.
2. **Merge the approved source candidate #83.** Verify the maintained library and community paths on `main`. Open the actual [formal-result](https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml), [independent-result](https://github.com/bruscaj/open-collatz/issues/new?template=independent-result.yml) and [formalization-link](https://github.com/bruscaj/open-collatz/issues/new?template=formalization-link.yml) forms. Check readable labels and required fields; confirm participation choices are optional where present and the documented no-selection disposition is inquiry. Use preview/navigation without posting a test issue. Record the checked revision and any UI defect in #83.
3. **Refresh the source-pinned website data.** Use the existing `Refresh public website data` workflow on `main`, or its authorized equivalent, to update `site-data`. Use the established website snapshot procedure to refresh the bundled fallback. Preserve the snapshot's real timestamp and source revision. Validate the payload against that revision; a copied historical snapshot is not a fresh collection.
4. **Finish website verification and publish the approved #84 candidate.** Include #88's exploration changes and the minimal-source compatibility fix. Rerun Website checks for a snapshot or source edit. Verify the actual source links now resolve on `main`, inspect desktop and mobile views, and publish through the existing `gh-pages` procedure after approval.
5. **Walk the live path once.** Start from [opencollatz.com](https://opencollatz.com/), find a topic, run a small exact example, read its scope, find a cited declaration and follow each contribution route. Repeat the key route with JavaScript disabled and on a narrow screen. Check fallback messages and that no draft-only source or #87 projection is needed. Record live URL, source/site revisions, observation and any unresolved defect in #84. A regression blocks the affected announcement route until corrected.
6. **Refresh the existing invitation and invite the first group.** Review the current comments and PRs linked from [pilot issue #26](https://github.com/bruscaj/open-collatz/issues/26), then replace its stale starter menu before sending the approved [pilot announcement](pilot-announcement.md). Its original #3/#4/#5 menu has overlapping work; an open issue is not evidence of availability. Keep the same coordination issue, and state only tasks whose inputs, stopping point, overlap and review capacity have been checked. Publishing that update and sending invitations are separate release actions, not effects of this document.

If the website release is delayed, keep the existing site available while the candidate is fixed. If a new page or route fails after cutover, use the existing branch history to prepare a small corrective or revert PR, rerun the required checks and obtain the corresponding release approval. Do not relabel a failed check or a missing source as passed to meet an announcement date.

## First-round work and stopping points

Ask each participant to choose one useful output. Use the existing [candidate tasks](pilot.md#candidate-bounded-tasks) and standing issues; check readiness before offering a research task.

| Route | Useful stopping point | Triage destination |
| --- | --- | --- |
| Reader or editor | One source-linked explanation correction, or a concrete report of where the route became confusing. A successful educational exercise can stay local. | Existing topic/source PR, or #26 for pilot feedback. |
| Written mathematics or independent result | One precise statement, source or inline argument, evidence, byline and requested action. Inquiry or an accurate reference is a valid outcome. | Relevant [intake route](submissions.md); use the same issue for triage. |
| Formalization or correspondence | Locate the existing matching theorem, map its exact coverage, or submit one bounded missing lemma with the required audit. | [#23](https://github.com/bruscaj/open-collatz/issues/23) and a scoped existing or approved task. |
| Human mathematical review | A revision-pinned review of one claim, proof step or assumption, with supported scope, correction or inconclusive outcome. | [#22](https://github.com/bruscaj/open-collatz/issues/22) and the relevant claim/PR. |
| Synthesis | One correction or consolidation that makes an existing result or open gap easier to recover from its sources. | Relevant maintained topic/result and its existing discussion. |

Jake is the documented initial triage contact. Ask about review capacity before promising specialist checking. Defer additional task offers if review or synthesis is accumulating beyond that capacity. Contributors may keep external projects external, request only the actions they want and stop after a useful partial result. Preserve original authorship, separate formalization/review roles, and disclose AI assistance using the existing [credit](reuse-and-credit.md) and [review](review.md) guidance.

## Record actual use, then decide whether to expand

Keep a short record in #26, with the participant's consent; keep mathematical evidence on the actual source issue or PR. Do not create a second task database or collect private participant information.

```text
Journey and public target:
Source/site revisions used:
Participant consent and attribution preference:
Time to find the target; setup time; maintainer/reviewer time:
Observed obstacle or correction:
Output and evidence URL:
Disposition: inquiry / already covered / partial / blocked / accepted at stated scope
What was incorporated, by whom, and at which revision:
Unresolved follow-up and its owner, if someone agreed to take it:
```

For broader recruitment, first inspect the actual results: can a newcomer find a useful target, understand the evidence boundary and complete a small handoff without a maintainer reconstructing the whole context? Fix blocking navigation, intake and attribution problems; account for duplicate attempts and unresolved reviews. The [Level 2 exit gate](ROADMAP.md#levels-and-exit-gates) still requires real formalization/mapping, external intake, independent human review and synthesis. One internal rehearsal, one green build or one enthusiastic reply does not satisfy it. A limited pilot invitation can precede that mature-community gate once the release checks above are complete.
