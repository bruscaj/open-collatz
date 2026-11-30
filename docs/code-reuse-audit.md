# Code reuse audit

Initial review, 29 November 2026. Scope: the public `gh-pages` implementation,
its data-refresh helper, and available browser regression helper. This is a source
review, not a complete security audit or a review of the mathematical verifier code.

## Priorities

| Priority | Evidence in the current code | Decision and acceptance criteria |
| --- | --- | --- |
| High | `record-text.js` implements Markdown with regular expressions and line-by-line parsing (71 lines). Nested lists, emphasis, tables, and relative links have incomplete or absent support. | Replace the parsing with a pinned maintained parser such as markdown-it. Disable source HTML and automatic remote images; retain safe link protocols and resolve relative links against the GitHub source record. Test malformed input, script URLs, HTML, nested lists, code, tables, and links before rollout. Preserve the current safe literal-text behavior for hostile content. |
| High | `tools/check-data-fallback.mjs` exports a useful 25-case browser check but the branch initially had no package manifest, Playwright configuration, or automated website test workflow. | Adopt Playwright Test with a lockfile and a documented command. Preserve the existing failure matrix, add paper open/close/TOC, keyboard and mobile coverage, and run it in a scoped website CI job. Use standard fixtures, web-server startup, traces, and assertions instead of a homegrown runner. |
| Medium | `paper-reader.mjs` already imports Mozilla PDF.js 5.4.624. About 207 lines implement page virtualization, zoom, destinations, and rendering lifecycle; `reader.js` adds 87 lines of panel and keyboard behavior. | Keep PDF.js. Evaluate its maintained viewer components before extending our custom viewer. Prototype behind the existing interface and compare continuous scrolling, TOC targets, text selection, cancellation, memory on the 148-page paper, and mobile layout. Do not replace working behavior merely to reduce line count. Record the vendored distribution provenance and reproducible update method. |
| Medium | `reader.js` manually manages modal semantics, inert background, Escape, and a focus loop on mobile. The record preview already uses a native dialog. | Evaluate a native `<dialog>` for the mobile paper view, with nonmodal presentation on desktop. Test resizing across the breakpoint, nested preview-to-paper transitions, focus restoration, and screen-reader naming. Avoid another custom focus-trap implementation. |
| Medium | `app.js` has separate live/snapshot/cache paths; `forum.js` separately fetches raw and same-origin JSON. GitHub lists are capped at 100 entries. | Keep native fetch and AbortSignal for these small read-only calls. Document the cap and test failure states. If complete listings become a requirement, use GitHub CLI pagination in snapshot generation or Octokit's pagination support. A client SDK is not currently justified just for these requests. |
| Medium | Multiple static HTML pages repeat shared navigation and paper-reader markup. | Count actual drift before adopting a build step. If shared changes keep diverging, use an established static generator with layouts (for example Eleventy), retaining real pages and GitHub Pages output. Do not build a custom templating engine. |
| Keep | `navigation.js` is 24 lines augmenting native links and details; the site uses URLSearchParams, IntersectionObserver, local/session storage, and ordinary page URLs. | Keep the browser primitives. A router, state framework, or storage library would add maintenance without a demonstrated need. |
| Keep | `tools/update-site-data.py` uses authenticated `gh api` and Python's standard library; the forum uses GitHub Discussions as its source. | Keep GitHub as the backend. Use native Actions and Discussions instead of creating accounts, a forum database, or a custom GitHub authentication service. |
| Separate review | Mathematical certificates and Lean assurance tooling are outside this site audit. | Review generic orchestration for reuse separately. Preserve independently implemented checks, exact arithmetic, source pins, and axiom audits when independence is part of the evidence. |

## Suggested order

1. Establish the standard browser regression runner so replacements have a stable gate.
2. Replace Markdown parsing with an established parser under hostile-input tests.
3. Document PDF.js provenance, then compare the upstream viewer and native dialog.
4. Address shared page layouts only if a measured maintenance problem warrants it.

These are audit findings and proposed migrations; see the follow-up below for
the Playwright runner now implemented. Other replacements remain proposals. Keep each migration reviewable and test its user-facing
behavior before publishing.

## Primary references

- [markdown-it options](https://markdown-it.github.io/markdown-it/interfaces/MarkdownItOptions.html)
- [Playwright Test](https://playwright.dev/docs/intro)
- [PDF.js layers and viewer](https://mozilla.github.io/pdf.js/getting_started/)
- [Native dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)
- [GitHub CLI API pagination](https://cli.github.com/manual/gh_api)

## Repository-wide follow-up

Reviewed the public onboarding branch at `587f1d0` and website source at
`96fd4f9`. These are scoped findings, not an audit of every proof source.

| Area | Evidence | Reuse decision |
| --- | --- | --- |
| Manuscript builds | `scripts/build_paper.py` already calls latexmk, with no shell escape, a clean temporary tree, a fixed source timestamp, and output checks. | Keep latexmk. The thin wrapper enforces project release requirements; replacing it with another build system would not remove those requirements. |
| Figures | `requirements-figures.txt` pins NumPy and Matplotlib; `scripts/render_figures.py` uses them for the committed figures. | Keep these standard scientific packages. Do not replace exact certificate arithmetic with floating-point operations merely to share code. |
| Integrity manifests | `scripts/refresh_manifest.py` and `scripts/verify.py` use pathlib, hashlib, and json. | Keep standard-library hashes and the release-specific allowlist. No extra checksum package is justified. A manifest validates consistency, not mathematical truth. |
| Documentation links | `scripts/scoped_ci.py` uses a regular expression for inline relative links; it does not fully parse Markdown or check fragment destinations. | Evaluate a maintained Markdown parser plus a link checker such as lychee. Keep local file validation deterministic; run external URL checks separately so transient failures do not invalidate mathematical evidence. Test reference-style links, escaped paths, anchors, and repository-relative paths before replacing the gate. |
| CI scope selection | `scripts/scoped_ci.py` conservatively falls back to full verification for unknown changes, deletions, and missing history. The final job checks the exact expected successful/skipped job set. | Keep this small policy layer. A generic path-filter action alone does not preserve its fail-closed evidence semantics. Native Actions already supplies scheduling, concurrency, and artifacts. |
| Lean build and assurance | `lean/verify.py` orchestrates pinned toolchains, builds, inventories, and source-bound audits. Separate assurance packages retain independent replay and hostile controls. | Keep Lean/Lake and standard subprocess tooling. Extract routine setup only after comparing the packages' trust boundaries. Do not unify independent checkers or replace axiom auditing with an ordinary test runner. |
| HTML layouts | All nine site pages repeat exactly the same footer; headers have six variants, partly due to active navigation. | Eleventy layouts are a concrete candidate if page layout changes continue. Adopt one established template system, retain existing URLs, and compare generated navigation/reader markup before migration. No framework migration is necessary for this audit. |
| Dependency upkeep | The website's vendored PDF.js has licenses but no lockfile-backed update recipe; newly added browser tooling now has an exact dependency and npm lockfile. | Add explicit PDF.js provenance and a reproducible vendor update recipe before upgrading. Consider Dependabot for npm and GitHub Actions; it will not automatically update manually copied vendor files. |

### First implementation from this audit

The site now uses **Playwright Test** with a pinned npm dependency, lockfile,
standard local-server lifecycle, isolated browser contexts, failure traces, and an
HTML report. `npm test` runs the existing 25-case GitHub fallback matrix and hostile
content checks, plus all-page loading and desktop/mobile manuscript checks.
This replaces ad hoc invocation of those checks. A read-only GitHub Actions workflow now runs the suite on website code/data
changes and PRs targeting gh-pages. Broader cross-browser coverage and making the
check a required merge gate remain follow-up work. The custom Markdown parser has now been replaced as described below.

Additional primary references:

- [latexmk](https://ctan.org/pkg/latexmk)
- [Playwright webServer configuration](https://playwright.dev/docs/test-webserver)
- [Eleventy layouts](https://www.11ty.dev/docs/layouts/)
- [lychee](https://github.com/lycheeverse/lychee)
- [Dependabot version updates](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuring-dependabot-version-updates)

### Markdown migration

`record-text.js` now delegates parsing to pinned **markdown-it 15.0.3**. The adapter
keeps raw HTML and images disabled, limits links to HTTP(S) without credentials,
and resolves repository-relative files and source-record fragments explicitly.
Nested lists, emphasis, tables, fenced code, and reference links use the maintained
parser. Tests cover those structures plus hostile HTML, script/data URLs, encoded
schemes, and credential-bearing links. The existing CSP remains in force.

The unchanged browser bundle is served locally. `npm run vendor:markdown`
reproduces it from the lockfile-installed dependency, including license notices.
See [the vendor record](../vendor/markdown-it/README.md). This removes the custom
Markdown grammar without adding a client framework or a runtime CDN dependency.
