# Designer guide

This page is for designers. You do not need to know the code. Everything starts in Figma, on page 12 of the design system file.

## The idea

You never edit the design system library. You copy a **Request card** to your own frame, show what you want, and send the link to a maintainer. A maintainer reviews it. The agent then builds it and checks it. You see the result in the library.

## What do you want to do?

Each path starts the same way: copy a Request card and set its **Type**.

### Add tokens

1. Set the Type to **New tokens**.
2. In **What**, list each token: its name, its Light value and its Dark value.
3. Drop a frame that shows the tokens in use. Send the link to a maintainer.

The agent adds the tokens and checks the contrast. Text must reach 4.5:1 and parts of the interface must reach 3:1.

### Change a component

1. Set the Type to **Change** and name the component, for example "Change: Button".
2. Copy the component to your own page. Make your change on the copy.
3. Drop your copy in the design area of the card. In **Why**, say what you changed and why.

The agent updates the component and the code. If your change breaks screens that exist, the maintainers tell you and plan it.

### Add a new component

1. Search page 08 first. If a close match exists, ask for a change to it.
2. Drop your design in the design area. Show it in two places or more.
3. In **Why**, say who needs it and why.

The component starts as **Experimental**.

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
| Accepted | The maintainer accepted it and wrote why. The agent starts. |
| Declined | The maintainers do not do the work. **Justification** gives the reason. |
| Building | The agent builds it from your design. |
| Testing | Automatic checks run. |
| Experimental | It is in the library. It can still change. |
| Stable | You can rely on it. |

## Experimental and Stable

A new component is **Experimental**. It is in the library, but it can change. After at least five working days of feedback with no blocker, and a code owner's approval, a maintainer makes it **Stable**. A blocker is a comment on the Request card that says what breaks for a team.

## Words you will see

| Word | Meaning |
|---|---|
| Maintainer | A person who owns the design system and decides what changes. |
| Agent | The tool that builds and tests the change from your design. |
| Token | A named value, for example a colour or a space. |
| Product space | The place for tokens and components that only one product needs. |

The full rules for maintainers are in `GOVERNANCE.md`.
