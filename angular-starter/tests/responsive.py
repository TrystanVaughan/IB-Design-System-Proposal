"""Narrow screens use the Mobile arrangements: App header Menu button with a drawer, and Compact pagination. Wide screens keep the full ones."""
import os, sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get('BASE', 'http://127.0.0.1:8770'); fails = []
def check(ok, msg):
    print(('ok   ' if ok else 'FAIL ') + msg)
    if not ok: fails.append(msg)

with sync_playwright() as p:
    b = p.chromium.launch()
    for page_id, header in (('resource-library', 'Educator'), ('site-home', 'Programme')):
        pg = b.new_page(viewport={'width': 390, 'height': 800}); pg.goto(f'{BASE}/index.html#{page_id}'); pg.wait_for_timeout(800)
        btn = pg.locator('.ds-ah__menubtn')
        check(btn.count() == 1, f'{page_id} 390: Menu button present')
        check(pg.locator('.ds-ah__nav, .ds-ah__tabs').count() == 0, f'{page_id} 390: inline links replaced by the menu')
        if btn.count():
            check(btn.get_attribute('aria-expanded') == 'false', f'{page_id}: menu starts closed')
            btn.click(); pg.wait_for_timeout(200)
            check(btn.get_attribute('aria-expanded') == 'true' and pg.locator('.ds-ah__drawer').count() == 1, f'{page_id}: menu opens the drawer')
            ctl = btn.get_attribute('aria-controls')
            check(bool(ctl) and pg.locator('#' + ctl).count() == 1, f'{page_id}: aria-controls points at the drawer')
            btn.click(); pg.wait_for_timeout(200)
            check(pg.locator('.ds-ah__drawer').count() == 0, f'{page_id}: menu closes again')
        pg.close()
    pg = b.new_page(viewport={'width': 390, 'height': 800}); pg.goto(f'{BASE}/index.html#resource-library'); pg.wait_for_timeout(800)
    check(pg.locator('.ds-page-item').count() == 0, 'resource-library 390: pagination is Compact (no numbered pages)')
    pg.set_viewport_size({'width': 1280, 'height': 800}); pg.wait_for_timeout(400)
    check(pg.locator('.ds-ah__menubtn').count() == 0, 'resize to 1280: Menu button gone')
    check(pg.locator('.ds-page-item').count() > 0, 'resize to 1280: numbered pagination returns')
    b.close()
sys.exit(1 if fails else 0)
