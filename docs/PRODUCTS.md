# Product spaces

Some products need tokens or components that other products do not need. A product space is the place for that work. This page tells you what a product space is, what it can change, and how its work can move into the core system.

The text follows the rules of Simplified Technical English (ASD-STE100): short sentences, one word for one meaning, and "must" for a rule.

## Terms

| Term | Meaning |
|---|---|
| Core | The design system that all products share. The design system team owns it. |
| Product space | The folder `products/<name>/` and the Figma page of one product. The product team owns it. |
| Brand slot | A core token that a product can change. There are nine. See the list below. |
| Product token | A token that only one product uses. Its name starts with `product-<name>-`. |
| Product component | A component that only one product uses. |
| Product page | The Figma page of one product, in the Products group after the component pages. It holds the product components. The tokens are in a variable collection with the product name. In Figma, a product token name starts with `<name>/`, for example `marketplace/accent/bg`. |
| Promotion | The move of a product token or component into the core system. |

## What a product can do

| A product can | A product must not |
|---|---|
| Add product tokens. | Change a core token that is not a brand slot. |
| Add product components. | Use a core name for a product token or component. |
| Change the brand slots. | Change a brand slot without all nine slots and a contrast check. |
| Change the font family. | Change the type sizes, the space scale or the radii. Ask for a change to core. |
| Use any core component. | Copy a core component and change it. Ask for a variant. |

The nine brand slots are `bg-strong`, `bg`, `bg-subtle`, `bg-faint`, `border`, `accent`, `text-on-strong`, `text-on-subtle` and `border-focus`.

## Where the files are

Each product has a folder in the repository.

```
products/<name>/product.json
dist/products/<name>.css      generated
dist/products/<name>.json     generated
```

`product.json` holds the name, the owner, the Figma file, the font, the brand slots, the product tokens, the contrast pairs and the list of product components. A contrast pair can use a core token. Write it as `core.<name>`, for example `core.text-default`. A product component may not have the name of a core component. Never edit a file in `dist/products/` by hand. Run `python3 scripts/build_products.py`.

## Product components in code

A product can have code for its components. The code is in `products/<name>/components.py`. It is not in core.

1. Run `python3 scripts/build_products.py`. Then run `python3 scripts/build_product_components.py`.
2. The second script writes Angular components to `angular-starter/src/app/products/<name>/`. It writes stories to `angular-starter/src/stories/<name>/`, Code Connect files to `code-connect/<name>-*.figma.ts`, and `dist/products/<name>-components.css`.
3. Load `<name>-components.css` in the app. Do not load `dist/products/<name>.css` next to core. That file changes the font and the brand colours.
4. A component in `product.json` with no code is listed as "without code". The script reports the count.

The script fails when a component is not in `product.json`. It also fails when the CSS has a raw colour. Marketplace has code for eleven components. Four have none yet: School comments, Join band thread, Relationship illustration and Open piece.

The product loads `dist/products/<name>.css` after the core CSS.

The product keeps its designs in its own Figma file. That file uses the core library. It has its own variable collection. A collection that extends a core collection shows the brand slots and the font.

## Rules for tokens

1. Name the token for its job, not for its look. Write `open-piece.plus`, not `lime-2`.
2. Give a Light value and a Dark value.
3. Write what the token is for in `usage`.
4. Use an alias, for example `{thread.warm}`, when a token has the same value as another product token.
5. Add each pair of tokens that sit on each other to `pairs`. The build checks the contrast. A `text` pair must reach 4.5:1 (WCAG AA). A `ui` pair must reach 3:1. The build also reports a `text` pair under 7:1 (AAA). This is a safety margin. It does not fail the build. A `decorative` pair has no target. Use it only for illustration colours that carry no meaning.
6. A product that changes the brand must give all nine brand slots. The build then checks each text pair of the slots.

## Rules for components

1. Use a core component when one exists. Ask for a variant if it does not fit. See `docs/GOVERNANCE.md`.
2. Build the component with tokens only. Core rules for components apply. See `CONTRIBUTING.md`.
3. Give each component a status in `product.json`:

| Status | Meaning |
|---|---|
| In design | The component is in the Figma file of the product. It is not in code. |
| Experimental | The component is in code. It can change at any time. |
| Stable | The product team keeps the component. Changes follow semantic versioning. |
| Deprecated | The component still works. Its replacement is named. |

## Move work into core

Move a product token or component into core when a second product needs it.

1. Make a Request card in Figma. Start the What with "Move from <product>". Say which other product needs it.
2. A maintainer checks the request. The maintainer can ask the two products to agree on one design.
3. After acceptance, the work follows the normal stages in `docs/GOVERNANCE.md`. The component starts in core as Experimental.
4. The product removes its own copy and uses the core one. A product token gets a core name. Its old name stays for one release, then the product removes it.

## Add a product

1. Make the folder `products/<name>/` and the file `product.json`. Copy `products/marketplace/product.json` and change it.
2. Run `python3 scripts/build_products.py`. It must report no failures.
3. Add the folder to `.github/CODEOWNERS` with the product team as owner.
4. Add a line to `CHANGELOG.md`.
5. Make a Figma file for the product. Add the core library to it.

`products/marketplace/` is the first product space. Use it as the example.
