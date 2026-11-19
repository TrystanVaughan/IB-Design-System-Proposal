# Known limits

What the system does not do, or has not been checked for, as of v0.6.0. Anything here is a decision or a piece of work for someone, not something to work around in CSS. When one is closed, delete it and say so in `CHANGELOG.md`.

## Not decided

- **Licence.** The repository has no `LICENSE` file yet, and the Kendo UI licence key has no agreed home. Until both are settled, treat the repository as internal and do not publish it or the Storybook site.
- **Where Storybook lives long term.** Intended: internal hosting. The `site` workflow publishes to GitHub Pages by hand for demos only and must be unpublished afterwards. See `docs/HOSTING.md`.

## Not verified

- **Real screen readers.** No person has run `docs/VERIFICATION.md` (NVDA, JAWS, VoiceOver) against the Angular pages. Automated axe checks cover roughly a third of what matters. How mathematics in candidate responses is read is the likeliest finding.
- **Myriad Pro.** Figma uses Source Sans 3 (Myriad Pro cannot be used there for licensing). The code uses Myriad Pro first, and the fidelity audit always measures Source Sans 3. Anything whose width depends on the words (wrapping, truncation) may shift slightly in production. Do one visual pass with Myriad Pro before launch.
- **Real hardware.** Forced colours, print and right-to-left are tested by emulation (`tests/a11y/modes.py`) and by looking at screenshots, not on Windows High Contrast, a printer or Arabic content. RTL mirrors direction and icons; it has not had a typographic review for Arabic or Hebrew.
- **Touch devices and 400% zoom** were tested by viewport width only.
- **Firefox and Safari** run in CI only. A local pass is Chromium alone.

## Not built

- **Languages other than English.** Labels are translatable (`$localize`, `angular-starter/src/locale/messages.xlf`), but only English exists. Welsh was dropped on purpose.
- **Code Connect** is published, but republishing is manual and needs a machine that can reach `api.figma.com`. The templates map each Figma variant to its component's inputs; nested icon instances (Icon, User icon) have no mapping of their own yet.
- **Components with no Figma design:** a collapsed (icon-only) sidebar, a toolbar search field, an Alert with more than one action, a mobile drawer sidebar. Say "not available" in a spec rather than inventing them.
- **`ds-tabs` is hand-written**, not generated, because Figma has no component for a set of tabs. The generated `ds-tab` is the visual spec of one tab only.
- **Print** is styled for document pages (articles, guides, mark responses, the resource library). Other pages print without a stylesheet of their own.

## How the system is kept in step

- The component manifest (`scripts/components_manifest.py`) is a hand-kept snapshot of the Figma components page. The build checks that its tokens exist, not that Figma still matches it. The fidelity audit (`tools/figma-audit`) is what catches drift in geometry and text, and its Figma truth files are re-extracted by hand when Figma changes.
- The Kendo foundations bridge maps fonts, the spacing base and radii only; other non-colour Kendo variables use Kendo defaults.
- Fidelity runs have shown occasional one-off timeouts under load. A re-run that passes is not a defect; a story that fails twice is.
