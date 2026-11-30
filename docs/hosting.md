# Public website hosting

The site is served by GitHub Pages from this repository's `gh-pages` branch.
`CNAME` sets the canonical hostname to `collatz.jakebrusca.dev`. Vercel is the
registrar and DNS provider; it does not host the Open Collatz application.

DNS contains an explicit `collatz` CNAME to `bruscaj.github.io`. Preserve it when
editing Vercel's wildcard records. GitHub manages the site's TLS certificate.

Vercel's existing `paper-playground` project holds native temporary (307) domain
redirects from both `jakebrusca.dev` and `www.jakebrusca.dev` to
`collatz.jakebrusca.dev`. Paths and queries should survive these redirects.
The destination is also registered on that Vercel project because native domain
redirects require it; its explicit DNS record routes actual traffic to GitHub.
No application deployment or custom redirect server is required.

To reuse the apex for another site, change those two Vercel domain associations
or redirects. Leave the `collatz` DNS record and GitHub Pages CNAME in place.

Check HTTPS certificate readiness before announcing the new domain. The default
GitHub Pages URL redirects to the canonical custom domain after configuration.
