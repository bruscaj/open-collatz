# Open Collatz landing page

This branch contains the static GitHub Pages site. The research source, claims, issues, and pull requests live in the main Open Collatz repository.

The evidence section links to the public claims ledger and the exact Lean source. The research workspace reads public issues, pull requests, and releases from the GitHub API and loads the claims ledger from the default branch. Each view fetches its data when first opened and caches it for the page session. Search and filters apply to the loaded results (up to 100 records per GitHub listing). Its fallback links work if GitHub limits anonymous requests. The orbit sampler illustrates the fixed seven-step map on specific seeds and a fixed time window. Edit `agent-brief.txt` to update the starter brief used by the task selector.

Preview this folder with a static HTTP server. Edit this branch for site changes.

Before publishing, run `python3 tools/update-site-data.py` with GitHub CLI authentication. This refreshes the dated public fallback in `site-data.json`, including a pinned claims revision. Browser requests use live GitHub data when available and show this saved copy with its capture time when GitHub fails. Refresh this file with each release so fallback data remains useful.

## Maintenance

Follow the [reuse-first instructions](AGENTS.md). The [code reuse audit](docs/code-reuse-audit.md)
records candidates for established libraries and browser features, migration order,
and behavior that must survive changes. See [hosting](docs/hosting.md) for the
custom domain and native Vercel redirects.

## Browser regression checks

Use Node.js 22 or later and Python 3. Install the pinned development tools with
`npm ci`, then install the test browser with `npx playwright install chromium webkit`.
Run `npm test`. The suite runs Chromium and focused WebKit checks. Playwright starts and stops the local static server, tests GitHub
failure fallbacks, security controls, page loading, and desktop/mobile paper reading.
Failure traces and the HTML report are saved locally and ignored by Git. Open the
report with `npx playwright show-report`. The site remains buildless; Node is only
needed for development checks. See the audit for coverage limits and CI follow-up.

Markdown rendering uses a pinned local markdown-it bundle. See the [vendor record](vendor/markdown-it/README.md) for licenses and the reproducible update command. The [PDF.js vendor record](vendor/pdfjs/README.md) documents its pinned package and reproduction steps.

## Agent contribution briefs

The contribution page builds a task-specific prompt from `agent-brief.js` and the
public baseline commands in `tasks.js`. No agent service or credentials run on the
site. Local work is the default; draft-PR permission must be selected explicitly.
After changing the builder, run `node tools/update-agent-brief.mjs` to refresh the
static example used without JavaScript, then `npm test`. Tests cover selection,
publication boundaries, clipboard failure, and consistency of the example.

Before adding a task, check its live issue, public inputs, acceptance criterion,
and scope boundary. Keep the historical baseline distinct from the current branch
on which a contribution is made. Do not label a broad research track as completed
by a single agent attempt.

Website changes on `gh-pages` and PRs targeting that branch run the read-only
`Website checks` workflow. It checks generated-file consistency and runs Playwright
with failure traces. It does not merge PRs or deploy changes itself. GitHub Pages
still has its own deployment workflow; this check is not yet a required branch
protection gate. Documentation-only changes outside the workflow's paths skip it.
