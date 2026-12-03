# How the system changes

This page tells you how a request becomes a change in the design system. It tells you who decides and what each status means. Read it before you ask for a new component or a change.

The text follows the rules of Simplified Technical English (ASD-STE100): short sentences, one word for one meaning, and "must" for a rule.

## Terms

| Term | Meaning |
|---|---|
| Maintainer | A person who owns the design system and decides what changes. The names are in `.github/CODEOWNERS`. |
| Request | A written ask for a new component, a change, or a fix. |
| Request card | The Figma component that holds a request. It is on page 12 of the Figma file. |
| Issue | The GitHub record of a request. |
| Stage | The point that a request has reached in the process. |
| Status | How far you can trust a released component: Experimental, Stable or Deprecated. |
| Release | A numbered version of the system, for example 0.6.0. |
| Breaking change | A change that makes existing screens look or work in a different way. |
| Blocker | A reason to stop a change. A team writes it as an issue. |
| Feedback window | The time in which a team can raise a blocker. |

## Make a request

A request starts in Figma. Do these steps:

1. Look in the system first. Search page 08 of the Figma file, `docs/REFERENCE.md` and `dist/system.json`.
2. If a close match exists, ask for a change to it. Do not ask for a new component.
3. Go to page 12 of the Figma file. Copy a Request card to your own frame.
4. Set Kind to New component, Change or Bug.
5. Fill in each field of the card.
6. Send the link to your card to a maintainer.

You can also open a GitHub issue. Use the form that has the same name as the Kind. The maintainer then makes the card.

A maintainer makes an issue for each card. The maintainer writes the issue number on the card and keeps the Status of the card correct. The issue is the record of the discussion and the work. The card is what designers see.

### What the card must say

| Field | What to write |
|---|---|
| Need | One sentence. Say who needs it, on which screen, and what the system cannot do now. Do not say how it must look. |
| Evidence | Links to the screens that need it. A new component needs two places or more. One place means a variant. |
| Already tried | The components that you looked at. Say why each one does not fit. |
| Needed by | A date or a release. Write "none" if there is no date. |
| Requested by | Your name and your team. |

A request is ready when all of these are true:

- The need is clear.
- At least two places use it, if it is a new component.
- You tried the existing components.
- Nothing in `docs/REFERENCE.md` does the same job. No open request asks for the same thing.

## Stages

Each request is in one stage. The label on the issue and the Status on the card show the stage.

| Stage | What happens | The request moves on when |
|---|---|---|
| Proposed | The request is sent. It waits for a maintainer. | A maintainer reads it. |
| Needs info | A maintainer asked a question. | The requester answers. The maintainer closes the request if nobody answers in one release. |
| Accepted | The system needs it. Nobody started the work. | A person starts the work. |
| In design | The person builds the component in Figma. It has all states, tokens and a description. | The Figma component matches the written specification. |
| In build | The person writes the manifest, stories, component and Code Connect template. | The generators run and the fidelity audit passes. |
| In review | A reviewer checks accessibility, documents and the changelog. | The reviewer approves. |
| Released | The change is merged, tagged and in the changelog. | Not applicable. |
| Declined | The maintainers do not do the work. They write the reason on the request. | Not applicable. |

A component in the stages In design, In build or In review is not in the library. It has no status. Keep that work in a Figma branch or on a work-in-progress page.

## How maintainers decide

The maintainers set a fixed time to read new requests. They answer each request in one of three ways: accept, ask, or decline with a reason.

A maintainer chooses the smallest change that does the job:

- A token before a variant.
- A variant before a component.
- A component before a pattern.

The code owner in `.github/CODEOWNERS` reviews each pull request. A requester can appeal one time. To appeal, add new evidence to the request.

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

A promotion is a pull request. The pull request removes the component from `EXPERIMENTAL` in `scripts/components_manifest.py`. Open it with the template `promote-to-stable.md`. Three conditions must be true.

**1. The automatic checks pass.** The `promotion` check runs `scripts/check_promotion.py`. The pull request fails if one of these is false:

- The component is in a numbered release.
- The changelog records no breaking change to it since then.
- Each Figma state has an audited story. If a state has no story, write the reason in `exempt_states` in the manifest.
- The component has a Code Connect template, a Storybook story, a purpose and an accessibility note.
- No open bug issue has the component name in its title.

The checks `figma-fidelity` and `quality` must also pass. They check that Storybook matches Figma and that the component passes axe, zoom, right-to-left and forced-colours tests.

**2. The feedback window ends with no blocker.** The teams work alone, so the system does not count who uses a component. Instead, announce the promotion where teams read the release notes. Keep the window open for at least five working days. A team can raise a blocker. To do this, the team opens a change request or a bug that has the component name. The team says what breaks for them. If a blocker is open, the component stays Experimental.

**3. The code owner approves.** The code owner reads the component in Figma and in Storybook first.

## Deprecate a component

Set the status to Deprecated in the manifest. You must also set `replaced_by` and `removal_version`. The `promotion` check fails if you do not. Write the change in `CHANGELOG.md` and `UPGRADING.md`.

## Product-specific work

Some work is for one product only. Do not ask for it in core. Put it in the product space. `docs/PRODUCTS.md` tells you how.

A product team owns its product space. The design system team reviews only the checks that protect core: a product must not change a core token (except the brand slots and the font family), and the contrast checks must pass.

When a second product needs the same token or component, ask to move it into core. Use the form "New component request" and set "Where is it needed" to "Move from a product space".

## Do the work yourself

Anyone can do the work for an accepted request. Write a comment on the issue. Follow `CONTRIBUTING.md`. Open a pull request that closes the issue. The pull request template lists the checks.

## Releases and versions

The system uses semantic versioning. The files are `VERSION` and `CHANGELOG.md`. Each release lists what is added, changed and deprecated. Each item links to the issue that asked for it. Page 00 of the Figma file shows the current version.
