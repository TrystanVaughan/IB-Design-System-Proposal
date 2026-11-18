#!/usr/bin/env python3
"""Render every Storybook story in Light and Dark and run axe on it.

Usage: python3 tests/a11y/stories.py [path to built storybook]   (default angular-starter/dist/storybook)
Needs: playwright with Chromium, and axe-core (angular-starter/node_modules/axe-core, or set AXE).
Set ONLY=<regex> to test a subset of story ids, or SHARD=i/n to run the i-th of n slices.
Exit code 1 if any story fails to render or has an axe violation.
"""
import http.server, json, os, socketserver, sys, threading
from functools import partial
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SB = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'angular-starter', 'dist', 'storybook')
AXE = os.environ.get('AXE', os.path.join(ROOT, 'angular-starter', 'node_modules', 'axe-core', 'axe.min.js'))
axe = open(AXE).read()

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), partial(Quiet, directory=SB)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{port}'
ids = [k for k, v in json.load(open(os.path.join(SB, 'index.json')))['entries'].items() if v['type'] == 'story']
import re
ONLY = os.environ.get('ONLY')
if ONLY: ids = [i for i in ids if re.search(ONLY, i)]
# SHARD=i/n runs every n-th story starting at i (1-based), so CI can split the run across jobs.
SHARD = os.environ.get('SHARD')
if SHARD:
    i, n = (int(x) for x in SHARD.split('/'))
    ids = ids[i - 1::n]
# Known exemptions: WCAG 1.4.3 excludes text in inactive UI components. axe only recognises that for natively
# disabled controls, so the labels of the Kendo (div-based) disabled Select and Switch are flagged although the exclusion applies.
EXEMPT = {'forms-select--disabled': ['color-contrast: <label class="ds-field__label"'],
          'forms-switch--disabled': ['color-contrast: <span class="ds-choice-label"']}
bad = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
    for th in ('light', 'dark'):
        for sid in ids:
            pg.goto(f'{base}/iframe.html?id={sid}&viewMode=story&globals=theme:{th}'); pg.wait_for_timeout(1800)
            if not pg.evaluate("document.querySelector('#storybook-root').innerHTML.length > 30"): bad.append((th, sid, 'did not render')); continue
            pg.add_script_tag(content=axe)
            v = pg.evaluate("axe.run(document.querySelector('#storybook-root'),{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes[0].html.slice(0,70)))")
            v = [x for x in v if not any(x.startswith(e) for e in EXEMPT.get(sid, []))]
            if v: bad.append((th, sid, v))
    b.close()
print(f'{len(ids)} stories x 2 themes')
for x in bad: print('FAIL', *x)
if errs: print('page errors:', errs[:3])
print('all pass' if not bad and not errs else f'{len(bad)} failing')
sys.exit(1 if bad or errs else 0)
