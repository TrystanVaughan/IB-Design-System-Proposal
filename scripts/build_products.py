#!/usr/bin/env python3
"""Build the product spaces: products/<name>/product.json -> dist/products/<name>.css and <name>.json.

A product space adds tokens and components to the core system. It never changes a core token, with two
exceptions that are named here: the brand slots and the font family.
Run after build.py:  python3 scripts/build_products.py
Exit code 1 if a product file breaks a rule or a contrast pair is below WCAG AA (4.5:1 text, 3:1 UI).
A text pair under 7:1 (AAA) is reported but does not fail the build.
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ok import cr

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'products')
OUT = os.path.join(ROOT, 'dist', 'products')

# The only core tokens a product may change.
BRAND_SLOTS = ['bg-strong', 'bg', 'bg-subtle', 'bg-faint', 'border', 'accent', 'text-on-strong', 'text-on-subtle', 'border-focus']
SLOT_PAIRS = [('text-on-strong', 'bg-strong'), ('text-on-strong', 'bg'), ('text-on-subtle', 'bg-subtle'), ('text-on-subtle', 'bg-faint')]
TARGET = {'text': 4.5, 'ui': 3.0}   # required: WCAG AA, as in the core system. 'decorative' is reported only.
AIM = 7.0                           # text safety margin: WCAG AAA. A pair below it is reported, not failed.
STATUS = {'Experimental', 'Stable', 'Deprecated', 'In design'}
NAME = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*$')
TOKEN = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9]+(?:-[a-z0-9]+)*)+$')
HEX = re.compile(r'^#[0-9A-Fa-f]{6}$')
REF = re.compile(r'^\{([a-z0-9.\-]+)\}$')


def var(product, token):
    return f"--product-{product}-{token.replace('.', '-')}"


def resolve(tokens, token, mode, seen=()):
    """The hex value of a token in one mode. An alias has the form {other.token}."""
    if token in seen:
        raise ValueError(f'alias loop at {token}')
    v = tokens[token][mode]
    m = REF.match(v)
    return resolve(tokens, m.group(1), mode, seen + (token,)) if m else v


def core_tokens():
    """The core tokens from dist/design-system-tokens.json, by name (for example text-default)."""
    path = os.path.join(ROOT, 'dist', 'design-system-tokens.json')
    return {t['name']: t['value'] for t in json.load(open(path))} if os.path.exists(path) else {}


def core_value(core, name, mode, seen=()):
    """The hex value of a core token in one mode. Aliases like {gray-100} end at a primitive."""
    if name in seen: raise ValueError(f'alias loop at {name}')
    v = core[name]
    if isinstance(v, dict): v = v[mode]
    m = REF.match(v)
    return core_value(core, m.group(1), mode, seen + (name,)) if m else v


def check(p, errs):
    n = p.get('name', '?')
    if not NAME.match(n): errs.append(f'{n}: name must be lower-case words joined by hyphens')
    for k in ('title', 'owner', 'figma', 'purpose'):
        if not p.get(k): errs.append(f'{n}: "{k}" is empty')
    toks = p.get('tokens', {})
    for t, d in toks.items():
        if not TOKEN.match(t): errs.append(f'{n}: token "{t}" must have a group and a name, for example accent.bg')
        if not d.get('usage'): errs.append(f'{n}: token "{t}" has no usage')
        for mode in ('light', 'dark'):
            v = d.get(mode, '')
            m = REF.match(v)
            if m and m.group(1) not in toks: errs.append(f'{n}: token "{t}" points to "{m.group(1)}", which does not exist')
            elif not m and not HEX.match(v): errs.append(f'{n}: token "{t}" {mode} value "{v}" must be a hex colour or an alias')
    for s in p.get('brand', {}):
        if s not in BRAND_SLOTS: errs.append(f'{n}: "{s}" is not a brand slot. A product may change only: {", ".join(BRAND_SLOTS)}')
    if p.get('brand') and set(p['brand']) != set(BRAND_SLOTS):
        errs.append(f'{n}: a product that changes the brand must give all {len(BRAND_SLOTS)} slots, so the contrast checks hold')
    for c in p.get('components', []):
        if c.get('status') not in STATUS: errs.append(f'{n}: component "{c.get("name")}" has status "{c.get("status")}". Use one of: {", ".join(sorted(STATUS))}')
        if not c.get('purpose'): errs.append(f'{n}: component "{c.get("name")}" has no purpose')
    names = [c['name'] for c in p.get('components', [])]
    if len(names) != len(set(names)): errs.append(f'{n}: two components have the same name')
    try: core_names = {c['name'].lower() for c in json.load(open(os.path.join(ROOT, 'dist', 'system.json')))['components']}
    except OSError: core_names = set()
    for c in names:
        if c.lower() in core_names: errs.append(f'{n}: component "{c}" has the name of a core component. A product may not copy a core component. To change one, send a request')


def contrast(p, errs):
    """Returns report lines. A pair below its target adds an error, except a decorative pair."""
    toks, rows, core = p['tokens'], [], core_tokens()
    def known(t): return t[5:] in core if t.startswith('core.') else t in toks
    def value(t, mode): return core_value(core, t[5:], mode) if t.startswith('core.') else resolve(toks, t, mode)
    for fg, bg, kind in p.get('pairs', []):
        for t in (fg, bg):
            if not known(t): errs.append(f'{p["name"]}: pair uses "{t}", which does not exist. A core token is written core.<name>, for example core.text-default')
        if not known(fg) or not known(bg): continue
        for mode in ('light', 'dark'):
            r = cr(value(fg, mode), value(bg, mode))
            need = TARGET.get(kind)
            ok = need is None or r >= need
            rows.append((fg, bg, kind, mode, r, need, ok))
            if not ok: errs.append(f'{p["name"]}: {fg} on {bg} ({mode}) is {r:.2f}:1. A {kind} pair needs {need}:1')
    brand = p.get('brand', {})
    for mode in ('light', 'dark'):
        for fg, bg in SLOT_PAIRS if brand else []:
            r = cr(brand[fg][mode], brand[bg][mode]); need = TARGET['text']
            rows.append((f'brand.{fg}', f'brand.{bg}', 'text', mode, r, need, r >= need))
            if r < need: errs.append(f'{p["name"]}: brand.{fg} on brand.{bg} ({mode}) is {r:.2f}:1. A text pair needs {need}:1')
    return rows


def css(p):
    n, toks = p['name'], p['tokens']
    def block(mode):
        lines = []
        for t, d in toks.items():
            m = REF.match(d[mode])
            lines.append(f'  {var(n, t)}: {"var(" + var(n, m.group(1)) + ")" if m else d[mode].upper()};')
        for s, d in p.get('brand', {}).items():
            lines.append(f'  --color-brand-{s}: {d[mode].upper()};')
        return '\n'.join(lines)
    font = f'  --font-sans: {p["font"]["family"]};\n' if p.get('font') else ''
    return (f'/* Product tokens for {p["title"]}. GENERATED by scripts/build_products.py from products/{n}/product.json. Do not edit by hand.\n'
            f'   Load this file after the core CSS. It adds tokens. It changes only the font family and the brand slots. */\n'
            f':root {{\n{font}{block("light")}\n}}\n[data-theme="light"] {{\n{block("light")}\n}}\n'
            f'[data-theme="dark"] {{\n{block("dark")}\n}}\n'
            f'@media (prefers-color-scheme: dark) {{\n  :root:not([data-theme="light"]) {{\n{block("dark").replace(chr(10) + "  ", chr(10) + "    ").replace("  --", "    --", 1)}\n  }}\n}}\n')


def main():
    errs, index = [], []
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if not f.endswith('-components.css'): os.remove(os.path.join(OUT, f))   # build_product_components.py writes those
    names = sorted(d for d in os.listdir(SRC) if os.path.isfile(os.path.join(SRC, d, 'product.json'))) if os.path.isdir(SRC) else []
    for d in names:
        with open(os.path.join(SRC, d, 'product.json')) as fh:
            p = json.load(fh)
        if p.get('name') != d: errs.append(f'{d}: the folder name and "name" must match')
        before = len(errs)
        check(p, errs)
        rows = contrast(p, errs) if len(errs) == before else []
        if len(errs) > before: continue
        with open(os.path.join(OUT, d + '.css'), 'w') as fh: fh.write(css(p))
        out = {k: p[k] for k in ('name', 'title', 'owner', 'figma', 'purpose', 'font', 'brand', 'tokens', 'components') if k in p}
        out['contrast'] = [dict(fg=a, bg=b, kind=k, mode=m, ratio=round(r, 2), target=t, passes=ok) for a, b, k, m, r, t, ok in rows]
        with open(os.path.join(OUT, d + '.json'), 'w') as fh: json.dump(out, fh, indent=2); fh.write('\n')
        index.append(d)
        low = [r for r in rows if r[5] is None and r[4] < 3.0]
        margin = [r for r in rows if r[2] == 'text' and r[4] < AIM]
        print(f'{d}: {len(p["tokens"])} tokens, {len(p.get("components", []))} components, {len(rows)} contrast checks'
              + (f' ({len(low)} decorative pairs under 3:1)' if low else '')
              + (f' ({len(margin)} text pairs under the 7:1 AAA margin)' if margin else ''))
        for r in margin: print(f'  note: {r[0]} on {r[1]} ({r[3]}) is {r[4]:.2f}:1, under 7:1. It passes AA.')
    with open(os.path.join(OUT, 'index.json'), 'w') as fh: json.dump(index, fh, indent=2); fh.write('\n')
    for e in errs: print('FAIL', e)
    sys.exit(1 if errs else 0)


if __name__ == '__main__':
    main()
