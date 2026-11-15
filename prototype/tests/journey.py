"""Core journey, run as a real user would: onboarding, enrol, complete lessons, fail then pass the quiz, certificate.
Also checks persistence after reload, a community reply, publishing a course into the catalogue and the theme control."""
import sys
from playwright.sync_api import sync_playwright
BASE = 'http://127.0.0.1:8765/index.html'
results = []
def check(name, cond, detail=''):
    results.append((bool(cond), name, detail)); print(('PASS ' if cond else 'FAIL ') + name + (f'  [{detail}]' if detail and not cond else ''))

def pick(page, sel, label):
    """Choose an option in the custom Select: click the combobox, click the option."""
    page.click(sel); page.click(f"{sel}-list [role=option]:has-text('{label}')")

with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 1280, 'height': 900}); page = ctx.new_page()
    errs = []; page.on('pageerror', lambda e: errs.append(str(e))); page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    reqs = []; page.on('request', lambda r: reqs.append(r.url))
    t = lambda sel: page.inner_text(sel)
    wait = lambda: page.wait_for_timeout(150)

    # 1 Welcome and onboarding
    page.goto(BASE + '#/dashboard'); wait()
    check('first run redirects to welcome', page.url.endswith('#/welcome'), page.url)
    page.click('#w-next'); wait()
    check('onboarding step 1: empty name gives error summary with focus', page.evaluate("document.activeElement.id") == 'error-summary' and 'Enter your name' in t('#error-summary'))
    page.fill('#w-name', 'Rhian Test'); page.click('#w-next'); wait()
    check('onboarding moves to step 2 of 3', 'Step 2 of 3' in t('#main'))
    page.click('#w-next'); wait()
    check('onboarding step 2: needs a subject', 'Select at least one subject' in t('#main'))
    page.check('#w-interests-0'); page.click('#w-next'); wait(); page.click('#w-next'); wait()
    check('onboarding ends on dashboard, focus on h1', page.url.endswith('#/dashboard') and page.evaluate("document.activeElement.tagName") == 'H1' and 'Welcome back, Rhian' in t('h1'))

    # 2 Catalogue: search, filter, empty state, bookmark, open a course
    page.click('nav[aria-label="Sections"] a:has-text("Catalogue")'); wait()
    page.fill('#cat-q', 'zzzz'); wait()
    check('catalogue empty state when nothing matches', 'No courses match' in t('#main') and page.locator('#main ul li h3').count() == 0)
    page.click('#cat-clear-empty'); wait()
    pick(page, '#cat-subject', 'Assessment practice'); wait(); page.check('#cat-level-2'); wait()
    check('subject + level filters narrow the results', t('#results-h').startswith('1 course') or t('#results-h').startswith('2 courses'), t('#results-h'))
    page.click('#cat-clear'); wait(); page.fill('#cat-q', 'fair'); wait()
    check('search finds Writing fair assessment tasks', 'Writing fair assessment tasks' in t('#main') and t('#results-h').startswith('1 course'))
    page.click('#bm-c4'); wait(); first = page.get_attribute('#bm-c4', 'aria-pressed'); page.click('#bm-c4'); wait()
    check('bookmark toggles', first != page.get_attribute('#bm-c4', 'aria-pressed'))
    page.click('a:has-text("Writing fair assessment tasks")'); wait()

    # 3 Enrol
    check('course detail shows Enrol', 'Enrol for free' in t('#enrol-btn'))
    page.click('#enrol-btn'); wait()
    check('after enrol the button becomes Start course and a toast confirms', 'Start course' in t('#enrol-btn') and 'You are enrolled' in t('#toasts'))
    page.click('#enrol-btn'); wait()

    # 4 Lessons: complete one, check progress everywhere, save a note, then complete the rest
    check('lesson player opens on lesson 1', '/lesson/c4-l1' in page.url and 'LESSON 1 OF 6' in t('#main').upper())
    page.fill('#notes', 'Check command words against the outcome.'); page.wait_for_timeout(600)
    page.click('#complete-btn'); wait()
    check('mark complete updates lesson progress', '1 of 6 lessons' in t('aside[aria-label="Course progress"]'))
    page.goto(BASE + '#/dashboard'); wait()
    check('dashboard shows the same progress (Continue learning)', '1 of 6 lessons complete' in t('#main') and 'Writing fair assessment tasks' in t('#main'))
    page.goto(BASE + '#/progress'); wait()
    check('progress table shows the same progress', page.locator('tr:has-text("Writing fair assessment tasks") [role=progressbar]').get_attribute('aria-valuenow') == '14')
    page.goto(BASE + '#/course/c4/lesson/c4-l1'); page.reload(); wait()
    check('notes persist per lesson after reload', page.input_value('#notes') == 'Check command words against the outcome.')
    for n in range(2, 7):
        page.click('a[rel=next]'); wait(); page.click('#complete-btn'); wait()
    check('all six lessons complete', '6 of 6 lessons' in t('aside[aria-label="Course progress"]'))
    page.click('a[rel=next]'); wait()

    # 5 Quiz: validation, fail, retry, pass
    check('next after the last lesson is the assessment', page.url.endswith('#/course/c4/quiz'))
    page.click('#quiz-submit'); wait()
    check('empty submit: error summary focused with 5 linked errors', page.evaluate("document.activeElement.id") == 'error-summary' and page.locator('#error-summary a').count() == 5)
    check('inline errors are linked to fields', page.get_attribute('#quiz-q5', 'aria-invalid') == 'true' and 'quiz-q5-error' in page.get_attribute('#quiz-q5', 'aria-describedby'))
    page.click('#error-summary a >> nth=0'); wait()
    check('error link moves focus to the field', page.evaluate("document.activeElement.id") == 'quiz-q1-0')
    def answer(good):
        page.check('#quiz-q1-1'); page.check('#quiz-q2-2' if good else '#quiz-q2-0')
        for i in range(4):
            (page.check if (i in ([0, 1, 3] if good else [2])) else page.uncheck)(f'#quiz-q3-{i}')
        page.fill('#quiz-q4-day', '4'); page.fill('#quiz-q4-month', '9' if good else '13'); page.fill('#quiz-q4-year', '2027'); page.fill('#quiz-q5', 'moderation' if good else 'sampling')
    answer(False); page.click('#quiz-submit'); wait()
    check('impossible date is rejected with a named error', 'must be a real date' in t('#error-summary'))
    page.fill('#quiz-q4-month', '10'); page.click('#quiz-submit'); page.wait_for_timeout(400)
    check('fail: results page says not passed with 1 out of 5', page.url.endswith('/quiz/results') and 'You did not pass this time' in t('h1') and '1 out of 5' in t('#quiz-result'))
    check('quiz result announced in a live region', 'Result: 1 out of 5' in t('#live') and page.get_attribute('#quiz-result', 'role') == 'status')
    check('per question feedback listed', page.locator('#main section ol > li').count() == 5 and 'Incorrect' in t('#main') and 'Correct answer:' in t('#main'))
    page.goto(BASE + '#/certificate/c4'); wait()
    check('no certificate before passing', 'not available' in t('h1').lower())
    page.go_back(); wait(); page.click('#retry-btn'); wait()
    check('retry returns to a blank quiz', page.url.endswith('#/course/c4/quiz') and not page.is_checked('#quiz-q1-1'))
    answer(True); page.click('#quiz-submit'); page.wait_for_timeout(400)
    check('pass: 5 out of 5, You passed', 'You passed' in t('h1') and '5 out of 5' in t('#quiz-result') and '100%' in t('#quiz-result'))
    check('certificate toast shown', 'Certificate earned' in t('#toasts'))

    # 6 Certificate
    page.click('#result-primary'); wait()
    check('certificate shows name and course', 'Rhian Test' in t('.certificate') and 'Writing fair assessment tasks' in t('.certificate') and 'Certificate of completion' in t('.certificate'))
    page.emulate_media(media='print')
    check('print stylesheet hides header, footer and controls', not page.is_visible('#site-header') and not page.is_visible('#site-footer') and not page.is_visible('#print-btn') and page.is_visible('.certificate'))
    page.emulate_media(media='screen')
    page.reload(); wait(); page.goto(BASE + '#/dashboard'); wait()
    check('after reload dashboard counts 2 certificates', 'Certificates earned\n2' in t('#main').replace('\n\n', '\n'), t('section[aria-label="Your record"]'))
    page.goto(BASE + '#/progress'); wait()
    check('progress table marks the course Completed', 'Completed' in page.locator('tr:has-text("Writing fair assessment tasks")').inner_text())
    page.click('#progress-sort-pct'); wait(); a = page.locator('tbody tr th').first.inner_text(); page.click('#progress-sort-pct'); wait(); z = page.locator('tbody tr th').first.inner_text()
    check('progress table sorts both ways with aria-sort', a != z and page.locator('th[aria-sort=descending]').count() == 1)

    # 7 Community reply persists
    page.goto(BASE + '#/community/thread/t2'); wait(); page.click('#reply-submit'); wait()
    check('empty reply is rejected inline', 'Enter a reply' in t('#reply-body-error') and page.get_attribute('#reply-body', 'aria-invalid') == 'true')
    page.fill('#reply-body', 'We moderate one borderline script together first.'); page.click('#reply-submit'); wait(); page.reload(); wait()
    check('reply persists after reload', 'We moderate one borderline script together first.' in t('#main') and '2 replies' in t('#replies-h'))

    # 8 Course lead: create, publish into the catalogue
    page.click('#account-btn'); page.click('[data-act="switch-role"]'); wait()
    check('switching role opens the Course lead area with its sidebar', page.url.endswith('#/lead/courses') and page.is_visible('#lead-sidebar'))
    page.click('a:has-text("Create course") >> nth=0'); wait(); page.click('#cc-next'); wait()
    check('create step 1 validates', page.locator('#error-summary a').count() == 7)
    page.fill('#cc-title', 'Feedback that gets used'); page.fill('#cc-summary', 'Routines for feedback learners act on.'); page.fill('#cc-audience', 'Any teacher.')
    pick(page, '#cc-subject', 'Curriculum design'); page.check('#cc-level-0'); page.check('#cc-format-0'); page.fill('#cc-hours', '2'); page.click('#cc-next'); wait()
    page.fill('#cc-lesson-1', 'Second idea'); page.fill('#cc-lesson-2', 'First idea'); page.click('#cc-add'); wait(); page.keyboard.type('Third idea'); page.click('#up-2'); wait()
    order = page.eval_on_selector_all('#cc-lessons input[type=text]', 'els => els.map(e => e.value)')
    check('syllabus builder adds and reorders lessons', order == ['First idea', 'Second idea', 'Third idea'], str(order))
    page.click('#cc-add'); wait(); page.click('#cc-lessons li:last-child [data-act="cc-remove"]'); wait()
    check('syllabus builder removes a lesson', page.locator('#cc-lessons input[type=text]').count() == 3)
    page.click('#cc-next'); wait(); page.set_input_files('#cc-file', {'name': 'handbook.pdf', 'mimeType': 'application/pdf', 'buffer': b'x' * 2048}); wait()
    check('review step shows a Summary list and the attached file row', 'Feedback that gets used' in t('dl') and 'handbook.pdf' in t('#main') and 'Step 3 of 3' in t('#main'))
    page.click('#cc-publish'); wait(); page.goto(BASE + '#/catalogue'); wait(); page.fill('#cat-q', 'gets used'); wait()
    check('published course appears in the catalogue', 'Feedback that gets used' in t('#main'))
    page.goto(BASE + '#/lead/analytics'); wait()
    check('analytics shows 4 stat cards and a learner table', page.locator('section[aria-label="Key figures"] > div').count() == 4 and page.locator('table tbody tr').count() >= 8)

    # 9 Theme control remembers the choice; unknown routes
    page.goto(BASE + '#/settings'); wait(); page.click('label:has(#set-theme-1)'); wait(); page.reload(); wait()
    check('Theme control sets data-theme=dark and it survives reload', page.get_attribute('html', 'data-theme') == 'dark' and page.evaluate("getComputedStyle(document.body).backgroundColor") == 'rgb(0, 0, 0)')
    page.click('label:has(#set-theme-2)'); wait()
    check('System removes the attribute', page.get_attribute('html', 'data-theme') is None)
    page.goto(BASE + '#/no/such/page'); wait(); check('unknown route shows the not found Empty state', 'Page not found' in t('h1'))
    page.goto(BASE + '#/course/zzz'); wait(); check('unknown course id shows an error state', 'Course not found' in t('h1') and page.locator('[role=alert]').count() == 1)
    check('no console errors during the journey', not errs, str(errs[:3]))
    ext = [u for u in reqs if not u.startswith('http://127.0.0.1:8765/')]
    check('no external network requests', not ext, str(ext[:3]))
    b.close()
fails = [r for r in results if not r[0]]
print(f'\n{len(results) - len(fails)} of {len(results)} checks passed')
sys.exit(1 if fails else 0)
