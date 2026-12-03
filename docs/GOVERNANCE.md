# How the system changes

This page tells you how to ask for a change to the design system. It tells you who decides and what each word means. A request lives in Figma only. There is no GitHub issue.

The text follows the rules of Simplified Technical English (ASD-STE100): short sentences, one word for one meaning, and "must" for a rule.

## Terms

| Term | Meaning |
|---|---|
| Maintainer | A person who owns the design system and decides what changes. The names are in `.github/CODEOWNERS`. |
| Request card | The Figma component that holds one request. It is on page 12 of the Figma file. |
| Stage | The point that a request has reached: Requested, Accepted, Building, Done or Declined. |
| Status | How far you can trust a released component: Experimental, Stable or Deprecated. |
| Release | A numbered version of the system, for example 0.6.0. |
| Blocker | A reason to stop a change. A team writes it as a comment on the Request card. |

## Make a request

Use one Request card for everything: a new component, a change, a bug or a promotion.

1. Look in the system first. Search page 08 of the Figma file. If a close match exists, ask for a change to it.
2. Go to page 12. Copy a Request card to your own frame.
3. Fill in the four fields.
4. Tell a maintainer. Send the link to your card.

| Field | What to write |
|---|---|
| Need | One sentence. Say who needs it, on which screen, and what the system cannot do now. For a bug, say what is wrong. Do not say how it must look. |
| Where | Links to the screens that need it. A new component needs two places or more. One place means a variant. |
| Tried | The components that you looked at. Say why each one does not fit. |
| Needed by | A date or a release. Write "none" if there is no date. |

If a maintainer has a question, the maintainer writes a comment on the card. The stage does not change.

## Stages

Each request is in one stage. The Stage property of the card shows it.

| Stage | What it means | Next |
|---|---|---|
| Requested | You sent the card. It waits for a maintainer. | A maintainer accepts or declines it. |
| Accepted | The system needs it. Nobody started the work. | A person starts the work. |
| Building | A person designs it in Figma, writes the code, and a reviewer checks it. | The change is in a numbered release. |
| Done | The change is in a numbered release and in the changelog. | None. |
| Declined | The maintainers do not do the work. They write the reason on the card. | None. |

A component in the stage Building is not in the library. It has no status. Keep the work in a Figma branch or on a work-in-progress page.

## How maintainers decide

The maintainers set a fixed time to read new cards. They answer each card in one of three ways: accept, ask, or decline with a reason.

A maintainer chooses the smallest change that does the job:

- A token before a variant.
- A variant before a component.
- A component before a pattern.

A requester can appeal one time. To appeal, add new evidence to the card.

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

Make a Request card with the title "Promote <component> to Stable". Then open a pull request that removes the component from `EXPERIMENTAL` in `scripts/components_manifest.py`. Use the template `promote-to-stable.md`. Three conditions must be true.

**1. The automatic checks pass.** The `promotion` check runs `scripts/check_promotion.py`. The pull request fails if one of these is false:

- The component is in a numbered release.
- The changelog records no breaking change to it since then.
- Each Figma state has an audited story. If a state has no story, write the reason in `exempt_states` in the manifest.
- The component has a Code Connect template, a Storybook story, a purpose and an accessibility note.

The checks `figma-fidelity` and `quality` must also pass. They check that Storybook matches Figma and that the component passes axe, zoom, right-to-left and forced-colours tests.

**2. The feedback window ends with no blocker.** The teams work alone, so the system does not count who uses a component. Instead, announce the promotion where teams read the release notes. Keep the window open for at least five working days. A team can raise a blocker. To do this, the team writes a comment on the Request card and says what breaks for them. If a blocker is open, the component stays Experimental.

**3. The code owner approves.** The code owner reads the component in Figma and in Storybook first.

## Deprecate a component

Set the status to Deprecated in the manifest. You must also set `replaced_by` and `removal_version`. The `promotion` check fails if you do not. Write the change in `CHANGELOG.md` and `UPGRADING.md`.

## Product-specific work

Some work is for one product only. Do not ask for it in core. Put it in the product space. `docs/PRODUCTS.md` tells you how.

When a second product needs the same token or component, make a Request card. Start the Need with "Move from <product>".

## Do the work yourself

Anyone can do the work for an accepted card. Write a comment on the card. Follow `CONTRIBUTING.md`. Open a pull request. Put the link to the card in it. The pull request template lists the checks.

## Releases and versions

The system uses semantic versioning. The files are `VERSION` and `CHANGELOG.md`. Each release lists what is added, changed and deprecated. Page 00 of the Figma file shows the current version.
