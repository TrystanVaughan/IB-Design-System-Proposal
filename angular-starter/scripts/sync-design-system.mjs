// Copies the built design-system files into src/design-system. Run: npm run sync-ds
import { copyFileSync, mkdirSync } from 'node:fs';
const src = new URL('../../dist/', import.meta.url), dst = new URL('../src/design-system/', import.meta.url);
mkdirSync(dst, { recursive: true });
for (const f of ['tokens.css', 'foundations.css', 'kendo-bridge.css', 'kendo-bridge-foundations.css', 'kendo-bridge-sizing.css', 'kendo-bridge-layers.css', 'tailwind.css']) copyFileSync(new URL(f, src), new URL(f, dst));
for (const f of ['marketplace-components.css']) copyFileSync(new URL('products/' + f, src), new URL(f, dst));   // product tokens and component rules: safe next to core (no font or brand change)
console.log('design-system files synced');
