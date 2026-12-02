# Governance: how the system changes

The IB Design System is a product with users (designers and engineers across the products) and a team that maintains it. This page says how a request becomes a released change. `CONTRIBUTING.md` says how to build the change once it is accepted.

## Where requests go

The workflow is designer-first, so a request starts in Figma. Page **12 Requests and changes** holds the **Request card** component (Kind: New component, Change or Bug; Status: the stages below) and the Board. A designer duplicates a card onto their own frame, fills it in, and sends the link to the maintainers. A maintainer mirrors every card to a GitHub issue made from the matching form (**New component request**, **Change to an existing component or token**, **Bug or mismatch**), puts the issue number on the card and keeps the card's Status current. Anyone may open the issue directly instead, and the maintainer then makes the card. The issue is the record of the discussion and the work; the card is what designers see. Requests sent any other way (chat, email) are copied into a card and an issue by whoever receives them.

## Stages

| Stage | Label | What happens | Leaves the stage when |
|---|---|---|---|
| Proposed | `status: proposed` | Submitted, waiting for triage | The team has read it |
| Needs info | `status: needs info` | The team asked a question | The requester answers; closed if silent for a release cycle |
| Accepted | `status: accepted` | Wanted, prioritised, not started | Someone starts it |
| In design | `status: in design` | Figma component built with states, tokens and description | Figma matches the written spec |
| In build | `status: in build` | Manifest, stories, component, Code Connect | Generators run, fidelity audit passes |
| In review | `status: in review` | Accessibility (axe, keyboard, zoom, RTL), docs, changelog | Reviewer signs off |
| Released | `status: released` | Merged and tagged | |
| Declined | `status: declined` | Not doing; the reason is written on the issue | |

## Triage

The maintainers triage new issues at a regular fixed cadence and answer every one: accept, ask, or decline with a reason. A request is ready to accept when:

1. The need is stated in one sentence, with at least two places it is used. One place is a variant request.
2. Existing components were tried and the gap is explained.
3. It does not duplicate something in `docs/REFERENCE.md`.
4. Someone can own it (see decisions).

Smallest unit first: a token or variant before a component; a component before a pattern.

## Decisions

The maintainers decide what is accepted, and the owner in `.github/CODEOWNERS` reviews every pull request. A decline can be appealed once by adding new evidence to the issue. Any breaking change (a removed or renamed token, component or input; a value change that alters what existing screens show) needs a major version and an entry in `UPGRADING.md`.

## Component status

Every component carries one of three statuses, shown by the Status tag next to its heading in Figma, in its Storybook description, and as `maturity` in `dist/system.json` (set in `scripts/components_manifest.py`).

- **Experimental:** new. It may change in a minor version, so avoid it on screens that cannot absorb a change until it is Stable.
- **Stable:** changes follow semantic versioning. Anything that would break existing screens waits for a major version.
- **Deprecated:** still works. Its description names the replacement and the version that removes it.

A new component starts Experimental at the moment it is released. A component under design, build or review is not in the library and has no status; its stage is on its request card.

### Experimental to Stable

Promotion is a pull request that removes the component from `EXPERIMENTAL` in `scripts/components_manifest.py`, opened with the **promote-to-stable** template (`?template=promote-to-stable.md`). Three things must be true.

1. **The measurable gates pass.** The `promotion` check (`scripts/check_promotion.py`) fails the pull request unless the component: has shipped in a numbered release; has no breaking change recorded since; has an audited story for every Figma State; has a Code Connect template, a Storybook story, a purpose and an accessibility note; and has no open bug naming it. The `figma-fidelity` and `quality` checks (fidelity to Figma, axe, zoom, right-to-left, forced colours) must pass as for any change.
2. **The feedback window closes with no blocker.** Product teams work independently, so the system does not try to count who uses a component. Instead the promotion is announced where teams see release notes and stays open for at least five working days. Any team can block it by opening a change request or bug that names the component and says what would break for them. A promotion with an unresolved blocker stays Experimental.
3. **The code owner signs off** after reading the component in Figma and Storybook.

A new component cannot be added as Stable, and a Deprecated component must name `replaced_by` and `removal_version` in the manifest; the same check enforces both. A deprecation is announced in the changelog and `UPGRADING.md`.

## Contributing the work yourself

Anyone can build an accepted request. Say so on the issue, follow `CONTRIBUTING.md`, and open a pull request that closes the issue. The pull request template carries the checks.

## Releases and versions

Semantic versioning (`VERSION`, `CHANGELOG.md`). Every release lists what was added, changed and deprecated, linked to the issues that asked for it. The Figma Start page shows the current version and links to the changelog.
