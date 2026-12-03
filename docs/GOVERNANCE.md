# How the system changes

This page is for maintainers. It tells you who decides and what each word means. A request lives in Figma only. There is no GitHub issue. Designers: read `DESIGNERS.md` first. It has one short path for each task.

The text follows the rules of Simplified Technical English (ASD-STE100): short sentences, one word for one meaning, and "must" for a rule.

## Terms

| Term | Meaning |
|---|---|
| Maintainer | A person who owns the design system and decides what changes. The names are in `.github/CODEOWNERS`. |
| Request card | The Figma component that holds one request. It is on the Requests and changes page of the Figma file. |
| Request line | A one-line form of a request, for the Board and the Archive. It shows the title, the type and the stage. |
| Board | The columns on the Requests and changes page, one for each stage. A maintainer keeps one Request line there for each current request. |
| Archive | A frame for each year on the same page. At the end of the year, a maintainer moves the Accepted and Declined lines there. |
| Stage | The point that a request has reached: Requested, Proposed, Changes required, Accepted or Declined. |
| Review | A maintainer reads the proposed design. The outcome is Accepted, Declined or Changes required. The maintainer writes the reason. |
| Status | How far you can trust a released component: Experimental, Stable or Deprecated. |
| Blocker | A reason to stop a promotion. A team writes it as a comment on the promotion pull request. |

## Make a request

Use one Request card for everything: a new component, a change, new tokens or a bug.

1. Look in the system first. Search the component pages of the Figma file. If a close match exists, ask for a change to it.
2. Go to the Requests and changes page. Copy a Request card to your own frame.
3. Set the Type. Fill in What, Where and Why.
4. Add a proposed design to the card, now or later. Send the link to a maintainer.
5. A maintainer adds a Request line for the card to the Board and moves it when the stage changes.

| Field | What to write |
|---|---|
| Type | The kind of request. Use one of: New tokens, Change, New component, From product. For Change, put the component name in the Title. For From product, put the product name in the Title. |
| What | One sentence. Say what the system cannot do now. For a bug, say what is wrong. Do not say how it must look. |
| Where | Links to the screens that need it. A new component needs two places or more. One place means a variant. |
| Why | Say who needs it and why. Name the components that you looked at. Say why each one does not fit. |
| Proposed design | Your design frame. Drop it into the design area of the card. |
| Justification | A maintainer writes this. It gives the reason for the review outcome. |

If a maintainer has a question, the maintainer writes a comment on the card. The stage does not change.

## Stages

Each request is in one stage. The Stage property of the card shows it. The Figma file shows the path as a diagram on the Requests and changes page. The card covers design approval only.

| Stage | What it means | Next |
|---|---|---|
| Requested | A person sent the card. | The person adds a proposed design. |
| Proposed | The card has a proposed design. | A maintainer reviews it. |
| Changes required | The maintainer wrote what to change in Justification. | The person updates the design. The card goes back to Proposed. |
| Accepted | The maintainer accepted the design and wrote why. | A maintainer builds, tests and releases it. The card is finished. |
| Declined | The maintainers do not do the work. Justification gives the reason. | None. |

After a card is Accepted, the maintainer does the work. The agent can build it. The checks in `CONTRIBUTING.md` apply. The card does not track the build, the tests or the release.

## How maintainers decide

The maintainers set a fixed time to read new cards. They review each proposed design and choose one of three outcomes: Accepted, Changes required, or Declined. They always write the reason in Justification.

A maintainer chooses the smallest change that does the job:

- A token before a variant.
- A variant before a component.
- A component before a pattern.

A requester can appeal one time. To appeal, add new evidence to the card and set the proposed design again.

A breaking change needs a major version. Write it in `UPGRADING.md`.

## Component status

Each released component has one of three statuses. The Status tag next to the component name in Figma shows it. Storybook, `docs/REFERENCE.md` and `dist/system.json` show it also. The status is in `scripts/components_manifest.py`.

| Status | What it means |
|---|---|
| Experimental | The component is new. It can change in a minor version. Do not use it on a screen that cannot accept a change. |
| Stable | Changes follow semantic versioning. A change that breaks existing screens waits for a major version. |
| Deprecated | The component still works. Its description gives the replacement and the version that removes it. |

A new component starts as Experimental when it is released. You cannot add a new component as Stable.

## Promote a component from Experimental to Stable

Open a pull request that removes the component from `EXPERIMENTAL` in `scripts/components_manifest.py`. Use the template `promote-to-stable.md`. Three conditions must be true.

**1. The automatic checks pass.** The `promotion` check runs `scripts/check_promotion.py`. The pull request fails if one of these is false:

- The component is in a numbered release.
- The changelog records no breaking change to it since then.
- Each Figma state has an audited story. If a state has no story, write the reason in `exempt_states` in the manifest.
- The component has a Code Connect template, a Storybook story, a purpose and an accessibility note.

The checks `figma-fidelity` and `quality` must also pass. They check that Storybook matches Figma and that the component passes axe, zoom, right-to-left and forced-colours tests.

**2. The feedback window ends with no blocker.** The teams work alone, so the system does not count who uses a component. Instead, announce the promotion where teams read the release notes. Keep the window open for at least five working days. A team can raise a blocker. To do this, the team writes a comment on the pull request and says what breaks for them. If a blocker is open, the component stays Experimental.

**3. The code owner approves.** The code owner reads the component in Figma and in Storybook first.

## Deprecate a component

Set the status to Deprecated in the manifest. You must also set `replaced_by` and `removal_version`. The `promotion` check fails if you do not. Write the change in `CHANGELOG.md` and `UPGRADING.md`.

## Product-specific work

Some work is for one product only. Do not ask for it in core. Put it in the product space. `docs/PRODUCTS.md` tells you how.

When a second product needs the same token or component, make a Request card. Start the What with "Move from <product>".

## Build an accepted card

A maintainer builds each accepted card. The agent can do the work. A person can do it instead. Follow `CONTRIBUTING.md`. Open a pull request. Put the link to the card in it. The pull request template lists the checks.

## Releases and versions

The system uses semantic versioning. The files are `VERSION` and `CHANGELOG.md`. Each release lists what is added, changed and deprecated.
