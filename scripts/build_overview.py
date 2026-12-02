#!/usr/bin/env python3
"""Build the project overview in isolation and check its repository links."""
import argparse
import hashlib
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'paper.tex'
REGISTERS = ('tex/research_updates.tex', 'tex/perturbation_basin_register.tex',
             'tex/research_ledger_digest.tex')


def source_hash():
    digest = hashlib.sha256()
    for path in (SOURCE.relative_to(ROOT).as_posix(), *REGISTERS):
        digest.update(path.encode() + b'\0')
        digest.update((ROOT / path).read_bytes())
    return digest.hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / 'paper.pdf')
    parser.add_argument('--source-hash', action='store_true', help='print the combined source hash and exit')
    args = parser.parse_args()
    if args.source_hash:
        print(source_hash())
        return
    text = SOURCE.read_text()
    paths = re.findall(r'\\repolink\{([^{}]+)\}', text)
    if not paths:
        raise SystemExit('No repository links found')
    for path in paths:
        target = (ROOT / path).resolve()
        if not target.is_relative_to(ROOT) or not target.is_file():
            raise SystemExit(f'Invalid overview link: {path}')
    with tempfile.TemporaryDirectory(prefix='open-collatz-overview-') as directory:
        tmp = Path(directory)
        digest = source_hash()
        marker = 'OVERVIEW_SOURCE_SHA256'
        if text.count(marker) != 1:
            raise SystemExit('Overview source must contain exactly one source-hash marker')
        (tmp / 'overview.tex').write_text(text.replace(marker, digest))
        for name in REGISTERS:
            target = tmp / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / name, target)
        env = dict(os.environ, SOURCE_DATE_EPOCH='1795996800', FORCE_SOURCE_DATE='1', TZ='UTC')
        command = ['latexmk', '-norc', '-pdf', '-interaction=nonstopmode', '-halt-on-error',
                   '-file-line-error', '-latexoption=-no-shell-escape', 'overview.tex']
        result = subprocess.run(command, cwd=tmp, env=env, capture_output=True, text=True)
        if result.returncode:
            print(result.stdout + result.stderr)
            raise SystemExit(result.returncode)
        log = (tmp / 'overview.log').read_text(errors='replace')
        forbidden = ['There were undefined references', 'There were undefined citations',
                     'multiply defined', 'Overfull \\hbox', 'Overfull \\vbox', 'Missing character:']
        problems = [line for line in log.splitlines() if any(term in line for term in forbidden)]
        if problems:
            raise SystemExit('\n'.join(problems))
        target = args.output.resolve()
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(tmp / 'overview.pdf', target)
        # Keep the former overview URLs usable while the root is canonical.
        if target == (ROOT / 'paper.pdf').resolve():
            shutil.copyfile(SOURCE, ROOT / 'papers/overview/overview.tex')
            shutil.copyfile(target, ROOT / 'papers/overview/overview.pdf')
        print(f'Built {target}: {target.stat().st_size:,} bytes; {len(paths)} repository links checked.')


if __name__ == '__main__':
    main()
