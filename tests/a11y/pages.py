#!/usr/bin/env python3
"""Every IA page of the Angular starter: horizontal overflow and axe, at four widths, Light and Dark, LTR and RTL.

Usage: python3 tests/a11y/pages.py [--update-baseline]
Serve angular-starter/dist/angular-starter/browser on port 8770 first (BASE overrides the URL).
Env: BROWSERS=chromium,firefox,webkit (default chromium); FAST=1 runs 1280 and 320 only.

Known failures live in tests/a11y/pages-baseline.json (key: scheme|width|dir|page|check, same for every browser). The run fails on any failure that is NOT in the baseline,
and reports baseline entries that now pass so the file can shrink (run with --update-baseline to rewrite it).
Axe runs at every width; overflow means document scrollWidth exceeds clientWidth by more than 1px (WCAG 1.4.10 Reflow).
"""
import glob, json, os, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = os.environ.get('BASE', 'http://127.0.0.1:8770/index.html')
AXE = open(os.environ.get('AXE', os.path.join(ROOT, 'angular-starter', 'node_modules', 'axe-core', 'axe.min.js'))).read()
BASELINE = os.path.join(ROOT, 'tests', 'a11y', 'pages-baseline.json')
ids = [os.path.basename(f)[:-5] for f in sorted(glob.glob(os.path.join(ROOT, 'ia', 'pages', '*.json')))]
widths = [1280, 320] if os.environ.get('FAST') else [1280, 640, 390, 320]
browsers = os.environ.get('BROWSERS', 'chromium').split(',')
RULES = "['wcag2a','wcag2aa','wcag21aa','wcag22aa']"

found = set()
detail = {}  # key -> first offending elements, printed for new failures
with sync_playwright() as p:
    for bname in browsers:
        b = getattr(p, bname).launch()
        for scheme in ('light', 'dark'):
            for w in widths:
                for rtl in (False, True):
                    ctx = b.new_context(viewport={'width': w, 'height': 900}, color_scheme=scheme)
                    pg = ctx.new_page()
                    errs = []
                    pg.on('pageerror', lambda e: errs.append(str(e)[:80]))
                    for i in ids:
                        pg.goto(f'{BASE}#{i}')
                        pg.wait_for_timeout(900)
                        if rtl:
                            pg.evaluate("document.documentElement.dir='rtl'")
                            pg.wait_for_timeout(150)
                        key = f'{scheme}|{w}|{"rtl" if rtl else "ltr"}|{i}'
                        if pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth") > 1:
                            found.add(key + '|overflow')
                            detail.setdefault(key + '|overflow', []).extend(pg.evaluate("""()=>{const W=document.documentElement.clientWidth;return [...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>W+1&&!e.closest('.k-animation-container')}).slice(0,6).map(e=>e.tagName.toLowerCase()+'.'+String(e.className&&e.className.baseVal===undefined?e.className:'').split(' ').slice(0,2).join('.')+' right='+Math.round(e.getBoundingClientRect().right))}"""))
                        pg.evaluate(AXE)
                        for v in pg.evaluate(f"axe.run(document,{{runOnly:{RULES}}}).then(r=>r.violations.map(v=>({{id:v.id,nodes:v.nodes.slice(0,3).map(n=>n.target.join(' ')+' :: '+((n.any[0]||n.all[0]||n.none[0]||{{}}).message||'').slice(0,160))}})))"):
                            found.add(f'{key}|axe:{v["id"]}')
                            detail.setdefault(f'{key}|axe:{v["id"]}', []).extend(v['nodes'])
                        if errs:
                            found.add(key + '|pageerror')
                    ctx.close()
        b.close()

if '--update-baseline' in sys.argv:
    json.dump(sorted(found), open(BASELINE, 'w'), indent=0)
    print(f'baseline written: {len(found)} known failures')
    sys.exit(0)
base = set(json.load(open(BASELINE))) if os.path.exists(BASELINE) else set()
# Only compare entries for the widths this run covered. Baseline keys carry no browser name: a failure that
# is the same in every engine is one known failure, and one that appears in a single engine is new.
scope = lambda k: int(k.split('|')[1]) in widths
new = sorted(found - base)
fixed = sorted(k for k in base - found if scope(k))
print(f'{len(ids)} pages; {len(found)} failures found, {len(base)} in the baseline')
for k in new:
    print('NEW FAILURE', k)
    for d in detail.get(k, []): print('    ', d)
if fixed: print(f'{len(fixed)} baseline entries now pass; run with --update-baseline to shrink the file')
print('PASS' if not new else f'{len(new)} new failures')
sys.exit(1 if new else 0)
