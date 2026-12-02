## Promote to Stable

Component:

This pull request must change one thing: it removes the component from `EXPERIMENTAL` in `scripts/components_manifest.py`.

## Automatic checks
The `promotion` check tests these items. The pull request fails if one is false.
- [ ] The component is in a numbered release.
- [ ] The changelog records no breaking change to it since then.
- [ ] Each Figma state has an audited story, or `exempt_states` gives the reason.
- [ ] The component has a Code Connect template, a Storybook story, a purpose and an accessibility note.
- [ ] No open bug issue has the component name in its title.

## Other checks that must pass
- [ ] `figma-fidelity`: Storybook matches Figma in Light and in Dark.
- [ ] `quality`: axe, zoom, right-to-left and forced-colours tests pass.

## Checks by a person
- [ ] **Feedback window.** You announced the promotion where teams read the release notes. Link: ____
  The window is open for at least five working days. It ends on: ____
- [ ] **No blocker.** No team raised a blocker, or you resolved each one. Links: ____
- [ ] **Approval.** The code owner read the component in Figma and in Storybook and approves.

A team raises a blocker when it opens a change request or a bug that has the component name. The team says what breaks for them. If a blocker is open, the component stays Experimental.
