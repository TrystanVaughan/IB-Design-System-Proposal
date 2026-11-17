"""Layout and embedding regressions found on the published live site. Serve dist/angular-starter/browser on port 8770, then run this.

Covers: page chrome spans the viewport, nothing scrolls sideways, row menus anchor to the clicked trigger even when a click
does not move focus (Safari, embedded frames) and after a previous menu, deep links use plain #page-id hashes, and the build
loads from a sub-path (the artifact is not served from the site root)."""
import re
from playwright.sync_api import sync_playwright
B = 'http://127.0.0.1:8770/index.html'
res = []
def check(n, c, d=''):
    res.append(bool(c)); print(('PASS ' if c else 'FAIL ') + n + (f'  [{d}]' if d and not c else ''))
ids = re.findall(r'"id": "([a-z0-9-]+)",\n\s+"title"', open('angular-starter/src/app/ia/pages.ts').read())
MEASURE = """(()=>{const d=document.documentElement,f=document.querySelector('.ds-footer'),h=document.querySelector('.ds-ah');
  const w=e=>e?Math.round(e.getBoundingClientRect().width):null;
  return {vw:Math.round(document.body.getBoundingClientRect().width),footer:w(f),header:w(h),page:d.scrollWidth>d.clientWidth,
   tbl:[...document.querySelectorAll('.ds-tblw')].filter(e=>e.scrollWidth>e.clientWidth).length}})()"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
    for w in (700, 1280, 1600, 2200):
        pg.set_viewport_size({'width': w, 'height': 900})
        bad = []
        for route in [''] + ['#' + i for i in ids]:
            pg.goto(B + route); pg.reload() if route else None; pg.wait_for_timeout(450)
            m = pg.evaluate(MEASURE)
            if m['footer'] is not None and m['footer'] != m['vw']: bad.append(f"{route or 'app'} footer {m['footer']}/{m['vw']}")
            if m['header'] is not None and m['header'] != m['vw']: bad.append(f"{route or 'app'} header {m['header']}/{m['vw']}")
            if m['page']: bad.append(f"{route or 'app'} scrolls sideways")
            if m['tbl']: bad.append(f"{route or 'app'} table scrolls")
        check(f'{w}px: header and footer span the page width, no sideways scroll, on the app and all {len(ids)} pages', not bad, '; '.join(bad[:4]))

    pg.set_viewport_size({'width': 1280, 'height': 900})
    for focus in (True, False):
        pg.goto(B); pg.reload(); pg.wait_for_timeout(700)
        if not focus: pg.evaluate("document.addEventListener('mousedown',e=>{if(e.target.closest('a[aria-label^=\"Actions for\"]'))e.preventDefault()},true)")
        trig = pg.locator('a[aria-label^="Actions for"]'); bad = []
        for i in (0, 3, 1, 2, 0):
            bx = trig.nth(i).bounding_box(); pg.mouse.click(bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2); pg.wait_for_timeout(300)
            m = pg.locator('.k-popup').first.bounding_box()
            near = abs(m['x'] - (bx['x'] + bx['width'] - 4)) < 3 and (abs(m['y'] - (bx['y'] + bx['height'] + 4)) < 3 or abs(m['y'] + m['height'] - (bx['y'] + bx['height'] + 4)) < 4)
            if not near: bad.append(f'row {i}: trigger {round(bx["x"])},{round(bx["y"])} menu {round(m["x"])},{round(m["y"])}')
        check(f'row menu anchors to the clicked trigger across repeated clicks ({"focus moves" if focus else "click does not move focus"})', not bad, '; '.join(bad))

    for r in ('#site-home', '#/site-home'):
        pg.goto(B + r); pg.reload(); pg.wait_for_selector('ia-page', timeout=3000)
        check(f'deep link {r} opens the page', pg.locator('ia-page').count() == 1)
    pg.goto(B + '#site-home'); pg.reload(); pg.wait_for_selector('ia-page'); pg.locator('ia-page .ia-go').first.click(); pg.wait_for_timeout(300)
    check('in-page navigation writes a plain #page-id hash (the artifact frame drops #/ paths)', re.fullmatch(r'#[a-z0-9-]+', pg.evaluate('location.hash')) is not None, pg.evaluate('location.hash'))

    html = open('angular-starter/dist/angular-starter/browser/index.html').read()
    check('index.html has no root-absolute asset URLs besides base href', not re.search(r'(?:src|href)="/(?!/)', html.replace('<base href="/">', '')))
    check('no page errors', not errs, '; '.join(errs[:2]))
    b.close()
print(f'\n{sum(res)} of {len(res)} checks passed'); raise SystemExit(0 if all(res) else 1)
