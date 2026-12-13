# Website QA and user-journey review

This is a chronological QA record. Earlier release gates below describe their own checkpoints and are superseded by the current candidate section at the end. Initial scope was the first two draft checkpoints of #81 and the linked architecture draft #80. The first two Website checks runs passed. This review uses simulated user perspectives and source inspection; it does not establish independent human usability research.

## Round 1: Can users complete a meaningful first action?

| Perspective | Walkthrough | Finding and response |
| --- | --- | --- |
| Curious visitor | Home to Library to orbit explorer | Mathematics should be a first-class entry point rather than hidden below activity. Added direct entry, explicit open-conjecture statement and bounded examples. |
| Mathematician | Research to result to original source | Stale O3-prime copy presents a question with a recorded scoped answer as a new task. Corrected the scope and linked the source record. |
| Lean contributor | Claim to formalization | The selected claim could lead to an unrelated REL-03 example. Carry the selected identifier into all three contribution routes. Real missing-theorem tasks still need readiness confirmation. |
| Independent author | Community to submission | The existing question intake is accessible, but the formal-result form requires #80 to merge. Keep a single clear preparation checklist; switch only after confirming the form on main. |
| Reviewer | Claim to review report | Template was closed on arrival and a supplied revision could be mistaken for a verified one. Open the template, make it copyable and distinguish supplied from actually reviewed revisions. |
| Returning researcher | Home activity and Research | GitHub activity is not mathematical progress. Link to current claims and program status. A curated source-linked digest should summarize real developments, not create a second activity feed. |
| Maintainer | Triage and cross-branch release | Repeated status text drifts. Keep the claim catalogue and maintained source guides authoritative. No new backend or task database. |

## Round 2: Adversarial correctness and accessibility

| Severity | Failure mode | Disposition |
| --- | --- | --- |
| High | Outdated O3-prime description misrepresents the recorded result or encourages duplicate work | Corrected to the stated run-length-only machine-checked algorithmic answer; distinguish historical assurance and lack of independent human acceptance. |
| High | HTML maxlength can silently truncate a pasted 19-digit seed to a different integer | Removed maxlength; reject excess digits at computation. |
| High | Old orbit statistics remain visible beside an edited seed | Hide until recomputed; call the maximum the highest computed height. |
| High | Claim-specific routes point to unrelated examples or make a supplied revision seem authenticated | Use selected claim; distinguish revision supplied in a link from revision actually checked. |
| High | Partial claim records lack standalone statements | Explicitly disclose absence and refer to the exact source. |
| Medium | Missing or unavailable claim in a saved snapshot | Direct registry fallback; preserve existing data failure handling. |
| Medium | No-JS or zero-update plot has a caption but no visible data | Hide empty figure; retain the worked table. |
| Medium | Narrow navigation and long exact trajectories hinder access | Responsive header and keyboard-focusable trace containers. |
| Medium | Historical starter tasks look unclaimed | Explicit labels and links to related PRs; retain overlap checks and local default. |
| Medium | Historical source links, issue forms and external proof execution | Use current main paths until #80 lands. Do not execute code, accept claims or activate workers via the site. |

## Round 3: Priorities and release gates

Defer graph databases, leaderboards, hosted Lean editors, logins, new dashboards and orchestration features until actual users demonstrate a need. The Library is partly a source index, not a complete textbook or formalized mathematical library. This is acceptable for a pilot, not a reason to advertise it as complete.

Before publishing, wait for required CI on the exact final head; inspect desktop and small-screen rendering, keyboard focus and no-JS behavior; confirm claim and submission paths after #80; refresh the existing snapshot. Run representative tasks with consenting people: can they identify what is open, what is verified, what action is useful, and what happens to their contribution? Measure completion and maintainer intervention, not clicks or issue counts.

Do not mark either draft ready solely because the simulated critique is complete. Browser CI for the QA checkpoint, visual review, external intake, independent human review and actual contributor trials remain outstanding.

## Iteration 4: mathematical substance and a smaller next step

The next pass concentrated on the mathematician, Lean contributor and returning reader. Added one self-contained finite-parity reading section with an exact worked example, a signed residue table and the written bridge from odd lift multiplier to unique residue extension. The associated candidate is deliberately narrower than the full theorem, linked to an immutable existing Lean source and the standing formalization issue. It is not advertised as ready or newly proved. This matches the editorial synthesis checkpoint in companion PR #80 without linking to any unmerged files.

A returning reader now has a direct route from the homepage to existing program statuses. Do not introduce a second live progress feed; actual research digests should be updated only when source-linked developments warrant them. Continue with a real small user trial rather than adding unrelated controls.

Earlier QA CI at cfe6a18 passed. This round adds a narrow-screen walkthrough of the parity reading to source-aware formalization, in both Chromium and WebKit. The final-head run and actual visual/user evaluation remain pending.

## Iteration 5: a dedicated mathematical topic

The Library landing page should remain a browseable index, not grow into one long textbook. The new common-futures reading is a separate page with a concrete two-clock example, exact trajectories, the affine ray identity and the conditional induction argument. It works without JavaScript and links to existing pinned sources and the live claim catalogue. It labels the known ray as existing mathematics, names overlapping review PR #31, and routes new investigations to the existing basin algebra thread. The corresponding editorial synthesis is in draft #80.

The previous website checkpoint 568c742 passed Website checks. This checkpoint adds a no-JavaScript mobile reading-path regression in both browsers and includes the new page in route/anchor coverage. Full final-head browser and actual user review still remain.

## Final pilot release sweep

The latest common-futures checkpoint 6323279 passed the Website checks workflow. The last changes distinguish submitting an independent Lean result from formalizing existing mathematics, and keep classical Collatz investigation an equally valid starting point. The website uses the GitHub form introduced by #80, including optional requests for listing, independent verification, integration and collaboration. The new browser test covers discovery and the URL, not a live form submission.

Release order is now a hard dependency: merge #80 first, verify the form and all new maintained source links on main, refresh the site snapshot per the existing procedure, then merge #81 only with successful final-head CI and resolved review threads. No deployment is authorized by this draft. The project can begin a modest public pilot without a preexisting contributor cohort; actual external intake, user trials and demonstrated sustainable review capacity are later readiness gates. Further feature work is deferred until observations justify it.

## Follow-up: formal mathematics as research infrastructure

Source review after #80/#81/#82 found that the independent formalized-result intake was explicit, but original formal research and reusable formal foundations were not equally prominent. The new static `formal.html` groups the thirteen existing pinned projects and gives direct source, inventory and receipt links. Home, Library, Research, Community and Results & proofs expose the new route; existing claim-aware actions and form links remain unchanged. No new login, service, persistent data, theorem registry or proof execution is introduced.

Walkthrough acceptance: a Lean researcher can arrive from Home, find a subject-appropriate existing project and declarations, distinguish a proved reduction from an open proposition, choose direct formal research or shared foundations, and reach the existing external-submission route without moving their repository. A non-Lean researcher still has an equally valid written contribution route. The new browser regression uses a 320px no-JavaScript viewport and is included in both browser projects; full CI and an actual human journey remain necessary. The repository guide is a merge dependency (PR #83). No new proof or human review is claimed.

## Follow-up: credit-preserving formalization discovery (revised for the minimal pilot)

The formal mathematics page displays a static, source-versioned view of two existing results and three scoped correspondences from `library/formalization-links.md` in the minimal source PR #83. It preserves the written byline, separate formalization credit, exact source, historical verification evidence and the limits of each relationship. REL-03 offers overlap-first prefix-parity investigation; REL-21 offers correspondence review and explicitly keeps universal capture open. Neither is an assigned or ready task. New public routes link an existing formalization without replaying it and submit independent written/computational mathematics with original credit.

The mobile no-JavaScript regression is selected in Chromium and WebKit. It tests discovery, attribution and contribution URLs, not live form submission, new proofs or independent human review. Merge #83 first, check its live source and form targets and refresh the established site snapshot before final website release. The maintained source guide remains authoritative.

## Deferred: catalogue-wide saved discovery

An earlier draft depended on the generated `views.formalization_frontier` and JSON correspondence fixture from experimental #87. That projection and its browser code are excluded from this pilot. The existing `formal.html#formal-frontier` anchor now leads to the ordinary claim catalogue and the static source-linked examples. A regression checks that this page does not request the deferred projection. A record with no named declarations can still report historical proof evidence; absence of metadata must not be presented as a missing theorem.

## Current candidate: #84 with #88, on the minimal #83 source

The current website candidate preserves both #84 and #88 histories. Home gives Library, Research, Community and Exploration equal entry points; the detailed experiments live behind Exploration and the maintained subject pages. Formal mathematics remains directly reachable from Library and Community. The exploration tools retain exact arithmetic, bounded computation, editable-input invalidation and explicit limits on mathematical conclusions.

The source dependency is #83 at d1586202a7f921ad60bb7c679d7974400561b916, which already incorporates #89. #87 is deferred. Public links use maintained main paths; they must be checked after #83 merges. Before website publication: refresh `site-data.json`, require Website checks on the exact final website head, inspect desktop and 320px rendering, verify keyboard and no-JavaScript routes, and resolve review threads. GitHub Pages deployment and the announcement remain separate explicit release actions. The first small consenting contributor trial should test whether people can find a meaningful action, understand the evidence limits and submit without maintainer translation; a preexisting cohort is not a prerequisite for inviting the pilot.

## Follow-up: curiosity-led participation and refreshed independent-literature candidate (#101)

Source inspection showed a newcomer was still offered formal research and submissions before informal exploration. Keep the four home entry points; clarify Home, Exploration, Community and Forum copy and add two voluntary participation routes before the technical cards. The three mathematical questions have exact worked examples, optional hints/answers and further directions, suitable for both informal play and mathematical extension. Existing browser tools and source links remain canonical; no new backend, scoring, mandatory submission or separate queue. The new no-JavaScript 320px browser regression exercises native keyboard disclosures, exact local routes, and continued visibility of formal research and submission links. These are simulated journeys, not actual participant feedback.

The earlier exact-head browser run at 3a8d12eb1a5b655ccf3d0c031305a2844cb6e7e6 passed. The bundled snapshot now reuses the exact blob of the successful scheduled publisher at 3993bd479f9975f0e3b9830d59a0e89a7b9d37fb, captured 2026-12-04T12:28:59.487896+00:00 from current main ea1314f3f903a7905e9d50a9957c606fade1ff22; snapshot claims equal the pinned source. New exact-head browser verification and live deployment inspection are still required. No actual trial or independent human usability review is claimed.

## Follow-up: first-contribution discovery — 7 December 2026

On the deployed #101 source, the Community page still gave the older shrink-lap, merger and recurrence examples disproportionate prominence; their implementation work is now in #30. The latest available scheduled data snapshot at inspection did not contain the two new classical review issues #122 and #123. Rather than maintain another stale task list, the new Home link leads to a static Community section with the live GitHub starter label filter, pilot feedback, and the merged task-specific verification guide (#120). Existing example and agent routes are preserved and their review/learning purpose clarified. A 320px no-JavaScript regression checks the route and destinations in both configured browsers; execution awaits CI. This is source inspection and a proposed simulated test, not a human usability study or live external form test. No source data, generated catalogue, dependency, automation, proof status or agent permission changed.

## Knowledge-first reading pilot — 11 December 2026

The source guide in [#141](https://github.com/bruscaj/open-collatz/pull/141) passed its exact-head research gate at 817b2d13a170527ebb2b451e9994eb6e2522457b. Source inspection and deployed HTML showed that Library gives interactive experiments prominent routes while the Research descent card primarily sends readers to separate sources. This is a discovery improvement, not a broken production route. Add one static, source-generated reading page to both entry points; preserve the existing navigation, experiments and icon. No new dependency, registry, backend or JavaScript. Source Markdown is canonical; regenerate with `node tools/update-stopping-reading.mjs SOURCE_CHECKOUT FULL_COMMIT_SHA` using the reviewed main revision before release, inspect the diff, refresh the existing site-data bundle and run the full website suite. Do not merge this website candidate before the source guide lands on main. The first trial should ask readers to distinguish the four stopping quantities, compare density conclusions, find an original statement and locate a bounded review task. Automated route tests are not human usability evidence.

Accepted source checkpoint (13 December): [#141](https://github.com/bruscaj/open-collatz/pull/141) merged at `9483a668c936c272de693b92537cc3facf38b941`. The source Markdown blob remains byte-identical (`7f0038c3ad82d6c1ee0653cc0d0724c92e869498`); the accepted tree contains all 13 pinned source link targets (including the guide itself). Reconciled the HTML and test provenance by exact revision substitution; the renderer uses the commit solely for link prefixes, the source attribute and displayed short SHA, so the unchanged source and renderer preserve all other bytes. Native generator execution is blocked by local Git DNS access; require fresh hosted website checks and the documented full bundled snapshot refresh before release. No deployment or human usability test claimed.


## Native reading-page regeneration and accepted bibliography — 13 December 2026

Local Git access is now available. In the reading-pilot worktree, ran `node tools/update-stopping-reading.mjs ../oc-main-source 9483a668c936c272de693b92537cc3facf38b941` against the accepted source checkout, then `git diff --exit-code -- stopping-descent.html`: the native generator reproduced the current page without changes. This resolves the native-generation limitation recorded above; it does not supply human usability evidence.

Also ran the existing `node tools/update-literature.mjs ../oc-main-source 18740962bd1271908032a4235423c2481181e234` against the accepted #133 bibliography. The static literature page now contains all 85 source entries in 15 groups. The generator and reading routes are unchanged. Updated the existing regression expectations and README to the new immutable source pin and counts. Exact regenerated-output comparison passed; all 85 reference IDs are unique and agree in order with the source, all 15 unique pinned source paths exist, and the inspected inaccessible-primary, AI-authored and finite-census-only entries retain their stated evidence limits. Editorial inclusion does not validate those manuscripts.

Verification at this checkpoint: both generator modules and the changed literature test pass `node --check`; `git diff --check` passes. Using the existing Playwright tests with a temporary local configuration on port 8766 to avoid another worktree's test server, ran the three source-only tests matching `source-pinned topic renderer|literature generator|literature source snapshot` in the Chromium project: all three passed. These tests do not launch a browser. The temporary configuration is not part of the change. Full browser checks, the complete bundled snapshot refresh and reconciliation with the #136 functional repair remain release work for the integration owner. No deployment or actual participant trial is claimed by this checkpoint.

### Recent pull snapshot release candidate — 13 December 2026

PR #136 retains the explicit descending-update API request in the browser and
bundled-data generator. The complete bundle was regenerated on
2026-12-13T18:55:41.813136+00:00 from source
`18740962bd1271908032a4235423c2481181e234`; its 67 claim records are identical
to `claims.json` at that immutable revision. The bundle retains all four views,
comments and contributors and includes recent #143, #142, #141, #140, #136,
#135 and #133. The raw API payload is preserved, including one out-of-order
`updated_at` pair (#125/#121) despite the explicit descending request; this
receipt does not claim perfect upstream ordering or an atomic cross-endpoint
snapshot. The 100-record limit remains explicit.

The unchanged repository generator ran with a read-only public-HTTPS adapter for
its `gh api` subprocess calls because the local GitHub CLI had no authenticated
session. No generator transport or credentials were changed in the repository.
Generated briefs and vendored Markdown match their maintained generators; CNAME
is unchanged. Dependency installation passed. The local Playwright browser
download was unavailable, so no fresh local browser pass is claimed. Require the
new candidate's hosted Website checks before release; the earlier run
48083967718 passed on the previous candidate. Human reader feedback and deployed
site verification are separate from these checks.


## Combined reading release candidate — 13 December 2026

Reconciled accepted #136 at `4f85da03bc583a606b7dac818c87e7d0745f068c`,
whose exact candidate passed full Website checks in run 49150430888. Kept both
branches' historical QA notes when resolving their append-only log conflict.
Reran the native stopping and literature generators from their recorded accepted
source revisions; both generated pages remained byte-identical. Refreshed every
bundled snapshot view at 2026-12-13T19:08:41.291698+00:00, pinned to source
`18740962bd1271908032a4235423c2481181e234`. All 67 claims equal the pinned
source payload, and the bundle records #136 as merged. CNAME is unchanged.

The unchanged snapshot generator again used the public-HTTPS read adapter for
its gh-api calls. This does not change repository transport code or imply an
atomic cross-endpoint snapshot. Native generated-brief/vendor consistency,
source-only renderer/content tests and diff checks passed. The local browser
download limitation remains; require fresh full hosted Website checks on the
combined candidate. No participant feedback or deployed reading-page verification
is claimed at this source checkpoint.
