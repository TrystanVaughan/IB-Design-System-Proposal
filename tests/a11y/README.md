# Accessibility audit

Automated checks across the Northlight prototype (17 routes), a cold-built Resource library page and the Angular starter.

```
cd tests/a11y && npm install
# serve the three targets (prototype on 8765, Angular build on 8770, a static page on 8772), then:
python3 audit.py          # writes results.json and a few screenshots
```
Modes per page: Light and Dark axe (WCAG 2.2 AA and best practice), 640px (200% zoom), 320px (400% zoom, reflow), RTL, WCAG 1.4.12 text spacing, forced colours, and 200% text size.
These checks do not replace a screen reader. See `docs/VERIFICATION.md` for the manual script.
