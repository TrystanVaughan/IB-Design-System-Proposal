# Storybook to Figma fidelity

Last audit: 236 stories, Light and Dark, zero differences (position, size, fill, stroke, radius, shadow, text, type style, colour token, icon glyph). Tooling is in `tools/figma-audit`.

## Where Figma contradicts itself

The Storybook output follows the sensible reading, and the audit allowlists these. Fix them in Figma and they stop being exceptions.

- Number stepper, Disabled: the Increase icon uses `icon/default`, while Decrease uses the disabled colour.
- Category list, seven items: the Resources icon uses `icon/brand`; the other rows use `icon/default`.
- Criteria table and Criterion sections, collapsed: Figma draws the same chevron as expanded; Storybook shows a down chevron.
- Modal, Sheet: Figma places the stacked buttons over the body text (Confirm at y121 inside the body). Storybook reproduces the geometry; fix the footer in Figma.
- Search modal, No results: the action button label is the placeholder "Button".
- Select, Error: Figma shows both the help text and the error text.
- Link list and Resource group card, expanded: the list starts at "Link 2".
- App header, Show utility bar: toggling it changes nothing in Figma.

## Deliberate deviations

- Accordion uses native `<details>` instead of Kendo ExpansionPanel, to match the Figma geometry.
- Select keeps Kendo's own dropdown chevron.
- Page content is an empty container, as in Figma.

## Known axe flags

Four disabled-state stories fail colour contrast: Select, Switch, Text input and Textarea. Figma colours their label and help text `text/disabled`. WCAG exempts inactive controls but does not clearly cover help text. Decision: stay 1:1 with Figma and revisit if the token changes.

## Findings from the App header / Error summary pass

- **Figma default drift.** Figma's real variant default can differ from `system.json`. Error summary's default is now `3` links (it was wrong in the manifest, so "One" looked identical to "Three"). Every VARIANT/BOOLEAN prop is now spelled out in the audit manifest.
- **App header coverage gap closed.** Assessment and Programme variants, their toggles and the open-menu state are now audited. Nav items and section tabs are optional in code.
- **Educator toggles.** Figma ignores `Show section tabs` on Educator. Code honours it (`navItems=[]` or the toggle hides the nav). That is a superset of Figma, so Figma should gain the toggle.
- **Mega menu is fluid.** It responds to its container width (container queries), so it is not a fixed-width frame.
- **Known gaps.** No story for Mega menu "Narrow open". 242 stories cover 608 Figma variants (mostly interaction states). 41 of 298 Figma props are not exposed as inputs, mostly BOOLEAN and INSTANCE_SWAP.

## Component inputs (what an agent can set)

- **Every Figma BOOLEAN and VARIANT prop is an input**, plus TEXT props that are real text. Exceptions that are deliberate: *Page link titles* and *Fields/Content/Body* (Figma authoring notes and slots), *State* on Tab, Nav item, Badge link and Search field (hover/focus/pressed are not runtime state), App header *Menu button* (same as *Name opens menu*).
- **INSTANCE_SWAP props are icon-name inputs** (a `ds-icon` name, for example `icon`, `trailingGlyph`, `leadingIcon`, `menuIcon`, `iconName`). Shown by the matching Show/Has toggle.
- **Slots are content projection**: Form panel `[dsFields]`, Resource group card `[dsList]`, Page content and Modal (default slot). The Figma sample content is the fallback.
- **Content inputs**: Select/Radio group/Checkbox group `options`, Footer `linkGroups`, Summary list `summaryRows`, Link list `links`, Breadcrumb `ancestors`, Menu `items`, Account menu `userName`/`userDetail`, App header `navItems`/`sectionTabs`/`utilityLinks`/`userLabel`.
- **Audited.** Defaults and the toggled-on states (Button, Text input and Badge icons, Page header status tag and secondary action, Pagination page size, Accordion action, Tab menu icon, Sidebar spacer, Resource card tags) are all audited against Figma-extracted stories: 257 stories, 0 differences.
- Content inputs now cover Mega menu (categories, top resources, programmes), Page shell (product and user name), Search modal (placeholder, empty-state text), Toolbar (labels), Sidebar (eyebrow, item and help labels) and Footer (copyright, legal links). Defaults equal the Figma sample content.

## Kendo dialogs in the starter

`angular-starter/tests/dialogs.py` measures the real Kendo Dialog against the Figma truth: Dialog (480, 24 padding inside a 1px edge, class `ds-dlg-confirm`), Modal (560, footer rule) and Search (640, using the audited `ds-sm__*` anatomy inside a Kendo shell). Run it with the starter served on port 8770.
