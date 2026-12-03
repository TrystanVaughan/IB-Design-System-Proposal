# LOG: Brief E, Northlight Learning

## 1. What I read, in order

1. `/tmp/cold/briefs/RULES_COMMON.md`, `CODE_RULES.md`, `E.md`.
2. `README.md` (quick start, package table, rules for consumers, the whole changelog, notes).
3. `docs/MARKUP.md` in full.
4. `docs/REFERENCE.md` in full (the Figma pages from Start here to Using the system, and the component manifest).
5. `dist/tailwind.css`: header comment, `@theme` block, `@utility` rules, the no-namespace variables (border width, focus ring, duration, z, layout), reduced motion block, type utilities, base focus rule.
6. `dist/tailwind-class-list.txt`.
7. `dist/system.json`: `components` entries (purpose, a11y, notes, tokens, tailwind) for about 45 components, plus `icons` and `rules`.
8. `/tmp/cold/out/build/package.json` (found `lucide-static` installed beside the Tailwind CLI).

Not read: `CONTRAST.md`, `FOUNDATIONS.md`, `CONTRIBUTING.md`, `tokens/`, `migration/`, `examples/`, `docs/figma-pages.json`, the mega-menu and programme-menu schemas, the Kendo bridges.

## 2. Assumptions and guesses

- **App header variant.** Used Programme (Utility bar, mark, name, section tabs, account) because the brief asks for a utility bar and section tabs. The name does not open a Mega menu; the product has five sections, so none is needed.
- **Navigational calls to action** (Continue, Start course, View certificate, Create course) are anchors with Button classes. The system says "Use a Button for actions, a Link for navigation" but gives no markup for a link that should look like a button; the brief asks for an "enrol / continue button".
- **One Primary per surface** read as: one per page, plus one per form panel. Settings has two form panels, each with its own Save. Catalogue has no Primary.
- **Page content width.** Wide for Dashboard, Catalogue, Course detail, Lesson, Progress, Community list and the lead tables; Reading for Welcome, Quiz and results, Certificate, Thread, Create course and Settings. Every step of the quiz journey and of Create course uses Reading.
- **Catalogue results** sit in a Reading column (`max-w-article`) beside a filter column of `--layout-related-width`, following "Search results sit in a left-aligned Reading column ... filters in a column on the left or in a panel above on mobile". This leaves the right of a 1280px page empty; I followed the rule over filling the width.
- **Collapsed breadcrumb** applied only when the trail has four or more levels (Lesson, Results, Thread). The brief says "use Collapsed on mobile"; the system says three or more, but with Home, Parent, Current there is nothing between Home and Parent to collapse.
- **Tables below 640px** become Record cards, with a "Sort by" Select standing in for the sortable headers.
- **Lesson player** uses the content-page pattern: Table of contents (lesson list) left, 640px article, a narrow right column for course progress; on narrow screens the order is header, Inline contents, article, progress. Module names are plain level 1 rows, lessons are level 2 links.
- **Quiz on one page** with a Progress bar ("Questions answered 2 of 5") so that the Error summary lists several problems; the Step indicator is used in onboarding and Create course.
- **Progress with Success status** keeps the primary fill and adds the success icon beside the value, from the Progress token list (it has `icon/success` and no success fill).
- **Stat** uses Heading/1 for the figure and `bg-subtle` with `border-default` as `system.json` says, not `type-display` on `bg-default` as MARKUP.md shows.
- **Toast** is an Alert with Elevation 4 at `--z-toast`, in a polite live region, removed after 8 seconds or with its dismiss button.
- **Focus on first load** stays at the top of the document so the skip link is the first Tab stop; on every later route change focus moves to the h1.
- **Theme "System"** removes `data-theme`, leaving the system's own `prefers-color-scheme` rule in charge.
- "My progress" lists the courses the person has enrolled on, not the whole catalogue.
- Course lead role is not enforced beyond a "this area is for course leads" state, since the prototype has no login.
- Margins: used the Page content rule (`--layout-margin-sm`, then `--layout-margin-lg` from 1024px) for the header, main and footer alike, and capped all three at `--layout-content-max-width` so their edges line up on wide screens.

## 3. Things I looked for but could not find

- Markup for: Switch, Segmented control, Dialog, Account menu, Pagination (all three variants), Page item, Page link, Badge, Status, Progress (only the Step indicator has markup), Course card, Record card, Table empty, Tooltip, Section heading, Icon button, Textarea, Search field with its icon and clear button, sortable Table header cell, Nav item states, the Menu drawer for small screens.
- A toast component or pattern (Alert's entry says "for a transient message use a toast pattern"; there is none).
- A Theme control.
- Icon assets. The repo names 78 Lucide icons but ships no SVGs.
- A filter panel or disclosure component for the mobile catalogue filters.
- A video or media placeholder, and any aspect-ratio token.
- A star or "saved" state pattern for bookmarking.
- A certificate or print pattern, print tokens, or any `@media print` guidance.
- A token for dialog width, drawer width, or a wide-card max width.
- An icon size above 32px (for the certificate and empty states).
- A dot-size token (documented as missing; `size-2` used as told).
- Guidance on a "link that looks like a button".
- A character-count or autosave status pattern for Textarea.
- Guidance on what Toolbar does at 375px (its 56px fixed height cannot hold search, filter and action).
- Icons for play, star, arrow-up and arrow-down in the curated set.

## 4. Places where the documentation was unclear or contradicted itself

- **Selected tab bar.** README changelog says the selected tab has a 4px bar and "MARKUP now matches". The Tabs snippet does (`border-b-4`), but the App header snippet in the same file still uses `border-b-2` for the current section tab. I used 4px.
- **Tab label shift.** `system.json` says the selected tab needs 5px bottom padding so the label does not move; no snippet does this. I gave every header tab a 4px bottom border (transparent when not selected) instead.
- **Page margins.** The App header snippet steps sm, md, lg (`md:px-(--layout-margin-md)`); Page content and Footer step sm to lg only at 1024px. Between 768 and 1023px the header and page edges would differ by 8px.
- **Content max width.** Footer has `max-w-(--layout-content-max-width)` and `mx-auto`; App header and Page content have neither, so above 1344px the footer would be inset and the rest not.
- **Stat.** MARKUP.md: `p-inset-md`, `border-soft`, `bg-default`, `type-display`. `system.json` and the manifest: `p-inset-lg`, `bg-subtle`, `border/default`, Heading/1 ("Display is too large").
- **Error summary.** MARKUP.md has two versions: the first has no icon and a `text-feedback-error` title; the later one has the icon and a `text-default` title. The manifest's Tailwind hint for it is `bg-error border border-error`, which are not classes in the theme.
- **Empty state heading** in MARKUP.md is an `h2` inside `role="status"`; for a not found page it has to be the h1. Also "Not for errors", yet the brief asks for a 404 Empty state; I used it for 404 and an Alert for the unknown course.
- **Breadcrumb.** The full snippet underlines Home with link colour; the Collapsed snippet shows Home as `text-default` with no underline, and its links are `text-default underline`. I used link styling throughout.
- **Toolbar role.** `role="toolbar"` with "arrow keys move between actions", but the snippet puts a search input and (by guidance) Selects inside it, where arrow keys already mean something. I used `role="group"` with a label.
- **Toolbar button size.** "Contents are Button instances (Size SM) ... SM is 40px high"; elsewhere SM is 32px and MD is 40px.
- **Accordion.** Manifest a11y says "a button with aria-expanded and aria-controls"; the markup is `details`/`summary`. The manifest padding is `p-inset-lg`; the snippet uses `p-inset-md`.
- **Radio group** rows in MARKUP.md use `gap-stack-sm` and no minimum height; Checkbox group rows use `gap-stack-md` and `min-h-target-comfortable`. I used the checkbox values for both.
- **Token counts** differ between pages: REFERENCE 03 says "Colour tokens (102)" and "Primitives (79)"; the README says 121 tokens and 77 primitives.
- **Numeric spacing.** "The numeric scale (p-4, gap-2) is for the system itself", yet MARKUP.md uses `size-5`, `size-2`, `w-18`, `w-28`, `w-45`, `w-80`, `h-10`, `h-3`, and the Page link manifest uses `gap-1`.
- **Layout tokens table** gives the Tailwind form of header and toolbar *heights* as `w-(--layout-header-height)`.
- **Typeface.** Myriad Pro is first in the font stack but no font is shipped and nothing says how to get it; the brief forbids fonts, so the page falls back to the system sans.
- **Collapsed breadcrumb threshold**: see section 2.
- **Badge** has no size or padding in any doc; taken from the status Tag snippet.

## 5. Where I hard-coded or invented something, and why

All built from tokens; no hex values, no pixel literals in classes.

- **Switch**: `button role="switch"`, pill track (`bg-muted` / `bg-action-primary`, `border-interactive`), a `size-icon-sm` thumb (`bg-icon-default` off, `bg-icon-on-action` on), and the words On or Off. The token list suggests a `bg/default` thumb; in Dark that is black on the blue track, so I used the on-action icon colour. Track is `w-12` by `h-target-min`.
- **Segmented control** (Theme): native radios inside labels, selected segment `bg-selected` plus bold plus a check icon.
- **Dialog**: native `<dialog>` with the manifest classes, `backdrop:bg-overlay`, width `max-w-measure-narrow` (no dialog width token).
- **Menu drawer**: native `<dialog>` at `--layout-sidebar-width`, Elevation 3, Nav items inside.
- **Account menu**: manifest classes; `max-w-[calc(100vw-var(--layout-margin-sm)*2)]` so it fits at 375px.
- **Toast**: see section 2. Width `sm:w-96`.
- **Pagination (Pages)** and **Page link (Document)**: from the manifest descriptions.
- **Record card**, **Table empty**, **sortable header button**, **Status**, **Badge**, **Progress**, **Course card** ("Continue learning"): from the manifest token lists.
- **Video still**: a `bg-muted` bordered box with `aspect-video` (Tailwind's built-in ratio; no token), the `image` icon and a text label.
- **Certificate**: a bordered panel, `border-4 border-brand-accent`; print rules in `input.css` use `--border-width-thick`, `--color-brand-accent`, `--color-bg-default`, `--color-text-default`. `beforeprint` forces `data-theme="light"` and `afterprint` restores the choice.
- **Mobile filter panel**: a `bg-subtle` bordered box toggled by a Secondary button with `aria-expanded`.
- **Inline styles**: only `width:N%` on progress fills (data, not a token).
- **Grid templates** use layout variables in arbitrary values, for example `lg:grid-cols-[var(--layout-toc-width)_minmax(0,var(--layout-article-width))_minmax(0,var(--layout-related-width))]`.
- **Numeric utilities** where no token exists: `size-5` (checkbox, as MARKUP), `size-2` (dot, as MARKUP), `h-3` (progress track, as MARKUP), `h-10` (Utility bar, as MARKUP), `w-18`/`w-28` (date boxes, as MARKUP), `w-45` (summary list, as MARKUP), `w-12`, `w-6`, `w-32`, `w-48`, `w-52`, `w-60`, `w-70`, `w-80`, `w-96`, `h-5`, `min-h-5`. All are multiples of 4px.
- **Standalone small links** get `inline-flex min-h-target-min` so their target is 24px high; the Link/Small line height is 20px.
- **Icons**: paths copied from `lucide-static` in the build folder for 44 names, all in the curated list. Move up and Move down use `chevron-up` and `chevron-down`; the video still uses `image`; bookmark uses `bookmark` with `fill-current` when saved.
- **Base layer**: `html` background, text colour and font family from tokens; hides the WebKit details marker.
- **Content**: the product name, organisation, courses, people, posts and quiz questions are all invented.

## 6. Anything in the system that looked wrong or broken (reported, not fixed)

- `@import "tailwindcss"` fails when the entry CSS is outside the folder that holds `node_modules` ("Can't resolve 'tailwindcss'"). The README's path note covers `tailwind.css` only. I imported Tailwind by absolute path.
- The manifest's Tailwind hints include classes the theme does not generate: `bg-error`, `border-error` (Error summary), `gap-6` and `gap-1` are numeric, and several entries are empty (`Tab`, `Table row`).
- `dist/tailwind.css` sets a global `:focus-visible` outline in `@layer base`, so an h1 focused by script after a keyboard navigation shows a ring unless `outline-none` is added. Not wrong, but undocumented.
- Dark `action/primary/bg` (#0543CB) on the black page is about 2.7:1 as a non-text shape by my own calculation (under 3:1). Progress fills and the primary button rely on the `border-interactive` track or on their label; a filled primary control with no border has a weak edge in Dark.
- Error summary puts `text-link` on `bg-feedback-error`. I did not open `CONTRAST.md`, so I have not confirmed that pairing is declared for Dark.
- `icon/success` in Light (#454D35) reads as dark grey rather than green at dot size, so the success dot and the neutral dot are hard to tell apart; the text label carries it.
- `type-heading-*` utilities set the full `font` shorthand, so they must come with a text colour class each time; there is no default heading colour.
- Tabs are documented as 37px high; the header snippet makes them `min-h-target-comfortable`.
- No `lang` handling exists for a language switch beyond `:lang()` leading; a Language select has nothing to hook into.

## 7. Rough number of steps taken

About 50 tool calls: 8 reading, 12 writing modules and scripts, about 30 build, test, screenshot and fix rounds. Things found and fixed along the way: optional route parameters arriving as the string "undefined"; seed state not persisted on first load; h1 focus on first load hiding the skip link; small standalone links under 24px; a card rule shrinking the course call to action; nav item label shifting when selected.

## 8. Components or patterns I wished existed, ranked

1. **Toast** (transient confirmation with live-region rules, timing, stacking and position). Needed on almost every action.
2. **Markup for the components that exist only as manifest rows**: Switch, Dialog, Pagination, Badge, Status, Progress, Segmented control, Account menu, Record card. Half of this build was guessing them from token lists.
3. **Responsive data table recipe**: one snippet that gives the sortable table, the Record card reflow and the small-screen sort control together.
4. **Filter panel**: the left column on desktop and the disclosure above results on mobile, with an applied-filter count and "clear all".
5. **Mobile navigation drawer** for App header plus Sidebar, with focus and close rules.
6. **Multi-step form shell**: Step indicator, step heading, Back and Continue placement, where focus goes between steps, save-and-return.
7. **Button-styled link** (a navigation call to action), or a clear rule against it.
8. **Media placeholder / video player frame** with transcript and caption conventions.
9. **Toggle button** (pressed state) for bookmark, follow, register.
10. **Reorderable list** (move up, move down, remove, with announcements).
11. **Theme control** and a documented way to store the choice.
12. **Print styles**: tokens or a recipe for printable pages such as a certificate.
13. **Quiz feedback item** (Correct or Incorrect with icon, the answer given, the explanation) and a result summary.
14. **Discussion post / comment** and a reply form.
15. **Autosave status** and **character count** for Textarea.
16. **File upload trigger** to pair with the File attachment row.
17. **Icon sizes above 32px** and an aspect-ratio token.

## Update: synced to the latest design system (Colour Tokens v0.2)
- tailwind.css regenerated from the latest tokens (adds z-* utilities, text-on-primary, icon-on-primary).
- Primary buttons and the switch thumb use the on-primary tokens, so Dark mode uses the lighter primary with dark text.
- Error summary links are text/default and underlined (no blue on red).
- Select is now the system's custom listbox (combobox + listbox, type-ahead, Home/End/Escape) over a hidden native select that still carries the value. No native dropdown is shown any more.
- New: Search modal (header button and Ctrl/Cmd+K; Recent, Suggested, Results, No results; full-height sheet on mobile).
- New: Course resources with a Resource preview modal (document first page, text excerpt, no preview).
- New: lesson Media pattern (play and captions icons, caption) and an External content link card (new tab, noopener, announced).
- Tests: keyboard 79/79, journey 49/49, overlays 26/26, smoke OK. Added overlays.py.
- planning/ holds the IA map and journey map for this app.
- Finding for the system: a popup inside an overflow:auto/hidden container is clipped. None of the current Selects sit in one; document it as a rule.

## Follow-up: Search height and service notices
- Search modal is a fixed 36rem panel capped to the viewport; the results list scrolls inside it; the hint footer hides on viewports under 560px tall.
- "Planned maintenance this weekend" is now an Info Alert above the announcements list (a notice), not a list row.
