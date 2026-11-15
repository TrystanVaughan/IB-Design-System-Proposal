"""Takes the screenshots listed in the brief into ./screenshots."""
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8765/index.html'
OUT = 'screenshots/'
KEY = 'northlight-learning.v1'

def prep(page, role='educator', theme='light', onboarded=True):
    page.goto(BASE)
    page.evaluate("""([k, role, theme, ob]) => { const s = JSON.parse(localStorage.getItem(k)); s.onboarded = ob; s.role = role; s.theme = theme; localStorage.setItem(k, JSON.stringify(s)); }""", [KEY, role, theme, onboarded])
    page.reload()

def go(page, route):
    page.goto(BASE + route); page.reload(); page.wait_for_timeout(150)

def shot(page, name):
    page.evaluate("document.querySelectorAll('#toasts > div').forEach(x => x.remove())")
    page.screenshot(path=OUT + name + '.png', full_page=True)

def answer_quiz(page, good):
    page.check('#quiz-q1-1')
    page.check('#quiz-q2-2' if good else '#quiz-q2-0')
    for i in ([0, 1, 3] if good else [2]): page.check(f'#quiz-q3-{i}')
    page.fill('#quiz-q4-day', '4'); page.fill('#quiz-q4-month', '9' if good else '10'); page.fill('#quiz-q4-year', '2027')
    page.fill('#quiz-q5', 'Moderation' if good else 'sampling')

def pick(page, sel, label):
    """Choose an option in the custom Select: click the combobox, click the option."""
    page.click(sel); page.click(f"{sel}-list [role=option]:has-text('{label}')")

with sync_playwright() as p:
    b = p.chromium.launch()
    # ---- wide, light
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}, color_scheme='light'); page = ctx.new_page()
    prep(page, onboarded=False); go(page, '#/welcome'); shot(page, 'welcome')
    page.fill('#w-name', 'Alex Morgan'); page.click('#w-next'); page.click('#w-next'); page.wait_for_timeout(100); shot(page, 'welcome-step2-error')
    prep(page); go(page, '#/dashboard'); shot(page, 'dashboard'); shot(page, 'wide-light')
    go(page, '#/catalogue'); shot(page, 'catalogue-wide-light')
    page.fill('#cat-q', 'astronomy'); page.wait_for_timeout(150); shot(page, 'catalogue-empty')
    go(page, '#/course/c1'); shot(page, 'course-detail')
    go(page, '#/course/c1/lesson/c1-l5'); shot(page, 'lesson-player')
    go(page, '#/course/c1/quiz'); page.check('#quiz-q1-1'); page.fill('#quiz-q4-day', '31'); page.fill('#quiz-q4-year', '2027'); page.click('#quiz-submit'); page.wait_for_timeout(150); shot(page, 'quiz-errors')
    go(page, '#/course/c1/quiz'); answer_quiz(page, False); page.click('#quiz-submit'); page.wait_for_timeout(300); shot(page, 'quiz-results-fail')
    go(page, '#/course/c1/quiz'); answer_quiz(page, True); page.click('#quiz-submit'); page.wait_for_timeout(300); shot(page, 'quiz-results')
    go(page, '#/progress'); shot(page, 'progress')
    go(page, '#/certificate/c8'); shot(page, 'certificate')
    page.emulate_media(media='print'); page.wait_for_timeout(100); page.screenshot(path=OUT + 'certificate-print.png', full_page=True); page.emulate_media(media='screen')
    go(page, '#/community/c1'); shot(page, 'community-list')
    go(page, '#/community/thread/t1'); shot(page, 'community-thread')
    go(page, '#/nothing/here'); shot(page, 'not-found')
    go(page, '#/course/unknown'); shot(page, 'course-unknown')
    prep(page, role='lead'); go(page, '#/lead/courses'); shot(page, 'lead-courses')
    go(page, '#/lead/create')
    page.fill('#cc-title', 'Giving feedback learners use'); page.fill('#cc-summary', 'Short routines that make written and spoken feedback lead to better work.'); page.fill('#cc-audience', 'Classroom teachers in any subject.')
    pick(page, '#cc-subject', 'Curriculum design'); page.check('#cc-level-0'); page.check('#cc-format-0'); page.fill('#cc-hours', '3'); shot(page, 'create-step1')
    page.click('#cc-next'); page.wait_for_timeout(150)
    page.fill('#cc-lesson-1', 'What feedback is for'); page.fill('#cc-lesson-2', 'Whole-class feedback'); page.click('#cc-add'); page.keyboard.type('Checking feedback was used'); shot(page, 'create-step2')
    page.click('#cc-next'); page.wait_for_timeout(150)
    page.set_input_files('#cc-file', {'name': 'course-handbook.pdf', 'mimeType': 'application/pdf', 'buffer': b'x' * 245000}); page.wait_for_timeout(150); shot(page, 'create-step3')
    go(page, '#/lead/analytics'); shot(page, 'analytics')
    go(page, '#/settings'); shot(page, 'settings-light')
    ctx.close()
    # ---- wide, dark (through the Theme control's stored choice: data-theme="dark")
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}, color_scheme='light'); page = ctx.new_page()
    prep(page, theme='dark'); go(page, '#/catalogue'); shot(page, 'catalogue-wide-dark')
    go(page, '#/dashboard'); shot(page, 'wide-dark')
    go(page, '#/settings'); shot(page, 'settings-dark')
    go(page, '#/course/c1/lesson/c1-l5'); shot(page, 'lesson-player-dark')
    prep(page, role='lead', theme='dark'); go(page, '#/lead/analytics'); shot(page, 'analytics-dark')
    ctx.close()
    # ---- narrow, light
    ctx = b.new_context(viewport={'width': 375, 'height': 812}, color_scheme='light', device_scale_factor=2); page = ctx.new_page()
    prep(page); go(page, '#/dashboard'); shot(page, 'narrow-dashboard'); shot(page, 'narrow-light')
    go(page, '#/catalogue'); shot(page, 'catalogue-narrow-light')
    page.click('#cat-toggle'); page.wait_for_timeout(100); shot(page, 'narrow-catalogue-filters-open')
    go(page, '#/course/c1/lesson/c1-l5'); shot(page, 'narrow-lesson-player')
    go(page, '#/course/c1/quiz'); shot(page, 'narrow-quiz')
    page.click('#quiz-submit'); page.wait_for_timeout(150); shot(page, 'narrow-quiz-errors')
    go(page, '#/progress'); shot(page, 'narrow-progress')
    go(page, '#/community/thread/t1'); shot(page, 'narrow-community-thread')
    go(page, '#/dashboard'); page.click('#menu-btn'); page.wait_for_timeout(200); page.screenshot(path=OUT + 'narrow-menu-open.png')
    prep(page, role='lead'); go(page, '#/lead/courses'); shot(page, 'narrow-lead-courses')
    go(page, '#/lead/analytics'); shot(page, 'narrow-analytics')
    prep(page, theme='dark'); go(page, '#/dashboard'); shot(page, 'narrow-dashboard-dark')
    ctx.close(); b.close()
print('screenshots written')
