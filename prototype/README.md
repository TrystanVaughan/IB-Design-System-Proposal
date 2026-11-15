# Northlight Learning (prototype)

A working front-end prototype of a professional learning platform for educators, built on the design system in `/tmp/cold/repo` (Tailwind v4 theme `tailwind.css`, copied here unchanged). Plain HTML, Tailwind v4 and vanilla JavaScript. One page, hash routing, state in `localStorage`, no libraries, web fonts or network requests. The product name, organisation and all content are invented placeholders.

## Run it

```
cd /tmp/cold/out5/app
python3 -m http.server 8765      # then open http://127.0.0.1:8765/index.html
```

Opening `index.html` straight from disk also works. The first visit shows the welcome and onboarding; after that the dashboard. **Switch role** (Educator or Course lead) from the account menu in the header. **Reset all data** is at the foot of Settings.

## Rebuild

`./build.sh` concatenates `src/*.js` into `app.js` and compiles `input.css` to `app.css` with the Tailwind CLI in `/tmp/cold/out/build` (set `TAILWIND_DIR` to use another install; `input.css` imports Tailwind by absolute path).

## What is where

| Path | What |
|---|---|
| `index.html` | Shell: skip link, header, sidebar, main, footer, toast region, live region |
| `app.js` | Built script (do not edit; edit `src/`) |
| `app.css` | Compiled CSS |
| `tailwind.css` | The system's Tailwind theme, unmodified copy of `dist/tailwind.css` |
| `input.css` | Tailwind entry, plus a small base layer and the print stylesheet (tokens only) |
| `src/00-icons.js` | Lucide paths for the curated icons used |
| `src/01-ui.js` | One function per system component (button, field, radio/checkbox group, date input, switch, segmented control, progress, step indicator, badge, status, alert, error summary, empty state, stat, accordion, summary list, file row, breadcrumb, pagination, table and record cards, page header) |
| `src/02-data.js` | Seed content: 13 courses in 4 subjects, 3 quizzes, 2 live sessions, 6 announcements, 4 threads |
| `src/03-store.js` | State, persistence, progress and certificate rules, sample cohort data |
| `src/04-shell.js` | Events, header, account menu, menu drawer, sidebar, footer, toasts, dialog, router, focus handling |
| `src/05-learn.js` | Welcome, Dashboard, Catalogue, Course detail, Lesson player |
| `src/06-assess.js` | Assessment, results, My progress, Certificate |
| `src/07-community.js` | Discussion list and thread |
| `src/08-lead.js` | Course management, Create course (3 steps), Cohort analytics |
| `src/09-settings.js` | Settings and start-up |
| `tests/` | Playwright scripts and their saved output |
| `screenshots/` | See below |
| `LOG.md` | Build log |

## Routes

`#/welcome`, `#/dashboard`, `#/catalogue`, `#/course/:id`, `#/course/:id/lesson/:lessonId`, `#/course/:id/quiz`, `#/course/:id/quiz/results`, `#/progress`, `#/certificate/:id`, `#/community`, `#/community/:courseId`, `#/community/thread/:id`, `#/lead/courses`, `#/lead/create` (also `/1`, `/2`, `/3`), `#/lead/analytics`, `#/settings`, `#/page/:slug` (placeholder pages for footer and utility links). Anything else shows the not found state; an unknown course id shows an error state.

## Rules the prototype follows

- Progress is (lessons completed + assessment passed) / (lessons + 1). A certificate is issued when every lesson is complete and the assessment is passed (80%, four of five).
- Each course uses one of three quizzes, chosen by subject. Correct answers for testing the Assessment practice quiz: option 2; option 3; options 1, 2 and 4; 4 9 2027; "moderation".
- Unpublishing a course hides it from the catalogue; enrolled learners keep access. Courses made in Create course are stored in the browser.
- Theme: Light and Dark set `data-theme` on `<html>`; System removes it so the system's OS-following rule applies. Printing always uses Light.

## Tests (Playwright for Python; start the server first)

| Script | What it does | Result |
|---|---|---|
| `tests/smoke.py` | Every route at 1280 and 375, both roles: console errors, one h1, focus on h1 after navigation, no horizontal overflow | pass (`smoke-results.txt`) |
| `tests/journey.py` | Onboarding, catalogue search/filter/empty/bookmark, enrol, complete lessons, notes, quiz validation, fail, retry, pass, certificate and print, persistence after reload, community reply, role switch, create and publish a course, analytics, theme, 404 and unknown course, no external requests | 49 of 49 (`journey-results.txt`) |
| `tests/keyboard.py` | Keyboard-only pass of the Catalogue (skip link, search, select, radios, checkbox, switch, bookmark, pagination, account menu, open a course), then on 13 views at both widths: every Tab stop has a 2px focus ring and every block-level target is at least 24 by 24px | 78 of 78 (`keyboard-results.txt`) |
| `tests/shots.py` | Writes the screenshots | 42 files |

Not tested: real screen readers, 200% and 400% zoom, right-to-left, Firefox and Safari.

## Screenshots

Brief list: `welcome`, `dashboard`, `catalogue-wide-light`, `catalogue-wide-dark`, `catalogue-narrow-light`, `catalogue-empty`, `course-detail`, `lesson-player`, `quiz-errors`, `quiz-results` (and `quiz-results-fail`), `create-step2`, `analytics`, `community-thread`, `settings-dark`, and at 375px `narrow-dashboard`, `narrow-catalogue-filters-open`, `narrow-lesson-player`, `narrow-quiz`. `wide-light`, `wide-dark` and `narrow-light` are the dashboard. Extras: welcome step error, progress, certificate and its print rendering, community list, not found, unknown course, course management, create steps 1 and 3, settings light, dark lesson and analytics, and more 375px views including the open menu drawer.


## Latest system update
Select uses the custom listbox; Search modal (Ctrl/Cmd+K), Resource preview modal, lesson Media and External content added. Tests: `tests/keyboard.py`, `journey.py`, `overlays.py`, `smoke.py` (serve with `python3 -m http.server 8765`). IA and journey maps are in `planning/`. See LOG.md.
