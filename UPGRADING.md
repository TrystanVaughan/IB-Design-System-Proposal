# Upgrading

Each release has a tag `vX.Y.Z` on GitHub. Each release has a zip file of tokens, built CSS, documents and the Angular layer. Read `CHANGELOG.md` to see what changed. Then read the entry on this page to see what you must do.

**Every upgrade**
1. Replace `dist/` (or `dist/tailwind.css`). In the Angular starter, run `npm run sync-ds` and build again.
2. If you own hand-written CSS that uses the system, run `python3 scripts/lint_css.py` on it. Raw colours and values that are not on the grid are the usual cause of drift.
3. Make your own screenshots and visual tests again. In a minor version, the size and position of parts can change when they move to the Figma tokens.
4. A **major** version removes or renames something. The changelog gives each new name for each renamed item.

## To 0.6.0 (from earlier drafts)

- **Links and actions are real elements.** Components that behave as links render `<a href>`, and actions render `<button type="button">`. Tests or styles that targeted a `div` or `span` for these need updating.
- **Labels are inputs.** Text that used to be fixed (for example the pagination and search labels) is now an input with an English default. To change it, set the input or provide a translation in `messages.xlf`.
- **Spacing and radii follow the tokens.** A few components were 1 to 3px off the 4px grid in code (17px and 23px paddings, for example). They now match Figma. Layouts that were tuned around the old values may move a pixel or two.
- **Logical CSS properties.** The system's CSS uses `inline-start`/`inline-end` instead of left and right. Your own overrides that use `left` or `right` on system components will not mirror in right-to-left; switch them to logical properties.
- **Progress and step bars** colour only the fill in forced-colours mode. If you copied the old `[role="progressbar"] > *` rule, replace it with the current one from `dist/foundations.css`.
- **Tabs.** Use `ds-tabs` with `ds-tab-panel` for a working set of tabs; `ds-tab` is the visual spec of one tab and is not a tab set.
- **New CI checks** you may want to copy: `tests/a11y/modes.py` (reduced motion, forced colours, RTL, print) and `tests/a11y/tabs.py`.
