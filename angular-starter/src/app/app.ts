import { DsAlert } from './ds/alert';
import { DsPageHeader } from './ds/page-header';
import { DsSelect } from './ds/select';
import { DsTable } from './ds/table';
import { DsFooter } from './ds/footer';
import { DsAppHeader } from './ds/app-header';
import { IaPage } from './ia/ia-page';
import { IA_PAGES } from './ia/pages';
import { Component, ElementRef, effect, signal, viewChild, computed } from '@angular/core';
import { ButtonComponent } from '@progress/kendo-angular-buttons';
import { DropDownListComponent } from '@progress/kendo-angular-dropdowns';
import { DialogComponent, DialogActionsComponent } from '@progress/kendo-angular-dialog';
import { GridComponent, ColumnComponent, CellTemplateDirective } from '@progress/kendo-angular-grid';
import { ContextMenuComponent, ContextMenuSelectEvent } from '@progress/kendo-angular-menu';
import { IconComponent } from './icon';

interface Resource { id: number; title: string; type: string; subject: string; updated: string; detail: string }

@Component({
  selector: 'app-root',
  imports: [ButtonComponent, DropDownListComponent, DialogComponent, DialogActionsComponent, GridComponent, ColumnComponent, CellTemplateDirective, ContextMenuComponent, IconComponent, DsAlert, DsPageHeader, DsSelect, DsTable, DsFooter, DsAppHeader, IaPage],
  templateUrl: './app.html',
  host: { '(window:hashchange)': 'onHash()' },
})
export class App {
  /** Worked example (docs/examples/process): a page assembled from ia/pages/saved-resources.json alone. */
  iaPage = computed(() => IA_PAGES[this.route().replace(/^#\/?/, '')]);
  route = signal(typeof location === 'undefined' ? '' : location.hash);
  onHash() { this.route.set(location.hash); }
  subjects = ['All subjects', 'Mathematics', 'Science', 'Languages', 'Humanities', 'Arts', 'Technology'];
  sorts = ['Recently updated', 'Title A to Z', 'Subject'];
  subject = signal('All subjects');
  sort = signal('Recently updated');

  all: Resource[] = [
    { id: 1, title: 'Fractions and ratios: teacher guide', type: 'PDF', subject: 'Mathematics', updated: '12 Nov 2026', detail: '12 pages · 2.4 MB' },
    { id: 2, title: 'Investigating forces: practical worksheet', type: 'PDF', subject: 'Science', updated: '10 Nov 2026', detail: '4 pages · 0.8 MB' },
    { id: 3, title: 'Reading across texts: classroom activities', type: 'Web page', subject: 'Languages', updated: '6 Nov 2026', detail: 'Online · 8 minute read' },
    { id: 4, title: 'Sources and evidence: introduction video', type: 'Video', subject: 'Humanities', updated: '5 Nov 2026', detail: '11 minutes' },
    { id: 5, title: 'Colour and composition: unit guide', type: 'PDF', subject: 'Arts', updated: '29 Oct 2026', detail: '16 pages · 3.1 MB' },
    { id: 6, title: 'Algorithms in everyday life: slides', type: 'Slides', subject: 'Technology', updated: '27 Oct 2026', detail: '24 slides' },
  ];
  rows = computed(() => {
    let r = this.all.filter((x) => this.subject() === 'All subjects' || x.subject === this.subject());
    if (this.sort() === 'Title A to Z') r = [...r].sort((a, b) => a.title.localeCompare(b.title));
    if (this.sort() === 'Subject') r = [...r].sort((a, b) => a.subject.localeCompare(b.subject));
    return r;
  });

  footerGroups = [{ h: 'Resources', l: ['Teaching guides', 'Worksheets', 'Videos'] }, { h: 'Support', l: ['Help centre', 'Contact us', 'Accessibility'] }];
  menuItems = [{ text: 'Preview' }, { text: 'Edit details' }, { text: 'Duplicate' }, { text: 'Share' }, { text: 'Delete', cssClass: 'ds-destructive' }];
  menu = viewChild.required<ContextMenuComponent>('menu');
  menuRow = signal<Resource | null>(null);

  // Kendo Dialog neither moves focus into its content nor returns it to the trigger. Both are done here.
  private trigger: HTMLElement | null = null;
  qInput = viewChild<ElementRef<HTMLInputElement>>('qInput');
  constructor() { effect(() => { if (this.searchOpen()) setTimeout(() => this.qInput()?.nativeElement.focus(), 0); }); }
  remember() { this.trigger = document.activeElement as HTMLElement; }
  restore() { const t = this.trigger; this.trigger = null; if (t && document.contains(t)) setTimeout(() => t.focus(), 0); }
  closeAll() { this.searchOpen.set(false); this.query.set(''); this.previewRow.set(null); this.deleteRow.set(null); this.restore(); }

  searchOpen = signal(false);
  query = signal('');
  results = computed(() => { const q = this.query().trim().toLowerCase(); return q ? this.all.filter((x) => x.title.toLowerCase().includes(q) || x.subject.toLowerCase().includes(q)) : []; });
  previewRow = signal<Resource | null>(null);
  deleteRow = signal<Resource | null>(null);
  status = signal('');

  columns = [{ label: 'Title', kind: 'two-line' as const, sortable: true }, { label: 'Type', width: 120 }, { label: 'Subject', width: 160 }, { label: 'Updated', width: 140, sortable: true }, { label: 'Actions', width: 72, kind: 'action' as const }];
  tableRows = computed(() => this.rows().map((r) => [[r.title, r.detail], r.type, r.subject, r.updated, null]));
  openRowMenu(i: number) {
    const row = this.rows()[i]; if (!row) return;
    // Anchor to the row's own trigger. Do not trust document.activeElement: a click may not move focus (Safari, embedded frames), so it can still be <body> or the previously opened trigger.
    const btn = document.querySelectorAll<HTMLElement>('table.ds-tbl tbody tr')[i]?.querySelector<HTMLElement>('[aria-label^="Actions for"]') ?? (document.activeElement as HTMLElement | null);
    if (btn) this.openMenu(btn as HTMLElement, row);
  }
  openMenu(el: HTMLElement, row: Resource) {
    this.menuRow.set(row);
    this.trigger = el; const r = el.getBoundingClientRect();
    this.menu().show({ left: r.right - 4, top: r.bottom + 4 });
  }
  // Kendo ContextMenu closes without returning focus; return it to the trigger unless a dialog is about to open.
  onMenuClose() { setTimeout(() => { if (!this.deleteRow()) this.trigger?.focus(); }, 60); }
  onMenuSelect(e: ContextMenuSelectEvent) {
    const row = this.menuRow(); if (!row) return;
    if (e.item.text === 'Delete') this.deleteRow.set(row);
    else if (e.item.text === 'Preview') this.previewRow.set(row);
    else this.status.set(`${e.item.text}: ${row.title}`);
  }
  confirmDelete() { const r = this.deleteRow(); if (r) { this.all = this.all.filter((x) => x.id !== r.id); this.status.set(`Deleted ${r.title}`); } this.deleteRow.set(null); this.restore(); }
}
