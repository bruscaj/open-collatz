# Security policy

## Scope and supported revisions

Open Collatz prioritizes security fixes for the current maintained source (`main`), the current website (`gh-pages` and deployed Pages site), and the project's active automation and contributor tools. Historical research snapshots, forks, and experimental drafts are retained for provenance; there is no promise to backport fixes to every historical revision. Reports affecting older versions are still welcome if they could affect current users or maintained infrastructure.

## Report a vulnerability privately

Visit [GitHub security advisories](https://github.com/bruscaj/open-collatz/security/advisories) and choose **Report a vulnerability** when that option is available. Include the affected component and exact revision or URL, a description, minimal safe reproduction steps, and the likely impact. Explain relevant configuration and whether AI assisted the discovery if applicable.

Do not put credentials, personal information, exploit details, or other sensitive evidence in a public issue, discussion, or pull request. If the private reporting button is unavailable, open a neutral issue asking how to contact the maintainers privately without revealing the vulnerability or its location. Do not use a public thread to share the details while arranging contact. For a vulnerability in GitHub itself, follow [GitHub's security guidance](https://github.com/security).

## Handling and coordinated disclosure

Maintainers will assess reports when capacity permits, work with reporters through a suitable private channel, and coordinate disclosure of confirmed vulnerabilities and fixes. We cannot guarantee a response or remediation deadline, and this project does not operate a bug bounty program. Credit reporters with their consent. Avoid testing against live services or accessing others' data when a local reproduction suffices; do not access, modify, or disclose data without authorization.

## Secure contribution practices

- Treat external code, files, AI-generated patches, and workflow changes as untrusted until inspected. Do not execute them with repository secrets, privileged credentials, or unnecessary access. Prefer isolated, least-privilege verification.
- Preserve required checks and protected-branch review. Review changes to dependencies, Actions permissions, and workflow execution separately; passing CI does not replace source inspection.
- Never commit access tokens, passwords, private research, personal data, or local configuration containing secrets. If a credential is exposed, revoke or rotate it promptly rather than relying on deletion from Git history.

Ordinary mathematical disagreements, proof gaps, documentation errors, and non-security bugs belong in the [issue tracker](https://github.com/bruscaj/open-collatz/issues). Conduct concerns follow the [code of conduct](CODE_OF_CONDUCT.md), not the vulnerability form.
