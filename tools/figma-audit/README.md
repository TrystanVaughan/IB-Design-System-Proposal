# Figma fidelity audit

Compares every Storybook story with its Figma component, in Light and Dark: box position and size, fill, stroke, radius, shadow, text content, size, weight, colour token, icon glyph and icon colour. Figma is the source of truth.

Run `bash tools/figma-audit/runall.sh` from anywhere after `npm run build-storybook`. It needs `pip install playwright && python3 -m playwright install chromium`, writes `dom_*.json` and `report.json` here (git-ignored), and exits non-zero when any story differs. CI runs it on every pull request and push to main (`.github/workflows/figma-fidelity.yml`).

1. `manifest.json` lists the stories and the Figma variant each one maps to.
2. `f0.json` to `f4d.json` hold the values read from Figma. `extract.js` is the template that reads them through the Figma plugin API.
3. `runall.sh` reads the rendered DOM of every story in both themes (`domx.js`, `domrun.py`), then runs `compare.py`.
4. `rep.py <story-id-prefix> [n]` lists the mismatches for a story. `glyphcheck.py` checks icon glyphs against `glyphs.json`.

`compare.py` has an `ALLOW` list for places where Figma contradicts itself. See `docs/FIDELITY.md`.

## Adding or changing a story

1. Add the story to `scripts/stories_extra.py`, then add its entry to `manifest.json` (id, component, node, and every VARIANT and BOOLEAN property spelled out; never rely on a Figma default).
2. Read the Figma values for it with `extract.js` (`__CHUNK__` is a list of `{n: node id, c: component, s: [[story id, props]]}`), save them as `fx_<name>.json` (key `Component|story-id`), and run `runall.sh`.
3. Figma's own default for a variant property can differ from `system.json`. Error summary Links defaults to 3 in Figma, and an earlier run compared a one-link story with the three-link default for that reason. Spell out every variant property in step 1.
