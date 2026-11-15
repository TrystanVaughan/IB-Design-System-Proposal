// ---------------------------------------------------------------------------
// UI helpers: every function returns markup for one design-system component.
// Class strings follow docs/MARKUP.md; anything composed here is noted in LOG.md.
// ---------------------------------------------------------------------------
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';
const FOCUS_IN = 'focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2';
const LINK = 'text-link underline decoration-1 underline-offset-2 hover:text-link-hover hover:decoration-2 active:decoration-1 active:text-link-pressed ' + FOCUS;
const DISABLED = 'disabled:bg-action-disabled disabled:text-action-disabled disabled:border-action-disabled disabled:cursor-not-allowed';
const BTN_BASE = 'inline-flex items-center justify-center gap-stack-sm rounded-control type-label text-center cursor-pointer ' + FOCUS + ' ' + DISABLED;
const BTN = {
  primary: 'bg-action-primary text-on-primary hover:bg-action-primary-hover active:bg-action-primary-pressed',
  secondary: 'border border-interactive bg-default text-default hover:bg-hover',
  tertiary: 'bg-transparent text-default hover:bg-hover',
  destructive: 'bg-action-destructive text-on-action hover:bg-action-destructive-hover active:bg-action-destructive-pressed',
};
const BTN_SIZE = { sm: 'min-h-control-sm px-inset-sm', md: 'min-h-control-md px-inset-md', lg: 'min-h-control-lg px-inset-lg' };
const INPUT = 'w-full min-h-control-md px-inset-md rounded-control type-body bg-default text-default border ' + FOCUS;

function icon(name, cls) {
  return `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls || 'size-icon-md'} shrink-0">${ICONS[name] || ''}</svg>`;
}

function btnClass(variant, size, extra) {
  return `${BTN_BASE} ${BTN[variant || 'secondary']} ${BTN_SIZE[size || 'md']} ${extra || ''}`;
}
// A button for an action on the page.
function btn(label, o = {}) {
  return `<button type="${o.type || 'button'}" ${o.id ? `id="${o.id}"` : ''} class="${btnClass(o.variant, o.size, o.cls)}" ${o.attrs || ''}>${o.icon ? icon(o.icon, 'size-icon-sm') : ''}<span>${label}</span>${o.trailing ? icon(o.trailing, 'size-icon-sm') : ''}</button>`;
}
// A call to action that goes to another view: an anchor with Button styling.
function btnLink(href, label, o = {}) {
  return `<a href="${href}" ${o.id ? `id="${o.id}"` : ''} class="${btnClass(o.variant, o.size, o.cls)}" ${o.attrs || ''}>${o.icon ? icon(o.icon, 'size-icon-sm') : ''}<span>${label}</span>${o.trailing ? icon(o.trailing, 'size-icon-sm') : ''}</a>`;
}
function link(href, label, o = {}) {
  return `<a href="${href}" ${o.id ? `id="${o.id}"` : ''} class="${o.small ? 'type-link-sm' : 'type-link'} ${LINK} ${o.block ? 'inline-flex items-center min-h-target-min' : ''} ${o.cls || ''}" ${o.attrs || ''}>${label}</a>`;
}

function errorText(id, msg) {
  return `<p id="${id}" class="flex items-start gap-stack-xs type-body-sm text-error"><span class="flex items-center h-5">${icon('circle-alert', 'size-icon-sm text-icon-error')}</span><span><span class="sr-only">Error: </span>${esc(msg)}</span></p>`;
}
function describedBy(id, hint, error) {
  const ids = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ');
  return (ids ? `aria-describedby="${ids}" ` : '') + (error ? 'aria-invalid="true" ' : '');
}
function labelRow(id, label, optional) {
  return `<label for="${id}" class="type-label text-default">${esc(label)}${optional ? ' <span class="font-normal text-subtle">(optional)</span>' : ''}</label>`;
}
// Text input, or Textarea when o.rows is set.
function field(o) {
  const border = o.error ? 'border-feedback-error' : 'border-interactive';
  const common = `id="${o.id}" name="${o.name || o.id}" ${describedBy(o.id, o.hint, o.error)} ${o.attrs || ''}`;
  const control = o.rows
    ? `<textarea ${common} rows="${o.rows}" class="${INPUT} ${border} py-inset-sm resize-y">${esc(o.value)}</textarea>`
    : `<input ${common} type="${o.type || 'text'}" value="${esc(o.value)}" class="${INPUT} ${border} ${o.width || ''}">`;
  return `<div class="flex flex-col gap-stack-sm">${labelRow(o.id, o.label, o.optional)}${o.hint ? `<p id="${o.id}-hint" class="type-body-sm text-subtle">${esc(o.hint)}</p>` : ''}${control}${o.error ? errorText(`${o.id}-error`, o.error) : ''}</div>`;
}
// Select: a combobox button plus a listbox (docs/examples/menu-select.html). A visually hidden native <select>
// carries the name and value, so forms and change handlers keep working; the browser's own dropdown is never shown.
function selectField(o) {
  const border = o.error ? 'border-feedback-error' : 'border-interactive';
  const h = o.small ? 'min-h-control-sm' : 'min-h-control-md';
  const cur = o.options.find(([v]) => String(v) === String(o.value)) || o.options[0];
  const OPT = 'group flex items-center justify-between gap-stack-sm h-control-md px-inset-md type-body text-default cursor-pointer aria-selected:bg-selected data-active:bg-hover data-active:outline-2 data-active:-outline-offset-2 data-active:outline-focus';
  const native = o.options.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(cur[0]) ? 'selected' : ''}>${esc(l)}</option>`).join('');
  const list = o.options.map(([v, l], i) => `<li role="option" id="${o.id}-opt-${i}" data-value="${esc(v)}" aria-selected="${String(v) === String(cur[0])}" class="${OPT}">${esc(l)}${icon('check', 'size-icon-sm text-icon-brand invisible group-aria-selected:visible')}</li>`).join('');
  const label = o.hideLabel ? `<label id="${o.id}-label" for="${o.id}" class="sr-only">${esc(o.label)}</label>` : `<label id="${o.id}-label" for="${o.id}" class="type-label text-default">${esc(o.label)}${o.optional ? ' <span class="font-normal text-subtle">(optional)</span>' : ''}</label>`;
  return `<div class="flex flex-col gap-stack-sm ${o.cls || ''}" data-select>${label}${o.hint ? `<p id="${o.id}-hint" class="type-body-sm text-subtle">${esc(o.hint)}</p>` : ''}
    <div class="relative">
      <select id="${o.id}-native" name="${o.name || o.id}" tabindex="-1" aria-hidden="true" class="sr-only" ${o.attrs || ''}>${native}</select>
      <button type="button" id="${o.id}" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${o.id}-list" aria-labelledby="${o.id}-label ${o.id}-value" ${describedBy(o.id, o.hint, o.error)} class="flex w-full items-center justify-between gap-stack-sm ${h} px-inset-md rounded-control type-body text-start bg-default text-default border ${border} hover:bg-hover aria-expanded:border-selected ${FOCUS}">
        <span id="${o.id}-value" data-value class="truncate">${esc(cur[1])}</span>${icon('chevron-down', 'size-icon-sm text-icon-default')}</button>
      <ul id="${o.id}-list" role="listbox" aria-labelledby="${o.id}-label" tabindex="-1" hidden class="absolute z-popover mt-stack-xs w-full max-h-80 overflow-y-auto rounded-overlay border border-default bg-default shadow-2 py-inset-xs">${list}</ul></div>
    ${o.error ? errorText(`${o.id}-error`, o.error) : ''}</div>`;
}
// Radio group and Checkbox group share a fieldset shape.
function choiceGroup(o) {
  const type = o.multiple ? 'checkbox' : 'radio';
  const vals = o.multiple ? (o.value || []).map(String) : [String(o.value == null ? '' : o.value)];
  const rows = o.options.map(([v, l], i) => `<label class="flex items-center gap-stack-md min-h-target-comfortable type-body text-default"><input type="${type}" id="${o.id}-${i}" name="${o.name || o.id}" value="${esc(v)}" ${vals.includes(String(v)) ? 'checked' : ''} ${i === 0 ? describedBy(o.id, o.hint, o.error) : ''} ${o.attrs || ''} class="size-5 shrink-0 accent-action-primary ${FOCUS}"><span>${esc(l)}</span></label>`).join('');
  return `<fieldset id="${o.id}" class="flex flex-col gap-stack-sm min-w-0" ${o.error ? 'aria-invalid="true"' : ''}>
    <legend class="${o.legendCls || 'type-label'} text-default">${esc(o.legend)}</legend>
    ${o.hint ? `<p id="${o.id}-hint" class="type-body-sm text-subtle">${esc(o.hint)}</p>` : ''}
    ${o.error ? errorText(`${o.id}-error`, o.error) : ''}
    <div class="flex flex-col">${rows}</div></fieldset>`;
}
// Date input: three boxes with a format hint.
function dateField(o) {
  const v = o.value || {};
  const bad = o.errorParts || [];
  const box = (part, label, w, max) => `<label class="flex flex-col gap-stack-xs type-label text-default">${label}<input id="${o.id}-${part}" name="${o.id}-${part}" inputmode="numeric" maxlength="${max}" autocomplete="off" value="${esc(v[part] || '')}" ${o.error && bad.includes(part) ? 'aria-invalid="true"' : ''} aria-describedby="${o.id}-hint${o.error ? ` ${o.id}-error` : ''}" ${o.attrs || ''} class="${w} h-control-md px-inset-md rounded-control border ${o.error && bad.includes(part) ? 'border-feedback-error' : 'border-interactive'} bg-default type-body text-default ${FOCUS}"></label>`;
  return `<fieldset id="${o.id}" class="flex flex-col gap-stack-sm min-w-0">
    <legend class="${o.legendCls || 'type-label'} text-default">${esc(o.legend)}</legend>
    <p id="${o.id}-hint" class="type-body-sm text-subtle">${esc(o.hint || 'For example, 27 3 2027')}</p>
    ${o.error ? errorText(`${o.id}-error`, o.error) : ''}
    <div class="flex gap-stack-md">${box('day', 'Day', 'w-18', 2)}${box('month', 'Month', 'w-18', 2)}${box('year', 'Year', 'w-28', 4)}</div></fieldset>`;
}
// Switch: built from the Switch tokens (no markup is given in MARKUP.md).
function switchField(o) {
  return `<div class="flex items-center justify-between gap-stack-lg min-h-target-comfortable py-inset-sm">
    <span id="${o.id}-label" class="flex flex-col"><span class="type-body text-default">${esc(o.label)}</span>${o.hint ? `<span id="${o.id}-hint" class="type-body-sm text-subtle">${esc(o.hint)}</span>` : ''}</span>
    <button type="button" role="switch" id="${o.id}" aria-checked="${o.on ? 'true' : 'false'}" aria-labelledby="${o.id}-label" ${o.hint ? `aria-describedby="${o.id}-hint"` : ''} ${o.attrs || ''} class="group inline-flex items-center gap-stack-sm shrink-0 min-h-target-comfortable rounded-pill cursor-pointer ${FOCUS}">
      <span aria-hidden="true" class="type-label text-default w-6 text-end">${o.on ? 'On' : 'Off'}</span>
      <span class="flex items-center w-12 h-target-min p-inset-xs rounded-pill border border-interactive bg-muted group-aria-checked:bg-action-primary group-aria-checked:border-action-primary transition-colors duration-(--duration-fast)"><span class="size-icon-sm rounded-pill bg-icon-default group-aria-checked:bg-icon-on-primary group-aria-checked:translate-x-6 transition-transform duration-(--duration-fast)"></span></span>
    </button></div>`;
}
// Segmented control built on native radios, so arrow keys work without script.
function segmented(o) {
  const segs = o.options.map(([v, l], i) => `<label class="relative flex items-center justify-center gap-stack-xs min-h-control-md px-inset-md type-label text-default cursor-pointer hover:bg-hover has-checked:bg-selected has-checked:font-bold has-focus-visible:outline-2 has-focus-visible:outline-focus has-focus-visible:-outline-offset-2 ${i ? 'border-s border-interactive' : ''}"><input type="radio" class="peer sr-only" name="${o.name}" id="${o.id}-${i}" value="${esc(v)}" ${String(o.value) === String(v) ? 'checked' : ''} ${o.attrs || ''}><span class="hidden peer-checked:inline-flex">${icon('check', 'size-icon-sm text-icon-default')}</span><span>${esc(l)}</span></label>`).join('');
  return `<fieldset class="flex flex-col gap-stack-sm min-w-0"><legend class="type-label text-default">${esc(o.legend)}</legend>${o.hint ? `<p class="type-body-sm text-subtle">${esc(o.hint)}</p>` : ''}<div class="inline-flex self-start max-w-full rounded-control border border-interactive overflow-hidden bg-default">${segs}</div></fieldset>`;
}

function progress(value, label, o = {}) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  const done = v >= 100;
  return `<div class="flex flex-col gap-stack-xs ${o.cls || ''}">
    <div class="flex items-center justify-between gap-stack-md type-label text-default"><span class="${o.srLabel ? 'sr-only' : ''}">${esc(label)}</span>${o.showValue === false ? '' : `<span class="inline-flex items-center gap-stack-xs whitespace-nowrap">${done ? icon('circle-check', 'size-icon-sm text-icon-success') : ''}${o.valueText ? esc(o.valueText) : v + '%'}</span>`}</div>
    <div role="progressbar" aria-label="${esc(o.aria || label)}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" ${o.valueText ? `aria-valuetext="${esc(o.valueText)}"` : ''} class="h-3 rounded-pill bg-muted border border-interactive overflow-hidden"><div class="h-full rounded-pill bg-action-primary" style="width:${v}%"></div></div></div>`;
}
function stepIndicator(step, total, name) {
  return `<div class="flex flex-col gap-stack-xs">
    <p class="type-label text-default">Step ${step} of ${total}${name ? `: ${esc(name)}` : ''}</p>
    <div class="h-3 rounded-pill bg-muted border border-interactive overflow-hidden" role="progressbar" aria-valuenow="${step}" aria-valuemin="1" aria-valuemax="${total}" aria-label="Step ${step} of ${total}"><div class="h-full rounded-pill bg-action-primary" style="width:${Math.round((step / total) * 100)}%"></div></div></div>`;
}

const BADGE = {
  neutral: 'border-default bg-muted text-default',
  info: 'border-feedback-info bg-feedback-info text-feedback-info',
  success: 'border-feedback-success bg-feedback-success text-feedback-success',
  warning: 'border-feedback-warning bg-feedback-warning text-feedback-warning',
  error: 'border-feedback-error bg-feedback-error text-feedback-error',
};
function badge(label, variant, ic) {
  return `<span class="inline-flex items-center gap-stack-xs px-inset-sm py-inset-xs rounded-pill border type-label-sm whitespace-nowrap ${BADGE[variant || 'neutral']}">${ic ? icon(ic, 'size-icon-xs') : ''}${esc(label)}</span>`;
}
const DOT = { neutral: 'bg-icon-default', info: 'bg-icon-info', success: 'bg-icon-success', warning: 'bg-icon-warning', error: 'bg-icon-error' };
function status(label, variant) {
  return `<span class="inline-flex items-center gap-stack-sm type-body-sm text-default whitespace-nowrap"><span class="size-2 rounded-full ${DOT[variant || 'neutral']}" aria-hidden="true"></span>${esc(label)}</span>`;
}

const ALERT = {
  info: ['border-feedback-info bg-feedback-info', 'text-feedback-info', 'info', 'text-icon-info'],
  success: ['border-feedback-success bg-feedback-success', 'text-feedback-success', 'circle-check', 'text-icon-success'],
  warning: ['border-feedback-warning bg-feedback-warning', 'text-feedback-warning', 'triangle-alert', 'text-icon-warning'],
  error: ['border-feedback-error bg-feedback-error', 'text-feedback-error', 'circle-alert', 'text-icon-error'],
};
function alertBox(variant, title, body, o = {}) {
  const a = ALERT[variant];
  const role = o.role === false ? '' : `role="${variant === 'error' || variant === 'warning' ? 'alert' : 'status'}"`;
  return `<div ${role} ${o.id ? `id="${o.id}"` : ''} class="flex gap-stack-md p-inset-md rounded-surface border ${a[0]} ${o.cls || ''}">
    ${icon(a[2], 'size-icon-md ' + a[3])}
    <div class="flex flex-col gap-stack-xs flex-1 min-w-0"><p class="type-label ${a[1]}">${esc(title)}</p>${body ? `<p class="type-body-sm text-default">${body}</p>` : ''}${o.action || ''}</div>
    ${o.dismiss ? `<button type="button" data-act="${o.dismiss}" aria-label="Dismiss message" class="grid place-items-center size-control-sm shrink-0 rounded-control hover:bg-hover ${FOCUS}">${icon('x', 'size-icon-sm text-icon-default')}</button>` : ''}</div>`;
}
function errorSummary(errors) {
  if (!errors || !errors.length) return '';
  return `<div role="alert" tabindex="-1" id="error-summary" class="bg-feedback-error border border-feedback-error rounded-surface p-inset-md flex gap-stack-sm ${FOCUS}">
    ${icon('circle-alert', 'size-icon-md text-icon-error')}
    <div class="flex flex-col gap-stack-sm"><h2 class="type-heading-5 text-default">There is a problem</h2>
    <ul class="flex flex-col gap-stack-xs">${errors.map((e) => `<li><a href="${location.hash}" data-act="goto-field" data-target="${e.target}" class="type-body text-default underline decoration-1 underline-offset-2 hover:decoration-2 ${FOCUS}">${esc(e.msg)}</a></li>`).join('')}</ul></div></div>`;
}
function callout(title, body) {
  return `<div role="note" class="flex gap-stack-md py-inset-md pr-inset-md pl-inset-lg rounded-r-control border-l-4 border-selected bg-action-faint"><div class="flex flex-col gap-stack-xs"><p class="type-label text-default">${esc(title)}</p><p class="type-body text-default">${body}</p></div></div>`;
}
function emptyState(o) {
  return `<div role="status" class="mx-auto max-w-article text-center py-section-md flex flex-col items-center gap-stack-md">
    ${icon(o.icon || 'search', 'size-icon-xl text-icon-default')}
    <${o.h || 'h2'} ${o.h === 'h1' ? 'tabindex="-1"' : ''} class="type-heading-4 text-default">${esc(o.title)}</${o.h || 'h2'}>
    <p class="type-body text-subtle">${esc(o.body)}</p>${o.action || ''}</div>`;
}
function stat(label, value, change, trend) {
  const t = trend === 'up' ? ['chevron-up', 'text-icon-success', 'text-feedback-success'] : trend === 'down' ? ['chevron-down', 'text-icon-error', 'text-error'] : null;
  return `<div class="flex flex-col gap-stack-xs p-inset-lg rounded-surface border border-default bg-subtle">
    <p class="type-label text-subtle">${esc(label)}</p><p class="type-heading-1 text-default">${esc(value)}</p>
    ${change ? `<p class="inline-flex items-center gap-stack-xs type-caption ${t ? 'text-default' : 'text-subtle'}">${t ? icon(t[0], 'size-icon-sm ' + t[1]) : ''}${esc(change)}</p>` : ''}</div>`;
}
function sectionHeading(title, o = {}) {
  return `<div class="flex items-center justify-between gap-stack-md"><h2 ${o.id ? `id="${o.id}"` : ''} class="type-heading-3 text-default">${esc(title)}</h2>${o.link || ''}</div>`;
}
function accordion(items, o = {}) {
  return `<div class="flex flex-col gap-stack-md">${items.map((it, i) => `<details ${it.id ? `id="${it.id}"` : ''} class="group rounded-surface border border-soft bg-default open:bg-action-faint" ${it.open ? 'open' : ''}>
    <summary class="flex items-center justify-between gap-stack-lg min-h-target-comfortable p-inset-md cursor-pointer list-none type-heading-5 text-default rounded-surface hover:bg-action-faint ${FOCUS}">
      <span class="flex flex-col gap-stack-xs"><span>${esc(it.title)}</span>${it.subtitle ? `<span class="type-body-sm font-normal text-subtle">${esc(it.subtitle)}</span>` : ''}</span>
      ${icon('chevron-down', 'size-icon-md text-icon-default transition-transform duration-(--duration-base) group-open:rotate-180')}
    </summary><div class="px-inset-md pb-inset-md">${it.body}</div></details>`).join('')}</div>`;
}
function summaryList(rows) {
  return `<dl class="divide-y divide-soft border-y border-soft">${rows.map((r) => `<div class="flex flex-col md:flex-row gap-stack-xs md:gap-stack-lg py-inset-md">
    <dt class="type-label text-default md:w-45 shrink-0">${esc(r.label)}</dt><dd class="type-body text-default flex-1 min-w-0 break-words">${r.value}</dd>
    ${r.change ? `<dd><a href="${r.change}" class="type-link ${LINK}">Change<span class="sr-only"> ${esc(r.label.toLowerCase())}</span></a></dd>` : ''}</div>`).join('')}</dl>`;
}
function fileRow(f, i) {
  return `<li class="flex items-center gap-stack-md bg-default border border-default rounded-surface p-inset-md">${icon('file-text', 'size-icon-lg text-icon-default')}
    <div class="flex-1 min-w-0"><p class="type-label text-default break-words">${esc(f.name)}</p><p class="type-caption text-subtle">${esc(f.type)}, ${esc(f.size)}</p></div>
    <button type="button" id="file-remove-${i}" data-act="file-remove" data-i="${i}" class="type-label min-h-target-min ${LINK}" aria-label="Remove ${esc(f.name)}">Remove</button></li>`;
}
// Breadcrumb. With four or more levels the middle levels collapse behind an ellipsis below md (Collapsed variant).
function breadcrumb(crumbs) {
  if (!crumbs || crumbs.length < 2) return '';
  const collapse = crumbs.length >= 4;
  const sep = (cls) => `<li aria-hidden="true" class="text-subtle ${cls || ''}">/</li>`;
  const out = [];
  crumbs.forEach((c, i) => {
    const last = i === crumbs.length - 1;
    const hidden = collapse && i > 0 && i < crumbs.length - 2;
    if (collapse && i === 1) out.push(sep('md:hidden bc-ellipsis'), `<li class="md:hidden bc-ellipsis"><button type="button" data-act="bc-expand" aria-label="Show ${crumbs.length - 3} more level${crumbs.length - 3 > 1 ? 's' : ''}" class="min-w-target-min min-h-target-min px-inset-xs rounded-control ${LINK}">…</button></li>`);
    if (i > 0) out.push(sep(hidden ? 'hidden md:block bc-mid' : ''));
    out.push(last ? `<li><span aria-current="page">${esc(c[0])}</span></li>` : `<li class="${hidden ? 'hidden md:block bc-mid' : ''}"><a href="${c[1]}" class="${LINK}">${esc(c[0])}</a></li>`);
  });
  return `<nav aria-label="Breadcrumb" class="pb-inset-md print:hidden"><ol class="flex flex-wrap items-center gap-stack-sm type-body text-default">${out.join('')}</ol></nav>`;
}
// Pagination, Pages variant.
function pagination(page, pages, summary, act) {
  const item = (p) => `<li><button type="button" id="${act}-p${p}" data-act="${act}" data-page="${p}" aria-label="Page ${p}" ${p === page ? 'aria-current="page"' : ''} class="grid place-items-center size-control-sm rounded-control border border-interactive bg-default type-label text-default hover:bg-hover aria-[current=page]:border-2 aria-[current=page]:border-selected aria-[current=page]:bg-selected aria-[current=page]:font-bold ${FOCUS}">${p}</button></li>`;
  const step = (p, label, ic, dis) => `<li><button type="button" id="${act}-${label.toLowerCase()}" data-act="${act}" data-page="${p}" ${dis ? 'disabled' : ''} class="inline-flex items-center gap-stack-xs min-h-control-sm px-inset-sm rounded-control type-label text-default hover:bg-hover disabled:text-disabled disabled:cursor-not-allowed disabled:hover:bg-transparent ${FOCUS}">${label === 'Previous' ? icon(ic, 'size-icon-sm') : ''}${label}${label === 'Next' ? icon(ic, 'size-icon-sm') : ''}</button></li>`;
  return `<nav aria-label="Pagination" class="flex flex-wrap items-center justify-between gap-stack-md"><p class="type-body-sm text-subtle">${esc(summary)}</p>
    ${pages > 1 ? `<ul class="flex items-center gap-stack-sm">${step(page - 1, 'Previous', 'chevron-left', page <= 1)}${Array.from({ length: pages }, (_, i) => item(i + 1)).join('')}${step(page + 1, 'Next', 'chevron-right', page >= pages)}</ul>` : ''}</nav>`;
}
// Pagination, Document variant (Page link).
function pageLink(dir, href, title) {
  return `<a href="${href}" rel="${dir === 'Previous' ? 'prev' : 'next'}" class="group flex flex-col gap-stack-xs flex-1 min-w-0 rounded-control border border-interactive bg-default p-inset-md hover:bg-hover ${dir === 'Next' ? 'sm:items-end sm:text-end' : ''} ${FOCUS}">
    <span class="inline-flex items-center gap-stack-xs type-label-sm text-subtle">${dir === 'Previous' ? icon('chevron-left', 'size-icon-sm') : ''}${dir}${dir === 'Next' ? icon('chevron-right', 'size-icon-sm') : ''}</span>
    <span class="type-body font-semibold text-link underline decoration-1 underline-offset-2 group-hover:text-link-hover group-hover:decoration-2">${esc(title)}</span></a>`;
}
// Search field.
function searchField(o) {
  return `<label class="flex items-center gap-stack-sm min-h-control-md px-inset-md rounded-control bg-default border border-interactive ${o.cls || 'w-full'} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
    ${icon('search', 'size-icon-md text-icon-default')}<span class="sr-only">${esc(o.label)}</span>
    <input type="search" id="${o.id}" value="${esc(o.value)}" placeholder="${esc(o.placeholder || o.label)}" data-input="${o.input}" autocomplete="off" class="flex-1 min-w-0 bg-transparent type-body text-default outline-none placeholder:text-subtle"></label>`;
}
// Table with sortable header cells; below 640px each row is restated as a Record card.
function dataTable(o) {
  const sort = o.sort || {};
  const sorted = o.rows;
  const th = (c) => {
    const al = c.align === 'end' ? 'text-end' : 'text-start';
    if (!c.sortable) return `<th scope="col" class="px-inset-md py-inset-sm ${al} type-label-sm text-default">${c.srOnly ? `<span class="sr-only">${esc(c.label)}</span>` : esc(c.label)}</th>`;
    const dir = sort.key === c.key ? sort.dir : 'none';
    return `<th scope="col" aria-sort="${dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : 'none'}" class="px-inset-sm py-inset-xs ${al}">
      <button type="button" id="${o.id}-sort-${c.key}" data-act="${o.sortAct}" data-key="${c.key}" class="inline-flex items-center gap-stack-xs min-h-control-sm px-inset-sm rounded-control type-label-sm text-default hover:bg-hover ${FOCUS}">${esc(c.label)}${icon(dir === 'asc' ? 'chevron-up' : dir === 'desc' ? 'chevron-down' : 'arrow-up-down', 'size-icon-sm ' + (dir === 'none' ? 'text-icon-default' : 'text-default'))}<span class="sr-only">${dir === 'asc' ? ', sorted ascending' : dir === 'desc' ? ', sorted descending' : ', not sorted'}</span></button></th>`;
  };
  const cell = (c, r, last) => {
    const al = c.align === 'end' ? 'text-end' : 'text-start';
    const cls = `px-inset-md py-inset-md ${al} type-body-sm text-default align-middle [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-target-min ${last ? '' : 'border-b border-soft'}`;
    return c.rowHeader ? `<th scope="row" class="${cls} font-semibold">${c.render(r)}</th>` : `<td class="${cls}">${c.render(r)}</td>`;
  };
  if (!sorted.length) {
    return `<div class="border border-default rounded-surface"><div role="status" class="text-center py-section-sm px-inset-lg flex flex-col items-center gap-stack-md">${icon('search', 'size-icon-xl text-icon-default')}<h2 class="type-heading-4 text-default">${esc(o.empty.title)}</h2><p class="type-body text-subtle">${esc(o.empty.message)}</p>${o.empty.action || ''}</div></div>`;
  }
  const head = o.columns.find((c) => c.rowHeader) || o.columns[0];
  const rest = o.columns.filter((c) => c !== head);
  return `<div class="hidden sm:block relative border border-default rounded-surface overflow-x-auto"><table class="w-full border-collapse">
      <caption class="sr-only">${esc(o.caption)}</caption>
      <thead><tr class="bg-muted">${o.columns.map(th).join('')}</tr></thead>
      <tbody>${sorted.map((r, i) => `<tr>${o.columns.map((c) => cell(c, r, i === sorted.length - 1)).join('')}</tr>`).join('')}</tbody></table></div>
    <ul class="sm:hidden flex flex-col gap-stack-md" aria-label="${esc(o.caption)}">${sorted.map((r) => `<li class="flex flex-col gap-stack-sm rounded-surface border border-soft bg-default p-inset-md [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-target-min">
      <p class="type-body font-semibold text-default">${head.render(r, true)}</p>
      <dl class="flex flex-col gap-stack-sm">${rest.map((c) => `<div class="flex items-center justify-between gap-stack-md"><dt class="type-body-sm text-subtle ${c.srOnly ? 'sr-only' : ''}">${esc(c.label)}</dt><dd class="type-body-sm text-default ${c.srOnly ? 'flex-1' : 'text-end'} min-w-0">${c.render(r, true)}</dd></div>`).join('')}</dl></li>`).join('')}</ul>`;
}
function sortRows(rows, sort, getters) {
  if (!sort || !sort.key || !getters[sort.key]) return rows.slice();
  const g = getters[sort.key];
  const m = sort.dir === 'desc' ? -1 : 1;
  return rows.slice().sort((a, b) => { const x = g(a), y = g(b); return (x < y ? -1 : x > y ? 1 : 0) * m; });
}
function nextSort(sort, key) {
  return { key, dir: sort && sort.key === key && sort.dir === 'asc' ? 'desc' : 'asc' };
}
// Page header for a view: breadcrumb, h1, intro, optional actions.
function pageHeader(o) {
  return `<header class="flex flex-col gap-stack-md ${o.wide ? '' : 'max-w-article'}">
    ${o.eyebrow ? `<p class="type-overline text-subtle">${esc(o.eyebrow)}</p>` : ''}
    <div class="flex flex-wrap items-start justify-between gap-stack-lg"><h1 tabindex="-1" class="type-heading-2 md:type-heading-1 text-default max-w-article break-words outline-none">${esc(o.title)}</h1>${o.actions ? `<div class="flex flex-wrap gap-stack-md w-full sm:w-auto [&>*]:flex-1 sm:[&>*]:flex-none">${o.actions}</div>` : ''}</div>
    ${o.intro ? `<p class="type-body-lg text-default max-w-article">${o.intro}</p>` : ''}${o.meta ? `<div class="flex flex-wrap items-center gap-stack-sm">${o.meta}</div>` : ''}</header>`;
}
function card(inner, cls) {
  return `<div class="flex flex-col gap-stack-md p-inset-lg rounded-surface border border-default bg-default ${cls || ''}">${inner}</div>`;
}
const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const fmtShort = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
const fmtDateTime = (d) => new Date(d).toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
