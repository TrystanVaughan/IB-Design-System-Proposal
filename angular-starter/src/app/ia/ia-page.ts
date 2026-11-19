import { Component, HostListener, Input, inject } from '@angular/core';
import { NgComponentOutlet, NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { DS_COMPONENTS } from '../ds/registry';
import { Viewport } from './viewport';

/** Figma properties a page sets differently on narrow screens (the components' Mobile arrangements). */
const NARROW_PROPS: Record<string, Record<string, unknown>> = { 'App header': { 'Menu button': true }, 'Pagination': { 'Variant': 'Compact' } };

export interface IaComponentNode { component: string; props?: Record<string, unknown>; note?: string; to?: string; on?: string; content?: Record<string, unknown> }
export interface IaLayoutNode { layout: 'stack' | 'row' | 'grid' | 'columns' | 'overlay'; widths?: number[]; justify?: string; dismiss?: string; gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'; columns?: number; role?: string; label?: string; children: IaNode[] }
export type IaNode = IaComponentNode | IaLayoutNode;
export interface IaPageDef { id: string; title: string; purpose?: string; root: IaLayoutNode }

/** Renders an IA page (ia/pages/*.json): layout nodes become token-spaced containers, component nodes
 *  become the generated design-system components with their Figma properties mapped to inputs. */
@Component({
  selector: 'ia-page',
  imports: [NgComponentOutlet, NgFor, NgIf, NgTemplateOutlet],
  template: `
    <ng-template #node let-n>
      <ng-container *ngIf="n.component; else lay">
        <span *ngIf="n.to; else plain" class="ia-go" (click)="go(n.to, $event, n.on)"><ng-container *ngComponentOutlet="entry(n).type; inputs: inputs(n)" /></span>
        <ng-template #plain><ng-container *ngComponentOutlet="entry(n).type; inputs: inputs(n)" /></ng-template>
      </ng-container>
      <ng-template #lay>
        <div *ngIf="n.layout === 'overlay'; else regular" class="ia-overlay" (keydown.escape)="n.dismiss && go(n.dismiss)">
          <div class="ia-overlay__base"><ng-container *ngTemplateOutlet="node; context: { $implicit: n.children[0] }" /></div>
          <div class="ia-overlay__scrim" (click)="n.dismiss && go(n.dismiss)" aria-hidden="true"></div>
          <div class="ia-overlay__layer"><ng-container *ngTemplateOutlet="node; context: { $implicit: n.children[1] }" /></div>
        </div>
        <ng-template #regular><div [class]="'ia-' + n.layout" [style.--ia-gap]="n.gap === 'none' ? '0px' : 'var(--spacing-stack-' + (n.gap || 'md') + ')'" [style.--ia-cols]="n.columns || null" [style.--ia-widths]="n.widths ? n.widths.join('px ') + 'px' : null"
             [attr.data-justify]="n.justify || null" [attr.role]="n.role || null" [attr.aria-label]="n.label || null">
          <ng-container *ngFor="let c of n.children"><ng-container *ngTemplateOutlet="node; context: { $implicit: c }" /></ng-container>
        </div></ng-template>
      </ng-template>
    </ng-template>
    <ng-container *ngTemplateOutlet="node; context: { $implicit: page.root }" />
  `,
})
export class IaPage {
  @Input({ required: true }) page!: IaPageDef;

  /** Escape closes an overlay wherever focus is (the panel's own key handler only fires from inside it). */
  @HostListener('document:keydown.escape') escape() {
    const find = (n: any): string | undefined => n?.layout === 'overlay' ? n.dismiss : (n?.children ?? []).map(find).find(Boolean);
    const d = find((this.page as any).root); if (d) this.go(d);
  }

  /** Navigate to another IA page (the app routes are the page ids). */
  go(to: string, e?: Event, on?: string) {
    if (on && !(e?.target as Element | null)?.closest(on)) return; // only the named inner element navigates (e.g. a header's name button)
    location.hash = '#' + to; window.scrollTo(0, 0);
  }

  private viewport = inject(Viewport);

  entry(n: IaComponentNode) {
    const e = DS_COMPONENTS[n.component];
    if (!e) throw new Error(`IA page '${this.page.id}': unknown component '${n.component}'`);
    return e;
  }
  inputs(n: IaComponentNode): Record<string, unknown> {
    const map = this.entry(n).inputs, out: Record<string, unknown> = {};
    const props = { ...(n.props ?? {}), ...(this.viewport.narrow() ? NARROW_PROPS[n.component] ?? {} : {}) };
    for (const [fig, v] of Object.entries(props)) {
      if (!(fig in map)) throw new Error(`IA page '${this.page.id}': '${n.component}' has no property '${fig}'`);
      out[map[fig]] = v;
    }
    Object.assign(out, n.content ?? {}); // content inputs (not Figma properties), e.g. a Table of contents' entries
    return out;
  }
}
