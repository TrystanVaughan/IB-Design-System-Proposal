# Figma, Storybook and Angular: the flow

Status: one slice proven end to end (Button). Everything else is the plan.

## The flow

1. **Figma** holds the components. Each has a node id (Button is `78:365`, 60 variants) and variables that come from `scripts/build.py`.
2. **`dist/system.json`** is the contract between design and code. Each component row carries `figma_node`, its props (Variant, Size, State, Label...), `tailwind` classes and a `kendo` mapping.
3. **Storybook** (Angular, `angular-starter/.storybook`) renders the real Kendo component with the real tokens. A story's controls are the Figma properties; its `design` parameter links back to the Figma node.
4. **Angular** apps use the same Kendo components and Tailwind classes the story shows.

The loop closes in review: designer opens the story next to the Figma node, flips Light and Dark with the toolbar switch, and the axe addon fails the story on any accessibility violation.

## What was proven (Button)

- Storybook 10.6 builds against Angular 22 and Kendo 26 (`npm run build-storybook`, output `dist/storybook`).
- Five stories (Primary, Secondary, Tertiary, Destructive, Disabled), Light and Dark: computed colours match the system (Primary `#0543CB` / Dark `#A1E2F7` with `#010E2B` label, height 40px at MD), and axe reports 0 violations in all ten.
- The story found a real gap: a disabled Kendo button kept its enabled colours at 0.6 opacity, not the Figma Disabled state. Fixed in `src/styles.css` with the `action/disabled/*` tokens and recorded in `docs/KENDO.md`.

## Mapping used (Figma to Kendo)

| Figma Variant | Kendo themeColor / fillMode |
|---|---|
| Primary | primary / solid |
| Secondary | base / outline |
| Tertiary | base / flat |
| Destructive | error / solid |

Size SM, MD, LG map to small, medium, large. Label is the content; State Disabled is the `disabled` input. Hover, Pressed and Focus are interaction states, so the story does not need a control for them.

## Setup notes (Angular 22)

- Storybook's Angular builder runs on webpack, so `@angular-devkit/build-angular` is a dev dependency, and `webpackFinal` defines `ngServerMode: false` (without it every story fails with "ngServerMode is not defined").
- Stories using a template need `moduleMetadata({ imports: [ButtonComponent] })`, or the Kendo directive is not applied.
- `preview.ts` sets `data-theme` from a toolbar switch and turns the a11y addon to `error`.

## Code Connect: not available on this Figma plan

Code Connect needs a Figma Organization or Enterprise plan; the file's team is on Pro, and `get_code_connect_map` for Button returns nothing. The proposal does not depend on it: `system.json` already maps every component to its Figma node, and the story's `design` parameter gives the same link in the Storybook UI. If the team has Organization or Enterprise, add `Button.figma.ts` templates later; they can point at the same stories (label option "Storybook").

## Next steps

1. Generate stories from `system.json` instead of writing them by hand, starting with the 53 components mapped straight to Kendo. The Button story is the template: props become `argTypes`, `figma_node` becomes the `design` URL, `purpose` and `a11y` become the docs description.
2. Run Storybook's test runner (or the existing Playwright audit) in CI over every story, Light and Dark.
3. Publish `dist/storybook` somewhere the design team can open it; add the Figma plugin that embeds Storybook if wanted.
4. Decide whether tokens flow from Figma into code (today the build is the source and Figma variables are generated from it).
