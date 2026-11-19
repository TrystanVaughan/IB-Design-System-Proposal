#!/usr/bin/env python3
"""Lints the hand-written CSS for raw values that should be tokens.
Rules: no raw colours (hex, rgb(), hsl()), no literal font-family stacks, border-radius only on the radius scale,
padding/margin/gap on the 2px half-grid (a 1px hairline, the border width, is allowed). Existing offenders live in scripts/css-lint-baseline.json; only NEW ones fail.
  python3 scripts/lint_css.py            check
  python3 scripts/lint_css.py --update   rewrite the baseline (review the diff!)"""
import re, sys, json, os, collections
ROOT = os.path.join(os.path.dirname(__file__), '..')
FILES = ['angular-starter/src/styles.css']
BASE = os.path.join(os.path.dirname(__file__), 'css-lint-baseline.json')
RADII = {0, 2, 4, 8, 12, 16}
DECL = re.compile(r'([a-z-]+)\s*:\s*([^;{}]+)')

def findings(path):
    css = re.sub(r'/\*.*?\*/', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), open(os.path.join(ROOT, path)).read(), flags=re.S)
    for ln, line in enumerate(css.split('\n'), 1):
        for prop, val in DECL.findall(line):
            v = val.strip()
            if re.search(r'#[0-9a-fA-F]{3,8}\b|\b(rgb|rgba|hsl|hsla)\(', v) and not prop.startswith('--'):
                yield ln, 'raw-colour', f'{prop}: {v}'
            if prop == 'font-family' and 'var(' not in v and v not in ('inherit', 'initial'):
                yield ln, 'raw-font', f'{prop}: {v}'
            if prop.startswith('border') and prop.endswith('radius'):
                if 'var(--radius' in v: continue   # derived from the scale, e.g. an inner radius = outer minus the border
                for n in re.findall(r'(?<![\w.-])(\d+(?:\.\d+)?)px', v):
                    if float(n) not in RADII and float(n) < 999: yield ln, 'off-scale-radius', f'{prop}: {v}'
            if re.match(r'(padding|margin|gap|row-gap|column-gap)', prop) and 'var(' not in v:
                for n in re.findall(r'(?<![\w.-])(\d+(?:\.\d+)?)px', v):
                    if float(n) % 2 and float(n) != 1: yield ln, 'off-grid-space', f'{prop}: {v}'

def key(path, kind, text): return f'{path}|{kind}|{text}'

def main():
    cur = collections.Counter(key(p, k, t) for p in FILES for _, k, t in findings(p))
    if '--update' in sys.argv:
        json.dump(dict(sorted(cur.items())), open(BASE, 'w'), indent=1); print(f'baseline: {sum(cur.values())} findings in {len(cur)} entries'); return 0
    base = json.load(open(BASE)) if os.path.exists(BASE) else {}
    new = {k: n - base.get(k, 0) for k, n in cur.items() if n > base.get(k, 0)}
    if new:
        print('NEW raw values (use a token, or add the value to Figma first):')
        for p in FILES:
            for ln, k, t in findings(p):
                if key(p, k, t) in new: print(f'  {p}:{ln}  {k}  {t}')
        return 1
    fixed = sum(1 for k in base if cur.get(k, 0) < base[k])
    print(f'css lint ok: {sum(cur.values())} baselined findings, none new' + (f' ({fixed} entries now fixed: run --update)' if fixed else ''))
    return 0
sys.exit(main())
