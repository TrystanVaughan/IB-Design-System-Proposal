# Cold-start brief: build a flow from the design system

Give an agent this file and a flow request. It needs nothing else. The agent assembles pages from existing components, checks them and reports. It does not hand-write Angular, CSS or generated files.

## The request (change this part for each run)

> Design a **3-page flow** for the task below, using only components in `dist/system.json`.
> Task: <describe who the user is, what they are trying to do and the pages they move through>

## What the agent does

1. Read `AGENTS.md` ("Using the system"), `ia/ia.schema.json` and two finished flows for the pattern: `ia/pages/editorial-queue.json`, `editorial-review.json`, `editorial-signoff.json` (navigation between pages uses `"to": "<page-id>"`) and `ia/pages/mark-response.json`.
2. List the available components and their properties from `dist/system.json`. Use only those names and properties. If a needed component does not exist, say so in the report. Do not invent one.
3. Write one JSON file per page in `ia/pages/<page-id>.json` (lowercase ids with hyphens). Give each page a `purpose`. Set `"role": "main"` on the layout that holds the page content, as the existing pages do. App header and Footer supply the banner and contentinfo landmarks. A Step indicator is optional (the editorial flows use one).
4. Validate: `python3 scripts/validate_ia.py`. It must report every page valid and rewrites `angular-starter/src/app/ia/pages.ts`.
5. Build and check: from `angular-starter/` run `npm run sync-ds && npx ng build` (publishing uses `--base-href ./`). Serve `dist/angular-starter/browser` on port 8770 (`python3 -m http.server 8770`, and stop it afterwards), then run `python3 angular-starter/tests/starter.py` and `python3 angular-starter/tests/layout.py` from the repo root. Every check must pass.
6. Open each new page at `http://127.0.0.1:8770/#<page-id>` and screenshot it. Look at it, and fix anything that looks wrong by changing the JSON.
7. Report: the pages made, the components used, any gap found in the system, and the check results.

## Rules

- Never edit generated files (`dist/*`, `angular-starter/src/app/ds/*`, `angular-starter/src/stories/*`, `angular-starter/src/app/ia/pages.ts`, `docs/REFERENCE.md`). Never edit Figma.
- Use invented content only. No real candidate, school or assessment data.
- Do not commit or push. The person running the demo does that.
- Revert `angular-starter/tests/starter-dark.png` if the test run changes it.

## Publishing (done by the person, not the agent)

Commit and push, then run the `site` workflow from the Actions tab. The app is at `/app/#<page-id>` and Storybook at `/storybook/`. Unpublish in Settings > Pages when finished.
