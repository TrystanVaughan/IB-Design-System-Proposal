import { Injectable, signal } from '@angular/core';

/** Narrow screens (640px and under) use the Mobile arrangements: the App header's Menu button and Compact pagination. */
export const NARROW_QUERY = '(max-width: 640px)';

@Injectable({ providedIn: 'root' })
export class Viewport {
  readonly narrow = signal(false);
  constructor() {
    if (typeof matchMedia !== 'function') return;
    const q = matchMedia(NARROW_QUERY);
    this.narrow.set(q.matches);
    q.addEventListener('change', (e) => this.narrow.set(e.matches));
  }
}
