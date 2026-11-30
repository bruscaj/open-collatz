# Project administration: work tracker

Started 30 November 2026. This tracks a five-hour maintenance pass, not mathematical proof progress. Statuses describe checks actually completed, not assumptions that a feature is live.

| Priority | Work | Status | Next evidence or action |
| --- | --- | --- | --- |
| 1 | Audit the deployed site and its core routes, mobile layout, accessibility and data-failure handling | In progress | Run existing browser tests and inspect representative workflows and live HTTPS. |
| 1 | Review pending administrative PRs and current CI; avoid active contributor experiments | In progress | Check PR #34 and the documentation reorganization in #35 against current main. |
| 1 | Make the volunteer distribution pilot understandable and verify what is actually deployed | In progress | Compare documentation, workflow configuration, queue state and tests; do not claim activation without a real end-to-end volunteer session. |
| 2 | Test contributor quickstarts and agent handoff paths | Pending | Check commands against installed tools and report credentials or model limitations. |
| 2 | Clarify broad project versus subject-specific papers | In progress | Review #35 and track the project-wide overview PDF in [#36](https://github.com/bruscaj/open-collatz/issues/36). |
| 2 | Review repo hygiene, reproducibility and reuse opportunities | Pending | Inspect workflows and branch state, preserving active work. |

Keep proof status and source pins intact. A successful CI run or volunteer replay does not establish an unverified mathematical theorem or substitute for human review. Record important findings and checks below as work proceeds.

## Log

- Started the administration pass. The volunteer coordination documentation describes a proposed pilot; activation and a real end-to-end session still need verification against the current deployment.
- Browser suite: 15 Chromium tests passed locally on the website's `gh-pages` commit `2e1735a`. Visual inspection still pending. The deployed pages now reference `favicon-v3.png` and `/favicon.ico` returns 200.
- HTTPS: `opencollatz.com`, `www.opencollatz.com`, and `collatz.jakebrusca.dev` returned HTTP 200 after redirects with curl certificate verification enabled; this does not prove every device's local trust state.
- Volunteer tests: 19 tests ran successfully, four skipped because reviewed Docker images were not configured. Initially no `volunteer-state` branch or Actions variables existed. Initialized empty state, created [coordination issue #37](https://github.com/bruscaj/open-collatz/issues/37), and configured the queue disabled with an empty roster. `client.py status` returned `{}`; no deployed claim or real volunteer session has been tested.
- Merged documentation-only [PR #34](https://github.com/bruscaj/open-collatz/pull/34) after its evidence checks passed. Research PRs #30–33 remain untouched. [PR #35](https://github.com/bruscaj/open-collatz/pull/35) remains a draft; its quick release gate passed locally and full CI was still running at the check.
- Visually inspected the live contribution page at desktop and 390px widths. Clarified the disabled pilot and linked its status issue; added a prompt to check existing attempts before starting a task. Four relevant page-load/agent-brief browser checks passed; site commit `b0bbf66` was pushed for deployment.
- The documentation-scoped gate passed after updating volunteer pilot guidance; the state branch was initialized without enabling the queue or enrolling participants.
- Live QA at 320, 390, 768 and 1440 pixels found no horizontal page overflow across nine routes. Captured and inspected mobile home, issue list and contribution pages. GitHub's unauthenticated API returned HTTP 403 after exhausting the 60-request hourly quota; the site displayed its dated saved data as designed. Opened [#39](https://github.com/bruscaj/open-collatz/issues/39) to address fallback freshness without unsafe automatic deployment.
- `client.py request '/oc claim compute 30 512' --issue 37` produced a preview only. The deployed queue remains disabled; no claim or volunteer session has been exercised. Local Docker and OpenCode executables were unavailable in this shell; earlier container CI and the documented Ollama trial remain distinct evidence.
- Public branch audit found six open PR branches plus `main`, `gh-pages`, and the volunteer state branch; several other branches may preserve historical trial evidence. Automatic branch deletion is disabled. No branches were deleted or global setting changed because some guides point to historical branches and active contributor work must be preserved. Review references and archival pins before cleanup.
- Official OpenCode and Ollama documentation still supports local Ollama discovery and the 64k context recommendation in the current quickstart; the prior small-model trial does not establish proof-writing ability.
- Prepared a GitHub-native fallback refresh for #39: initialized a separate `site-data` branch and confirmed its raw URL is public with CORS and a five-minute cache. [PR #40](https://github.com/bruscaj/open-collatz/pull/40) proposes a four-hour scheduled publisher with conditional writes and four safety tests; a local preview and one explicit publication succeeded. [Website PR #41](https://github.com/bruscaj/open-collatz/pull/41) chooses the newest valid public or bundled copy; it passed all 16 browser tests and CI, and was merged. A browser also loaded the real remote snapshot while both API and bundled copy were blocked. Site deployment was pending at last check. PR #40 is a draft; scheduling is not active until it is merged and its default-branch workflow runs.
