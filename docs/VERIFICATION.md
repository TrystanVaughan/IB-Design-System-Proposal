# Verification report

Date: 15 November 2026. Targets: the Northlight prototype (17 routes, educator and course-lead roles), a Resource library page built cold by a fresh agent, and the Angular + Kendo starter. Engine: Chromium only.

## What was checked, and the result

| Check | How | Result |
|---|---|---|
| WCAG 2.2 A/AA and best practice | axe-core 4.x, Light and Dark, every route and state (Search modal, menus, preview, error summary) | System markup: 0 violations after the fixes below. Starter: 2 findings from Kendo's own markup (below) |
| Reflow at 320px (400% zoom) | Page scroll width against viewport, all routes | Pass everywhere; no sideways page scroll |
| 200% zoom (640px) | Same, at 640px | Pass after fixes (header and table width) |
| Text spacing (WCAG 1.4.12) | Injected line height 1.5, letter spacing 0.12em, word spacing 0.16em, paragraph spacing 2em | No clipped or overlapping text |
| Right-to-left | `dir="rtl"` on `<html>`, screenshots reviewed | Layout mirrors correctly: logical properties hold. English text inside RTL reorders its punctuation, as expected |
| Forced colours (Windows High Contrast) | Chromium `forced-colors: active` emulation, screenshots reviewed | Two bugs found and fixed (below) |
| Reduced motion | `prefers-reduced-motion: reduce` in every run | No errors |
| Accessibility tree | Roles, names and states dumped for the Search dialog, row menu, Select, Grid and quiz | Roles and names are correct; Preview buttons are named by their row |
| Regression | Prototype smoke, journey (49), keyboard (79), overlays (26); starter (20) | All pass after the fixes |

## Found and fixed

1. **Forced colours: progress fills disappeared.** The browser removes background colours, so every progress bar looked empty. The foundations CSS now draws the fill with `Highlight` (`forced-colors` block in `foundations.css` and `tailwind.css`, with a build check).
2. **Forced colours: filled buttons lost their edge.** Primary and Destructive buttons looked like plain text. They now get a `ButtonText` border in that mode.
3. **Label in name (WCAG 2.5.3).** The header logo link had `aria-label="X home"` while its visible text was "X". The label is removed; the visible text names the link. Documented in `MARKUP.md`.
4. **Empty column heading.** The Kendo Grid's actions column had an empty `<th>`. It now has the title "Actions", visually hidden.
5. **Page scrolled sideways at 640px.** Three causes: header text labels shown too early (now from 768px), a table scroll region without `position: relative` (its `sr-only` text escaped and widened the page), and a flex parent without `min-w-0`. All are now in `MARKUP.md`.

## Open, not fixable in the system

- **Kendo Grid, `aria-required-children` (critical).** Kendo 26.0.0 puts a focusable `div` inside `role="grid"`. This is Kendo's own markup. Needs a screen-reader test and a report to Telerik.
- **Kendo licence notification** sits outside any landmark and covers the header on narrow screens. Goes away with a licence key.
- **Kendo Grid does not reflow to Record cards** at 320px; it scrolls inside itself.
- **Text-only zoom to 200% at 1280px** makes several pages wider than the screen (the header by about 30px, the course management table by about 200px). Browser zoom is fine because the layout changes. Low priority.
- The cold-built page (`/tmp` artefact, not in the repo) still has the logo label and a table 19px too wide at 640px. It is evidence for the docs fixes above, not a deliverable.

## Not verified here

- **Firefox and Safari (WebKit)** run in CI only (`quality.yml`, the `pages` job). Locally only Chromium is installed, so a local pass says nothing about them.
- **Real screen readers** (NVDA, JAWS, VoiceOver, TalkBack). Automated tools find about a third of problems. Use the script below.
- Touch devices, Windows High Contrast on real hardware, and 400% zoom in a real browser (reflow was tested by viewport width). Forced colours, reduced motion, right-to-left and print are tested automatically by `tests/a11y/modes.py`; that proves the rules are applied, not that they look right on a real device.

## Manual screen-reader script (30 minutes per reader)

Use NVDA + Firefox, JAWS + Chrome, VoiceOver + Safari (macOS and iOS), TalkBack + Chrome. On each, in Light, on the Northlight prototype (`prototype/index.html`):

1. Landmarks: list them (NVDA: D). Header, navigation "Sections", main, footer. Skip link is the first Tab stop.
2. Headings: list them (H). One h1; no level skipped. After a route change the h1 is announced.
3. Onboarding: submit step 1 empty. The error summary is announced and focused, and each error link moves to its field.
4. Catalogue: filter by subject (the Select opens, options are read, the choice is announced). The results count updates politely.
5. Quiz: each question is a group with its text; answer, submit, hear the result.
6. Search modal (Ctrl K): focus moves in, Escape closes, focus returns to the Search button.
7. Account menu: arrow keys move between items; Escape returns focus.
8. Certificate: the page reads in a sensible order; Print gives the light version.

On the Angular starter (with a Kendo licence key): Grid navigation (arrow keys between cells), row Menu, the Select, and the three dialogs. Record anything the Grid announces strangely.

Record each as pass, fail or note, with the reader and browser versions.

## Manual screen-reader script for the Angular pages (Phase 5.6)

Needs a person: NVDA + Firefox (Windows), JAWS + Chrome (Windows), VoiceOver + Safari (macOS). Run the starter (`index.html#<page id>`) in Light. Pages are the ids in `ia/pages/*.json`.

**Article (`site-article-1`)**
1. Landmarks: header, navigation, main, footer, and the skip link is the first Tab stop.
2. Headings: one h1, no level skipped. The table of contents links move to their headings.
3. Callouts and tables: the callout kind is announced (Key point, Example, Definition, Caution); table header cells are read with each cell.

**Resource library (`resource-library`)**
4. Search the library: the field is announced with its label, results count updates politely.
5. Resource cards: each is one link or one clear control, with type and size read after the title. "Workshop" tags are read as text, not as links to somewhere else.
6. Pagination: "Page 2" style names, current page announced, Previous and Next disabled states announced.

**Mark response (`mark-response`)**
7. The progress bar reads "13 of 40 responses marked" and a value, not just a percentage.
8. Each mark field is read with its part, out-of-total and mark-scheme hint; an invalid mark moves the error into the announcement.
9. Candidate response blocks are readable as plain text, including the mathematics (superscripts, roots, fractions). Record exactly what is read for x², (x + 6)(x − 4).

**Search modal**
10. Open it (button or Ctrl K): focus moves to the field. Escape closes it and focus returns to the button that opened it.

**Tabs (Navigation/Tabs story)**
11. The set is announced with its name, "tab 1 of 3", and the selected state. Left and Right arrows move and select; Home and End jump. Tab moves into the panel.

Record each as pass, fail or note with reader and browser versions, then add the results to this file. A fail on 9 (mathematics) is a content-model decision, not a styling bug: raise it rather than patching it in CSS.
