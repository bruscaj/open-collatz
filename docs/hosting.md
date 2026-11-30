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

Migration status on 29 November 2026: apex/www personal-domain redirects preserve
paths and queries. Removing the old explicit `collatz.jakebrusca.dev` CNAME to
GitHub is awaiting Vercel's required human confirmation. Until then, that subdomain
still resolves to GitHub instead of reaching its configured Vercel redirect.
Once removed, Vercel's existing wildcard DNS routes it to the redirect service.

GitHub's new-domain certificate is still provisioning. Check TLS on the apex and
www, then enable HTTPS enforcement in Pages settings before calling the migration
complete. The default GitHub Pages URL redirects to the canonical custom domain.

To use the personal domain for another site later, change its Vercel project
association or redirect. Leave the opencollatz.com DNS and Pages CNAME in place.
