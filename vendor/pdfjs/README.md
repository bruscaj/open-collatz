# PDF.js distribution

The viewer uses Mozilla's [`pdfjs-dist` 5.4.624](https://www.npmjs.com/package/pdfjs-dist/v/5.4.624), under Apache-2.0. `build/` and `standard_fonts/` are unchanged files from that package; their licenses are included. `text-layer.css` is the contiguous upstream `web/pdf_viewer.css` section from `.textLayer{` up to, but excluding, `.textLayer .highlight{`. The site does not load PDF.js from a runtime CDN.

The npm tarball's SHA-512 integrity is `sha512-sm6TxKTtWv1Oh6n3C6J6a8odejb5uO4A4zo/2dgkHuC0iu8ZMAXOezEODkVaoVp8nX1Xzr+0WxFJJmUr45hQzg==`. To reproduce the committed files in a disposable directory and verify that no vendor files change:

```sh
npm pack --ignore-scripts pdfjs-dist@5.4.624 --pack-destination /tmp
python3 tools/vendor-pdfjs.py /tmp/pdfjs-dist-5.4.624.tgz
git diff --exit-code -- vendor/pdfjs
```

The script validates the entire tarball before writing and checks the font set; it does not fetch or run package code. For an update, review the upstream release notes, license and new integrity, update the pinned version and script deliberately, inspect the CSS boundaries and font changes, then run the website's browser and paper-reader tests. A new version may require reader API changes; do not assume the old CSS excerpt remains correct.

On 30 November 2026, an isolated `npm audit` of this exact package reported no known advisories. The registry listed a newer major release; upgrading it remains a separate compatibility and security review, particularly for the continuous reader, text selection and mobile/WebKit behavior.
