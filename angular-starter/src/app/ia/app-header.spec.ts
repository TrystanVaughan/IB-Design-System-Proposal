import { TestBed } from '@angular/core/testing';
import { DsAppHeader } from '../ds/app-header';

describe('DsAppHeader Menu button', () => {
  function render(menuBtn: boolean) {
    const f = TestBed.createComponent(DsAppHeader);
    f.componentRef.setInput('variant', 'Educator');
    f.componentRef.setInput('productName', 'Example');
    f.componentRef.setInput('navItems', [{ label: 'Home', current: true }, { label: 'Library' }]);
    f.componentRef.setInput('menuButton', menuBtn);
    f.detectChanges();
    return { f, el: f.nativeElement as HTMLElement };
  }

  it('is absent by default and the inline links show', () => {
    const { el } = render(false);
    expect(el.querySelector('.ds-ah__menubtn')).toBeNull();
    expect(el.querySelector('.ds-ah__nav')).not.toBeNull();
  });

  it('replaces the inline links and opens a drawer, exposing its state', () => {
    const { f, el } = render(true);
    const btn = el.querySelector<HTMLButtonElement>('.ds-ah__menubtn')!;
    expect(el.querySelector('.ds-ah__nav')).toBeNull();
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    expect(el.querySelector('.ds-ah__drawer')).toBeNull();
    btn.click(); f.detectChanges();
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    const drawer = el.querySelector('.ds-ah__drawer')!;
    expect(drawer.id).toBe(btn.getAttribute('aria-controls'));
    expect([...drawer.querySelectorAll('a')].map((a) => a.textContent?.trim())).toEqual(['Home', 'Library']);
    expect(drawer.querySelector('a[aria-current="page"]')?.textContent?.trim()).toBe('Home');
    btn.click(); f.detectChanges();
    expect(el.querySelector('.ds-ah__drawer')).toBeNull();
  });
});
