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

Use Node.js 22.12.0 or later and Python 3. Install the pinned development tools with
`npm ci`, then install the test browser with `npx playwright install chromium webkit`.
Run `npm test`. The suite runs Chromium and focused WebKit checks. Playwright starts and stops the local static server, tests GitHub
failure fallbacks, security controls, page loading, and desktop/mobile paper reading.
Failure traces and the HTML report are saved locally and ignored by Git. Open the
report with `npx playwright show-report`. The deployed site serves static files;
Node is used for the maintained reading-page builders and development checks.
See the audit for coverage limits and CI follow-up.

Markdown rendering uses a pinned local markdown-it bundle. See the [vendor record](vendor/markdown-it/README.md) for licenses and the reproducible update command. The [PDF.js vendor record](vendor/pdfjs/README.md) documents its pinned package and reproduction steps.

## Agent contribution briefs

The contribution page builds briefs from `agent-brief.js` and a single shared
historical-example record in `tasks.js`, also used by the issue detail view. Live
issues and PRs determine availability; example records are not a task queue.
No agent service or credentials run on the site. Current-task discovery and local
work are the defaults; draft-PR permission must be selected explicitly.
Historical examples identify related PRs and ask for non-duplicative review or learning.
The choose-task route permits source-only review without a fabricated command or diff.
Even explicit draft-PR permission is limited to a substantive change; report an
already-covered or no-change outcome locally.
After changing the builder, run `node tools/update-agent-brief.mjs` to refresh the
static task-discovery and Lean review fallbacks used without JavaScript, then `npm test`. Tests cover selection,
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

**Release ordering:** The architecture, source intake and website foundations (#80, #81, #83, #84, #88, #89) are merged. The catalogue (#116), resilience fixes (#107/#108) and independent literature (#101) are also merged. For future changes, check the source dependencies on main, preserve the existing routes, and require exact-head Website checks and review before publication. The experimental research-state work (#85–87) is parked, not a release dependency. Do not publish links to draft-only material.

The Library includes bounded multi-seed intersection analysis (ordinary or shortcut map), exact stopping statistics, pairwise observed meeting clocks, an aligned common-tail inspector and copyable CSV. The ordinary/shortcut single-seed clock table remains optional. A signed parity-cylinder lab resolves finite prefixes or residues into exact affine families and shows their two next lifts. These computations are bounded explorations, not new global convergence evidence.

Claim-specific contribution links preserve a validated 40-character source revision when available. The review template is a local, copyable draft, not a review or submission; its pinned registry link is separate from the current catalogue view.

See [user-journey and adversarial QA review](docs/ux-qa.md) for findings, fixes, remaining usability tests and release gates.

A finite parity-word reading section provides a signed worked example and a bounded source-pinned formalization candidate. It is an educational view of existing mathematics, not a new result or a claim that the task is available. Its detailed topic and result links point to the maintained source pages introduced by #80.

Common futures and basin algebra has a dedicated static reading page, linked from Library and Research. It explains an existing two-clock whole-ray certificate, distinguishes normalized and physical coordinates, and links the open global obligation. The topic does not introduce a second evidence registry or an unclaimed research task.

The initial public pilot supports four equally legitimate intentions: understand, investigate, strengthen, or submit independent mathematics. The formalized-result route goes directly to the existing GitHub issue workflow; it does not add a separate database, site form handler, login or automatic proof execution. Author-selected requests are considered separately and no acceptance or reviewer availability is promised. Actual user testing and external verification are later pilot gates, not a reason to hold this modest release indefinitely.

## Formal mathematics

`formal.html` is a static orientation page for formal-first research, written-proof formalization, reusable Lean foundations and independently hosted formalized results. It groups the existing thirteen projects by mathematical subject and links their canonical project guides, inventories and historical assurance receipts. It does not duplicate declaration data, run external proofs, assign tasks or present the projects as a single importable Lean library. Keep the project overview aligned with the maintained `library/formal-mathematics.md` guide. All routes work without JavaScript; mobile and both-browser regression checks cover the new contribution journey.

### Static formalization examples

The static result view on `formal.html#formal-coverage` follows the two examples and three scoped correspondences in the maintained `library/formalization-links.md` guide from source #83 at d1586202a7f921ad60bb7c679d7974400561b916. It preserves original bylines, distinct formalization credit (unknown individual attribution stays explicit), citations, coverage, pinned declarations, historical evidence and limitations. The HTML wrapper records the exact source revision, path and SHA-256. This is a small source-linked preview, not a live index or task queue. Review it against the maintained source guide when changing the examples; do not infer exhaustive coverage or treat a supporting declaration as the full written theorem.

**Source and intake dependency:** merged #83 supplies the maintained formalization guide and the formalization-link and independent-result issue forms. Verify those targets again when changing the website routes. Browser regression checks cover mobile, no-JavaScript discovery, credit and contribution URLs; they do not establish live issue-form rendering or proof verification. No service or scheduler is enabled.

### Claim catalogue discovery

`formal.html#formal-frontier` links to the existing claim catalogue, which searches titles, claim identifiers and named Lean declarations while preserving the recorded evidence and limits. The formal page uses static examples and ordinary links without loading a second generated projection. The proposed `views.formalization_frontier`, JSON correspondence fixture and experimental research-state tooling are deferred with #87. Their absence must not break the pilot. Existing live-data and saved-snapshot fallbacks remain on the catalogue pages. The website neither classifies the whole catalogue as proved/unproved nor creates mathematical evidence.

## Independent literature and activities

`literature.html` is a generated static reading layer from the canonical source bibliography at `de3d64a09fa3031ec3ce967fe72804fd4cf0cea5`. It preserves all 87 citations and research leads, source/status cells, scope notes and reference IDs across 15 groups. Reported manuscripts, AI-authored papers and leads without accessible primary sources retain their explicit evidence limits; editorial inclusion is not mathematical acceptance. Reading and activity cards link to that pinned source. Search and topic filters require no network access, and all references and routes remain available without JavaScript. The current bibliography remains in main; no third-party papers are mirrored.

To refresh the bibliography, run `node tools/update-literature.mjs /path/to/main-source-checkout FULL_COMMIT_SHA` and commit the generated page. The builder reads committed Git objects, so uncommitted source edits cannot enter a release. Relative Markdown links may cross source directories, but must stay inside the repository and identify regular files and existing heading fragments at the selected revision. Missing targets, repository escapes and unsafe URLs stop generation before the output is written. Heading fragments use the development-only [github-slugger](https://github.com/Flet/github-slugger) package, pinned to version 2.0.0 under the ISC license; no package is loaded by the public page. To update it, use `npm install --save-dev --save-exact github-slugger@VERSION`, review its license and heading behavior, and run the builder tests and the full browser suite.

### Verify reading pages before publication

Run `node tools/check-reading-publication.mjs /path/to/main-source-checkout`, then `npm test`. Supply a checkout of accepted `bruscaj/open-collatz` main with its full history. The check freezes that checkout's HEAD, requires each page's recorded source commit to be in its accepted history, verifies each topic guide's source path and blob, and compares the complete generated HTML bytes. It reads Git objects and writes nothing. Uncommitted source edits are ignored. A changed body, invalid encoding, forged provenance or unaccepted source revision fails the check.

The read-only Website checks workflow performs this same check using a separate full-history checkout of canonical main with credentials disabled. The three generated pages are `literature.html`, `stopping-descent.html` and `component-populations.html`. Existing accepted pins remain valid: the stopping guide still uses `9483a668c936c272de693b92537cc3facf38b941`, whose source is unchanged. Updating unrelated source files does not require regenerating it. This check establishes consistency with each page's declared source; mathematical review remains a separate gate.

### Component populations: static mathematical reading

`component-populations.html` publishes the complete accepted `library/topics/component-populations.md` guide at source `ce745da445e0d4adc62039e0aa9477c1e8cae749`, with Git blob `ea37a91fa70e4a756bd44371ac515d0b065a1538`. Library, Research and the counterexample catalogue link to this reader. Its definitions, source attributions, countermodels, completion criteria and review limits come from the source guide. Publishing the reader changes no target status or mathematical claim.

To refresh it, run `node tools/update-component-reading.mjs /path/to/main-source-checkout FULL_COMMIT_SHA`, then the publication checker and browser suite above. The builder reads committed Git objects, validates repository-relative files and heading fragments at that exact revision, and stops on unsafe links or unsupported mathematical input. The page retains source revision/path/blob metadata and a link to the original Markdown. H2 sections form the contents navigation; H3 subsections keep their own stable anchors.

Mathematics is rendered at build time as native MathML with the original TeX preserved in annotations. The public reader requires no JavaScript, third-party requests, client math renderer or downloaded math fonts. Display equations and tables have keyboard-focusable scrolling regions. Automated Chromium and WebKit checks cover the narrow-screen and desktop reading routes; these checks are not a participant or screen-reader usability study.

Build-only dependencies are pinned in `package-lock.json`: [KaTeX](https://github.com/KaTeX/KaTeX) 0.19.1 and [@mdit/plugin-tex](https://github.com/mdit-plugins/mdit-plugins) 1.3.0, both MIT-licensed. The maintained delimiter parser feeds a strict renderer that rejects unsupported or trusted commands instead of silently publishing malformed mathematics. Update with `npm install --save-dev --save-exact katex@VERSION @mdit/plugin-tex@VERSION`; review upstream changes and licenses, regenerate the component reader, inspect the MathML/source annotations and run the publication and full browser checks. Any generated-byte changes must be reviewed with the dependency update. The unchanged stopping guide uses its existing renderer and requires no mathematical dependency in the public page.

The locked transitive additions are `@mdit/helper` 1.2.1 and `commander` 15.1.0, also MIT-licensed; the latter sets the Node 22.12.0 minimum. Mathematical headings are rejected explicitly because this reader's plain-text title, contents and heading-fragment policy cannot preserve their notation. A future source change requiring them needs a deliberate renderer update.

The static reading pages and the board's live or saved data are separate publications. Read `site-data.json` for the current bundled snapshot metadata; the runtime prefers live or newer valid scheduled data.

## Optional mathematical play and informal community

The single Exploration entry on Home includes three optional question cards (ordinary/shortcut meeting clocks, immediate predecessors, and classical shortcut parity families), worked examples hidden in native details, and open-ended extensions. Community and Forum link to curiosity-led participation alongside formal research and review. The static questions do not require JavaScript, sign-in, computation, a score or a submission. GitHub discussions remain the existing optional public conversation mechanism. No new framework, dependency or task database.

## First-contribution discovery

The Community page's `#first-contribution` route points directly to the live GitHub `good first issue` filter, the existing feedback/pilot issue and the canonical local preflight guide. The historical starter examples remain learning or review routes, not available assignments. Do not hardcode a list of supposedly unclaimed tasks into the website or require an agent to begin. The live filter is an entry point, not a reservation. These static links deliberately do not depend on the cached issues feed.

## Finite stopping-time explorer

`stopping-time.html` compares exact all-prefix coefficient survival with endpoint-only survival for the classical shortcut map. It counts complete parity blocks using BigInt dynamic programming through 256 ticks; the log plot and percentages are approximate renderings of exact counts. It does not model actual first descent or global convergence. The pinned source laboratory supplies the mathematical definitions and credit. The optional static example remains accessible without JavaScript. Both configured browser projects include its exhaustive-count and user-journey tests.
