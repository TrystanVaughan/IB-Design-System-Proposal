# Figma fidelity audit

Compares every Storybook story with its Figma component, in Light and Dark: box position and size, fill, stroke, radius, shadow, text content, size, weight, colour token, icon glyph and icon colour. Figma is the source of truth.

The scripts read and write `/tmp/figma_audit`, so copy or symlink this folder there first.

1. `manifest.json` lists the stories and the Figma variant each one maps to.
2. `f0.json` to `f4d.json` hold the values read from Figma. `extract.js` is the template that reads them through the Figma plugin API.
3. `runall.sh` reads the rendered DOM of every story in both themes (`domx.js`, `domrun.py`), then runs `compare.py`.
4. `rep.py <story-id-prefix> [n]` lists the mismatches for a story. `glyphcheck.py` checks icon glyphs against `glyphs.json`.

`compare.py` has an `ALLOW` list for places where Figma contradicts itself. See `docs/FIDELITY.md`.
