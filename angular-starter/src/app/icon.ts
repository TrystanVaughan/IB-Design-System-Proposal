import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

// Lucide paths (the system's icon set). Stroke scales with size: 2 x size / 24.
const PATHS: Record<string, string> = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
  ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
};

@Component({
  selector: 'ds-icon',
  template: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" [attr.stroke-width]="stroke()" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" [class]="cls()" [innerHTML]="body()"></svg>`,
  host: { style: 'display:inline-flex' },
})
export class IconComponent {
  name = input.required<string>();
  size = input<'sm' | 'md' | 'lg'>('md');
  private san = inject(DomSanitizer);
  // The path strings above are constants in this file, so trusting them is safe.
  body = computed(() => this.san.bypassSecurityTrustHtml(PATHS[this.name()] ?? ''));
  stroke = computed(() => ({ sm: 1.67, md: 2, lg: 2 }[this.size()]));
  cls = computed(() => ({ sm: 'size-icon-sm', md: 'size-icon-md', lg: 'size-icon-lg' }[this.size()]));
}
