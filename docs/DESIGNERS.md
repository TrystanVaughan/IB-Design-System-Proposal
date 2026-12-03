# Designer guide

This page is for designers. You do not need to know the code. Everything starts in Figma, on the Requests and changes page of the design system file.

## The idea

You never edit the design system library. You copy a **Request card** to your own frame, show what you want, and send the link to a maintainer. A maintainer reviews your design and gives an outcome. This page covers that review only. After a maintainer accepts your design, a maintainer builds and releases it. The card does not track that work.

## What do you want to do?

Each path starts the same way: copy a Request card and set its **Type**.

### Add tokens

1. Set the Type to **New tokens**.
2. In **What**, list each token: its name, its Light value and its Dark value.
3. Drop a frame that shows the tokens in use. Send the link to a maintainer.

A maintainer checks the contrast. Text must reach 4.5:1 and parts of the interface must reach 3:1.

### Change a component

1. Set the Type to **Change** and name the component, for example "Change: Button".
2. Copy the component to your own page. Make your change on the copy.
3. Drop your copy in the design area of the card. In **Why**, say what you changed and why.

If your change breaks screens that exist, the maintainer tells you in **Justification**.

### Add a new component

1. Search the Components pages first. If a close match exists, ask for a change to it.
2. Drop your design in the design area. Show it in two places or more.
3. In **Why**, say who needs it and why.

### Bring work from a product

Use this when you made tokens or components in a product file, for example Marketplace, and you want them in the core system.

1. Set the Type to **From** and name the product, for example "From Marketplace".
2. In **Where**, link the product file. Drop frames of the tokens and components in the design area.
3. In **What**, list what you want to move.

The maintainers decide what moves into core. Then your product file uses the core version. What stays product-only stays in the product space. See `PRODUCTS.md`.

## What happens to your card

| Stage | What it means |
|---|---|
| Requested | You sent the card. |
| Proposed | Your design is on the card. A maintainer reviews it. |
| Changes required | The maintainer wrote what to change in **Justification**. Update your design. The card goes back to Proposed. |
| Accepted | The maintainer accepted your design and wrote why. The maintainer builds it. Your card is finished. |
| Declined | The maintainers do not do the work. **Justification** gives the reason. |

## Example: Marketplace relationship tags

The Requests and changes page shows one real request. A designer asks for tag colours for IB, Partner, Shared and Other.

1. **Proposed.** The designer drops the tags into the design area. All tags have white text.
2. **Changes required.** The maintainer measures the contrast. White text on Partner, Shared and Other is below 4.5:1. The maintainer writes this in **Justification**.
3. **Accepted.** The designer changes the text to ink on those three tags. All pass 4.5:1. Shared is below the 7:1 safety margin. The maintainer notes this. It does not block.

## Words you will see

| Word | Meaning |
|---|---|
| Maintainer | A person who owns the design system and decides what changes. |
| Token | A named value, for example a colour or a space. |
| Product space | The place for tokens and components that only one product needs. |

The full rules for maintainers are in `GOVERNANCE.md`.
