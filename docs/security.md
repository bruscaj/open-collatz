# Website security

The public site has no application server, login endpoint, or private database.
Posting and account authentication happen on GitHub. Never put API tokens, private
research, or credentials in the website or its JSON snapshots.

## Browser protections

Every HTML page declares a Content Security Policy before loading resources.
Scripts and workers must come from the same origin. Inline scripts and dynamic
JavaScript evaluation are prohibited. Network requests are limited to the site,
GitHub's API, and raw GitHub content. Objects, frames, base URL changes, and form
submissions are blocked. Referrer information is suppressed on outgoing requests.

Inline styles remain permitted because PDF.js generates positioned text and font
styles. Fonts and images may use local/data/blob resources needed by PDF rendering.
This exception does not permit inline JavaScript. PDF.js is explicitly initialized
with `isEvalSupported: false`.

GitHub record Markdown is rendered by the pinned markdown-it library with source
HTML and images disabled. Discussion bodies use text nodes. Record links accept
HTTP(S) URLs without credentials; other protocols remain literal text. Relative
file links resolve against the public repository, and fragment links against the
source issue or PR. PDF outline
links are protocol-checked. These controls complement the CSP.

## Hosting boundaries

Vercel terminates HTTPS for the apex/www redirect domains and sends HSTS.
GitHub Pages manages the destination certificate; HTTPS enforcement must be enabled
once that certificate is available. Check actual TLS and redirects when changing
DNS. Never work around a certificate error by disabling browser verification.

GitHub Pages does not expose custom response-header configuration. The meta policy
cannot supply `frame-ancestors`, so this deployment has no application-configured
anti-framing header. Headers such as Permissions-Policy and X-Content-Type-Options
also require hosting support. Do not put ineffective meta versions of those headers
in HTML. A future requirement for these headers should use an established managed
host or edge configuration, with a reviewed hosting change.

## Verification recorded on 29 November 2026

- Chromium loaded all nine main pages with no CSP violations or JavaScript errors.
- The continuous PDF reader rendered the 148-page manuscript with the policy active.
- Hostile HTML and script URLs produced no executable markup; an injected inline
  script and a request to an unapproved origin were blocked.
- `tools/check-security.mjs` preserves the hostile-input/browser-policy assertions
  for a standard Playwright runner. Run against an HTTP preview, not file URLs.
- npm's audit of the pinned `pdfjs-dist@5.4.624` dependency reported no known
  vulnerabilities. This is an advisory check, not proof of security or a byte-level
  provenance audit of the vendored files.

Keep browser regression checks and dependency updates current. No single scan or
header establishes that a site is completely secure.

## Follow-up check — 29 November 2026, evening (Chicago)

TLS is **not healthy yet**. Live certificate verification still fails for
`opencollatz.com`, `www.opencollatz.com`, and `collatz.jakebrusca.dev`; GitHub Pages reports no provisioned
certificate and `https_enforced: false`. The apex serves HTTP without an upgrade.
`jakebrusca.dev` has a valid Vercel TLS endpoint and redirects to the canonical
HTTPS URL, whose certificate is still invalid.

Authoritative DNS returns GitHub's expected A/AAAA addresses, the www CNAME targets
`bruscaj.github.io`, and CAA permits Let's Encrypt. The Pages health endpoint has
returned an empty response, so eligibility/provisioning is not confirmed by that
endpoint. Do not equate a successful deployment or correct DNS with valid TLS.
The obsolete personal-subdomain CNAME remains pending its previously requested
Vercel confirmation; no deletion was performed during this check.

Run `python3 tools/check-https.py --output /tmp/open-collatz-https.json` to check all
four public hostnames with normal certificate verification and HTTP upgrade checks.
It exits nonzero while any host fails. This diagnostic is manual, not a scheduled
job. Once GitHub issues the certificate, enable HTTPS enforcement and repeat it.
If provisioning remains stalled after the documented retry/wait process, use
[GitHub's certificate troubleshooting](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

The production dependency audit reported zero known advisories during this check.
The existing hostile-content/CSP browser tests remain the application-level checks;
TLS provisioning is a separate unresolved hosting issue.

## TLS repair — 30 November 2026

GitHub domain ownership verification was enabled for `opencollatz.com` with a
Vercel DNS TXT challenge. Keep that record: deleting it can remove takeover
protection. After GitHub Pages certificate provisioning was restarted, GitHub
approved a certificate for both `opencollatz.com` and `www.opencollatz.com`
(expiring 28 February 2027) and HTTPS enforcement was enabled. The stale
`collatz.jakebrusca.dev` CNAME was updated to Vercel; both personal-domain
redirects now have valid certificates and redirect to the canonical HTTPS site.

Direct certificate validation passed for all four hosts. During the first
recheck, one GitHub edge cache still returned `http://opencollatz.com/` as the
first redirect for the `www` root; the apex then redirected to HTTPS. A fresh
`/research.html` request redirected directly to HTTPS. This cached first hop
remains flagged by `tools/check-https.py`; repeat the check after propagation.
Do not equate eventual redirection with an immediate HTTPS upgrade.
