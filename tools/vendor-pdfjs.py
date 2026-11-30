#!/usr/bin/env python3
"""Copy the pinned PDF.js distribution from its verified npm tarball."""
import argparse
import base64
import hashlib
import io
from pathlib import Path
import tarfile

INTEGRITY = 'sha512-sm6TxKTtWv1Oh6n3C6J6a8odejb5uO4A4zo/2dgkHuC0iu8ZMAXOezEODkVaoVp8nX1Xzr+0WxFJJmUr45hQzg=='
ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / 'vendor/pdfjs'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('tarball', type=Path, help='pdfjs-dist-5.4.624.tgz from npm pack')
    args = parser.parse_args()
    archive = args.tarball.read_bytes()
    digest = 'sha512-' + base64.b64encode(hashlib.sha512(archive).digest()).decode('ascii')
    if digest != INTEGRITY:
        raise SystemExit('PDF.js tarball integrity mismatch; no files changed')
    with tarfile.open(fileobj=io.BytesIO(archive), mode='r:gz') as package:
        def read(name):
            item = package.getmember('package/' + name)
            if not item.isfile():
                raise ValueError('Expected a regular package file: ' + name)
            return package.extractfile(item).read()
        files = {name: read(name) for name in ('LICENSE', 'build/pdf.min.mjs', 'build/pdf.worker.min.mjs')}
        for item in package.getmembers():
            prefix = 'package/standard_fonts/'
            if item.isfile() and item.name.startswith(prefix):
                name = item.name[len('package/'):]
                if '/' in name[len('standard_fonts/'):]:
                    raise ValueError('Unexpected nested font path')
                files[name] = read(name)
        css = read('web/pdf_viewer.css')
        start = b'.textLayer{\n  --csstools-color-scheme--light:initial;'
        end = b'.textLayer .highlight{\n    --highlight-bg-color:'
        if css.count(start) != 1 or css.count(end) != 1:
            raise ValueError('Unexpected upstream text-layer CSS boundaries')
        files['text-layer.css'] = css[css.index(start):css.index(end)]
    # Validate the existing font set before writing; do not silently retain stale
    # files or delete unexpected material during a dependency update.
    existing_fonts = {p.name for p in (DESTINATION / 'standard_fonts').iterdir() if p.is_file()}
    expected_fonts = {Path(name).name for name in files if name.startswith('standard_fonts/')}
    if existing_fonts != expected_fonts:
        raise SystemExit('Font set differs; review changes before copying')
    for name, content in files.items():
        target = DESTINATION / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
    print(f'Copied {len(files)} verified PDF.js files')


if __name__ == '__main__':
    main()
