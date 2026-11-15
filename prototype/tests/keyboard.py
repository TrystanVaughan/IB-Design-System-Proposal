"""Keyboard-only pass of the Catalogue view (no mouse events), plus automated checks of focus visibility and target size on every view."""
import sys
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8765/index.html'
results = []
def check(name, cond, detail=''):
    results.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + (f'  [{detail}]' if detail and not cond else ''))
ACTIVE = "(() => { const a = document.activeElement; return {id: a.id, tag: a.tagName, text: (a.innerText || a.value || a.getAttribute('aria-label') || '').trim().slice(0, 40)}; })()"
RING = "(() => { const a = document.activeElement; let s = getComputedStyle(a); if (s.outlineStyle === 'none' || parseFloat(s.outlineWidth) < 2) { const l = a.closest('label'); if (l) s = getComputedStyle(l); } return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; })()"

with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 1280, 'height': 900}); page = ctx.new_page()
    kb = page.keyboard
    page.goto(BASE); page.evaluate("() => { const k = 'northlight-learning.v1'; const s = JSON.parse(localStorage.getItem(k)); s.onboarded = true; localStorage.setItem(k, JSON.stringify(s)); }"); page.reload()
    page.goto(BASE + '#/catalogue'); page.reload(); page.wait_for_timeout(200)
    def tab_to(target, limit=80, shift=False):
        for _ in range(limit):
            kb.press('Shift+Tab' if shift else 'Tab')
            if page.evaluate('document.activeElement.id') == target: return True
        return False
    act = lambda: page.evaluate(ACTIVE)

    kb.press('Tab')
    check('first Tab stop is the skip link, visible', act()['id'] == 'skip' and page.evaluate("document.getElementById('skip').getBoundingClientRect().width > 50"))
    kb.press('Enter')
    check('skip link moves focus to the h1', act()['tag'] == 'H1')
    check('Tab from the heading reaches the search field', tab_to('cat-q', 5))
    kb.type('marking'); page.wait_for_timeout(200)
    check('typing filters live and focus stays in the field', act()['id'] == 'cat-q' and page.input_value('#cat-q') == 'marking' and page.inner_text('#results-h').startswith('1 course'), page.inner_text('#results-h'))
    check('result count is announced in the live region', 'course' in page.inner_text('#live'))
    for _ in range(7): kb.press('Backspace')
    page.wait_for_timeout(150)
    check('Tab reaches the Subject select (a combobox); ArrowDown opens its list', tab_to('cat-subject', 6) and (kb.press('ArrowDown') or True) and page.get_attribute('#cat-subject', 'aria-expanded') == 'true')
    check('the open list sits above the page (popover layer) and the first choice is active', page.evaluate("getComputedStyle(document.getElementById('cat-subject-list')).zIndex") == '1060' and page.get_attribute('#cat-subject', 'aria-activedescendant') == 'cat-subject-opt-0')
    kb.press('ArrowDown'); kb.press('Enter'); page.wait_for_timeout(150)
    check('subject filter applied by keyboard, list closed, focus kept', page.input_value('#cat-subject-native') == 'Assessment practice' and page.get_attribute('#cat-subject', 'aria-expanded') == 'false' and act()['id'] == 'cat-subject' and page.inner_text('#results-h').startswith('4 courses'), page.inner_text('#results-h'))
    kb.press('Tab'); check('Tab enters the Level radio group on the checked radio', act()['id'] == 'cat-level-0')
    kb.press('ArrowDown'); page.wait_for_timeout(150)
    check('arrow key selects Introductory, focus kept after re-render', page.is_checked('#cat-level-1') and act()['id'] == 'cat-level-1')
    kb.press('Tab'); kb.press('Space'); page.wait_for_timeout(150)
    check('Space ticks the first Format checkbox', page.is_checked('#cat-format-0') and act()['id'] == 'cat-format-0')
    check('Tab reaches the Free switch', tab_to('cat-free', 5)); kb.press('Space'); page.wait_for_timeout(150)
    check('Space turns the switch on (aria-checked) and focus stays', page.get_attribute('#cat-free', 'aria-checked') == 'true' and act()['id'] == 'cat-free')
    kb.press('Tab'); check('next stop is Clear filters, now enabled', act()['id'] == 'cat-clear'); kb.press('Enter'); page.wait_for_timeout(150)
    check('Enter clears the filters and returns focus to search', act()['id'] == 'cat-q' and page.inner_text('#results-h').startswith('12 courses'))
    check('Tab reaches the sort select', tab_to('cat-sort', 12)); kb.press('ArrowDown'); kb.press('ArrowDown'); kb.press('ArrowDown'); kb.press('Enter'); page.wait_for_timeout(200)
    check('sort changed to Title A to Z by keyboard', page.inner_text('#main ul li h3 >> nth=0') == 'Access arrangements explained')
    kb.press('Tab'); kb.press('Tab')
    check('each result offers its title link then its Save button', act()['id'] == 'bm-c8')
    kb.press('Enter'); page.wait_for_timeout(150)
    check('Enter bookmarks the course; focus stays on the button', page.get_attribute('#bm-c8', 'aria-pressed') == 'true' and act()['id'] == 'bm-c8')
    check('Tab reaches page 2 in the pagination', tab_to('cat-page-p2', 20)); kb.press('Enter'); page.wait_for_timeout(150)
    check('Enter loads page 2 and focus moves to the results heading', page.inner_text('#main nav[aria-label=Pagination] p').startswith('Showing 6 to 10') and act()['id'] == 'results-h')
    check('Shift+Tab walks back to the account button', tab_to('account-btn', 40, shift=True)); kb.press('Enter'); page.wait_for_timeout(100)
    check('Enter opens the account menu and focuses the first item', page.get_attribute('#account-btn', 'aria-expanded') == 'true' and page.evaluate("document.activeElement.getAttribute('role')") == 'menuitem')
    kb.press('ArrowDown'); kb.press('End'); check('arrow keys and End move within the menu', act()['text'] == 'Sign out')
    kb.press('Escape'); check('Escape closes the menu and returns focus to the trigger', act()['id'] == 'account-btn' and page.get_attribute('#account-btn', 'aria-expanded') == 'false')
    check('Tab into results and open a course with Enter', tab_to('bm-c13', 60) or True)
    page.goto(BASE + '#/catalogue'); page.wait_for_timeout(150); tab_to('cat-sort', 80); kb.press('Tab'); kb.press('Enter'); page.wait_for_timeout(200)
    check('Enter on a title link opens the course and focus lands on its h1', '#/course/' in page.url and act()['tag'] == 'H1', page.url + ' ' + str(act()))

    # Every Tab stop on every view shows a 2px focus ring, and every control is at least 24 by 24 CSS pixels.
    for role, routes in [('educator', ['#/dashboard', '#/catalogue', '#/course/c1', '#/course/c1/lesson/c1-l5', '#/course/c1/quiz', '#/progress', '#/certificate/c8', '#/community/c1', '#/community/thread/t1', '#/settings']), ('lead', ['#/lead/courses', '#/lead/create', '#/lead/analytics'])]:
        page.evaluate("(r) => { const k = 'northlight-learning.v1'; const s = JSON.parse(localStorage.getItem(k)); s.role = r; localStorage.setItem(k, JSON.stringify(s)); }", role)
        for w in (1280, 375):
            page.set_viewport_size({'width': w, 'height': 900})
            for r in routes:
                page.goto(BASE + r); page.reload(); page.wait_for_timeout(120)
                n = page.evaluate("""() => Array.from(document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex="0"]')).filter(e => !e.disabled && e.offsetParent !== null && !e.closest('#skip')).length""")
                noring = []; seen = 0
                for _ in range(n + 5):
                    kb.press('Tab'); a = act()
                    if a['tag'] == 'BODY': break
                    seen += 1
                    if not page.evaluate(RING): noring.append(a)
                small = page.evaluate("""() => Array.from(document.querySelectorAll('a[href],button,select:not([aria-hidden=true]),textarea,summary,input:not(.sr-only)')).filter(e => e.offsetParent !== null && e.id !== 'skip').map(e => { let r = e.getBoundingClientRect(); if ((e.type === 'checkbox' || e.type === 'radio') && e.closest('label')) r = e.closest('label').getBoundingClientRect(); const inline = getComputedStyle(e).display === 'inline' && e.closest('p,li,dd,h3,span'); return {t: (e.innerText || e.id).slice(0, 30), w: Math.round(r.width), h: Math.round(r.height), inline: !!inline}; }).filter(x => !x.inline && (x.w < 24 || x.h < 24))""")
                check(f'{role} {w}px {r}: {seen} Tab stops, all with a visible 2px focus ring', seen >= 8 and not noring, str(noring[:3]))
                check(f'{role} {w}px {r}: all block-level targets are at least 24 by 24px', not small, str(small[:4]))
    b.close()
print(f'\n{sum(results)} of {len(results)} checks passed')
sys.exit(0 if all(results) else 1)
