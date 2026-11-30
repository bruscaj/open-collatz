# markdown-it browser distribution

Version 15.0.3, from the npm `markdown-it` package (MIT).
Upstream: https://github.com/markdown-it/markdown-it

`markdown-it.min.js` is an unchanged copy of
`dist/browser/markdown-it.umd.min.js`. Dependency license notices are included.
The root package-lock.json records the exact package resolutions and integrity
hashes. No third-party CDN is contacted at runtime.

Use Node.js 22 or later. To reproduce the vendored files:

```sh
npm ci --ignore-scripts
npm run vendor:markdown
```

To update, deliberately change the pinned package with `npm install --save-exact
markdown-it@VERSION`, regenerate the bundle, run `npm audit` and `npm test`, and
review upstream security notes before committing the lockfile and vendor files.
The adapter in record-text.js keeps source HTML and images disabled and restricts
links to HTTP(S). Do not enable plugins or source HTML without reviewing the
resulting trust boundary and extending the hostile-input tests.
