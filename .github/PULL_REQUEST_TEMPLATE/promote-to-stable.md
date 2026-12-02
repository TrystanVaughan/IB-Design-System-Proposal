## Promote to Stable

Component(s):
Open this PR with `?template=promote-to-stable.md`. It changes the component out of `EXPERIMENTAL` in `scripts/components_manifest.py` and nothing else.

## Automatic gates (the `promotion` check runs these)
- [ ] Shipped in a numbered release and named in its CHANGELOG section
- [ ] No breaking change to it recorded since, including Unreleased
- [ ] Every Figma State has an audited story (or the reason is in `exempt_states`)
- [ ] Code Connect template, Storybook story, purpose and accessibility note exist
- [ ] No open bug issue names it

## Also required to merge (existing checks)
- [ ] `figma-fidelity` passes: Storybook matches Figma in Light and Dark
- [ ] `quality` passes: axe, zoom, right-to-left and forced colours

## Human gates
- [ ] **Feedback window:** announced where product teams see release notes, link: ____. Open for at least 5 working days, ending ____.
- [ ] **No blockers:** no team has opened a change request or bug against it during the window, or every one is resolved. Link any: ____
- [ ] **Maintainer sign-off:** the code owner has read the component page in Figma and Storybook and agrees it is ready.

A team blocks a promotion by opening a change request or bug that names the component and says what would break for them. A promotion with an unresolved blocker stays Experimental.
