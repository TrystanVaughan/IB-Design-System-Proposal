#!/usr/bin/env python3
"""Keyboard and ARIA test for ds-tabs (Navigation/Tabs story): roles, aria-controls, arrow keys, Home and End, and axe.

Usage: python3 tests/a11y/tabs.py [path to built storybook]   (default angular-starter/dist/storybook)
Exit code 1 on any failure. Chromium locally; add --browser firefox|webkit via BROWSER=... in CI.
"""
import http.server, os, socketserver, sys, threading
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
fails = []
def ok(c, m):
    print(('ok   ' if c else 'FAIL ') + m)
    if not c: fails.append(m)

STATE = "(() => [...document.querySelectorAll('[role=tab]')].map(t => ({ t: t.textContent.trim(), sel: t.getAttribute('aria-selected') === 'true', ti: t.tabIndex })))()"
with sync_playwright() as p:
    b = getattr(p, os.environ.get('BROWSER', 'chromium')).launch()
    for theme in ('light', 'dark'):
        pg = b.new_page()
        pg.goto(f'http://127.0.0.1:{port}/iframe.html?id=navigation-tabs--default&viewMode=story&globals=theme:{theme}'); pg.wait_for_timeout(1800)
        ok(pg.locator('[role=tablist]').count() == 1, f'{theme}: one tablist')
        ok(pg.locator('[role=tablist]').first.evaluate("e => !!e.closest('kendo-tabstrip').getAttribute('aria-label')"), f'{theme}: the set has an accessible name')
        tabs = pg.evaluate(STATE)
        ok([t['t'] for t in tabs] == ['Overview', 'Resources', 'History'], f'{theme}: three tabs in order')
        ok([t['sel'] for t in tabs] == [True, False, False], f'{theme}: first tab selected')
        ok([t['ti'] for t in tabs] == [0, -1, -1], f'{theme}: only the selected tab is in the tab order (roving tabindex)')
        link = pg.evaluate("(() => { const t = document.querySelector('[role=tab][aria-selected=true]'); const panel = document.getElementById(t.getAttribute('aria-controls')); return !!panel && panel.getAttribute('role') === 'tabpanel' && panel.getAttribute('aria-labelledby') === t.id })()")
        ok(link, f'{theme}: selected tab controls a tabpanel that is labelled by it')
        ok(pg.locator('[role=tabpanel]:not([aria-hidden=true])').count() == 1, f'{theme}: exactly one panel is exposed')
        pg.locator('[role=tab][aria-selected=true]').focus()
        for key, want in (('ArrowRight', 1), ('ArrowRight', 2), ('ArrowRight', 0), ('ArrowLeft', 2), ('Home', 0), ('End', 2)):
            pg.keyboard.press(key); pg.wait_for_timeout(120)
            tabs = pg.evaluate(STATE)
            focus = pg.evaluate("document.activeElement.textContent.trim()")
            ok(tabs[want]['sel'] and sum(t['sel'] for t in tabs) == 1 and focus == tabs[want]['t'], f'{theme}: {key} selects and focuses "{tabs[want]["t"]}"')
        pg.keyboard.press('Tab'); pg.wait_for_timeout(100)
        ok(pg.evaluate("document.activeElement.getAttribute('role')") == 'tabpanel', f'{theme}: Tab from the tabs moves into the panel')
        res = pg.evaluate("axe.run(document.querySelector('#storybook-root'),{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes[0].html.slice(0,90)))") if pg.evaluate(axe + ';true') else []
        ok(not res, f'{theme}: axe clean {res}')
        pg.close()
    b.close()
print('PASS' if not fails else f'FAIL: {len(fails)}')
sys.exit(1 if fails else 0)
