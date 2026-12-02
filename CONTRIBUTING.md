# Contributing

How to add to the system without breaking it. Everything is built from two hand-edited sources, `scripts/build.py` (colour) and `scripts/build_foundations.py` (everything else). Figma follows them; it is never the source of truth for a value.

A request starts as a Request card in Figma. `docs/GOVERNANCE.md` explains the steps. Use this page when you build a request that the maintainers accepted, or when you make a fix yourself.

## Before you start

1. **Look first.** Search the Figma components page, `REFERENCE.md` and `dist/system.json`. If something close exists, extend it (a variant, a property) rather than add a sibling.
2. **Name the need, not the look.** Write one sentence: who needs this, on which screen, and what the existing system cannot do. If you cannot, it is probably a variant.
3. **Pick the smallest unit that works.**

| You need | Add a | Section |
|---|---|---|
| A different value for an existing job | change to a token | Token |
| A new job (a surface, a status) | token | Token |
| New text treatment | text style | Text style |
| A glyph | icon | Icon |
| A new state, size or option of something that exists | variant or property | Variant |
| A new piece of UI | component | Component |
| An arrangement of components that recurs | pattern | Pattern |

## Token (colour, type, space, radius, elevation, motion)

- [ ] Edited `build.py` or `build_foundations.py`, never a generated file.
- [ ] Added a **semantic** token that points at a primitive. New primitives only when no existing one fits, and then with a note saying why.
- [ ] Named by job, not appearance: `feedback/warning/bg`, not `yellow-light`.
- [ ] Colour: Light and Dark values set, and every text or UI pairing added to `PAIRS` so it is contrast-checked (4.5:1 text, 3:1 UI). The build exits 1 on a failure.
- [ ] Space, size and line heights are multiples of 4px. Strokes and `radius/xs` are the only exceptions.
- [ ] Ran both scripts. 0 failures.
- [ ] In Figma: variable created in the right collection, **scopes set** (never All scopes), **WEB code syntax** `var(--...)`, aliased to a primitive, Light and Dark both filled.
- [ ] Added to the token list page and the changelog.

## Text style

- [ ] A role in `ROLES` (size, leading on the 4px grid, weight, tracking). Reading text keeps line height at least 1.4 (1.5 for body, caption, link).
- [ ] Figma text style bound to `type/<role>/*` variables, including `fontStyle`.
- [ ] Inline emphasis is not a role: use the `Emphasis/*` styles.
- [ ] Added to the "Which style?" table.

## Icon

- [ ] From the Lucide set, 24px, 2px stroke, named `Icon/<lucide-name>`.
- [ ] Stroke bound to an icon colour variable, not a hex.
- [ ] Placed in a component through an **instance swap**, never one variant per icon.
- [ ] Added to the icons page and, if used in code, imported individually (never the whole set).

## Variant or property

- [ ] Reuses an existing property name where one exists (`Variant`, `Size`, `State`).
- [ ] Variant names are `Property=Value, Property=Value`.
- [ ] Every combination exists. Cap a matrix at 30; beyond that, split it.
- [ ] Doc text on the component page lists the new property.

## Component

Design
- [ ] Built from tokens only: every fill, stroke, space, radius and text style is bound. No hex, no loose pixel values.
- [ ] Works in **Light and Dark** (check with the mode switched, not by eye in Light).
- [ ] Interactive components have **Default, Hover, Pressed, Focus, Disabled**. Fields also have **Error**.
- [ ] Focus is the 2px ring in `border/focus`, offset 2px, and it stretches with the component.
- [ ] Hover and Pressed differ by more than colour.
- [ ] Target at least 24px (`size/target/min`); 44px where touch is primary.
- [ ] Anything raised has an **edge stroke bound to `shadow/edge`** plus its elevation style, or it disappears in Dark.
- [ ] Links keep an underline. Colour is never the only cue.
- [ ] Text is a component property (Label, Message), not detached text.
- [ ] Entry added to `scripts/components_manifest.py` (properties, tokens, text styles, Tailwind, Kendo, accessibility). The build fails if it names a token or text style that does not exist.
- [ ] Component description written (what it is for, when not to use it).
- [ ] Doc frame on the Components page: title, purpose, properties, tokens, Kendo and Tailwind equivalents.

Code
- [ ] Tailwind composition uses semantic classes only (`bg-action-primary`, `px-inset-md`).
- [ ] Kendo equivalent identified. If one exists, rendered it with the bridge (Light and Dark) and recorded any gap: sizing, z-index, derived states, unmapped variables.
- [ ] Z-index comes from the `--z-*` scale; Kendo layers go through `kendo-bridge-layers.css`.

Language and access
- [ ] Tested with long text (a German or Welsh label) and an RTL script. Nothing is fixed width that should hug.
- [ ] Not conveyed by colour alone; accessible name and focus order described in the doc text.

## Pattern

- [ ] Built only from existing components and tokens. If it needs a new component, that goes first.
- [ ] Shown in Light and Dark at 800px, with its states (empty, loading, error where relevant).
- [ ] Says when to use it and when not to.

## One left edge

Everything on a screen that spans the page (utility bar, header, breadcrumb, body, hero, footer, Mega menu) is inset by the layout margin token (`layout/margin/lg`, `md`, `sm` by breakpoint), never by a section or inset token. Ghost buttons at the edge (the Name button, Menu button, Account) are padded so their icon or mark sits on the margin, not the button box.

## One border between any two surfaces

Never stack two borders. Where two surfaces meet, exactly one of them draws the line.

- A container that has an outline (a Table, a panel, a Card) owns its outer edge. Its children draw no border on that edge: the last row of a Table has no bottom border, the first child has no top border.
- Neighbouring items share one divider: a cell owns its bottom border (and a left border where a column group starts), never also the top border of the cell below or the right border of the cell beside it. A Table note has a bottom border only.
- App header has a bottom border only and Sidebar a right border only; the screen frame draws the outline. This is how the Page shell and every Example are built.
- Adjacent Table group headers keep their left border only, so two groups never make a 2px line.
- Check by looking at the screen at 100%: any line that reads thicker than the others is a double border.

## Definition of done (every contribution)

1. Both build scripts run with 0 failures.
2. Figma matches: variables, styles, components, documentation text.
3. `python3 scripts/build_reference.py` regenerates `REFERENCE.md` and `dist/system.json` so AI agents read the current system.
4. `python3 scripts/build_kendo.py` regenerates `docs/KENDO.md` from the component manifest.
4. README changelog line added. Counts in the docs (tokens, roles, components) still true.
5. Checked in Light and Dark, and where it touches Kendo, in the Kendo test page (`docs/spike`).
6. Reviewed by one other person against this list.

## Pull request template

```
What and why (one sentence):
Type: token / text style / icon / variant / component / pattern
Replaces or extends:
Light and Dark checked: yes / no
Contrast pairs added: n
Kendo checked: yes / not applicable
Docs and changelog updated: yes
```

## Known gaps in this process

- The component manifest is a hand-kept snapshot of the Figma components page. The build checks its tokens and text styles exist, but not that Figma still matches it, so update both together.
- Figma and code are synced by script and by hand, not by a plugin. Re-check bindings after bulk edits.
- The Kendo foundations bridge covers fonts, spacing base and radii; other non-colour variables use Kendo defaults.

## Known gaps (cold-agent test, after the gap-filling release)
Closed (content release): Accordion, Nav card, Course card, Resource card, Section heading, Criteria table, Breadcrumb, Search field, Skeleton. Still open from the new reference page: Mega menu (5 categories x 5 breakpoints) and its Top resources and category lists, a collapsed Criteria table preset, Table of contents and Callout for long-form articles, and Footer.
Closed (earlier): Tabs row, Select Open state, App header menu button and user-name toggle, table composition and touch-size notes.
Closed: page shell and grid, toolbar, sidebar, stat, progress, Select option list, table header (sort and alignment) and empty state, Alert action, Link trailing icon.

Still not in the system, so specs must say "not available" rather than invent them: collapsed (icon-only) sidebar, a toolbar search field, an Alert with more than one action, a mobile drawer variant of the sidebar. The Examples page (Figma page 10) is Figma-only, but is now assembled from component instances. Standard button size is MD; SM is for dense UI.


Closed (header and navigation release): Utility bar, App header Programme variant, Nav item Pill style with count. Decided against, from the reference site: compact density for cards and tags, an outlined link tag, a success tag and a grey page surface. Our system's values take precedence.

Closed (forms and criteria release): input Size and Show optional, Text input icons, Criterion sections. Closed (pagination and account menu release): Pagination, Account menu. Closed (footer release): Footer. Closed (table of contents release): Table of contents. Still open: Callout, Mega menu and Top resources.

Closed (clarifications release): Clarifications Note and collapsible.

Closed (small-screen tables release): Record card and the Tables on small screens pattern.

Closed (focus release): Link, Nav item and Option now have a Focus state. Rule: compact controls draw the 2px focus ring 4px outside; rows that fill their container (Nav item Bar, Option, Toc item) draw it 2px inside so it is never clipped.

Closed (callout release): Callout. Closed (mega menu release): Mega menu, Top resources (as Resource list). Navigating a large site pattern added. Mega menu revised to use link headings, stacks without sub-items and a closer visual match. Mega menu made editable (exposed instances, region toggles, Category list). Menu link levels moved onto the link; Link stack and Link group (Menu) merged into Link list. Item 3 (reference components) is complete.

Closed (programme menus release): name opens the Mega menu; tabs are plain links; Programme switcher inside the menu. Name button states (Hover, Focus, Open) closed in the follow-up release, as Name state.

## Space-between frames carry no gap token

A frame set to Auto spacing (space-between) must not have its gap bound to a variable. Figma shows Auto until the frame is edited, then applies the token and packs the children to the left, so the layout appears to shrink and shift. Leave the gap unbound on any space-between frame (the Article Columns and the Section heading header row are examples); use a token only where the gap is a fixed value.

## Maintainers and releases

The **Design system team** owns the system (`.github/CODEOWNERS`). A change to tokens, generators, the component manifest or the audit needs their review. Generated files are never edited by hand: change the generator in `scripts/`, rebuild, commit both.

To release:
1. Decide the version (major for a removed or renamed token, component or input; minor for additions; patch for fixes).
2. Update `VERSION`, the README title and a new top `## X.Y.Z` entry in `CHANGELOG.md`. Add an `UPGRADING.md` entry if anyone has to change anything.
3. Run `python3 scripts/check_docs.py` and the full build and tests (`AGENTS.md`).
4. Merge to main, then tag: `git tag vX.Y.Z && git push origin vX.Y.Z`. The `release` workflow checks the tag against `VERSION`, rebuilds and publishes the GitHub release with the zip and the changelog entry.
5. Update `KNOWN-LIMITS.md` for anything closed or newly found.

