# IB Design System

This package holds the colour tokens, foundations, components and rules of the IB Design System. Figma is the source of truth. The code is built from Figma and checked against it.

The colour tokens come from the agreed foundations: gray, blue, red, green, amber, the four programme sub-brands and the alpha overlays. Each token pairing is checked in Light and Dark.

## For engineers: start here

You use Angular and Kendo? Read this section first. Designers own the design in Figma. This repository holds the code that is built from it. Do not edit a generated file. Change the source, then run the build.

| You need | Go to |
|---|---|
| The design | The Figma file: https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am |
| A list of all tokens and components | `dist/system.json`. Each entry has its Figma name, CSS variable, Light and Dark values, and use. |
| Colour, spacing and type tokens | `dist/tokens.css` (CSS variables), `dist/tokens.ts` (typed), `dist/_tokens.scss` (SCSS). |
| Angular components | `angular-starter/src/app/ds/`. There is one file for each component. The selector starts with `ds-`. |
| Components of a product | `angular-starter/src/app/products/<product>/`. The Marketplace is the first. The selector starts with `ds-<product>-`. |
| Live examples of each state | Storybook. Run `cd angular-starter && npm install && npm run storybook`. |
| How a component maps to Kendo | `docs/KENDO.md`. |
| Starting markup and classes | `docs/MARKUP.md` and `docs/REFERENCE.md`. |
| Figma to code links | `code-connect/`. There is one file for each component. |
| The rules for a change | `CONTRIBUTING.md` and `docs/GOVERNANCE.md`. |

How the code is made: Figma, then `scripts/components_manifest.py`, then `dist/system.json`, then the Angular components and stories. `AGENTS.md` shows the full chain and the build commands. `KNOWN-LIMITS.md` lists what is not done yet.

The repository has no licence file yet. The starter uses Kendo UI, which needs its own licence. Ask the design system owner before you copy code into another project.

## Accessibility standard

WCAG 2.2 AA is the requirement. The build fails if a pairing is below it:

- Text: 4.5:1.
- Non-text parts (UI parts and chart marks): 3:1.

WCAG AAA is a safety margin. The system aims for 7:1 for text, because text must stay readable in dense and non-Latin scripts. The build lists each pairing that is under 7:1. It does not fail the build. A pairing under 7:1 is not a defect while it is at 4.5:1 or more.

`CONTRAST.md` lists each pairing, its ratio and its result.

## Quick start (Tailwind v4)

1. Copy `dist/tailwind.css` into your project. Import it after Tailwind: `@import "tailwindcss"; @import "./tailwind.css";`. The path is relative to the CSS file that imports it. With Tailwind v4 and Vite or the CLI, keep both files in the same folder, or change the path. The file removes the default Tailwind palette. Only system colours, spacing, radii and type remain. `dist/tailwind-classes.json` maps each colour class to its token. `dist/tailwind-class-list.txt` lists the classes, one on each line.
2. Use the token classes. Never use raw values. A colour class names the token without the property: `bg-default`, `text-subtle`, `border-interactive`, `bg-feedback-error`, `outline-focus`. Spacing classes are `p-inset-md` and `gap-stack-sm`. Radius classes are `rounded-control` and `rounded-surface`. A type class names a role, for example `type-heading-1` or `type-body`. The full lists are in `dist/tailwind-classes.json` and `dist/system.json`.
3. Dark mode needs no extra classes. It follows the operating system. To force a theme, set `data-theme="dark"` or `"light"` on `<html>`.
4. Copy the starting markup for the common components from `docs/MARKUP.md`. Then read the entry for the component in `docs/REFERENCE.md` for its states and rules.
5. Always do these things:
   - Underline each link in text. Do not underline links in navigation menus.
   - Give each interactive element a focus ring: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`. On a brand strip, use `outline-brand-focus`.
   - Use one Primary Button for each surface.
   - Keep article text in a 640px column.
6. Run `python3 scripts/build.py` after each token change. The build fails if a contrast pairing is below WCAG AA.

## Where to read more

| File | What it tells you |
|---|---|
| `docs/DESIGNERS.md` | The guide for designers: how to add tokens, change a component, add a component, or bring work from a product, all from Figma. |
| `docs/GOVERNANCE.md` | How to ask for a new component or a change (a Request card on the Requests and changes page of the Figma file), how the maintainers decide, what each component status means, and how a component becomes Stable. |
| `docs/PRODUCTS.md` | How a product keeps its own tokens and components next to the core system, what a product can change, and how its work moves into core. `products/marketplace/` is the first example. |
| `AGENTS.md` | How AI agents (and people) use and change the system: the Figma to code chain, the build and verify loop, the tests and the known problems. |
| `CONTRIBUTING.md` | The checklists to add a token, text style, icon, variant, component or pattern, and the definition of done. |
| `docs/REFERENCE.md` | The whole system as one numbered reference. It mirrors the Figma pages from Start here to Using the system. `scripts/build_reference.py` generates it from `scripts/reference_content.py`. |
| `docs/MARKUP.md` | Reference HTML and Tailwind classes for the most-used components: button, link, input, checkbox group, error summary, form panel, alert, card, tabs, table and page header. |
| `docs/KENDO.md` | How each component maps onto Kendo UI for Angular: set-up order, packages, fit and known gaps. `scripts/build_kendo.py` generates it from the component manifest. |
| `docs/VERIFICATION.md` | What was tested (axe, zoom, right-to-left, forced colours, text spacing), what was fixed, what is open, and a manual screen-reader script. `tests/a11y/` holds the audit script. |
| `docs/PLANNING.md` | The generator for the IA map and the journey map of a multi-step build (`scripts/planmaps.py`). |
| `docs/HOSTING.md` | How to host the live site. |
| `KNOWN-LIMITS.md` | What the system does not do yet. |
| `CHANGELOG.md`, `UPGRADING.md` | What changes in each release, and what you must do when you move to a new release. |
| `code-connect/` | The Figma Code Connect templates, one for each component. `scripts/build_code_connect.py` generates them. `AGENTS.md` tells you how to publish them again. |
| `dist/system.json` | Each token and component, with its Figma name, CSS variable, Tailwind class, Light and Dark values and use. It is for AI agents. |

## Files and scripts

| Path | What | Edit? |
|---|---|---|
| `scripts/build.py` | The single source of truth for colour: primitives, semantic mapping and the contrast contract. It builds everything below. It **exits 1 if a pairing drops below WCAG AA**, so put it in CI. | **Yes**, here only |
| `tokens/primitives.json` | Tier 1 values in W3C DTCG format. | Generated |
| `tokens/semantic.light.json`, `tokens/semantic.dark.json` | Tier 2 aliases for each theme, in DTCG format. | Generated |
| `dist/tokens.css` | CSS custom properties. Light is the default. Dark uses `[data-theme="dark"]` or the operating system setting. | Generated |
| `dist/_tokens.scss` | SCSS variables that point to CSS variables, and the raw map for each theme. | Generated |
| `dist/tokens.ts` | Typed `color` (references to CSS variables) and `colorValues` (hex for each theme). | Generated |
| `dist/kendo-bridge.css` | Maps the Kendo `--kendo-color-*` variables to the semantic tokens. | Generated |
| `dist/figma-variables.json` | The `_Primitives (hidden)` and Semantic collections (Light and Dark modes) with aliases. | Generated |
| `scripts/build_foundations.py` | The source of truth for everything that is not colour: type, spacing, sizing, radius, border, focus, elevation, motion and z-index. Run it after `build.py`. It **exits 1 if a foundations check fails**, for example the 24px minimum target, the 2px focus ring or the 16px body text. | **Yes**, here only |
| `tokens/foundations.json` | The foundations in DTCG format, with the typography and shadow composites. | Generated |
| `dist/tailwind.css` | The **Tailwind v4 theme**: semantic colours and all foundations. It removes the default Tailwind palette and scales. In a Tailwind project, use it in place of `tokens.css` and `foundations.css`. | Generated |
| `dist/foundations.css`, `dist/foundations.ts` | The foundations as plain CSS custom properties (Tailwind namespaces) and typed constants, and the `.type-*` role classes. | Generated |
| `dist/kendo-bridge-layers.css` | Optional. Maps the Kendo overlay, window, popup and notification z-index onto the `--z-*` scale. | Generated |
| `dist/kendo-bridge-sizing.css` | Optional. Sets the Kendo button, input and picker heights to the control-size tokens. | Generated |
| `dist/kendo-bridge-foundations.css` | Maps the Kendo font, spacing, radius and elevation variables to the foundations. It maps fonts, the spacing base and radii (35 of 221 non-colour variables). A Kendo md control is 34px. Ours is 40px. The optional file `kendo-bridge-sizing.css` has the sizing rule. | Generated |
| `dist/figma-foundations.json` | Everything the Figma build used: the scale, semantic aliases, text styles and effect styles. | Generated |
| `scripts/components_manifest.py` | The component manifest. The build checks it against the tokens. | Hand-written |
| `products/<name>/product.json` | The tokens and components of one product. `scripts/build_products.py` builds `dist/products/`. | **Yes**, here only |
| `style-dictionary.config.mjs` | Optional Style Dictionary v4 build from the DTCG files. Tested on 4.2.0. | Optional |
| `CONTRAST.md`, `FOUNDATIONS.md` | The reference tables and check results. | Generated |

Never edit a generated file by hand. Change the generator, then build again.

## Architecture

The colour system has two tiers. Component tokens can come later, when the components are stable.

1. **Primitives** (`--color-blue-80`): raw values with no meaning. Never use them in component code.
2. **Semantic** (`--color-action-primary-bg`): each token describes a role. It changes for each theme. It only points to a primitive.

A token name follows the pattern `--color-{category}-{role}-{state}`:

- Categories: `bg`, `text`, `border`, `action`, `feedback`, `brand`, `programme`.
- States: `-hover`, `-pressed`, `-disabled`.
- A pair has names that show you must use the two tokens together. A `*-bg` token always goes with its matching `*-text` token.

## Use the tokens

```html
<link rel="stylesheet" href="dist/tokens.css">
<!-- Optional: force a theme. Omit it to follow the operating system. -->
<html data-theme="dark">
```

```scss
@use 'tokens' as t;
.btn-primary {
  background: t.$color-action-primary-bg;
  color: t.$color-text-on-primary;
  &:hover  { background: t.$color-action-primary-bg-hover; }
  &:active { background: t.$color-action-primary-bg-pressed; border-color: t.$color-action-primary-border-pressed; }
  &:focus-visible { outline: 2px solid t.$color-border-focus; outline-offset: 2px; }
  &:disabled { background: t.$color-action-disabled-bg; color: t.$color-action-disabled-text; border-color: t.$color-action-disabled-border; }
}
```

**Kendo and Angular.** Load `kendo-bridge.css` after the Kendo theme CSS. The Kendo components then follow Light and Dark with no SCSS rebuild. Check the key names against your installed `@progress/kendo-theme-*` package. The bridge targets the colour system of Kendo theme v7 and later.

## Rules for consumers

- **Use only semantic tokens in components.** A primitive in component code is a lint error. Use a stylelint rule that bans `--color-(gray|blue|red|green|amber|pyp|myp|cp|dp|base|link)-` outside `tokens.css`.
- **Use pairs as pairs.** Any `text.*` token passes on any `bg.*` token. Feedback, brand and programme text passes only on its own surface.
- **Do not put text on `programme.*.accent`.** It fails contrast. For example, PYP yellow on white is 1.45:1. Use it for stripes, rules and decoration only. For text, use `programme.*.bg` with `programme.*.text`.
- **Use `border.interactive` for inputs. Do not use `border.default`.** `border.default` (gray/40 on white, 1.69:1) is decorative. It fails WCAG 1.4.11 on controls.
- **Never show a state with colour alone.** Error and success have icons in the reference. Keep them.
- **Use `data/*` for chart marks. Do not use `programme/*/accent`.** Give each series a direct label or a pattern.

## Notes

- **Tight pairs.** Ten pairings pass 7:1 by less than 2%. If you change `link`, `red/100`, `blue/80`, `amber/110`, `gray/60` or `gray/20`, a pairing can fall under 7:1. The build does not fail while the pairing stays at 4.5:1 or more. `CONTRAST.md` shows the result.
- **Underline links in running text.** `text/link` is only 2.28:1 against `text/default`.
- **Chart marks have an outline.** Each mark has a 1px `data/outline`. Each mark then meets 3:1 against the surface, even when its fill does not. For example, PYP yellow is 1.3:1 on Light. `CONTRAST.md` marks these as "relies on data.outline". There are no build exceptions.
- **Search modal height.** The height is fixed at 36rem and capped to the viewport. The results scroll. The hint is hidden on short screens. A service notice is an Info or Warning Alert above the announcements. It is never a list row. See the Alert purpose in `docs/MARKUP.md` and `docs/REFERENCE.md`.

## Tokens from before this system

`migration/` maps the 400 tokens of the old light-theme export to the new set, by role. It then compares the real colours, with the primitives export of the old tokens (`legacy-primitives-export.css`), because the light-theme export has aliases only.

- `migration-map.csv` and `migration-map.json`: the old token and colour, the new token, CSS variable and colour, the colour change (Same, Close, Different or Large, measured as an OKLab distance), the match level (Direct, Approximate, Gap or None) and a note.
- `legacy-aliases.css`: the old variable names as aliases of the new tokens (163 Direct and Approximate semantic rows). Existing code keeps working while you move to the new tokens. Delete the file when you finish.
- `scripts/migration_map.py <export.css> migration`: makes all the files above again. It uses `scripts/migration_values.py` for colours.

Nine rows are Gaps (error, success and warning text on neutral surfaces). 135 rows have no equivalent (overlays, solid neutral, success and warning fills, and subtle states).

## Repository layout

- `tokens/`, `dist/` and `scripts/`: the token source, the built CSS and JSON, and the build (`python3 scripts/build.py`, `build_foundations.py`, `build_reference.py` and `build_kendo.py`).
- `docs/`: `REFERENCE.md` (what an agent reads), `MARKUP.md` (markup to copy), `PLANNING.md` and the examples.
- `products/`: the product spaces.
- `prototype/`: the Northlight Learning reference app and its tests. See its README.
- `angular-starter/`: an Angular and Kendo app that proves `docs/KENDO.md`. See its README. Run `npm run sync-ds` to copy `dist/` into it.
- The Figma file is the visual source of truth. `scripts/components_manifest.py` records the Figma node IDs. Update it when you rebuild a frame.
