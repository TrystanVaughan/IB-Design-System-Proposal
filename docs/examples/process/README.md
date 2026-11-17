# Worked examples: brief to running app

Two builds that show the intended process. In both, the page is one JSON file in `ia/pages/` that names design-system components and their Figma properties; the same file generates the Figma frames and renders the Angular route.

| | Small: Saved resources | Fuller: Mark a response |
|---|---|---|
| Brief | `saved-resources-plan.json` | `mark-response-brief.md`, `mark-response-plan.json` |
| IA page | `ia/pages/saved-resources.json` | `ia/pages/mark-response.json` |
| New component | none | **Mark entry** (Forms), designed in Figma mid-process |
| Figma | page 13, `saved-resources/figma-*.png` | page 13, `mark-response/figma-*.png` |
| App route | `#/saved-resources` | `#/mark-response` |

1. **Brief and plan.** Claude turns the brief into an IA map and a journey map (`scripts/planmaps.py`).
2. **Design in Figma.** Claude generates the page from the IA JSON using existing components and variables. The designer reviews and edits.
3. **New component.** Where the design needs something the system lacks, the designer adds it to Figma (Mark entry), then the manifest entry and story spec follow and `build_*` regenerates the Angular component, stories and Code Connect template.
4. **Live app.** The same IA JSON renders in the Angular starter. Figma and app captures sit side by side (`figma-light/dark.png`, `app-light/dark.png`); they differ only by text antialiasing (under 1% of pixels).

Each example also has, in Figma page 13 and the repo: the brief, an IA map, the journey, states (Mark a response: mark out of range; Saved resources: nothing saved yet), a tablet frame, and a table of components used and what changed in the system. State pages are IA variants (`mark-response-error.json`, `saved-resources-empty.json`) so the app routes `#/mark-response-error` and `#/saved-resources-empty` match the Figma frames (under 2% of pixels differ, text antialiasing).

Found while building: Empty state has no property for its action label, so the empty example turns the action off. Adding one needs a design decision (a nested Button's label cannot be exposed through the Plugin API).

Not yet covered by the fidelity audit: Mark entry has no `tools/figma-audit/fx_*.json` truth, so its match to Figma is checked by sizes and the captures above, and by axe (4 stories, light and dark).
