# Worked examples: brief to running app

Four builds that show the intended process. In each, a page is one JSON file in `ia/pages/` that names design-system components and their Figma properties; the same file generates the Figma frames and renders the Angular route.

| | Small: Saved resources | Fuller: Mark a response | Journey: Edit an item | Site: Learning hub |
|---|---|---|---|---|
| Brief | `saved-resources-plan.json` | `mark-response-brief.md`, `mark-response-plan.json` | `journey-brief.md`, `journey-plan.json` | `site-brief.md`, `site-plan.json` |
| IA pages | `saved-resources.json` | `mark-response.json` | `editorial-queue`, `-edit`, `-review`, `-signoff` (four files) | `site-home`, `-menu`, `-catalogue`, `-article-1`, `-article-2` |
| New component | none | **Mark entry** (Forms), designed in Figma mid-process | none: 15 existing components. Text input and Textarea gained properties | **Prose** (Content): article text in a 640px column, added mid-process |
| Figma | Worked examples page, `saved-resources/` | Worked examples page, `mark-response/` | Worked examples page, `journey/`: four linked frames with a prototype flow, dark, tablet | Worked examples page, `site/`: five linked frames with a prototype flow, plus dark |
| App routes | `#saved-resources` | `#mark-response` | `#editorial-queue` to `#editorial-signoff`, linked | `#site-home` to `#site-article-2`, linked |

1. **Brief and plan.** Claude turns the brief into an IA map and a journey map (`scripts/planmaps.py`; outputs sit in `*-plan/`).
2. **Design in Figma.** Claude generates the page from the IA JSON using existing components and variables. The designer reviews and edits.
3. **System changes.** Where the design needs something the system lacks, the designer changes it in Figma (Mark entry; the Placeholder and Entered text properties), then the manifest entry and story spec follow and `build_*` regenerates the Angular component, stories and Code Connect template.
4. **Live app.** The same IA JSON renders in the Angular starter. Figma and app captures sit side by side (`figma-*.png`, `app-*.png`); they differ only by text antialiasing (under 2% of pixels).

Each example also has, on the Worked examples page of the Figma file and in the repo: the brief, an IA map, the journey, states, a tablet frame, and a table of components used and what changed in the system. State pages are IA variants (`mark-response-error.json`, `saved-resources-empty.json`) so the app routes match the Figma frames.

## The journey example

Four pages in one flow: Items to edit, Edit an item, Review an item, Signed off. A component node in an IA page can carry `"to": "<page id>"` when it is a Button, Link, Nav card or Page link. The validator checks the target exists, the app navigates on it (the page ids are the routes), and the Figma frames carry the same links as prototype reactions (open the journey Section in Present mode). `tests/starter.py` clicks through the whole loop, including the return path, with the keyboard and the mouse.

## The site example

Home, mega menu, catalogue and a two-page article. Four things are new in the IA format:
- **Navigation from inside a composite.** A node can carry `"on": "<css selector>"` next to `"to"`, so an App header navigates only from its menu trigger (`.ds-ah__trigger`) and a Mega menu only from its heading links (`a.ds-mg__h`). In Figma the same links are reactions on the nested Name button and the Mega menu rows. Resource card can carry `to` too.
- **`overlay` layout.** The mega menu is a panel over the dimmed home page, not a page of its own. Escape or a click on the scrim goes to `dismiss`.
- **`columns` layout** with `widths`. The article page is the system's content pattern: contents on the left (200), article in the centre (640), related cards on the right (240); the breadcrumb sits above all three, full width. `row` also takes `justify` (Next sits at the right, Previous and Back are split apart).
- **`content`.** Inputs that are text lists, not Figma properties, are set from the IA: Table of contents `entries`, Resource list `entries`, Resource group card `links`, App header `navItems`. Defaults show the sample list.

**Prose** was added mid-process because an article had no body-text component: one Figma component (Heading, Body 1, Body 2 and two show toggles), a manifest entry, a story spec and three stories, and the generators made the Angular component. The fidelity audit covers it (`fx_prose.json`). Self-links are left out because Figma will not prototype a frame to itself.

Checking it caught an app bug, not a design one: the Next link title was left-aligned in the app and right-aligned in Figma. The audit compares boxes and text, not text alignment, so it passed. Fixed in CSS.

## Mark a response, rebuilt

The first version asked a marker for marks with no question or response on screen, and the second put the response in one column and the marks in another so nothing lined up. The rebuilt page reads top to bottom: breadcrumb, title, progress, the question, then one row per part. Each row has the part's question and the candidate's response on the left (a Card) and the mark entry for that part on the right, with the scheme line as its help text. The note and the buttons come last. Rows stack on a tablet.

## Found while building

- **Breadcrumb, Mega menu and Segmented control** still have fixed content (middle breadcrumb label, link lists, option labels), so the pages show their placeholder text. Table of contents, Resource list and Resource group card were fixed with `content` inputs.
- **Resource card** has a fixed "Workshop" type tag.
- **Resource group card** showed a fixed link list. Fixed: `links`.

- **Empty state** had no property for its action label. Fixed: Action label, with the nested Button's label overridden.
- **Alert** titles were generic ("Something went wrong", "Saved"). Now "There is a problem" and "Success".
- **Text input and Textarea** had fixed placeholder and entered text, so a real form could not be drawn. Fixed: Placeholder and Entered text properties. Their Small and Read-only variants were also not wired to Label, Help text or Error message; now they are.
- **Footer** group headings were h3 straight after the page h1 (axe: heading-order on every page built from the system). Now h2.
- **Stat** shows a fixed change sentence when Trend is Up or Down, so the examples use Trend None. It needs a Change text property.

Mark entry now has audit truth (`tools/figma-audit/fx_mark.json`); the audit allows one difference, that Figma keeps "out of" and the maximum as two text layers where the DOM renders one text run.
