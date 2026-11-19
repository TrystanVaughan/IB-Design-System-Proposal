import { TestBed } from '@angular/core/testing';
import { Viewport, NARROW_QUERY } from './viewport';

describe('Viewport', () => {
  afterEach(() => vi.unstubAllGlobals());

  function stubMatchMedia(matches: boolean) {
    let listener: ((e: { matches: boolean }) => void) | undefined;
    const queries: string[] = [];
    vi.stubGlobal('matchMedia', (q: string) => {
      queries.push(q);
      return { matches, addEventListener: (_: string, l: typeof listener) => (listener = l) };
    });
    return { queries, fire: (m: boolean) => listener?.({ matches: m }) };
  }

  it('starts from the current window width and uses the 640px breakpoint', () => {
    const mm = stubMatchMedia(true);
    expect(TestBed.inject(Viewport).narrow()).toBe(true);
    expect(mm.queries).toEqual([NARROW_QUERY]);
    expect(NARROW_QUERY).toBe('(max-width: 640px)');
  });

  it('follows the window as it is resized', () => {
    const mm = stubMatchMedia(false);
    const v = TestBed.inject(Viewport);
    expect(v.narrow()).toBe(false);
    mm.fire(true);
    expect(v.narrow()).toBe(true);
    mm.fire(false);
    expect(v.narrow()).toBe(false);
  });
});
