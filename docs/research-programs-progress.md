# Open programs and contribution review: progress

This working tracker records the one-hour review of contribution pathways and Hexagon Math. It does not change the status of any mathematical claim.

## Priorities

- [x] Audit current entry points and identify where existing research dominates.
- [x] Review Hexagon's public descriptions and identify ideas appropriate to a GitHub-based project.
- [x] Draft a source-linked guide to multiple Collatz-type questions, with exact scopes and no unsupported novelty claims.
- [x] Draft a research-program proposal form and separate proposal, triage, and research review.
- [x] Explain proportionate quality standards and how maintainers handle duplicate, unclear, or high-volume submissions.
- [x] Draft website discovery for broader questions and program proposals without adding a backend; test navigation and links.
- [x] Run local checks and open [the guidance PR](https://github.com/bruscaj/open-collatz/pull/73) and [website PR](https://github.com/bruscaj/open-collatz/pull/74). Their GitHub checks show current merge readiness; the website depends on the guidance landing first.

## Findings

- The contributor guide accepts diverse work and its research-question form already accepts new ideas, but starter tasks, track navigation, and domain-specific evidence instructions are weighted toward the existing forcing and basin work.
- [Hexagon](https://hexagonmath.org/) presents searchable research records with clear metadata and separates screening from correctness or novelty judgments. It says deposits are screened automatically and, during beta, reviewed by a human moderator; it does not perform peer review. Those are Hexagon's practices, not claims about Open Collatz.
- A program proposal should name a question and first checkable step without requiring a proof, while promotion to project records should require a precise scope, sources, evidence, honest review status, and maintainer capacity. CI cannot replace mathematical review.
- GitHub issues and PRs are publicly visible before triage. The site lists open issues directly; no automatic mathematical quality screen or prepublication moderation was found. The draft explains this explicitly, asks batch submitters to coordinate, and lets maintainers defer or decline work.
- GitHub's repository settings reported no temporary interaction restriction and a disabled concurrent-PR creation cap on 30 November. Fork PR Actions use `first_time_contributors` approval; this controls workflow execution, not issue publication or mathematical correctness. GitHub provides optional limits if volume warrants them; no new restriction has been enabled.
- The research page draft adds the classical conjecture and a separate coefficient stopping-time question. The guide links to a pinned existing Lean *statement* containing `sorry`, and to a versioned Hexagon manuscript as material to examine, not as an independently verified project result.
- Inspected Hexagon's home page and a versioned Collatz record visually in Safari. Its readable, compact index, prominent provenance and version details, source links, and clear moderation notice informed the proposed navigation. The separate browser access host was unavailable, but native Safari was usable.
- The local documentation gate passed, and the proposal form parsed as YAML with five unique field IDs. The available Python lacks PyYAML, so the form was checked with Ruby's standard-library YAML parser.
- The draft website's navigation check passed locally in Chromium. Local WebKit was missing; the public PR's GitHub browser suite is the intended WebKit check. The first draft PR verification is running; issue-template changes conservatively select the full research suite.
- Native Safari visual inspection of the draft research and contribution pages found the first card's title wrapping awkwardly; the title was shortened while the positive-integer domain remains in the description. A 320-pixel Chromium navigation and overflow check passed. The site now also explains that its issue view is limited to recent records and that issues are not pre-screened.
- A direct link to Hexagon's Collatz search was added to the draft papers page, with a reminder that repository listings are not proof. The URL returned HTTP 200, and Hexagon's search form uses its `q` parameter.
- Created the `program proposal` GitHub label and configured the draft proposal form and GitHub search link to use it. Labels organize discussion; they do not indicate acceptance or review. The form will be usable after the main-branch PR merges.
- Updated the agent-facing instructions to allow an operator-requested new direction, with source-based acceptance for literature or scoping tasks instead of a fabricated executable baseline. Added an optional template for a coordinated program's index.
- The draft site adds an optional research-program agent brief: it asks for exact sources, scope and one checkable task, keeps submission under the contributor's chosen permission, and does not invent a baseline. Existing downloadable starter briefs still match their builder output in local Chromium tests.
- Added a no-setup classical stopping-time starter to balance the forcing-specific examples. Its four steps and exact fractional products were independently checked with Python's `Fraction`; the example is explicitly finite, not a proof of the conjecture.
- The earlier [post-tracker main run](https://github.com/bruscaj/open-collatz/actions/runs/46428013173) passed on its targeted retry after its manuscript-tools installation had failed. The separate [post-citation main run](https://github.com/bruscaj/open-collatz/actions/runs/46459708788) and the first program PR run remain active.
