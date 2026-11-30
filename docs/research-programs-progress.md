# Open programs and contribution review: progress

This working tracker records the one-hour review of contribution pathways and Hexagon Math. It does not change the status of any mathematical claim.

## Priorities

- [x] Audit current entry points and identify where existing research dominates.
- [x] Review Hexagon's public descriptions and identify ideas appropriate to a GitHub-based project.
- [x] Draft a source-linked guide to multiple Collatz-type questions, with exact scopes and no unsupported novelty claims.
- [x] Draft a research-program proposal form and separate proposal, triage, and research review.
- [x] Explain proportionate quality standards and how maintainers handle duplicate, unclear, or high-volume submissions.
- [ ] Improve discovery on the website without adding a new backend; test navigation and links.
- [ ] Run appropriate checks, submit changes for review, and document remaining limitations.

## Findings

- The contributor guide accepts diverse work and its research-question form already accepts new ideas, but starter tasks, track navigation, and domain-specific evidence instructions are weighted toward the existing forcing and basin work.
- [Hexagon](https://hexagonmath.org/) presents searchable research records with clear metadata and separates screening from correctness or novelty judgments. It says deposits are screened automatically and, during beta, reviewed by a human moderator; it does not perform peer review. Those are Hexagon's practices, not claims about Open Collatz.
- A program proposal should name a question and first checkable step without requiring a proof, while promotion to project records should require a precise scope, sources, evidence, honest review status, and maintainer capacity. CI cannot replace mathematical review.
- The browser access host was unavailable during the initial visual inspection attempt; the public site and Hexagon's accessible page content remain available for source-based review.
- The local documentation gate passed, and the proposal form parsed as YAML with five unique field IDs. The available Python lacks PyYAML, so the form was checked with Ruby's standard-library YAML parser.
