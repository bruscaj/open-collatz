# Code reuse audit

Initial review, 29 November 2026. Scope: the public `gh-pages` implementation,
its data-refresh helper, and available browser regression helper. This is a source
review, not a complete security audit or a review of the mathematical verifier code.

## Priorities

| Priority | Evidence in the current code | Decision and acceptance criteria |
| --- | --- | --- |
| High | `record-text.js` implements Markdown with regular expressions and line-by-line parsing (71 lines). Nested lists, emphasis, tables, and relative links have incomplete or absent support. | Replace the parsing with a pinned maintained parser such as markdown-it. Disable source HTML and automatic remote images; retain safe link protocols and resolve relative links against the GitHub source record. Test malformed input, script URLs, HTML, nested lists, code, tables, and links before rollout. Preserve the current safe literal-text behavior for hostile content. |
| High | `tools/check-data-fallback.mjs` exports a useful 25-case browser check but the branch has no package manifest, Playwright configuration, or automated website test workflow. | Adopt Playwright Test with a lockfile and a documented command. Preserve the existing failure matrix, add paper open/close/TOC, keyboard and mobile coverage, and run it in a scoped website CI job. Use standard fixtures, web-server startup, traces, and assertions instead of a homegrown runner. |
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

These are audit findings and proposed migrations; the implementations above have
not yet been replaced. Keep each migration reviewable and test its user-facing
behavior before publishing.

## Primary references

- [markdown-it options](https://markdown-it.github.io/markdown-it/interfaces/MarkdownItOptions.html)
- [Playwright Test](https://playwright.dev/docs/intro)
- [PDF.js layers and viewer](https://mozilla.github.io/pdf.js/getting_started/)
- [Native dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)
- [GitHub CLI API pagination](https://cli.github.com/manual/gh_api)
