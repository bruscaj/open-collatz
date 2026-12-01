# Open Collatz landing page

This branch contains the static GitHub Pages site. The research source, claims, issues, and pull requests live in the main Open Collatz repository.

The evidence section links to the public claims ledger and the exact Lean source. The research workspace reads public issues, pull requests, and releases from the GitHub API and loads the claims ledger from the default branch. Each view fetches its data when first opened and caches it for the page session. Search and filters apply to the loaded results (up to 100 records per GitHub listing). Its fallback links work if GitHub limits anonymous requests. The orbit sampler illustrates the fixed seven-step map on specific seeds and a fixed time window. The agent brief is generated from `agent-brief.js` and `tasks.js`; see the instructions below.

Preview this folder with a static HTTP server. Edit this branch for site changes.

The site prefers live GitHub data and falls back to the newest valid dated snapshot from the `site-data` branch or bundled `site-data.json`. The data-branch snapshot is refreshed by a scheduled workflow. To refresh the bundled fallback for a release, run `python3 tools/update-site-data.py` with GitHub CLI authentication; it includes a pinned claims revision.

## Maintenance

The papers page's project overview is copied from main's
`paper.pdf` to `pdf/open-collatz-overview.pdf`. When it
changes, update the site copy in a website PR after the source PR lands and
compare their SHA-256 hashes. The periodic-forcing PDF is a separate program paper.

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

Every PR targeting `gh-pages` runs the read-only `Website checks` workflow. It
checks generated-file consistency and runs Playwright with failure traces,
including for documentation-only changes. It does not merge PRs or deploy the
site; GitHub Pages has a separate deployment workflow. Repository rules require
the browser check to pass and review threads to be resolved before merging a
website PR.

## Library, research and community navigation

The site now has a Library landing page linking existing source guides and the searchable claim catalogue, a Research page organized around questions, programs and studies, and contribution routes on the existing contribute.html page (labelled Community in navigation). Existing pages, fragment routes and tools are retained. Claim records link into the contribution routes with a validated claim identifier; the site neither submits work nor grants agent publication permission.

**Release ordering:** The repository architecture and formalized-result form (PR #80) and website integration (PR #81) are merged. The follow-up formal mathematics page links the maintained guide introduced by PR #83. Merge that source guide before the website companion, inspect its links on main, preserve the established snapshot refresh and final Website checks. Do not publish draft-branch links.

The Library also includes a bounded ordinary/shortcut orbit comparison. It computes with BigInt, accepts at most 18 decimal digits and stops each trace at 1 or 1,000 updates. The chart uses a shared height scale but each map's own clock. The fixed seed-27 table remains readable without JavaScript. Run the arithmetic and browser tests before publishing; the explorer is educational, not new convergence evidence.

Claim-specific contribution links preserve a validated 40-character source revision when available. The review template is a local, copyable draft, not a review or submission; its pinned registry link is separate from the current catalogue view.

See [user-journey and adversarial QA review](docs/ux-qa.md) for findings, fixes, remaining usability tests and release gates.

A finite parity-word reading section provides a signed worked example and a bounded source-pinned formalization candidate. It is an educational view of existing mathematics, not a new result or a claim that the task is available. After #80 lands, link its maintained detailed topic and result pages instead of duplicating the full exposition.

Common futures and basin algebra has a dedicated static reading page, linked from Library and Research. It explains an existing two-clock whole-ray certificate, distinguishes normalized and physical coordinates, and links the open global obligation. The topic does not introduce a second evidence registry or an unclaimed research task.

The initial public pilot supports four equally legitimate intentions: understand, investigate, strengthen, or submit independent mathematics. The formalized-result route goes directly to the existing GitHub issue workflow; it does not add a separate database, site form handler, login or automatic proof execution. Author-selected requests are considered separately and no acceptance or reviewer availability is promised. Actual user testing and external verification are later pilot gates, not a reason to hold this modest release indefinitely.

## Formal mathematics

`formal.html` is a static orientation page for formal-first research, written-proof formalization, reusable Lean foundations and independently hosted formalized results. It groups the existing thirteen projects by mathematical subject and links their canonical project guides, inventories and historical assurance receipts. It does not duplicate declaration data, run external proofs, assign tasks or present the projects as a single importable Lean library. Keep the project overview aligned with the maintained `library/formal-mathematics.md` guide. All routes work without JavaScript; mobile and both-browser regression checks cover the new contribution journey.

### Formalization discovery pilot

The static result view on `formal.html#formal-coverage` is derived from the two results and three correspondence links in the maintained `library/formalization-links.json` fixture from source PR #87 at fc946983e6eb3ed05fd56511128cdd5c6bb51119. It preserves original bylines, distinct formalization credit (unknown individual attribution stays explicit), citations, coverage, pinned declarations, historical evidence and limitations. The HTML wrapper records the exact catalogue SHA-256. This is a small, explicitly versioned preview, not a live index or task queue. Regenerate the view from the reviewed source record when expanding it; do not update the static projection independently or claim exhaustive coverage.

**Additional release dependency:** PR #87 must merge before this website draft can publish, because it introduces the formalization-link and independent-result issue forms and maintained records. Verify these targets on main and preserve #83's release dependency. The new browser regression checks mobile, no-JavaScript discovery, credit and the contribution paths, not live issue form rendering or proof verification. No service or scheduler is enabled.

### Catalogue-wide discovery

The additional searchable view at `formal.html#formal-frontier` reads the existing public saved snapshot, including the optional source-pinned `views.formalization_frontier` produced by #87. It joins each canonical record to its navigation metadata by ID, checks row order, counts and nonclaimable status, and displays the original evidence wording and limits. Users can search the saved records and filter by structured links, named declarations only, or coverage inspection. These categories do not mean proved or unproved. Indexed rows show separate author and mapper credit, safe source links and scoped relationships. Missing or inconsistent data falls back to the static pilot and ordinary claim catalogue. No new API, account, task queue or external proof execution. Before release, merge #83 and #87 and refresh the existing saved snapshot; verify the source revision and form links. The browser checks use mock snapshots and do not certify mathematical claims or actual publication.
