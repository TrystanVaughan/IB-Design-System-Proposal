# Hosting Storybook and the starter

**Long term:** host the built Storybook (`angular-starter/dist/storybook`) and the starter (`angular-starter/dist/angular-starter/browser`) on internal hosting that only staff can reach, rebuilt on each tagged release. The repository has no licence file yet and Kendo is a licensed product, so they should not be public.

**Today:** the `site` workflow (Actions tab, Run workflow) publishes both to GitHub Pages for a demo. It is manual on purpose. A Pages site is public once deployed, so unpublish it afterwards (Settings, Pages).

To serve a build locally: `python3 -m http.server 8771` inside `angular-starter/dist/storybook`, or `8770` inside `angular-starter/dist/angular-starter/browser` (the ports the tests expect).
