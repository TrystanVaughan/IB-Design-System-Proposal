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
