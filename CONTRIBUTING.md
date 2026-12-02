# Contributing

This page tells you how to add to the system without breaking it. Two files are the source of every value: `scripts/build.py` (colour) and `scripts/build_foundations.py` (all other values). Figma follows these files. Figma is never the source of a value.

A request starts as a Request card in Figma. `docs/GOVERNANCE.md` explains the steps. Use this page when you build a request that the maintainers accepted. Use it also when you make a fix yourself.

## Before you start

1. **Look first.** Search page 08 of the Figma file, `REFERENCE.md` and `dist/system.json`. If a close match exists, extend it with a variant or a property. Do not add a second component that does nearly the same job.
2. **Write the need, not the look.** Write one sentence. Say who needs it, on which screen, and what the system cannot do now. If you cannot write this sentence, you probably need a variant.
3. **Choose the smallest unit that does the job.**

| You need | Add a | Section |
|---|---|---|
| A different value for an existing job | change to a token | Token |
| A new job (a surface, a status) | token | Token |
| A new text treatment | text style | Text style |
| A glyph | icon | Icon |
| A new state, size or option of a component that exists | variant or property | Variant or property |
| A new piece of UI | component | Component |
| An arrangement of components that occurs many times | pattern | Pattern |

## Token (colour, type, space, radius, elevation, motion)

- [ ] You changed `build.py` or `build_foundations.py`. You did not change a generated file.
- [ ] You added a **semantic** token that points to a primitive. Add a new primitive only if no primitive fits. Write the reason.
- [ ] You named the token for its job, not its appearance. Write `feedback/warning/bg`, not `yellow-light`.
- [ ] Colour: you set the Light and Dark values. You added each text pairing and each UI pairing to `PAIRS`, so the build checks the contrast (4.5:1 for text, 3:1 for UI). The build exits with 1 if a pairing fails.
- [ ] Space, size and line height are multiples of 4px. Strokes and `radius/xs` are the only exceptions.
- [ ] You ran both scripts. They report 0 failures.
- [ ] In Figma, you made the variable in the correct collection. You set the **scopes** (never All scopes). You set the **WEB code syntax** to `var(--...)`. You aliased it to a primitive. You filled the Light and Dark modes.
- [ ] You added the token to the token list page and to the changelog.

## Text style

- [ ] The role is in `ROLES` with size, leading on the 4px grid, weight and tracking. For reading text, the line height is 1.4 or more (1.5 for body, caption and link).
- [ ] The Figma text style uses the `type/<role>/*` variables, including `fontStyle`.
- [ ] Inline emphasis is not a role. Use the `Emphasis/*` styles.
- [ ] You added the style to the "Which style?" table.

## Icon

- [ ] The icon is from the Lucide set. It is 24px with a 2px stroke. Its name is `Icon/<lucide-name>`.
- [ ] The stroke uses an icon colour variable. It does not use a hex value.
- [ ] A component uses the icon through an **instance swap**. Do not make one variant for each icon.
- [ ] You added the icon to the icons page. If code uses it, import only that icon. Do not import the whole set.

## Variant or property

- [ ] You used an existing property name if one exists (`Variant`, `Size`, `State`).
- [ ] Each variant name has the form `Property=Value, Property=Value`.
- [ ] Every combination exists. A matrix has 30 combinations or fewer. If it has more, split it.
- [ ] The documentation text on the component page lists the new property.

## Component

Design
- [ ] Only tokens make the component. You bound each fill, stroke, space, radius and text style. No hex values. No loose pixel values.
- [ ] The component works in **Light and Dark**. Switch the mode to check. Do not check by eye in Light only.
- [ ] An interactive component has **Default, Hover, Pressed, Focus and Disabled**. A field has **Error** also.
- [ ] Focus is a 2px ring in `border/focus`, 2px away from the component. The ring grows with the component.
- [ ] Hover and Pressed differ in more than colour.
- [ ] The target is 24px or more (`size/target/min`). It is 44px or more where touch is the main input.
- [ ] A raised component has an **edge stroke bound to `shadow/edge`** and its elevation style. Without them, the component disappears in Dark.
- [ ] A link keeps its underline. Colour is never the only sign.
- [ ] Text is a component property (Label, Message). It is not detached text.
- [ ] You added an entry to `scripts/components_manifest.py` with properties, tokens, text styles, Tailwind, Kendo and accessibility. The build fails if the entry names a token or a text style that does not exist.
- [ ] You added the component name to `EXPERIMENTAL` in the manifest. A new component starts as Experimental. The `promotion` check fails a new component that is Stable.
- [ ] You wrote the component description: what it is for and when not to use it.
- [ ] You made a documentation frame on the Components page with the title, purpose, properties, tokens, and Kendo and Tailwind equivalents.

Code
- [ ] The Tailwind composition uses semantic classes only (`bg-action-primary`, `px-inset-md`).
- [ ] You found the Kendo equivalent. If one exists, you rendered it with the bridge in Light and Dark. You recorded each gap: sizing, z-index, derived states and unmapped variables.
- [ ] Z-index comes from the `--z-*` scale. Kendo layers go through `kendo-bridge-layers.css`.

Language and access
- [ ] You tested the component with long text (a German or Welsh label) and with a right-to-left script. No width is fixed if it must hug its content.
- [ ] Colour is not the only sign. The documentation text gives the accessible name and the focus order.

## Pattern

- [ ] The pattern uses only existing components and tokens. If it needs a new component, make that component first.
- [ ] You showed the pattern in Light and Dark at 800px, with its states (empty, loading and error where they apply).
- [ ] The documentation says when to use the pattern and when not to.

## One left edge

Everything on a screen that spans the page uses the layout margin token as its inset. This includes the utility bar, header, breadcrumb, body, hero, footer and Mega menu. The token is `layout/margin/lg`, `md` or `sm`, chosen by breakpoint. Do not use a section token or an inset token. A ghost button at the edge (the Name button, the Menu button, Account) has padding. The padding puts its icon or mark on the margin. The button box does not sit on the margin.

## One border between any two surfaces

Never put two borders together. Where two surfaces meet, only one of them draws the line.

- A container that has an outline (a Table, a panel, a Card) owns its outer edge. Its children draw no border on that edge. The last row of a Table has no bottom border. The first child has no top border.
- Neighbouring items share one divider. A cell owns its bottom border. Where a column group starts, it also owns a left border. A cell never owns the top border of the cell below it or the right border of the cell beside it. A Table note has a bottom border only.
- App header has a bottom border only. Sidebar has a right border only. The screen frame draws the outline. The Page shell and each Example use this rule.
- Adjacent Table group headers keep their left border only. Two groups then never make a 2px line.
- To check, look at the screen at 100%. A line that looks thicker than the other lines is a double border.

## Definition of done (every contribution)

1. Both build scripts run with 0 failures.
2. Figma matches the code: variables, styles, components and documentation text.
3. Run `ruff check` if you changed Python. It must report no errors.
4. Run `python3 scripts/build_reference.py`. It makes `REFERENCE.md` and `dist/system.json` again, so AI agents read the current system.
5. Run `python3 scripts/build_kendo.py`. It makes `docs/KENDO.md` again from the component manifest.
6. You added a line to the changelog. The counts in the documents (tokens, roles, components) are still correct.
7. You checked the change in Light and Dark. If the change touches Kendo, you also checked it in the Kendo test page (`docs/spike`).
8. One other person reviewed the change against this list.

## Pull request template

Use `.github/pull_request_template.md`. To change the status of a component, use `.github/PULL_REQUEST_TEMPLATE/promote-to-stable.md`.

## Known gaps in this process

- The component manifest is a hand-kept copy of the Components page in Figma. The build checks that its tokens and text styles exist. It does not check that Figma still matches the manifest. Update both together.
- A script and a person sync Figma and code. A plugin does not. Check the bindings again after a bulk edit.
- The Kendo foundations bridge covers fonts, the spacing base and radii. Other non-colour variables use the Kendo defaults.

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

Do not bind the gap of a space-between frame (Auto spacing) to a variable. Figma shows Auto until a person edits the frame. Then Figma applies the token and packs the children to the left. The layout then looks smaller and moves left. Leave the gap unbound on each space-between frame. The Article Columns and the header row of the Section heading are examples. Use a token only where the gap has a fixed value.

## Maintainers and releases

The **Design system team** owns the system (`.github/CODEOWNERS`). The team must review a change to tokens, generators, the component manifest or the audit. Never edit a generated file by hand. Change the generator in `scripts/`, build again, and commit both files.

To make a release:
1. Choose the version. Use a major version for a removed or renamed token, component or input. Use a minor version for an addition. Use a patch version for a fix.
2. Update `VERSION` and the README title. Add a new `## X.Y.Z` entry at the top of `CHANGELOG.md`. If anyone must change something, add an `UPGRADING.md` entry.
3. Run `python3 scripts/check_docs.py` and the full build and tests (see `AGENTS.md`).
4. Merge to main. Then make the tag: `git tag vX.Y.Z && git push origin vX.Y.Z`. The `release` workflow checks the tag against `VERSION`, builds again, and publishes the GitHub release with the zip file and the changelog entry.
5. Update `KNOWN-LIMITS.md` for each gap that you closed or found.
