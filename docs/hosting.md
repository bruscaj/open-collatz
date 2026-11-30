# Public website hosting

The site is served by GitHub Pages from this repository's `gh-pages` branch.
`CNAME` sets the canonical hostname to `opencollatz.com`. Vercel is the registrar
and DNS provider; it does not host the Open Collatz application.

The apex ALIAS points to `bruscaj.github.io.` and the `www` CNAME points to the same
host. GitHub Pages handles the www-to-apex redirect and manages TLS certificates.
Preserve these explicit records when editing Vercel's default wildcard records.

Vercel's existing `paper-playground` project holds native temporary (307) domain
redirects from `jakebrusca.dev`, `www.jakebrusca.dev`, and `collatz.jakebrusca.dev`
to `opencollatz.com`. The destination is also registered on that project because
Vercel requires native redirect targets to be registered. Its explicit DNS record
routes actual site traffic to GitHub. No custom redirect server is required.

Status on 30 November 2026: GitHub account domain ownership verification is
active for `opencollatz.com`; retain its `_github-pages-challenge-bruscaj` TXT
record in Vercel DNS. GitHub Pages issued a certificate covering the apex and
`www`, and HTTPS enforcement is enabled. The personal Collatz subdomain now
points to Vercel and redirects to the canonical HTTPS site.

One observed GitHub edge cache still served an older root `www` HTTP redirect
to the HTTP apex before the apex upgraded to HTTPS. Fresh paths and direct HTTPS
were correct. Run `python3 tools/check-https.py` to confirm that root cache has
expired; the diagnostic intentionally flags an HTTP-to-HTTP first hop.

To use the personal domain for another site later, change its Vercel project
association or redirect. Leave the opencollatz.com DNS and Pages CNAME in place.
