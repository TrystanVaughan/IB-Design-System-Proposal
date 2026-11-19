// Hand-written (not generated): there is no single Figma component for a set of tabs. `ds-tab` (generated) is the visual spec of ONE tab;
// this is the working set, built on the Kendo TabStrip so it has the tablist / tab / tabpanel roles, aria-controls and arrow-key, Home and End
// behaviour. Styling is the shared `.k-tabstrip` block in styles.css, which is the same as `ds-tab`. Tested by tests/a11y/tabs.py.
import { ChangeDetectionStrategy, Component, TemplateRef, contentChildren, input, output, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TabContentDirective, TabStripComponent, TabStripTabComponent } from '@progress/kendo-angular-layout';

/** One panel of a `ds-tabs`. Put the panel content inside it. */
@Component({
  selector: 'ds-tab-panel',
  template: '<ng-template #body><ng-content /></ng-template>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsTabPanel {
  /** The tab's label. Short, at most about three words. */
  label = input.required<string>();
  body = viewChild.required<TemplateRef<unknown>>('body');
}

/** Switch between views of the same content, one at a time. At most six tabs. Use links to go to another page. */
@Component({
  selector: 'ds-tabs',
  imports: [NgTemplateOutlet, TabStripComponent, TabStripTabComponent, TabContentDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<kendo-tabstrip [attr.aria-label]="label()" [keepTabContent]="true" (tabSelect)="selectedChange.emit($event.index)">
    @for (p of panels(); track p; let i = $index) {
      <kendo-tabstrip-tab [title]="p.label()" [selected]="i === selected()">
        <ng-template kendoTabContent><ng-container [ngTemplateOutlet]="p.body()" /></ng-template>
      </kendo-tabstrip-tab>
    }
  </kendo-tabstrip>`,
})
export class DsTabs {
  /** Names the set of tabs for assistive technology, for example "Resource views". */
  label = input<string>('');
  /** Index of the selected tab. */
  selected = input<number>(0);
  selectedChange = output<number>();
  panels = contentChildren(DsTabPanel);
}
