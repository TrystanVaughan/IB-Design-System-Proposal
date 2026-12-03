# AGENTS.md: working in the IB Design System

For AI agents (and people) changing or using this repo. Figma is the source of truth. Everything else is generated from it or checked against it. A change is finished only when Figma, `dist/system.json`, Storybook and the Angular starter agree 1:1.

## The chain

Figma file `UGZuKne5bQ3y78xC8TP6am` → `scripts/components_manifest.py` → `dist/system.json` → generated Angular components (`angular-starter/src/app/ds/*.ts`, selector `ds-*`) and Storybook stories (`angular-starter/src/stories`) → the Angular + Kendo starter app. Tokens come from `scripts/build.py` (colour) and `scripts/build_foundations.py` (everything else) into `dist/`.

Never hand-edit generated files (`dist/*`, `src/app/ds/*`, `src/stories/*`, `docs/REFERENCE.md`, `code-connect/*`). Change the generator or its input, then rebuild.

## Using the system (building a page)

1. Use `ds-*` components from `angular-starter/src/app/ds` (`import { DsX } from './ds/x'`). Inputs are named after the Figma properties in camelCase; content inputs (labels, rows, links) carry the text. Outputs are real events (`rowAction`, `searchClick`, `selectedChange`).
2. Use token classes, never raw values: `bg-default`, `text-subtle`, `border-interactive`, `rounded-control`, `px-inset-md`. The full list is in `dist/system.json`; component rules and states are in `docs/REFERENCE.md`.
3. Overlays (dialogs, menus, popups) stay Kendo: use `kendo-dialog` and `kendo-contextmenu`. `ds-dialog` and `ds-search-modal` are visual specs, not behaviour. The starter shows the anatomy to copy: class `ds-dlg-confirm` for a Dialog, the default for a Modal, `ds-sm__*` markup inside a Kendo dialog for Search.
4. Component widths in Figma are fixed. In a real page wrap them in an element with class `ds-fluid` so they fill their container.
5. Always: underline in-text links, give every interactive element a focus ring, never rely on colour alone. WCAG 2.2 AA contrast is a build contract (4.5:1 text, 3:1 non-text). 7:1 (AAA) is a safety margin: the build reports a pair that misses it and does not fail.

## Changing the system (the loop)

1. **Figma first.** Make the change in the Figma file, bound to variables and text styles (no raw values).
2. **Manifest.** Add or edit the component in `scripts/components_manifest.py` (`figma_node`, `props` with every VARIANT/BOOLEAN/TEXT property, `tokens`, `a11y`). Behaviour and markup go in `scripts/stories_extra.py` (EXTRA) and `scripts/stories_icons.py` (`apply(R)` patches; `_r(t, old, new)` must stay idempotent).
3. **Truth.** Extract the Figma geometry into `tools/figma-audit/fx_*.json` (keys `Component|story-suffix`) and add the story to `tools/figma-audit/manifest.json` with every property spelled out.
4. **Build and verify:**

```
python3 scripts/build.py                  # tokens; fails on a contrast regression
python3 scripts/build_reference.py        # dist/system.json + docs/REFERENCE.md
python3 scripts/build_stories.py          # NEVER hide its errors: a silent failure empties src/stories
python3 scripts/build_components.py
python3 scripts/build_code_connect.py
python3 scripts/build_products.py         # dist/products/*; fails on a broken product file or a contrast pair
python3 scripts/build_product_components.py  # product components in code, stories, Code Connect; run after build_products
cd angular-starter && npx ng run angular-starter:build-storybook && cd ..
bash tools/figma-audit/runall.sh          # must print FIDELITY PASS (0 diffs vs Figma)
```

5. **Tests.**
   - Axe: `cd tests/a11y && ONLY='<story-id regex>' python3 stories.py` (full run is long; run in chunks). Exemptions live in the `EXEMPT` dict with a reason.
   - Starter: `npx ng build`, serve `angular-starter/dist/angular-starter/browser` on port 8770, then `python3 angular-starter/tests/starter.py` (behaviour) and `python3 angular-starter/tests/dialogs.py` (Kendo dialog geometry against Figma).
   - Unit tests (Vitest, via `ng test`): `cd angular-starter && npx ng test --watch=false` (viewport service, IA page definitions against the component registry, App header Menu button).
   - The Kendo theme is trimmed to the components in use: edit `angular-starter/src/kendo-theme.scss` (compiled to the ignored `src/design-system/kendo-theme.css` by `npm run sync-ds`).
   - Narrow-screen arrangements: `python3 angular-starter/tests/responsive.py` (at 640px and under the App header uses its Menu button and drawer and Pagination is Compact; both revert when the window widens). The switch lives in `app/ia/viewport.ts` and `NARROW_PROPS` in `ia-page.ts`.
   - Layout and embedding regressions: `python3 angular-starter/tests/layout.py` (header and footer span the page, nothing scrolls sideways, row menus anchor to the clicked trigger, plain `#page-id` deep links). Run it before every publish of the live site.
   - Every page at four widths, Light and Dark, LTR and RTL (horizontal overflow and axe): `python3 tests/a11y/pages.py` with the starter on port 8770. `BROWSERS=chromium,firefox,webkit` adds other engines. Known failures are in `tests/a11y/pages-baseline.json`; the run fails only on new ones. Fix one, then `--update-baseline` to shrink the file.
   - Reduced motion, forced colours, RTL (mirrored chevrons, no left-pinned start edges) and print (header and footer left off, no overflow, page count) on the document pages: `BASE=http://127.0.0.1:8770 SHOTS=/tmp/shots python3 tests/a11y/modes.py`. `SHOTS` saves screenshots and PDFs to look at.
   - Tabs keyboard and ARIA (Left, Right, Home, End, roving tabindex, aria-controls, axe) against the built Storybook: `python3 tests/a11y/tabs.py`. `ds-tabs` (`src/app/tabs.ts`) is hand-written on the Kendo TabStrip; generated `ds-tab` is the visual spec of one tab.
   - Storybook static build is served on port 8771 for the audit and axe.
   - CI (`.github/workflows/quality.yml`) runs the story axe pass in 4 shards (`SHARD=i/4`), the starter behaviour tests, the pages test in three browsers, and the modes and tabs tests on every push and pull request.
   - Docs: `python3 scripts/check_docs.py` (story count, links). Run it before committing; CI runs it too.
6. **Commit** only when the user confirms. Commit messages end with the Co-Authored-By and Claude-Session lines.

## Fidelity audit (how 1:1 is enforced)

`tools/figma-audit` compares every story's DOM (boxes, text, icons, fills, strokes, radii, typography, tokens) with Figma truth and fails on any difference. If it flags something, fix the DOM or the Figma file; do not widen the ALLOW list in `compare.py` without a reason. `rep.py <story-id-prefix>` shows one component's report. Timeouts ("NO DOM") under load are flaky: rerun.

## Gotchas

- Build order matters: `build_reference` → `build_stories` → `build_components`. A props key equal to an input name becomes a `<name>View` getter in the component.
- Kendo quirks that cost time: `cssClass` only works on service-opened dialogs, so put a class on the `<kendo-dialog>` host and select `.cls .k-dialog`. `.ds-search` is already a class of the search field; do not reuse it. Kendo adds negative margins to the dialog title and titlebar actions.
- WCAG 1.4.3 exempts inactive text, but axe only recognises native disabled controls, so div-based disabled Select and Switch labels are listed in `EXEMPT`.
- Figma screenshots and assets can be downloaded (`download_assets`, then curl the URL) once figma.com and mcp.figma.com are allowed on the sandbox network. If they are blocked, verify Figma numerically through `use_figma`.
- The Table border is an inside stroke in Figma, so the DOM uses a 1px border with a -1px margin on the content to keep positions identical.

## Code Connect

`scripts/build_code_connect.py` writes one parserless template per component to `code-connect/*.figma.ts` and `figma.config.json`. **Published and working on the current (Pro) Figma plan** (first publish 19 Nov 2026): `get_code_connect_map` returns the Angular source and a snippet for each variant, for example DsAppHeader and DsButton.

To publish after a change: rebuild (`python3 scripts/build_code_connect.py`), then from a machine that can reach `api.figma.com` (the agent sandbox cannot), run `FIGMA_ACCESS_TOKEN=<token> npx figma connect publish --dry-run` and then without `--dry-run`. The token needs the scopes **File content: Read** and **Code Connect: Write**; use a short expiry and delete it afterwards. The library must be published in Figma first.

Figma values that are real CSS states (Hover, Focus, Pressed) are not inputs, so the template maps them to nothing and leaves the attribute out of the snippet.

## Where to read more

Product-only tokens and components go in `products/<name>/product.json`, never in core (`docs/PRODUCTS.md`). A product may change only the nine brand slots and the font family.

`README.md` (package map), `CONTRIBUTING.md` (checklists and definition of done), `docs/FIDELITY.md` (what the audit covers), `docs/KENDO.md` (component to Kendo mapping), `docs/MARKUP.md` (reference markup), `docs/VERIFICATION.md` (what was tested), `FOUNDATIONS.md`, `CONTRAST.md`.
- Published artifacts run in a sandboxed frame. The live site must use relative asset URLs (`<base href="./">`, not `/`), plain `#page-id` hashes (the frame drops `#/path`), and must never assume a click moves focus: anchor popups to the clicked element, not `document.activeElement`.
- Do not hand-write IA pages into Storybook. Storybook documents components only; IA pages are viewed in the starter app (`#<page-id>`).

## CSS lint
`python3 scripts/lint_css.py` (runs in build.yml) fails on new raw colours, literal font stacks, off-scale radii and off-grid spacing in `angular-starter/src/styles.css`. The baseline `scripts/css-lint-baseline.json` is empty and should stay empty: align components to the tokens, never the reverse. A 1px hairline (border width) is allowed. `scripts/tokenise_css.py` rewrites exact-match radii to `--radius-*` tokens.
