# IA pages: assembly instructions

A page is a JSON file in `ia/pages/` that names design-system components, their Figma properties and the layout between them. Nothing else: no CSS, no markup.

```
Figma (components, tokens)
  -> dist/system.json                       (build.py)
  -> src/app/ds/*.ts  Angular components     (scripts/build_components.py), one per component,
                                              one typed @Input() per Figma property
  -> src/stories/*.stories.ts                (scripts/build_stories.py), render those components
  -> src/stories/foundations-*.stories.ts    (scripts/build_foundation_stories.py): colour, type, spacing and shape, icons
  -> ia/pages/*.json  -> IaPage renderer     (scripts/validate_ia.py, src/app/ia/ia-page.ts)
```

- **Names are Figma's.** `"component": "Resource card"`, `"props": { "Show new tag": true }`. The renderer maps each Figma property to the component input.
- **Layout nodes** are `stack`, `row` or `grid`, with `gap` (a `--spacing-stack-*` token), optional `role` and `label`.
- **Validation:** `python3 scripts/validate_ia.py` rejects unknown components, unknown properties, variant values that are not options, and landmark roles without a label. It also writes `src/app/ia/pages.ts`.
- **Viewing:** the starter app, at `#<page-id>` (for example `#site-home`). IA pages are not in Storybook, which documents components only.

Limits today: components carry sample content in their templates (nav links, chip labels, breadcrumb), so a page can set Figma properties and text properties but not supply lists. Projecting real content into components is the next step.
