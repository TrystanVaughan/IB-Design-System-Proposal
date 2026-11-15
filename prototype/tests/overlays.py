"""Search modal, Resource preview modal, custom Select, Dark primary, no layout shift from the scrollbar."""
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8765/index.html'
results = []
def check(name, cond, detail=''):
    results.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + (f'  [{detail}]' if detail and not cond else ''))
def prep(page, scheme='light'):
    page.goto(BASE); page.evaluate("()=>{const k='northlight-learning.v1';const s=JSON.parse(localStorage.getItem(k)||'{}');s.onboarded=true;s.theme='%s';localStorage.setItem(k,JSON.stringify(s));}" % scheme); page.reload(); page.wait_for_timeout(300)
with sync_playwright() as p:
    b = p.chromium.launch(); errs = []
    for w, h, scheme in [(1280, 900, 'light'), (375, 812, 'light'), (1280, 900, 'dark')]:
        ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme); page = ctx.new_page()
        page.on('pageerror', lambda e: errs.append(str(e))); page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        prep(page, scheme); tag = f'{w}px {scheme}'
        page.goto(BASE + '#/catalogue'); page.wait_for_timeout(300)
        page.click('#search-btn'); page.wait_for_timeout(150)
        check(f'{tag}: Search opens as a modal dialog with the field focused', page.evaluate("document.getElementById('search-modal').open") and page.evaluate('document.activeElement.id') == 'search-q')
        page.keyboard.type('marking'); page.wait_for_timeout(150)
        check(f'{tag}: results list matching course', 'Marking with confidence' in page.inner_text('#search-results'))
        page.fill('#search-q', 'zzzz'); page.wait_for_timeout(100)
        check(f'{tag}: no-results state offers a way on', 'No results for' in page.inner_text('#search-results'))
        page.click('#search-clear'); page.wait_for_timeout(100)
        check(f'{tag}: clear empties the field and keeps focus in it', page.input_value('#search-q') == '' and page.evaluate('document.activeElement.id') == 'search-q')
        page.screenshot(path=f'../screenshots/search-{w}-{scheme}.png')
        page.keyboard.press('Escape'); page.wait_for_timeout(100)
        check(f'{tag}: Escape closes Search and returns focus to the Search button', page.evaluate('document.activeElement.id') == 'search-btn')
        page.goto(BASE + '#/course/c1'); page.wait_for_timeout(300)
        page.click('#res-preview-0'); page.wait_for_timeout(150)
        check(f'{tag}: Preview opens a labelled modal', page.evaluate("document.getElementById('resource-modal').open") and 'handbook' in page.inner_text('#resource-title'))
        page.screenshot(path=f'../screenshots/preview-{w}-{scheme}.png')
        page.keyboard.press('Escape'); page.wait_for_timeout(100)
        check(f'{tag}: Escape returns focus to the Preview button that opened it', page.evaluate('document.activeElement.id') == 'res-preview-0')
        page.click('#res-preview-3'); page.wait_for_timeout(100)
        check(f'{tag}: a file with no preview says so', 'No preview available' in page.inner_text('#resource-modal')); page.keyboard.press('Escape')
        # Primary button text/background contrast token check
        c = page.evaluate("(()=>{const b=document.querySelector('main a[class*=bg-action], main button[class*=bg-action]');if(!b)return null;const s=getComputedStyle(b);return [s.color,s.backgroundColor]})()")
        print('   primary', tag, c)
        ctx.close()
    # Scrollbar must not shift layout: header logo x equal on short and long pages
    ctx = b.new_context(viewport={'width': 1280, 'height': 700}); page = ctx.new_page(); prep(page)
    xs = []
    for r in ['#/catalogue', '#/settings', '#/community/c1']:
        page.goto(BASE + r); page.wait_for_timeout(250); xs.append(page.evaluate("document.querySelector('header a, header [id]').getBoundingClientRect().x"))
    check('header does not shift between short and long pages (stable scrollbar gutter)', len(set(xs)) == 1, str(xs))
    check('no console or page errors', not errs, str(errs[:3]))
    b.close()
print(f"\n{sum(results)} of {len(results)} checks passed")
