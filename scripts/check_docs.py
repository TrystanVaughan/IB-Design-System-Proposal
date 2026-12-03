#!/usr/bin/env python3
"""Fail if the docs have drifted from the code. Run in CI (build.yml) and before a release.

Checks: VERSION is X.Y.Z, and the top numbered CHANGELOG heading (if one exists) matches it; the story count quoted in docs/FIDELITY.md matches the audit
manifest; every relative link in the top-level and docs/ markdown files points at a file that exists.
"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
errs = []
ver = read('VERSION').strip()
if not re.fullmatch(r'\d+\.\d+\.\d+', ver): errs.append(f'VERSION "{ver}" is not X.Y.Z')
m = re.search(r'^## (\d+\.\d+\.\d+)', read('CHANGELOG.md'), re.M)
if m and m.group(1) != ver: errs.append(f'top CHANGELOG heading is {m.group(1)}, VERSION is {ver}')
if not m and not re.search(r'^## Unreleased', read('CHANGELOG.md'), re.M): errs.append('CHANGELOG has no numbered heading and no "## Unreleased" heading')
n = len(json.load(open(os.path.join(ROOT, 'tools/figma-audit/manifest.json'))))
for q in re.findall(r'(\d+) stories (?:are|is) audited', read('docs/FIDELITY.md')):
    if int(q) != n: errs.append(f'docs/FIDELITY.md says {q} stories are audited; the manifest has {n}')
md = [f for f in os.listdir(ROOT) if f.endswith('.md')] + ['docs/' + f for f in os.listdir(os.path.join(ROOT, 'docs')) if f.endswith('.md')]
for f in md:
    base = os.path.dirname(os.path.join(ROOT, f))
    for t in re.findall(r'\]\(([^)#\s]+)(?:#[^)]*)?\)', read(f)):
        if re.match(r'[a-z]+:', t) or t.startswith('/'): continue
        if not os.path.exists(os.path.normpath(os.path.join(base, t))): errs.append(f'{f}: broken link {t}')
print('\n'.join(errs) if errs else f'docs ok ({n} stories, {len(md)} files)')
sys.exit(1 if errs else 0)
