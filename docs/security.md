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
