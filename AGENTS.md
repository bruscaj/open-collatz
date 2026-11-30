# Working on the Open Collatz website

Use established solutions before adding custom infrastructure. Check browser APIs,
maintained libraries, and native GitHub features for the requirement. Prefer the
option that reduces total maintenance while preserving accessibility, security,
reproducibility, and the static GitHub Pages deployment.

Keep custom code focused on the research experience and project-specific behavior.
Do not add a framework or dependency solely to replace a small, clear function.
For dependencies, record the version, license, source, and update procedure; pin
versions and retain lockfiles or vendored provenance. Review security-sensitive
rendering and URL handling explicitly.

Use the audit in docs/code-reuse-audit.md to prioritize incremental changes. Preserve
live-data failure fallbacks, paper navigation, continuous scrolling, mobile access,
keyboard behavior, and ordinary links. Use standard test tooling for regressions.
Keep independent mathematical verifiers independent where that is part of their
assurance. Never weaken a mathematical gate to simplify website maintenance.

Before publishing, refresh site-data.json using tools/update-site-data.py. Preserve
CNAME. Test affected routes and behavior, and report checks and remaining limits.

## Site copy

Write as a research collaborator, not a marketing page. State what the project is
working on, what is known, and what someone can do next. Prefer specific link labels
and ordinary language. Avoid rhetorical hooks, recruitment slogans, repeated
invitations to "explore," and beginner exercises presented as the only route for
hobbyists. Keep introductory examples optional. Preserve exact mathematical scope,
proof status, attribution, and unresolved gaps when simplifying prose.

## Keep setup in repository guides

The site provides short orientation and useful actions. Link to the README or an
existing contributor guide for installation, toolchain commands, credentials,
worker configuration and detailed workflows. Avoid duplicating setup manuals in
page disclosures. Keep essential permission choices visible beside the action
that grants them. Identify proposed or inactive features plainly.
