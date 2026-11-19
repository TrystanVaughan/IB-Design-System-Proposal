import { IA_PAGES } from './pages';
import { DS_COMPONENTS } from '../ds/registry';
import type { IaNode } from './ia-page';

function components(n: IaNode, out: { page: string; name: string; props: string[] }[], page: string) {
  if ('component' in n) out.push({ page, name: n.component, props: Object.keys(n.props ?? {}) });
  else n.children.forEach((c) => components(c, out, page));
}

describe('IA pages', () => {
  const used: { page: string; name: string; props: string[] }[] = [];
  Object.values(IA_PAGES).forEach((p) => components(p.root, used, p.id));

  it('has the 17 pages, each with a title and an id matching its key', () => {
    expect(Object.keys(IA_PAGES).length).toBe(17);
    for (const [k, p] of Object.entries(IA_PAGES)) {
      expect(p.id).toBe(k);
      expect(p.title.length).toBeGreaterThan(0);
    }
  });

  it('only uses design-system components that exist', () => {
    const missing = used.filter((u) => !DS_COMPONENTS[u.name]).map((u) => `${u.page}: ${u.name}`);
    expect(missing).toEqual([]);
  });

  it('only sets Figma properties the component maps to an input', () => {
    const bad = used.flatMap((u) => u.props.filter((p) => DS_COMPONENTS[u.name] && !(p in DS_COMPONENTS[u.name].inputs)).map((p) => `${u.page}: ${u.name}.${p}`));
    expect(bad).toEqual([]);
  });
});
