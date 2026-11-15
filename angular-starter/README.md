# Angular + Kendo starter

A small Angular app (Angular 22, Kendo UI for Angular 26, Kendo theme default 14.10, Tailwind v4) that proves the design system's Kendo mapping (`docs/KENDO.md`). It builds one page, a Resource library, from the system's tokens, bridges and markup.

## Run it
```
npm install
npm run sync-ds      # copies ../dist/* into src/design-system
npx ng serve         # or: npx ng build, then serve dist/angular-starter/browser
python3 tests/starter.py   # 20 behaviour checks (serve the build on port 8770 first)
```
Kendo needs a licence key to remove the banner and watermark. Without one the app works, with a banner and a watermark over Kendo components.

## What is wired, and the order that matters
`src/styles.css` loads, in order: the Kendo theme in its own cascade layer, `tokens.css`, `foundations.css`, the four Kendo bridges, then Tailwind (scanning only `src/app`) and the system theme. Dark comes from `data-theme="dark"` or the OS.

## What it proves
Kendo DropDownList (Select), Grid with a cell template, ContextMenu (row actions), Dialog (Search, Resource preview, destructive confirm), Button, all themed by the bridge; Alert, toolbar, page header and icons are plain system markup. See `docs/KENDO.md`, Verified findings.
