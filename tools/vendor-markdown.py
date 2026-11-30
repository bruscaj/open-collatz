#!/usr/bin/env python3
"""Copy the lockfile-installed markdown-it browser bundle and license notices."""
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
source = root / 'node_modules'
target = root / 'vendor/markdown-it'
target.mkdir(parents=True, exist_ok=True)
shutil.copyfile(source / 'markdown-it/dist/browser/markdown-it.umd.min.js', target / 'markdown-it.min.js')
for package, license_file in {
    'markdown-it': 'LICENSE', 'argparse': 'LICENSE', 'entities': 'LICENSE',
    'linkify-it': 'LICENSE', 'mdurl': 'LICENSE', 'punycode.js': 'LICENSE-MIT.txt',
    'uc.micro': 'LICENSE.txt',
}.items():
    shutil.copyfile(source / package / license_file, target / (package + '.LICENSE'))
print('Copied markdown-it browser bundle and dependency licenses')
