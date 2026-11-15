"""Smoke test: load every route at 1280 and 375, report console errors, horizontal overflow and h1 count."""
import sys, json
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8765/index.html'
ROUTES = ['#/welcome', '#/dashboard', '#/catalogue', '#/course/c1', '#/course/c2', '#/course/nope', '#/course/c1/lesson/c1-l5', '#/course/c1/quiz', '#/course/c8/quiz/results', '#/progress', '#/certificate/c8', '#/certificate/c1',
          '#/community', '#/community/c1', '#/community/thread/t1', '#/lead/courses', '#/lead/create', '#/lead/analytics', '#/settings', '#/page/about', '#/nothing/here']
problems = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h in [(1280, 900), (375, 800)]:
        for role in ['educator', 'lead']:
            ctx = b.new_context(viewport={'width': w, 'height': h})
            page = ctx.new_page()
            errs = []
            page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            page.on('pageerror', lambda e: errs.append(str(e)))
            page.goto(BASE)
            page.evaluate("""(role) => { const k='northlight-learning.v1'; const s=JSON.parse(localStorage.getItem(k)); s.onboarded=true; s.role=role; localStorage.setItem(k, JSON.stringify(s)); }""", role)
            for r in ROUTES:
                if r == '#/welcome': continue
                page.goto(BASE + '#/page/help'); page.reload(); page.goto(BASE + r); page.wait_for_timeout(80)
                info = page.evaluate("() => ({h1: document.querySelectorAll('h1').length, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, focus: document.activeElement && document.activeElement.tagName, title: document.title})")
                if info['h1'] != 1: problems.append(f'{w} {role} {r}: h1 count {info["h1"]}')
                if info['sw'] > info['cw']: problems.append(f'{w} {role} {r}: horizontal overflow {info["sw"]} > {info["cw"]}')
                if info['focus'] != 'H1': problems.append(f'{w} {role} {r}: focus on {info["focus"]}')
            if errs: problems.append(f'{w} {role}: console errors {errs[:5]}')
            ctx.close()
    b.close()
print('\n'.join(problems) if problems else 'SMOKE OK: no console errors, one h1 per view, focus on h1, no horizontal overflow')
sys.exit(1 if problems else 0)
