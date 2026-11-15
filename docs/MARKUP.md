# Component markup reference

Reference HTML for the components used most. Classes come from `dist/tailwind.css` (Tailwind v4); class names are listed in `dist/tailwind-classes.json` (colour) and in the `@theme` block (spacing, radius, type). Every snippet uses tokens only: no hex values, no arbitrary pixel sizes. Use these as the starting point, then check the component's entry in `REFERENCE.md` for states and rules.

Shared rules in every snippet:

- Focus: every interactive element gets `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`. On a brand strip use `focus-visible:outline-brand-focus` (white), because `border/focus` is under 2:1 on `brand/bg-strong` in Light.
- In-text links are always underlined (`underline underline-offset-2 text-link hover:text-link-hover`). Navigation menus are the only exception.
- Targets are at least 24px (WCAG 2.5.8); controls are `min-h-control-md` (40px) by default.
- Dark is automatic: it follows the OS, or set `data-theme="dark"` / `"light"` on `<html>` to force it.

## Button

One Primary per surface (a page, a dialog or a form panel).

```html
<button type="button" class="inline-flex items-center justify-center gap-stack-sm min-h-control-md px-inset-md rounded-control type-label
  bg-action-primary text-on-primary hover:bg-action-primary-hover active:bg-action-primary-pressed
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Save</button>

<!-- Secondary -->
<button type="button" class="inline-flex items-center justify-center min-h-control-md px-inset-md rounded-control type-label
  border border-interactive bg-default text-default hover:bg-hover
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Cancel</button>
<!-- Tertiary (low emphasis, for example Cancel) -->
<button type="button" class="inline-flex items-center justify-center min-h-control-md px-inset-md rounded-control type-label bg-transparent text-default hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Cancel</button>

<!-- Destructive -->
<button type="button" class="inline-flex items-center justify-center min-h-control-md px-inset-md rounded-control type-label bg-action-destructive text-on-action hover:bg-action-destructive-hover active:bg-action-destructive-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Delete</button>
```

## Link (in text)

```html
<p class="type-body text-default">Read the <a href="/guidance" class="text-link underline underline-offset-2 hover:text-link-hover
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">marking guidance</a> first.</p>
```

## Text input with label, hint and error

```html
<div class="flex flex-col gap-stack-sm">
  <label for="first-name" class="type-label text-default">First name</label>
  <p id="first-name-hint" class="type-body-sm text-subtle">As it appears on your registration.</p>
  <input id="first-name" type="text" aria-describedby="first-name-hint first-name-error" aria-invalid="true"
    class="min-h-control-md px-inset-md rounded-control type-body bg-default text-default border border-feedback-error
      focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
  <p id="first-name-error" class="type-body-sm text-error">Enter a first name</p>
</div>
```

For no error, drop `aria-invalid`, the error paragraph, its id in `aria-describedby`, and use `border-interactive`. The error message is text in `text-error` (for messages on the page, a card or a panel; `text-feedback-error` is only for text on a `bg-feedback-error` panel). The border colour is never the only signal.

## Checkbox group

```html
<fieldset class="flex flex-col gap-stack-sm">
  <legend class="type-label text-default">Which subjects do you teach?</legend>
  <p class="type-body-sm text-subtle">Select all that apply.</p>
  <label class="flex items-center gap-stack-md min-h-target-comfortable type-body text-default">
    <input type="checkbox" class="size-icon-md accent-action-primary"> Mathematics
  </label>
  <label class="flex items-center gap-stack-md min-h-target-comfortable type-body text-default">
    <input type="checkbox" class="size-icon-md accent-action-primary"> Sciences
  </label>
</fieldset>
```

## Error summary

Place at the top of the form after a failed submit and move focus to it. Each link goes to its field.

```html
<div role="alert" tabindex="-1" class="bg-feedback-error border border-feedback-error rounded-surface p-inset-md flex gap-stack-sm">
  <svg class="size-icon-md shrink-0 text-icon-error" aria-hidden="true"></svg>
  <div class="flex flex-col gap-stack-sm">
    <h2 class="type-heading-5 text-default">There is a problem</h2>
    <ul class="flex flex-col gap-stack-xs">
      <li><a href="#first-name" class="type-body text-default underline underline-offset-2 hover:decoration-2">Enter a first name</a></li>
    </ul>
  </div>
</div>
```

## Form panel

```html
<form class="flex flex-col gap-stack-lg p-inset-lg rounded-surface border border-default bg-default">
  <h2 class="type-heading-4 text-default">Edit details</h2>
  <!-- fields -->
  <div class="flex gap-stack-md">
    <button type="submit" class="…Primary button classes (see Button)…">Save</button>
    <button type="button" class="…Tertiary button classes (see Button)…">Cancel</button>
  </div>
</form>
```

## Alert

```html
<div role="status" class="flex gap-stack-md p-inset-md rounded-surface border border-feedback-info bg-feedback-info">
  <svg aria-hidden="true" class="size-icon-md shrink-0 text-icon-info">…</svg>
  <div class="flex flex-col gap-stack-xs">
    <p class="type-label text-feedback-info">Information</p>
    <p class="type-body text-default">Your changes have been recorded.</p>
  </div>
</div>
```

Use `role="alert"` only for errors that need immediate attention. Swap `info` for `success`, `warning` or `error`.

## Card and Resource card

```html
<a href="/resource" class="flex flex-col gap-stack-sm p-inset-md rounded-surface border border-soft bg-default
  hover:bg-action-faint hover:border-action-soft hover:shadow-1
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
  <h3 class="type-heading-5 text-default">Resource title</h3>
  <p class="type-body-sm text-default">Short description of the resource.</p>
  <p class="type-caption text-subtle">PDF · 2.4 MB</p>
</a>
```

The whole card is the one link. The file type and size line appears only for downloads.

## Tabs

```html
<div role="tablist" aria-label="Sections" class="flex gap-stack-lg border-b border-default">
  <button role="tab" aria-selected="true" aria-controls="p1" id="t1" class="min-h-target-comfortable type-label text-default border-b-4 border-action-primary
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Overview</button>
  <button role="tab" aria-selected="false" tabindex="-1" aria-controls="p2" id="t2" class="min-h-target-comfortable type-label text-subtle border-b border-subtle hover:text-default">Details</button>
</div>
<div role="tabpanel" id="p1" aria-labelledby="t1">…</div>
```

Tabs are navigation: no underline on the label, a bar under the selected tab. Arrow keys move between tabs.

## Table

```html
<table class="w-full border border-default rounded-surface">
  <thead><tr class="bg-muted">
    <th scope="col" class="px-inset-md py-inset-sm text-start type-label-sm text-default">Name</th>
    <th scope="col" class="px-inset-md py-inset-sm text-end type-label-sm text-default">Mark</th>
  </tr></thead>
  <tbody>
    <tr class="border-b border-soft hover:bg-hover">
      <th scope="row" class="px-inset-md py-inset-md text-start type-body text-default">Ada</th>
      <td class="px-inset-md py-inset-md text-end type-body text-default">72</td>
    </tr>
  </tbody>
</table>
```

Hover is drawn on the row only, and only when the row is a link or selectable.

## Page header (content page)

```html
<header class="max-w-article flex flex-col gap-stack-md">
  <nav aria-label="Breadcrumb">…</nav>
  <h1 tabindex="-1" class="type-heading-1 text-default outline-none">Page title</h1>
<!-- After a route change a script moves focus here so screen readers start at the new page. tabindex="-1" makes it focusable by script only; outline-none is correct because it is not an interactive control (the global :focus-visible ring would otherwise draw on it). Never put outline-none on anything a person can tab to. -->
  <p class="type-body-lg text-default">One or two sentences saying what the page is for.</p>
  <p class="type-caption text-subtle">Last reviewed 14 November 2026</p>
</header>
```

The title, intro and Last reviewed sit inside the 640px article column (about 70 characters a line). See the content-page pattern in `REFERENCE.md`.

On narrow screens the three columns stack in this order: this header (title, intro, Last reviewed), then the Table of contents in its Inline layout, then the article sections, then the Related cards. In markup, keep the DOM order header, Contents, sections, Related, and place them with a grid on wide screens: `lg:grid-cols-[200px_640px_240px]`, header `lg:col-start-2 lg:row-start-1`, Contents `lg:col-start-1 lg:row-start-1 lg:row-span-2`, sections `lg:col-start-2 lg:row-start-2`, Related `lg:col-start-3 lg:row-start-1 lg:row-span-2`.

## App header with Utility bar (Programme)

```html
<header>
  <div class="hidden md:block bg-brand-strong">
    <nav aria-label="Related sites" class="h-10 flex items-center px-(--layout-margin-md) lg:px-(--layout-margin-lg)">
      <ul class="flex items-center gap-stack-xl"><li><a href="#" class="type-body-sm text-brand-on-strong hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus">Main site</a></li></ul>
    </nav>
  </div>
  <div class="bg-default border-b border-default">
    <div class="flex items-center justify-between gap-stack-lg h-(--layout-header-height) px-(--layout-margin-sm) md:px-(--layout-margin-md) lg:px-(--layout-margin-lg)">
      <div class="flex items-center gap-stack-lg h-full">
        <a href="/" class="flex items-center gap-stack-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          <span aria-hidden="true" class="grid place-items-center size-icon-xl rounded-control bg-brand-strong text-brand-on-strong type-label">EP</span>
          <span class="type-heading-5 text-default">Example Programme</span>
        </a>
        <nav aria-label="Sections" class="hidden lg:block h-full self-end">
          <ul class="flex gap-stack-xs"><li><a href="#" aria-current="page" class="flex items-center min-h-target-comfortable px-inset-md type-label text-default border-b-4 border-action-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:-outline-offset-2">Overview</a></li>
            <li><a href="#" class="flex items-center min-h-target-comfortable px-inset-md type-label text-subtle border-b border-subtle hover:text-default hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:-outline-offset-2">Guidance</a></li></ul>
        </nav>
      </div>
      <button type="button" class="inline-flex items-center gap-stack-sm min-h-control-md px-inset-sm rounded-control type-label text-default hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Account</button>
    </div>
  </div>
</header>
```

The Utility bar is brand strip: its focus ring is `outline-brand-focus`. Navigation links, tabs and menus are never underlined at rest. At 375px hide the Utility bar and section tabs and show a Menu button.

## Breadcrumb

```html
<nav aria-label="Breadcrumb" class="py-inset-md">
  <ol class="flex flex-wrap items-center gap-stack-sm type-body text-default">
    <li><a href="/" class="text-link underline underline-offset-2 hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Home</a></li>
    <li aria-hidden="true" class="text-subtle">/</li>
    <li><a href="/guidance" class="text-link underline underline-offset-2 hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Guidance</a></li>
    <li aria-hidden="true" class="text-subtle">/</li>
    <li><span aria-current="page">Current page</span></li>
  </ol>
</nav>
```

## Table of contents

Sidebar layout (wide) and Inline layout (below 1024px, placed after the Last reviewed line). Navigation, so no underline.

```html
<nav aria-labelledby="toc-h">
  <h2 id="toc-h" class="type-overline text-subtle uppercase px-inset-sm pb-inset-sm">On this page</h2>
  <ul class="flex flex-col gap-stack-xs">
    <li><a href="#scope" class="block px-inset-sm py-inset-sm type-label text-default hover:bg-action-faint hover:text-link rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:-outline-offset-2">Scope</a></li>
    <li><a href="#identify" class="block px-inset-sm py-inset-sm type-label text-default hover:bg-action-faint hover:text-link rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:-outline-offset-2">Identifying needs</a>
      <ul class="ms-inset-sm mt-stack-xs border-s border-soft flex flex-col">
        <li><a href="#record" aria-current="location" class="block ps-inset-md pe-inset-sm py-inset-sm type-label text-default bg-selected border-s-2 border-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:-outline-offset-2">Recording the evidence</a></li>
      </ul></li>
  </ul>
</nav>
```

Inline layout: wrap the same list in a `<details class="rounded-surface border border-soft bg-subtle">` whose `<summary>` is the overline heading with a chevron, `min-h-target-comfortable`, and `lg:hidden`.

## Callout

```html
<div role="note" aria-labelledby="kp" class="flex gap-stack-md py-inset-md pr-inset-md pl-inset-lg rounded-r-control border-l-4 border-selected bg-action-faint">
  <div class="flex flex-col gap-stack-xs">
    <p id="kp" class="type-label text-default">The one thing to remember</p>
    <p class="type-body text-default">State the single point in one or two sentences.</p>
  </div>
</div>
```

## Numbered list

```html
<ol class="type-list-numbered text-default list-decimal list-inside marker:text-default [&>li+li]:mt-stack-sm">
  <li>Talk with the candidate about what would help.</li>
  <li>Gather the supporting evidence.</li>
</ol>
```

## Accordion

```html
<div class="flex flex-col gap-stack-md">
  <details class="group rounded-surface border border-soft bg-default open:bg-action-faint" open>
    <summary class="flex items-center justify-between gap-stack-lg min-h-target-comfortable p-inset-md cursor-pointer list-none type-heading-5 text-default rounded-surface hover:bg-action-faint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
      Who can ask for support?
      <svg aria-hidden="true" class="size-icon-md text-icon-default transition-transform group-open:rotate-180 shrink-0">…</svg>
    </summary>
    <div class="px-inset-md pb-inset-md"><p class="type-body text-default">Answer.</p></div>
  </details>
</div>
```

## Footer

```html
<footer class="bg-subtle border-t border-soft">
  <div class="mx-auto max-w-(--layout-content-max-width) px-(--layout-margin-sm) md:px-(--layout-margin-md) lg:px-(--layout-margin-lg) py-inset-xl flex flex-col gap-stack-xl">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-stack-xl">
      <nav aria-label="About"><h2 class="type-label text-default mb-stack-sm">About</h2>
        <ul class="flex flex-col gap-stack-sm"><li><a href="#" class="type-body-sm text-default hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Contact us</a></li></ul></nav>
    </div>
    <div class="border-t border-soft pt-stack-xl flex flex-col md:flex-row md:justify-between gap-stack-md">
      <p class="type-caption text-subtle">© Example organisation</p>
      <!-- Legal links are a nav of their own, in the bottom row, never inside a link group -->
      <nav aria-label="Legal"><ul class="flex flex-wrap gap-x-stack-lg gap-y-stack-sm">
        <li><a href="#" class="inline-flex items-center min-h-target-min type-caption text-default hover:bg-hover rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Privacy</a></li>
        <li><a href="#" class="inline-flex items-center min-h-target-min type-caption text-default hover:bg-hover rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Accessibility</a></li>
        <li><a href="#" class="inline-flex items-center min-h-target-min type-caption text-default hover:bg-hover rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Cookies</a></li>
      </ul></nav>
    </div>
  </div>
</footer>
```

The legal links sit in the bottom row beside the copyright, as their own `nav aria-label="Legal"`. They are footer navigation, so they follow the menu rule: never underlined, at any state. They stay recognisable by position, the Legal nav name and the hover and focus states.

A status dot (a small coloured circle next to a label) uses the icon tokens: `<span class="size-2 rounded-full bg-icon-success" aria-hidden="true"></span>` followed by the written status. There is no dot-size token; use `size-2` (8px) and always write the status as text beside it.

## Sidebar, Toolbar, Stat, Search field, Select and status Tag (application screens)

```html
<aside class="w-(--layout-sidebar-width) shrink-0 bg-subtle border-e border-soft p-inset-md">
  <nav aria-label="Main"><ul class="flex flex-col gap-stack-xs">
    <li><a href="#" aria-current="page" class="flex items-center gap-stack-md min-h-control-md px-inset-md rounded-control type-label text-default bg-selected border-s-2 border-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Candidates</a></li>
    <li><a href="#" class="flex items-center gap-stack-md min-h-control-md px-inset-md rounded-control type-label text-default hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Results</a></li>
  </ul></nav>
</aside>

<!-- Toolbar: filters and search left, one Primary right -->
<!-- role="group", not role="toolbar": this bar holds a search field, so each control is its own tab stop. Use role="toolbar" (roving tabindex, arrow keys) only for a bar of buttons. Buttons here are Size SM (min-h-control-sm, 32px) on pointer screens and MD (40px) on touch. -->
<div role="group" aria-label="Entries" class="flex items-center gap-stack-sm h-(--layout-toolbar-height) px-inset-md bg-subtle border border-default rounded-surface">
  <label class="flex items-center gap-stack-sm min-h-control-md md:min-h-control-sm px-inset-md rounded-control bg-default border border-interactive w-80 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
    <span class="sr-only">Search entries</span>
    <input type="search" placeholder="Search entries" class="flex-1 min-w-0 bg-transparent type-body text-default outline-none">
  </label>
  <button type="button" class="min-h-control-md md:min-h-control-sm px-inset-md rounded-control type-label border border-interactive bg-default text-default hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Filters</button>
  <span class="flex-1"></span>
  <button type="button" class="min-h-control-md md:min-h-control-sm px-inset-md rounded-control type-label bg-action-primary text-on-primary hover:bg-action-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Add entry</button>
</div>

<!-- Stat -->
<div class="flex flex-col gap-stack-xs p-inset-lg rounded-surface border border-default bg-subtle">
  <p class="type-label text-subtle">Entries</p>
  <p class="type-heading-1 text-default">6</p>
</div>

<!-- Select -->
<select id="lang" class="appearance-none w-full min-h-control-md ps-inset-md pe-section-sm rounded-control type-body bg-default text-default border border-interactive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"><option>English</option></select>

<!-- Status tag: text carries the meaning -->
<span class="inline-flex items-center gap-stack-xs px-inset-sm py-inset-xs rounded-pill border border-feedback-success bg-feedback-success text-feedback-success type-label-sm">Active</span>
```

Use the Toolbar once per table, directly above it. Disabled controls use `disabled:text-disabled disabled:bg-muted disabled:border-disabled` and are exempt from contrast.


## Empty state, Page content and collapsed breadcrumb

```html
<!-- Empty state: always centred in its container -->
<div role="status" class="mx-auto max-w-article text-center py-section-md flex flex-col items-center gap-stack-md">
  <svg class="size-icon-xl text-icon-default" aria-hidden="true"><!-- search icon --></svg>
  <!-- use h1 instead of h2 when this is the whole page, such as a 404 -->
  <h2 class="type-heading-4 text-default">No results for “parking permit”</h2>
  <p class="type-body text-subtle">Check the spelling, try fewer or different words, or browse the handbook sections.</p>
  <a href="#" class="type-label text-link underline">Browse all sections</a>
</div>

<!-- Page content: the margins every page shares. Reading = 640px column -->
<main class="mx-auto w-full min-w-0 px-(--layout-margin-sm) lg:px-(--layout-margin-lg) py-section-md">
  <div class="mx-auto max-w-article flex flex-col gap-stack-xl"><!-- page content --></div>
</main>

<!-- Collapsed breadcrumb: Home > ... > Parent > Current -->
<nav aria-label="Breadcrumb"><ol class="flex flex-wrap items-center gap-stack-sm">
  <li><a href="/" class="text-default" aria-label="Home">Home</a></li>
  <li aria-hidden="true">/</li>
  <li><button type="button" class="text-default underline" aria-label="Show more levels">…</button></li>
  <li aria-hidden="true">/</li>
  <li><a href="#" class="text-default underline">Parent</a></li>
  <li aria-hidden="true">/</li>
  <li aria-current="page">Current page</li>
</ol></nav>
```

## Form journey parts: Radio group, Date input, Summary list, File attachment row, Step indicator

```html
<!-- Step indicator: same on every step -->
<div class="flex flex-col gap-stack-xs">
  <p class="type-label text-default">Step 2 of 3</p>
  <div class="h-3 rounded-pill bg-muted border border-interactive" role="progressbar" aria-valuenow="2" aria-valuemin="1" aria-valuemax="3" aria-label="Step 2 of 3"><div class="h-full w-2/3 rounded-pill bg-action-primary"></div></div>
</div>

<!-- Radio group -->
<fieldset class="flex flex-col gap-stack-sm">
  <legend class="type-label text-default">How will the candidate sit the paper?</legend>
  <p id="r-hint" class="type-body-sm text-subtle">Select one option.</p>
  <label class="flex items-center gap-stack-sm type-body text-default"><input type="radio" name="mode" class="size-icon-md accent-action-primary">On paper</label>
  <label class="flex items-center gap-stack-sm type-body text-default"><input type="radio" name="mode" class="size-icon-md accent-action-primary">On screen</label>
</fieldset>

<!-- Date input -->
<fieldset class="flex flex-col gap-stack-xs">
  <legend class="type-label text-default">Date of the exam</legend>
  <p id="d-hint" class="type-body-sm text-subtle">For example, 27 3 2026</p>
  <div class="flex gap-stack-md">
    <label class="flex flex-col gap-stack-xs type-label text-default">Day<input inputmode="numeric" class="w-18 h-control-md px-inset-md rounded-control border border-interactive bg-default type-body text-default"></label>
    <label class="flex flex-col gap-stack-xs type-label text-default">Month<input inputmode="numeric" class="w-18 h-control-md px-inset-md rounded-control border border-interactive bg-default type-body text-default"></label>
    <label class="flex flex-col gap-stack-xs type-label text-default">Year<input inputmode="numeric" class="w-28 h-control-md px-inset-md rounded-control border border-interactive bg-default type-body text-default"></label>
  </div>
</fieldset>

<!-- Summary list -->
<dl class="divide-y divide-soft">
  <div class="flex flex-col md:flex-row gap-stack-xs md:gap-stack-lg py-inset-md">
    <dt class="type-label text-default md:w-45">Arrangement</dt>
    <dd class="type-body text-default flex-1">25% extra time</dd>
    <dd><a href="#" class="type-link text-link underline">Change<span class="sr-only"> arrangement</span></a></dd>
  </div>
</dl>

<!-- File attachment row -->
<li class="flex items-center gap-stack-md bg-default border border-default rounded-surface p-inset-md">
  <div class="flex-1"><p class="type-label text-default">letter.pdf</p><p class="type-caption text-subtle">PDF, 240 KB</p></div>
  <button type="button" class="type-label text-link underline" aria-label="Remove letter.pdf">Remove</button>
</li>
```


## Media, External content, Modal and Search modal

```html
<!-- Image -->
<figure class="flex flex-col gap-stack-sm">
  <img src="annotated-script.jpg" width="1600" height="900" alt="A marked script with margin comments beside each paragraph" class="w-full aspect-video object-cover rounded-surface bg-muted border border-default">
  <figcaption class="type-caption text-subtle">Marking in practice: annotating a script as you go.</figcaption>
</figure>

<!-- Video: poster, captions and a transcript link; never autoplay -->
<figure class="flex flex-col gap-stack-sm">
  <video controls preload="none" poster="lesson-poster.jpg" class="w-full aspect-video rounded-surface bg-muted border border-default">
    <source src="lesson.mp4" type="video/mp4">
    <track kind="captions" src="lesson.en.vtt" srclang="en" label="English" default>
  </video>
  <figcaption class="type-caption text-subtle">Bias and how to reduce it (11 minutes). <a href="#transcript" class="underline text-link">Read the transcript</a></figcaption>
</figure>

<!-- External content: a link card to an activity on another site -->
<section aria-labelledby="ext-h" class="rounded-surface border border-default bg-default overflow-hidden">
  <div class="flex items-center gap-stack-sm bg-subtle p-inset-md type-label-sm text-default"><svg class="size-6 text-icon-default" aria-hidden="true"></svg>Interactive activity · hosted on moodle.example.org</div>
  <div class="flex flex-col gap-stack-sm p-inset-lg">
    <h2 id="ext-h" class="type-heading-5 text-default">Practice marking: three scripts</h2>
    <p class="type-body text-subtle">Mark each script, then compare with the examiner commentary. Your result is saved on the other site.</p>
    <a href="https://moodle.example.org/activity" target="_blank" rel="noopener" class="inline-flex items-center gap-stack-sm self-start min-h-control-md px-inset-md rounded-control border border-interactive type-label text-default">Open activity in a new tab</a>
    <p class="type-caption text-subtle">Opens moodle.example.org in a new tab. You will leave this site and need to sign in there.</p>
  </div>
</section>

<!-- Modal: native dialog. Scrolling is locked with overflow-hidden on html; scrollbar-gutter keeps the page still -->
<dialog id="edit" aria-labelledby="edit-h" class="m-auto max-sm:m-0 max-sm:mt-auto w-full max-w-[560px] max-sm:max-w-none rounded-overlay max-sm:rounded-b-none bg-default text-default shadow-4 p-0 backdrop:bg-overlay">
  <div class="flex items-center gap-stack-md px-inset-lg py-inset-md"><h2 id="edit-h" class="type-heading-4 text-default flex-1">Edit your details</h2>
    <button type="button" class="size-control-md rounded-control" aria-label="Close" data-close></button></div>
  <div class="flex flex-col gap-stack-md px-inset-lg py-inset-md"><!-- body --></div>
  <div class="flex justify-end gap-stack-sm border-t border-subtle px-inset-lg py-inset-md">
    <button type="button" class="min-h-control-md px-inset-md rounded-control border border-interactive type-label text-default" data-close>Cancel</button>
    <button type="submit" class="min-h-control-md px-inset-md rounded-control type-label bg-action-primary text-on-primary">Save changes</button></div>
</dialog>

<!-- Search modal: same dialog, with a search field and grouped results. Use open:flex, never plain flex, on a <dialog>: a display utility overrides the closed dialog's display:none and leaves it visible. -->
<!-- Height rule: results are the point, so give the list the room. Fixed 36rem tall on desktop, never taller than the viewport minus a small top offset, results scroll inside; full-height sheet on mobile; hide the key-hint footer on short viewports (max-height 560px). -->
<dialog aria-label="Search" class="m-auto sm:mt-[clamp(0.5rem,6dvh,4rem)] sm:h-[36rem] sm:max-h-[calc(100dvh-clamp(0.5rem,6dvh,4rem)-0.5rem)] max-sm:h-dvh max-sm:max-h-none max-sm:rounded-none open:flex open:flex-col overflow-hidden w-full max-w-[640px] rounded-overlay bg-default shadow-4 p-0 backdrop:bg-overlay">
  <form role="search" class="flex items-center gap-stack-sm border-b border-subtle px-inset-lg py-inset-md">
    <label class="sr-only" for="q">Search</label><input id="q" type="search" class="flex-1 min-h-control-md px-inset-md rounded-control border border-interactive bg-default type-body text-default">
    <button type="button" data-close class="min-h-control-md px-inset-md rounded-control type-label text-default hover:bg-hover">Close</button></form>
  <div class="flex-1 overflow-y-auto flex flex-col gap-stack-md px-inset-md py-inset-md">
    <section aria-labelledby="g1"><h2 id="g1" class="type-overline text-subtle px-inset-md">Courses</h2>
      <ul><li><a href="#" class="flex items-center gap-stack-md px-inset-md py-inset-sm rounded-control text-default hover:bg-hover">Marking with confidence</a></li></ul></section>
    <p role="status" class="sr-only">2 results</p></div>
  <p class="hidden sm:block [@media(max-height:560px)]:!hidden bg-subtle border-t border-subtle px-inset-lg py-inset-sm type-caption text-subtle">Enter to open · Arrow keys to move · Esc to close</p>
</dialog>
```

## Popups inside scrolling containers

A Select list, Menu, tooltip or date picker is positioned inside its trigger's parent. If any ancestor has `overflow: auto`, `scroll` or `hidden` (a scrolling table wrapper, a card with rounded clipping, a drawer), the popup is cut off at that edge. Rules:
- Never put a popup trigger inside an `overflow` container that is shorter than the popup. Put filters, sort and actions in a toolbar outside the scrolling table wrapper.
- If it cannot be avoided, render the popup in the top layer with the native Popover API (`popover` attribute and `popovertarget`) or `<dialog>`, which is not clipped by ancestors, and position it from the trigger's bounding box.
- Test by opening every popup at its lowest and rightmost position in the page, at 375px and at 1280px.

## Notices and announcements

A message about the service itself (planned maintenance, an outage, a policy change that needs action, a deadline) is a **notice**, not a news item. Show it as an Info Alert (Warning if it needs action before a date) above the list, with the date in the message. It is never a row in the announcements list. News (new course, updated content) stays in the list: date, linked title, one line.

```html
<section aria-labelledby="news-h" class="flex flex-col gap-stack-sm">
  <h2 id="news-h" class="type-heading-3 text-default">Recent announcements</h2>
  <div role="status" class="flex gap-stack-md p-inset-md rounded-surface border border-feedback-info bg-feedback-info"><svg class="size-icon-md text-icon-info" aria-hidden="true"></svg>
    <div class="flex flex-col gap-stack-xs flex-1 min-w-0"><p class="type-label text-feedback-info">Planned maintenance this weekend</p>
      <p class="type-body-sm text-default">The platform will be read-only on Saturday from 06:00 to 08:00. <span class="text-subtle">Posted <time datetime="2026-11-09">9 November 2026</time>.</span></p></div></div>
  <ul class="flex flex-col"><!-- news rows: time, linked title, one line --></ul>
</section>
```

## Patterns the cold tests had to invent

These are compositions of existing components. Do not add new tokens or classes for them.

```html
<!-- Button-styled link: a link that navigates but looks like a button. Use the button classes on an <a>, keep the underline off, give it real href. -->
<a href="/start" class="inline-flex items-center justify-center min-h-control-md px-inset-lg rounded-control type-label bg-action-primary text-on-primary hover:bg-action-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Start course</a>

<!-- Toggle button: aria-pressed, never colour alone. The pressed state also changes the label weight or shows a check icon. -->
<button type="button" aria-pressed="false" class="inline-flex items-center gap-stack-sm min-h-control-md px-inset-md rounded-control border border-interactive type-label text-default aria-pressed:bg-action-faint aria-pressed:border-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Saved</button>

<!-- Toast: a polite live region, bottom of the viewport. It never holds the only copy of important information and has a Dismiss button. -->
<div role="status" aria-live="polite" class="fixed inset-x-inset-md bottom-inset-md mx-auto max-w-article">
  <div class="flex items-center gap-stack-md p-inset-md rounded-surface border border-feedback-success bg-feedback-success text-default shadow-3">
    <svg class="size-icon-md shrink-0 text-icon-success" aria-hidden="true"></svg>
    <p class="type-body grow">Course saved to your list</p>
    <button type="button" class="type-label underline text-link min-h-target-comfortable px-inset-sm">Dismiss</button>
  </div>
</div>

<!-- Responsive data table, no popups in the rows: horizontal scroll inside a focusable region on narrow screens; the caption names it. If rows hold a Menu or Select, do not scroll sideways (the popup would be clipped): below 640px swap the table for Record cards (one card per row, a label/value list, the row actions at the foot) and keep the real table for wider screens. The scroll region needs `relative`: without it the table's `sr-only` text escapes the region and the whole page scrolls sideways. A table that is shown from 640px must fit at 640px (200% zoom on a 1280px screen): give fixed widths only to the actions column (at most `w-40`), never numeric widths on every column. Page flex parents need `min-w-0`, or a wide table pushes the page wider than the screen. -->
<div role="region" aria-labelledby="t1" tabindex="0" class="relative overflow-x-auto rounded-surface border border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
  <table class="w-full min-w-[40rem]"><caption id="t1" class="sr-only">Cohort progress</caption><!-- thead, tbody as the Table component --></table>
</div>

<!-- Filter panel: a form in a region. On mobile it sits in a Modal Sheet opened by a Filters button showing the active count. -->
<form aria-label="Filters" class="flex flex-col gap-stack-lg p-inset-lg rounded-surface border border-default bg-subtle">
  <!-- Checkbox group, Select and Radio group components -->
  <div class="flex gap-stack-md"><button type="submit" class="min-h-control-md px-inset-lg rounded-control type-label bg-action-primary text-on-primary">Apply</button><button type="reset" class="min-h-control-md px-inset-lg rounded-control type-label text-link underline">Clear all</button></div>
</form>

<!-- Mobile navigation drawer: the Menu button controls a Modal Sheet. Focus is trapped while open and Escape closes it. -->
<button type="button" aria-expanded="false" aria-controls="nav-drawer" class="inline-flex items-center gap-stack-sm min-h-control-md px-inset-sm rounded-control type-label text-default">Menu</button>

<!-- Multi-step form shell: Step indicator, then one Form panel per step, then a Summary list on the last step. Back is a link; Continue is the primary button. Autosave states are announced with role=status. -->

<!-- Theme control: a Segmented control with Light, Dark and System. It sets data-theme on html (remove the attribute for System) and is saved by the app. -->

<!-- Character count: a hint under the field, role=status, announced only at 80% and 100% of the limit. -->
```

Print styles: the system ships none. For a printable page (a certificate, a summary), add a `print:` variant set on the page itself: `print:bg-white print:text-black`, hide navigation with `print:hidden`, and keep the contrast of body text.

Icons above 32px, images and video: set `aspect-ratio` on the container and keep `object-fit: cover` on the image so the layout does not jump while loading.

```html
<!-- Resource preview in a Modal (LG): the image is the first page, generated on the server -->
<!-- The first-page image is the real page, shown as it is: white paper stays white in Dark, so never invert, tint or recolour a document preview. The black "page" in the Figma example and the token-drawn placeholder in the prototype are stand-ins only; ship the real image (with alt text) in its place, inside the bg-subtle frame with a border so its edge reads in both modes. -->
<dialog aria-labelledby="rp-title" class="m-auto max-sm:m-0 max-sm:mt-auto w-full max-w-[720px] max-sm:max-w-none rounded-overlay max-sm:rounded-b-none bg-default shadow-4 p-0 backdrop:bg-overlay">
  <div class="flex items-center justify-between gap-stack-md px-inset-lg py-inset-md"><h2 id="rp-title" class="type-heading-4 text-default">Marking with confidence</h2><button type="button" aria-label="Close" data-close class="size-control-md grid place-items-center rounded-control hover:bg-hover"><svg class="size-5 text-icon-default" aria-hidden="true"></svg></button></div>
  <figure class="flex flex-col gap-stack-md px-inset-lg py-inset-md">
    <div class="grid place-items-center rounded-surface border border-default bg-subtle p-inset-lg">
      <img src="/previews/marking-p1.png" width="212" height="300" alt="First page of Marking with confidence" class="max-h-80 w-auto bg-default border border-subtle shadow-1">
    </div>
    <figcaption class="flex items-center gap-stack-sm type-body-sm text-subtle"><span class="rounded-pill border border-default bg-subtle px-inset-sm type-label-sm text-default">PDF</span>Page 1 of 12 · 2.4 MB</figcaption>
  </figure>
  <div class="flex justify-end gap-stack-sm border-t border-subtle px-inset-lg py-inset-md"><a href="/files/marking.pdf" download class="min-h-control-md px-inset-lg inline-flex items-center rounded-control border border-interactive type-label text-default">Download</a><a href="/resource/marking" class="min-h-control-md px-inset-lg inline-flex items-center rounded-control bg-action-primary text-on-primary type-label">Open resource</a></div>
</dialog>
```


## Menu and Select popup (custom listbox)

Working, tested reference with the keyboard behaviour: `docs/examples/menu-select.html`. Copy its markup and script. The popup classes use `z-popover`.

```html
<!-- Select: a combobox button plus a listbox. The native <select> dropdown is not used. -->
<label id="sort-label" class="type-label text-default">Sort courses by</label>
<div class="relative" data-select>
  <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="sort-list" aria-labelledby="sort-label sort-value"
    class="flex w-full items-center justify-between gap-stack-sm min-h-control-md px-inset-md rounded-control border border-interactive bg-default type-body text-default hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-expanded:border-selected">
    <span id="sort-value" data-value>Title A to Z</span><svg class="size-icon-md shrink-0 text-icon-default" aria-hidden="true"></svg></button>
  <ul id="sort-list" role="listbox" hidden class="absolute z-popover mt-stack-xs w-full max-h-80 overflow-y-auto rounded-overlay border border-default bg-default shadow-2 py-inset-xs">
    <li role="option" aria-selected="true" class="group flex items-center justify-between h-control-md px-inset-md type-body text-default aria-selected:bg-selected data-active:bg-hover data-active:outline-2 data-active:-outline-offset-2 data-active:outline-focus">Title A to Z<svg class="size-4 text-icon-brand invisible group-aria-selected:visible" aria-hidden="true"></svg></li>
    <li role="option" aria-selected="false" aria-disabled="true" class="flex items-center h-control-md px-inset-md type-body text-disabled">Unavailable option</li>
  </ul>
</div>

<!-- Menu: a button that opens a list of actions -->
<div class="relative w-fit" data-menu>
  <button type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="actions-menu" class="inline-flex items-center gap-stack-sm min-h-control-md px-inset-lg rounded-control border border-interactive bg-default type-label text-default hover:bg-hover">Actions</button>
  <ul id="actions-menu" role="menu" aria-label="Course actions" hidden class="absolute z-popover mt-stack-xs w-60 rounded-overlay border border-default bg-default shadow-2 py-inset-xs">
    <li role="menuitem" tabindex="-1" class="flex items-center gap-stack-sm h-control-md px-inset-md type-body text-default hover:bg-hover focus:bg-hover focus:outline-2 focus:-outline-offset-2 focus:outline-focus">Edit details</li>
    <li role="separator" class="my-stack-xs border-t border-soft"></li>
    <li role="menuitem" tabindex="-1" class="flex items-center gap-stack-sm h-control-md px-inset-md type-body text-error hover:bg-hover focus:bg-hover focus:outline-2 focus:-outline-offset-2 focus:outline-focus">Delete course</li>
  </ul>
</div>
```

Limit the list height with `max-h-80` and let it scroll; do not let a popup run off the viewport. Close on outside click and Escape, and return focus to the trigger.

Placement and behaviour notes:
- A Menu in the last column opens towards the page: use `end-0` (not `left-0`) so it cannot run off the right edge. Open Menus and Selects at their lowest and rightmost position when testing.
- Only one popup is open at a time: opening one closes the others.
- Escape: in `<input type="search">` Chromium clears the text on the first Escape and does not close the modal. Handle Escape on the dialog yourself (close, then return focus to the trigger).
- `max-h-80` fits seven options and scrolls beyond that; a half-visible last row is the scroll cue. For a short list (seven or fewer) it does not scroll.
- One trigger attribute per job: do not use the same `data-open` hook for both a popup trigger and its menu items, or the handler binds twice and focus is lost.

## Toolbar, row actions and destructive Dialog

```html
<!-- Toolbar with labelled controls: label to the left from sm, stacked above on mobile -->
<div class="flex flex-col sm:flex-row sm:items-center gap-stack-md rounded-surface border border-default bg-subtle p-inset-md">
  <div class="flex flex-col sm:flex-row sm:items-center gap-stack-xs sm:gap-stack-sm">
    <span id="subject-l" class="type-label text-default">Subject</span><!-- Select: see above, aria-labelledby="subject-l subject-v" --></div>
  <div class="flex flex-col sm:flex-row sm:items-center gap-stack-xs sm:gap-stack-sm">
    <span id="sort-l" class="type-label text-default">Sort by</span><!-- Select --></div>
  <p class="type-body-sm text-subtle sm:ms-auto" role="status">10 resources</p>
</div>

<!-- Row actions cell: a Preview/secondary button and an icon-only Menu trigger. Name each trigger with its row. -->
<td class="px-inset-md py-inset-sm text-end"><div class="relative inline-flex items-center gap-stack-sm">
  <button type="button" class="inline-flex items-center gap-stack-xs min-h-control-sm px-inset-sm rounded-control border border-interactive type-label-sm text-default hover:bg-hover" aria-label="Preview Fractions and ratios: teacher guide">Preview</button>
  <button type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Actions for Fractions and ratios: teacher guide" class="grid place-items-center size-control-sm rounded-control hover:bg-hover"></button>
  <!-- Menu popup: role=menu, class="absolute end-0 top-full z-popover ..." -->
</div></td>

<!-- Dialog (Destructive): a yes/no decision. The destructive button is last and named for the action; focus starts on Cancel. -->
<dialog aria-labelledby="del-h" aria-describedby="del-d" class="m-auto max-sm:m-0 max-sm:mt-auto w-full max-w-[440px] max-sm:max-w-none rounded-overlay max-sm:rounded-b-none bg-default shadow-4 p-0 backdrop:bg-overlay">
  <div class="flex flex-col gap-stack-sm px-inset-lg py-inset-lg"><h2 id="del-h" class="type-heading-4 text-default">Delete this resource?</h2>
    <p id="del-d" class="type-body text-default">You cannot undo this. The resource is removed for everyone who can see it.</p></div>
  <div class="flex justify-end gap-stack-sm border-t border-subtle px-inset-lg py-inset-md">
    <button type="button" autofocus data-close class="min-h-control-md px-inset-md rounded-control border border-interactive type-label text-default">Cancel</button>
    <button type="button" class="min-h-control-md px-inset-md rounded-control type-label bg-action-destructive text-on-action">Delete resource</button></div>
</dialog>
```
