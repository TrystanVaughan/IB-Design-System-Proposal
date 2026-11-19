import { TestBed } from '@angular/core/testing';
import { DsBreadcrumb } from '../ds/breadcrumb';

describe('translatable labels', () => {
  it('uses the English default and accepts a translated label', () => {
    const f = TestBed.createComponent(DsBreadcrumb);
    f.detectChanges();
    const nav = () => (f.nativeElement as HTMLElement).querySelector('nav')!;
    expect(nav().getAttribute('aria-label')).toBe('Breadcrumb');
    f.componentRef.setInput('labelBreadcrumb', 'Translated label');
    f.detectChanges();
    expect(nav().getAttribute('aria-label')).toBe('Translated label');
  });
});
