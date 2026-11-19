#!/usr/bin/env python3
"""Reduced motion, forced colours and print checks on the starter pages.
  BASE=http://127.0.0.1:8770 python3 tests/a11y/modes.py
Reduced motion: no element may transition or animate for longer than 0.01 ms.
Forced colours: no page errors or horizontal overflow, and raised or selected things keep a border or outline.
Print: each document page prints to PDF with the app chrome hidden and no clipped content (page count is sane)."""
import os, sys, json, re, glob
from playwright.sync_api import sync_playwright
BASE = os.environ.get('BASE', 'http://127.0.0.1:8770')
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
IDS = [os.path.basename(f)[:-5] for f in sorted(glob.glob(os.path.join(ROOT, 'ia', 'pages', '*.json')))]
BASE = BASE if BASE.endswith('index.html') else BASE + '/index.html'
SHOTS = os.environ.get('SHOTS')
fails = []
def ok(c, msg):
    print(('ok   ' if c else 'FAIL ') + msg)
    if not c: fails.append(msg)


with sync_playwright() as p:
    b = p.chromium.launch()
    # ---- reduced motion
    ctx = b.new_context(reduced_motion='reduce', viewport={'width': 1280, 'height': 900}); pg = ctx.new_page()
    paths = IDS
    print(len(paths), 'pages')
    bad = []
    for path in paths:
        pg.goto(f'{BASE}#{path}'); pg.wait_for_timeout(700)
        bad += [path + ' ' + x for x in pg.evaluate("""() => { const o = []; for (const e of document.querySelectorAll('*')) { const cs = getComputedStyle(e); const d = [...cs.transitionDuration.split(','), ...cs.animationDuration.split(',')].map(parseFloat); const unit = (cs.transitionDuration + cs.animationDuration).includes('ms') ? 1 : 1000; if (Math.max(...d.map(x => isNaN(x) ? 0 : x)) * (cs.transitionDuration.includes('ms') ? 1 : 1000) > 1) o.push(e.tagName.toLowerCase() + '.' + String(e.className).slice(0, 40)); } return o.slice(0, 5); }""")]
    ok(not bad, 'reduced motion: nothing transitions or animates' + ('' if not bad else ': ' + '; '.join(bad[:6])))
    ctx.close()
    # ---- forced colours
    ctx = b.new_context(forced_colors='active', viewport={'width': 1280, 'height': 900}); pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for path in paths:
        pg.goto(f'{BASE}#{path}'); pg.wait_for_timeout(700)
        ov = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        ok(ov <= 0, f'forced colours {path}: no horizontal overflow ({ov}px)')
        missing = pg.evaluate("""() => [...document.querySelectorAll('.ds-card--raised, .k-card, .k-dialog, .ds-dlg, .ds-mdl, .ds-account, .ds-menu, .ds-alert, .ds-badge')].filter(e => { const cs = getComputedStyle(e); return cs.borderTopWidth === '0px' && cs.outlineStyle === 'none'; }).map(e => String(e.className).slice(0, 40))""")
        ok(not missing, f'forced colours {path}: raised and filled things keep an edge' + ('' if not missing else ' ' + str(missing[:3])))
        if SHOTS: pg.screenshot(path=os.path.join(SHOTS, 'forced' + '_' + path + '.png'), full_page=False)
    ok(not errs, 'forced colours: no page errors')
    ctx.close()
    # ---- right-to-left
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}); pg = ctx.new_page()
    for path in ['resource-library', 'site-article-1', 'mark-response']:
        if path not in IDS: continue
        pg.goto(f'{BASE}#{path}'); pg.wait_for_timeout(700)
        pg.evaluate("document.documentElement.dir='rtl'; document.documentElement.lang='ar'"); pg.wait_for_timeout(200)
        flipped = pg.evaluate("[...document.querySelectorAll('svg[data-icon=chevron-right],svg[data-icon=chevron-left],svg[data-icon=arrow-right],svg[data-icon=arrow-left]')].filter(e => getComputedStyle(e).transform === 'none').length")
        ok(flipped == 0, f'rtl {path}: every directional chevron/arrow is mirrored ({flipped} not)')
        # nothing is pinned to the physical left edge of a block that should start on the right
        phys = pg.evaluate("[...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); return c.borderLeftWidth !== '0px' && c.borderRightWidth === '0px' && c.borderLeftStyle === 'solid' && c.borderLeftColor !== 'rgba(0, 0, 0, 0)' && e.closest('.k-animation-container') === null && e.getBoundingClientRect().height > 12 && c.borderTopWidth === '0px' }).length")
        ok(phys == 0, f'rtl {path}: no start-edge rule is stuck on the left ({phys})')
        if SHOTS: pg.screenshot(path=os.path.join(SHOTS, f'rtl_{path}.png'))
    ctx.close()
    # ---- print
    DOC_PAGES = ['site-article-1', 'site-article-2', 'mark-response', 'resource-library']
    import subprocess, tempfile, shutil
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}); pg = ctx.new_page()
    for path in DOC_PAGES:
        if path not in IDS: continue
        pg.goto(f'{BASE}#{path}'); pg.wait_for_timeout(700)
        pg.emulate_media(media='print')
        hidden = pg.evaluate("[...document.querySelectorAll('ds-app-header, ds-footer, ds-utility-bar, .ds-ah, .ds-footer')].filter(e => getComputedStyle(e).display !== 'none').length")
        ok(hidden == 0, f'print {path}: header and footer chrome is not printed')
        wide = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        ok(wide <= 0, f'print {path}: no horizontal overflow ({wide}px)')
        pdf = pg.pdf(format='A4', print_background=False)
        n = len(re.findall(rb'/Type\s*/Page[^s]', pdf))
        ok(1 <= n <= 6, f'print {path}: prints to {n} A4 page(s)')
        if SHOTS: open(os.path.join(SHOTS, 'print_' + path + '.pdf'), 'wb').write(pdf)
    ctx.close()
    b.close()
print('PASS' if not fails else f'{len(fails)} FAILED'); sys.exit(1 if fails else 0)
