# Upgrading

Each release has a tag `vX.Y.Z` on GitHub. Each release has a zip file of tokens, built CSS, documents and the Angular layer. Read `CHANGELOG.md` to see what changed. Then read the entry on this page to see what you must do.

**Every upgrade**
1. Replace `dist/` (or `dist/tailwind.css`). In the Angular starter, run `npm run sync-ds` and build again.
2. If you own hand-written CSS that uses the system, run `python3 scripts/lint_css.py` on it. Raw colours and values that are not on the grid are the usual cause of drift.
3. Make your own screenshots and visual tests again. In a minor release, the size and position of parts can change when they move to the Figma tokens.
4. A **major** release removes or renames something. The changelog gives each new name for each renamed item.

There are no release-specific steps yet. When a release needs one, add an entry here.
