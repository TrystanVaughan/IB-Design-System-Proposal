/* Northlight Learning prototype. Built from src/*.js by build.sh. */
(function () {
'use strict';
// Lucide icon paths (curated set named in the design system, copied from lucide-static).
const ICONS = {
 "menu": "<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />",
 "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />",
 "check": "<path d=\"M20 6 9 17l-5-5\" />",
 "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
 "chevron-up": "<path d=\"m18 15-6-6-6 6\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "search": "<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />",
 "bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />",
 "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />",
 "trash-2": "<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />",
 "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />",
 "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /> <line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
 "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />",
 "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" />",
 "circle-x": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" />",
 "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />",
 "calendar": "<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" />",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />",
 "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />",
 "printer": "<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />",
 "funnel": "<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\" />",
 "arrow-up-down": "<path d=\"m21 16-4 4-4-4\" /> <path d=\"M17 20V4\" /> <path d=\"m3 8 4-4 4 4\" /> <path d=\"M7 4v16\" />",
 "message-square": "<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\" />",
 "book-open": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z\" />",
 "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />",
 "layout-dashboard": "<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />",
 "list": "<path d=\"M3 5h.01\" /> <path d=\"M3 12h.01\" /> <path d=\"M3 19h.01\" /> <path d=\"M8 5h13\" /> <path d=\"M8 12h13\" /> <path d=\"M8 19h13\" />",
 "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />",
 "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />",
 "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />",
 "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />",
 "upload": "<path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />",
 "arrow-left": "<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />",
 "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />",
 "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />",
 "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
 "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />",
 "log-out": "<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />",
 "external-link": "<path d=\"M15 3h6v6\" /> <path d=\"M10 14 21 3\" /> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />",
 "list-checks": "<path d=\"M13 5h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 19h8\" /> <path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" />",
 "clipboard-check": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"m9 14 2 2 4-4\" />",
 "languages": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />",
 "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
 "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />",
 "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />",
 "captions": "<rect width=\"18\" height=\"14\" x=\"3\" y=\"5\" rx=\"2\" ry=\"2\" /> <path d=\"M7 15h4M15 15h2M7 11h2M13 11h4\" />",
 "download": "<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />"
};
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
  return `<div class="hidden sm:block border border-default rounded-surface overflow-x-auto"><table class="w-full border-collapse">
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
// ---------------------------------------------------------------------------
// Seed content. All of it is generic placeholder material written for this prototype.
// ---------------------------------------------------------------------------
const PRODUCT = 'Northlight Learning';
const ORG = 'Northlight Assessment Board';
const SUBJECTS = ['Assessment practice', 'Curriculum design', 'Inclusive teaching', 'Digital learning'];
const LEVELS = ['Introductory', 'Intermediate', 'Advanced'];
const FORMATS = ['Self-paced', 'Live cohort', 'Blended'];
const QUIZ_BY_SUBJECT = { 'Assessment practice': 'q-assessment', 'Curriculum design': 'q-design', 'Inclusive teaching': 'q-design', 'Digital learning': 'q-digital' };
const DAY = 86400000;
const daysFromNow = (n, h) => { const d = new Date(Date.now() + n * DAY); if (h != null) d.setHours(h, 0, 0, 0); return d.toISOString(); };

function mk(id, title, subject, level, format, free, hours, popularity, updatedDaysAgo, summary, audience, outcomes, modules) {
  let n = 0;
  return {
    id, title, subject, level, format, free, hours, popularity, updated: daysFromNow(-updatedDaysAgo), summary, audience, outcomes, status: 'published',
    quiz: QUIZ_BY_SUBJECT[subject],
    modules: modules.map(([mt, ls], mi) => ({ title: mt, lessons: ls.map((lt) => { n += 1; return { id: `${id}-l${n}`, title: lt, minutes: 6 + ((n * 7 + mi * 3) % 9) }; }) })),
  };
}

const SEED_COURSES = [
  mk('c1', 'Marking with confidence', 'Assessment practice', 'Introductory', 'Self-paced', true, 4, 96, 12,
    'Apply a mark scheme consistently, record your reasoning and know when to ask for a second opinion.',
    'Teachers who mark internally assessed work for the first time, and anyone returning to marking after a break.',
    ['Read a mark scheme and identify what each band rewards', 'Annotate a response so another marker can follow your decision', 'Use best-fit judgement when a response sits between two bands', 'Recognise the most common sources of marker bias'],
    [['Reading the mark scheme', ['What a mark scheme is for', 'Bands, descriptors and best fit']], ['Marking in practice', ['Annotating as you go', 'Borderline responses']], ['Staying consistent', ['Bias and how to reduce it', 'When to ask for a second opinion']]]),
  mk('c2', 'Standardisation for subject teams', 'Assessment practice', 'Intermediate', 'Live cohort', false, 6, 71, 30,
    'Run a standardisation meeting that leaves every marker in your team applying the same standard.',
    'Heads of department and lead markers who organise marking across a team.',
    ['Plan a standardisation meeting and choose sample work', 'Lead a discussion that reaches an agreed mark', 'Record decisions so absent colleagues can follow them', 'Check marking after the meeting'],
    [['Before the meeting', ['Choosing sample responses', 'Setting an agenda']], ['During the meeting', ['Reaching agreement', 'Recording decisions']], ['Afterwards', ['Checking for drift', 'Supporting new markers']]]),
  mk('c3', 'Preparing for moderation', 'Assessment practice', 'Advanced', 'Blended', false, 5, 64, 45,
    'Assemble a moderation sample, complete the paperwork and respond to the moderator report.',
    'Examinations officers and teachers responsible for submitting internally assessed samples.',
    ['Select a sample that meets the published requirements', 'Complete the cover documents without errors', 'Interpret a moderator report', 'Plan changes for the next series'],
    [['The sample', ['What moderators look for', 'Selecting the sample']], ['Submission', ['Paperwork and deadlines', 'Checking before you send']]]),
  mk('c4', 'Writing fair assessment tasks', 'Assessment practice', 'Intermediate', 'Self-paced', true, 3, 82, 8,
    'Design questions and tasks that assess what you intend, in language every candidate can access.',
    'Teachers who write classroom tests, mock papers or coursework briefs.',
    ['Match a task to the outcome it should assess', 'Write a clear question stem and command word', 'Spot wording that disadvantages some candidates', 'Draft a mark scheme alongside the task'],
    [['Purpose', ['Validity in plain terms', 'Choosing a command word']], ['Drafting', ['Clear stems and context', 'Writing the mark scheme']], ['Review', ['Checking for bias', 'Trialling a task']]]),
  mk('c5', 'Planning a unit backwards', 'Curriculum design', 'Introductory', 'Self-paced', true, 4, 90, 20,
    'Start from what learners should be able to do at the end, then plan evidence and lessons to match.',
    'Teachers planning a new unit or revising an existing scheme of work.',
    ['Write outcomes that describe observable learning', 'Decide what evidence will show the outcome is met', 'Sequence lessons towards the final task', 'Review a unit after teaching it'],
    [['Start at the end', ['Outcomes before activities', 'Evidence of learning']], ['Build the sequence', ['Ordering lessons', 'Checkpoints along the way']], ['Review', ['What to keep and what to change', 'Sharing a unit with colleagues']]]),
  mk('c6', 'Sequencing knowledge across years', 'Curriculum design', 'Advanced', 'Blended', false, 8, 55, 60,
    'Map how ideas build from one year to the next so that learners meet new content when they are ready for it.',
    'Curriculum leaders and heads of department.',
    ['Map prerequisite knowledge for a topic', 'Identify gaps and repetition across years', 'Agree a shared sequence with a team', 'Plan retrieval across terms'],
    [['Mapping', ['Prerequisites and threads', 'Auditing what is taught now']], ['Deciding', ['Agreeing a sequence', 'Retrieval and spacing']]]),
  mk('c7', 'Formative assessment that changes teaching', 'Curriculum design', 'Intermediate', 'Live cohort', false, 5, 77, 15,
    'Use short checks during lessons to find out what learners understand and adapt what you do next.',
    'Classroom teachers in any subject.',
    ['Plan hinge questions for key ideas', 'Collect responses from the whole class', 'Decide when to move on or reteach', 'Give feedback learners act on'],
    [['Finding out', ['Hinge questions', 'Whole-class responses']], ['Acting on it', ['Reteach or move on', 'Feedback that is used']], ['Making it routine', ['Low-effort habits', 'Working with a colleague']]]),
  mk('c8', 'Access arrangements explained', 'Inclusive teaching', 'Introductory', 'Self-paced', true, 2, 88, 25,
    'Understand the common access arrangements, who can have them and what evidence is needed.',
    'Teachers, learning support staff and examinations officers.',
    ['Describe the most common access arrangements', 'Explain what counts as a normal way of working', 'List the evidence an application needs', 'Know the key deadlines in a series'],
    [['What they are', ['Purpose of access arrangements', 'Common arrangements']], ['Applying', ['Evidence and normal way of working', 'Deadlines and record keeping']]]),
  mk('c9', 'Designing lessons everyone can access', 'Inclusive teaching', 'Intermediate', 'Blended', false, 6, 69, 40,
    'Plan lessons with more than one way in, so fewer learners need a separate adaptation.',
    'Classroom teachers and teaching assistants.',
    ['Identify barriers in a lesson plan', 'Offer more than one way to take part', 'Adapt resources without lowering the challenge', 'Review a lesson with learners'],
    [['Seeing barriers', ['Where lessons exclude', 'Listening to learners']], ['Planning', ['More than one way in', 'Adapting resources']], ['Reviewing', ['What worked', 'Building a shared bank']]]),
  mk('c10', 'Supporting multilingual learners', 'Inclusive teaching', 'Advanced', 'Live cohort', false, 7, 48, 75,
    'Teach subject content and the language it needs at the same time.',
    'Subject teachers with learners who are new to the language of instruction.',
    ['Identify the language demands of a topic', 'Plan talk before writing', 'Use the first language as a resource', 'Assess content knowledge fairly'],
    [['Language in your subject', ['Language demands', 'Talk before writing']], ['Assessment', ['Separating language from content', 'Feedback on both']]]),
  mk('c11', 'Teaching live online', 'Digital learning', 'Introductory', 'Live cohort', true, 3, 73, 5,
    'Plan and run a live online session that keeps learners active and included.',
    'Teachers and trainers who are new to teaching online.',
    ['Structure a live session in short segments', 'Use chat, polls and breakout rooms with purpose', 'Make a session accessible', 'Deal calmly with technical problems'],
    [['Planning', ['Short segments', 'Choosing tools with purpose']], ['Running', ['Keeping everyone active', 'Accessibility basics']], ['When things go wrong', ['Common problems', 'Having a fallback']]]),
  mk('c12', 'Accessible digital resources', 'Digital learning', 'Intermediate', 'Self-paced', false, 4, 61, 33,
    'Make documents, slides and video that work with assistive technology.',
    'Anyone who creates or shares teaching resources.',
    ['Structure a document with headings', 'Write useful alternative text', 'Check colour contrast', 'Add captions and transcripts to video'],
    [['Documents and slides', ['Headings and reading order', 'Alternative text']], ['Media', ['Captions and transcripts', 'Colour and contrast']]]),
  mk('c13', 'Using assessment data well', 'Digital learning', 'Advanced', 'Self-paced', false, 5, 52, 50,
    'Read results data with care, ask better questions of it and act on what it can and cannot tell you.',
    'Senior leaders, data managers and heads of department.',
    ['Explain what a small cohort can and cannot show', 'Compare groups fairly', 'Present data so colleagues can use it', 'Decide what to do next'],
    [['Reading data', ['Small numbers', 'Fair comparisons']], ['Using data', ['Presenting to colleagues', 'From data to decision']]]),
];

const QUIZZES = {
  'q-assessment': { title: 'Assessment practice check', questions: [
    { id: 'q1', type: 'radio', text: 'What is the main purpose of standardisation before marking begins?', options: ['To finish marking more quickly', 'To make sure every marker applies the same standard', 'To decide the grade boundaries', 'To choose which candidates are sampled'], answer: 1, why: 'Standardisation aligns markers to one agreed standard before live marking starts.' },
    { id: 'q2', type: 'radio', text: 'A marker’s totals are consistently two marks above the agreed marks. What should happen first?', options: ['Subtract two marks from all of their scripts', 'Remove them from marking', 'Review sample responses with them against the mark scheme', 'Nothing, two marks is within tolerance'], answer: 2, why: 'Find out why the marker is generous by reviewing responses together, then check again.' },
    { id: 'q3', type: 'checkbox', text: 'Which of these are features of a valid assessment task?', hint: 'Select all that apply.', options: ['It assesses the outcome it is meant to assess', 'It uses language candidates can access', 'It is as long as possible', 'It has a mark scheme that rewards the intended skills'], answer: [0, 1, 3], why: 'Length does not make a task valid. Purpose, accessible wording and an aligned mark scheme do.' },
    { id: 'q4', type: 'date', text: 'A centre receives results on 14 August 2027. A request for a review of marking must arrive within 21 days. What is the last date a request can arrive?', hint: 'For example, 27 8 2027', answer: { day: 4, month: 9, year: 2027 }, why: '14 August plus 21 days is 4 September 2027.' },
    { id: 'q5', type: 'text', text: 'What is the process of checking a sample of a centre’s marking against the national standard called?', hint: 'One word.', accept: ['moderation', 'moderating'], answerText: 'Moderation', why: 'Moderation checks a sample of internally marked work against the agreed standard.' },
  ] },
  'q-design': { title: 'Curriculum and inclusion check', questions: [
    { id: 'q1', type: 'radio', text: 'Which statement best describes planning a unit backwards?', options: ['Teach the last topic first', 'Decide the outcomes and evidence first, then plan the lessons', 'Plan activities first and choose outcomes afterwards', 'Write the test after the unit has been taught'], answer: 1, why: 'Backward planning starts with outcomes and evidence, then the lesson sequence.' },
    { id: 'q2', type: 'radio', text: 'Which of these is written as a learning outcome?', options: ['Watch a video about rivers', 'Complete worksheet 4', 'Explain how a river changes from source to mouth', 'Cover chapter 3'], answer: 2, why: 'An outcome describes what the learner can do, not the activity they complete.' },
    { id: 'q3', type: 'checkbox', text: 'Which of these could be an access arrangement in an exam?', hint: 'Select all that apply.', options: ['Extra time', 'A reader', 'A different, easier paper', 'A word processor'], answer: [0, 1, 3], why: 'Access arrangements remove barriers without changing what is assessed, so an easier paper is not one.' },
    { id: 'q4', type: 'date', text: 'A unit starts on 6 September 2027 and runs for exactly six weeks. On what date does the next unit start?', hint: 'For example, 27 9 2027', answer: { day: 18, month: 10, year: 2027 }, why: 'Six weeks is 42 days. 6 September plus 42 days is 18 October 2027.' },
    { id: 'q5', type: 'text', text: 'What word describes assessment used during learning to adapt teaching, rather than at the end to grade it?', hint: 'One word.', accept: ['formative'], answerText: 'Formative', why: 'Formative assessment informs what happens next in teaching.' },
  ] },
  'q-digital': { title: 'Digital learning check', questions: [
    { id: 'q1', type: 'radio', text: 'What is alternative text for?', options: ['To make images load faster', 'To describe an image to people who cannot see it', 'To add a caption under a video', 'To translate a page'], answer: 1, why: 'Alternative text gives the meaning of an image to people using a screen reader.' },
    { id: 'q2', type: 'radio', text: 'A learner cannot hear the audio in a live online session. What should you do first?', options: ['Carry on and send the recording later', 'Ask them to leave and rejoin next week', 'Point them to the live captions and the chat, then check their audio in a pause', 'End the session for everyone'], answer: 2, why: 'Keep the learner included with captions and chat, then fix the problem without stopping the group.' },
    { id: 'q3', type: 'checkbox', text: 'Which of these make a document more accessible?', hint: 'Select all that apply.', options: ['Real headings in order', 'Text set as an image', 'Good colour contrast', 'Descriptive link text'], answer: [0, 2, 3], why: 'Text as an image cannot be read by assistive technology or resized cleanly.' },
    { id: 'q4', type: 'date', text: 'Coursework uploads close at the end of 31 March 2027. A centre has an approved extension of seven days. What is the new closing date?', hint: 'For example, 27 3 2027', answer: { day: 7, month: 4, year: 2027 }, why: '31 March plus seven days is 7 April 2027.' },
    { id: 'q5', type: 'text', text: 'What three-letter abbreviation is commonly used for a virtual learning environment?', hint: 'Three letters.', accept: ['vle'], answerText: 'VLE', why: 'VLE stands for virtual learning environment.' },
  ] },
};

const SEED_SESSIONS = [
  { id: 's1', title: 'Live Q&A: borderline responses', course: 'c1', when: daysFromNow(5, 16), minutes: 45, host: 'Priya Nair' },
  { id: 's2', title: 'Workshop: planning your first unit backwards', course: 'c5', when: daysFromNow(12, 15), minutes: 60, host: 'Tomasz Kowalski' },
];
const SEED_ANNOUNCEMENTS = [
  { id: 'a1', title: 'New course: Teaching live online', body: 'A free introductory course for anyone running their first live online sessions.', date: daysFromNow(-1), link: '#/course/c11' },
  { id: 'a2', title: 'Certificates now show your completion date', body: 'Every certificate you have earned has been reissued with the date you passed the assessment.', date: daysFromNow(-3), link: '#/progress' },
  { id: 'a3', notice: true, title: 'Planned maintenance this weekend', body: 'The platform will be read-only on Saturday from 06:00 to 08:00. Your notes and progress are not affected.', date: daysFromNow(-6) },
  { id: 'a4', title: 'Moderation course updated for the next series', body: 'Preparing for moderation now reflects the latest sample sizes and submission dates.', date: daysFromNow(-9), link: '#/course/c3' },
  { id: 'a5', title: 'Community guidelines refreshed', body: 'We have shortened the guidelines for discussions. Please read them before you post.', date: daysFromNow(-14), link: '#/page/community-guidelines' },
  { id: 'a6', title: 'Summer cohort dates published', body: 'Dates for the summer live cohorts are now on each course page.', date: daysFromNow(-21), link: '#/catalogue' },
];
const SEED_THREADS = [
  { id: 't1', course: 'c1', title: 'How do you annotate without slowing down?', author: 'Priya Nair', date: daysFromNow(-8), body: 'I find that writing a full comment on every paragraph doubles my marking time. What short annotations do you use that another marker can still follow?',
    replies: [{ author: 'Sam Okafor', date: daysFromNow(-7), body: 'I use the band descriptor wording itself, shortened. For example “clear explanation” next to the sentence that earns it.' }, { author: 'Mei Tanaka', date: daysFromNow(-6), body: 'We agreed five codes as a department and put the key on the cover sheet. It made second marking much quicker.' }, { author: 'Priya Nair', date: daysFromNow(-6), body: 'Thank you both. A shared key sounds like the thing to try first.' }] },
  { id: 't2', course: 'c1', title: 'Best fit when a response is uneven', author: 'Jonas Weber', date: daysFromNow(-4), body: 'A response has excellent analysis but almost no evidence. The descriptors for the top band mention both. Where do you start?',
    replies: [{ author: 'Amara Diallo', date: daysFromNow(-3), body: 'Start in the band where most of the descriptor is met, then move within the band for what is missing. Lesson 4 has a worked example.' }] },
  { id: 't3', course: 'c5', title: 'Outcomes for a practical subject', author: 'Lucía Fernández', date: daysFromNow(-10), body: 'In a workshop-based subject, most of my outcomes come out as “make a...” statements. Is that a problem?',
    replies: [{ author: 'Tomasz Kowalski', date: daysFromNow(-9), body: 'Not if the making shows the learning. Try adding the standard: “make a joint that holds under load” says more than “make a joint”.' }, { author: 'Hannah Lindqvist', date: daysFromNow(-9), body: 'I pair each making outcome with an explaining one, so I can tell skill from luck.' }] },
  { id: 't4', course: 'c8', title: 'Evidence for a normal way of working', author: 'Sam Okafor', date: daysFromNow(-2), body: 'What do colleagues keep as evidence that an arrangement is the normal way of working in class? We have very different habits between departments.', replies: [] },
];
const COHORT_NAMES = ['Priya Nair', 'Sam Okafor', 'Mei Tanaka', 'Jonas Weber', 'Amara Diallo', 'Lucía Fernández', 'Tomasz Kowalski', 'Hannah Lindqvist', 'Ravi Menon', 'Chloé Martin', 'Daniel Mensah', 'Yuki Sato', 'Elif Demir', 'Owen Hughes'];
const PAGES = {
  about: ['About ' + PRODUCT, 'Professional learning for educators who teach and assess our qualifications. Courses are short, practical and written with practising teachers.'],
  help: ['Help and support', 'Find answers about enrolling, progress, assessments and certificates. In this prototype the help centre is a placeholder page.'],
  contact: ['Contact us', 'Contact details for the professional learning team would appear here.'],
  privacy: ['Privacy', 'This prototype stores everything in your browser only. Nothing is sent to a server.'],
  accessibility: ['Accessibility', 'This service aims to meet WCAG 2.2 level AA. You can use it with a keyboard, at 400% zoom, in light or dark, and with reduced motion.'],
  cookies: ['Cookies', 'This prototype sets no cookies. It uses local storage in your browser to remember your progress and settings.'],
  'community-guidelines': ['Community guidelines', 'Be kind, be specific and do not share candidate work or personal data. Posts in this prototype stay in your browser.'],
  qualifications: ['Qualifications', 'A placeholder for the exam board’s main qualifications site.'],
  'exams-office': ['Exams office', 'A placeholder for the exam board’s site for examinations officers.'],
};
// ---------------------------------------------------------------------------
// State, kept in localStorage under one key.
// ---------------------------------------------------------------------------
const STORE_KEY = 'northlight-learning.v1';

function seedState() {
  const c1 = SEED_COURSES[0], c8 = SEED_COURSES[7];
  const l = (c) => c.modules.flatMap((m) => m.lessons.map((x) => x.id));
  return {
    onboarded: false,
    role: 'educator',
    name: 'Alex Morgan',
    interests: [],
    theme: 'system',
    language: 'en',
    prefs: { sessionReminders: true, weeklyDigest: false, replyAlerts: true, email: ['announcements', 'certificates'] },
    enrol: {
      c1: { at: daysFromNow(-20), done: l(c1).slice(0, 4), last: l(c1)[4], attempts: [], passedAt: null, completedAt: null },
      c5: { at: daysFromNow(-9), done: ['c5-l1'], last: 'c5-l2', attempts: [], passedAt: null, completedAt: null },
      c8: { at: daysFromNow(-40), done: l(c8), last: l(c8)[3], attempts: [{ at: daysFromNow(-30), score: 5, total: 5 }], passedAt: daysFromNow(-30), completedAt: daysFromNow(-30) },
    },
    lastCourse: 'c1',
    bookmarks: ['c4'],
    notes: { 'c1-l1': 'Mark scheme first, script second. Re-read the band descriptors before each batch.' },
    registered: ['s1'],
    threads: JSON.parse(JSON.stringify(SEED_THREADS)),
    custom: [],
    statusOverride: { c13: 'draft' },
    draft: null,
    dismissed: [],
  };
}
let state;
function load() {
  try { state = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { state = null; }
  if (!state || typeof state !== 'object') state = seedState();
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: carry on in memory */ }
}

// Courses -------------------------------------------------------------------
function allCourses() {
  return SEED_COURSES.map((c) => (state.statusOverride[c.id] ? Object.assign({}, c, { status: state.statusOverride[c.id] }) : c)).concat(state.custom);
}
const publishedCourses = () => allCourses().filter((c) => c.status === 'published');
const getCourse = (id) => allCourses().find((c) => c.id === id);
const lessonsOf = (c) => c.modules.flatMap((m) => m.lessons);
const getQuiz = (c) => QUIZZES[c.quiz] || QUIZZES['q-design'];
const PASS_MARK = 80;

function courseProgress(id) {
  const c = getCourse(id), e = state.enrol[id];
  const total = c ? lessonsOf(c).length : 0;
  if (!c || !e) return { enrolled: false, done: 0, total, pct: 0, status: 'Not enrolled', tone: 'neutral' };
  const done = lessonsOf(c).filter((x) => e.done.includes(x.id)).length;
  const passed = !!e.passedAt;
  const pct = Math.round(((done + (passed ? 1 : 0)) / (total + 1)) * 100);
  let st = 'In progress', tone = 'info';
  if (done === 0 && !e.attempts.length) { st = 'Not started'; tone = 'neutral'; }
  if (done === total && !passed) { st = 'Assessment due'; tone = 'warning'; }
  if (done === total && passed) { st = 'Completed'; tone = 'success'; }
  return { enrolled: true, done, total, pct, status: st, tone, passed, lessonsDone: done === total, completedAt: e.completedAt };
}
function nextLesson(id) {
  const c = getCourse(id), e = state.enrol[id];
  const ls = lessonsOf(c);
  return ls.find((x) => !e.done.includes(x.id)) || ls.find((x) => x.id === e.last) || ls[0];
}
// Sets the completion date the moment both conditions are met. Returns true when a certificate was just earned.
function checkCompletion(id) {
  const e = state.enrol[id], p = courseProgress(id);
  if (p.lessonsDone && p.passed && !e.completedAt) { e.completedAt = new Date().toISOString(); return true; }
  return false;
}
const certificates = () => Object.keys(state.enrol).filter((id) => state.enrol[id].completedAt && getCourse(id));
const certId = (id) => `NL-${new Date(state.enrol[id].completedAt).getFullYear()}-${id.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${String(state.name.length * 137 + id.length * 911).padStart(4, '0')}`;

// Deterministic sample data for the cohort analytics.
function rng(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h += 0x6d2b79f5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function cohort(id) {
  const r = rng(id), c = getCourse(id), total = lessonsOf(c).length;
  const n = 8 + Math.floor(r() * 6);
  return COHORT_NAMES.slice(0, n).map((name) => {
    const done = Math.min(total, Math.floor(r() * (total + 2)));
    const took = done >= total - 1 && r() > 0.2;
    const score = took ? 40 + Math.floor(r() * 4) * 20 : null;
    const passed = score != null && score >= PASS_MARK && done === total;
    return { name, done, total, pct: Math.round((done / total) * 100), score, last: Math.floor(r() * 21), status: passed ? 'Completed' : done === 0 ? 'Not started' : r() > 0.8 && done < total ? 'At risk' : 'In progress' };
  });
}
const enrolCount = (id) => { const c = getCourse(id); return c && c.custom ? 0 : 120 + Math.floor(rng('n' + id)() * 900); };
// ---------------------------------------------------------------------------
// Shell: event registry, header, sidebar, footer, toasts, dialogs, router.
// ---------------------------------------------------------------------------
const acts = {}, forms = {}, inputs = {};
let ui = {};          // transient state for the current route (reset on navigation)
let currentPath = '';
const $ = (id) => document.getElementById(id);

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && acts[el.dataset.act]) acts[el.dataset.act](el, e);
  if (!e.target.closest('#account-wrap')) closeAccount(false);
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('form[data-form]');
  if (!f) return;
  e.preventDefault();
  if (forms[f.dataset.form]) forms[f.dataset.form](f, e);
});
document.addEventListener('input', (e) => { const el = e.target.closest('[data-input]'); if (el && inputs[el.dataset.input]) inputs[el.dataset.input](el, e); });
document.addEventListener('change', (e) => { const el = e.target.closest('[data-change]'); if (el && inputs[el.dataset.change]) inputs[el.dataset.change](el, e); });


// Select (custom listbox) and Menu behaviour ------------------------------------
// Delegated, so it works for every view after a re-render. Keyboard: arrows, Home, End, Enter, Space, Escape, type a letter.
const selOpts = (root) => Array.from(root.querySelectorAll('[role=option]'));
function selSetActive(root, o) {
  const btn = root.querySelector('[role=combobox]');
  selOpts(root).forEach((x) => x.removeAttribute('data-active'));
  if (o) { o.setAttribute('data-active', ''); btn.setAttribute('aria-activedescendant', o.id); o.scrollIntoView({ block: 'nearest' }); } else btn.removeAttribute('aria-activedescendant');
}
function selOpen(root) {
  const btn = root.querySelector('[role=combobox]'), list = root.querySelector('[role=listbox]');
  list.hidden = false; btn.setAttribute('aria-expanded', 'true');
  selSetActive(root, selOpts(root).find((o) => o.getAttribute('aria-selected') === 'true') || selOpts(root)[0]);
}
function selClose(root, refocus) {
  const btn = root.querySelector('[role=combobox]'), list = root.querySelector('[role=listbox]');
  if (list.hidden) return;
  list.hidden = true; btn.setAttribute('aria-expanded', 'false'); selSetActive(root, null);
  if (refocus) btn.focus();
}
function selChoose(root, o) {
  if (!o || o.getAttribute('aria-disabled') === 'true') return;
  const native = root.querySelector('select');
  selOpts(root).forEach((x) => x.setAttribute('aria-selected', String(x === o)));
  root.querySelector('[data-value]').textContent = o.firstChild.textContent;
  native.value = o.dataset.value;
  selClose(root, true);
  native.dispatchEvent(new Event('change', { bubbles: true }));
}
document.addEventListener('click', (e) => {
  const root = e.target.closest('[data-select]');
  document.querySelectorAll('[data-select]').forEach((r) => { if (r !== root) selClose(r, false); });
  if (!root) return;
  const o = e.target.closest('[role=option]');
  if (o) return selChoose(root, o);
  if (e.target.closest('[role=combobox]')) { const list = root.querySelector('[role=listbox]'); if (list.hidden) selOpen(root); else selClose(root, true); }
});
document.addEventListener('mousemove', (e) => { const o = e.target.closest('[data-select] [role=option]'); if (o) selSetActive(o.closest('[data-select]'), o); });
document.addEventListener('keydown', (e) => {
  const btn = e.target.closest('[data-select] [role=combobox]');
  if (!btn) return;
  const root = btn.closest('[data-select]'), list = root.querySelector('[role=listbox]'), open = !list.hidden;
  const opts = selOpts(root), act = opts.find((o) => o.hasAttribute('data-active'));
  const move = (i) => selSetActive(root, opts[Math.max(0, Math.min(opts.length - 1, i))]);
  if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(e.key)) {
    e.preventDefault();
    if (!open) { selOpen(root); if (e.key === 'End') move(opts.length - 1); else if (e.key === 'Home') move(0); return; }
    if (e.key === 'ArrowDown') move(opts.indexOf(act) + 1); else if (e.key === 'ArrowUp') move(opts.indexOf(act) - 1);
    else if (e.key === 'Home') move(0); else if (e.key === 'End') move(opts.length - 1); else selChoose(root, act);
  } else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); selClose(root, true); }
  else if (e.key === 'Tab' && open) selClose(root, false);
  else if (e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey) {
    root._typed = (root._typed || '') + e.key.toLowerCase(); clearTimeout(root._t); root._t = setTimeout(() => { root._typed = ''; }, 600);
    const m = opts.find((o) => o.textContent.trim().toLowerCase().startsWith(root._typed));
    if (m) { if (!open) selOpen(root); selSetActive(root, m); }
  }
}, true);

// Live region and toasts ------------------------------------------------------
function announce(msg) {
  const r = $('live');
  r.textContent = '';
  setTimeout(() => { r.textContent = msg; }, 50);
}
function toast(title, body, variant) {
  const box = document.createElement('div');
  box.className = 'shadow-4 rounded-surface bg-default';
  box.innerHTML = alertBox(variant || 'success', title, body ? esc(body) : '', { role: false, dismiss: 'toast-dismiss' });
  $('toasts').appendChild(box);
  setTimeout(() => box.remove(), 8000);
}
acts['toast-dismiss'] = (el) => { const b = el.closest('#toasts > div'); if (b) b.remove(); };

// Dialog ----------------------------------------------------------------------
function confirmDialog(o) {
  const d = document.createElement('dialog');
  d.setAttribute('aria-labelledby', 'dialog-title');
  d.className = 'm-auto w-full max-w-measure-narrow rounded-overlay p-inset-lg shadow-4 bg-default backdrop:bg-overlay';
  d.innerHTML = `<div class="flex flex-col gap-stack-lg"><h2 id="dialog-title" class="type-heading-3 text-default">${esc(o.title)}</h2><p class="type-body text-default">${esc(o.body)}</p>
    <div class="flex flex-wrap justify-end gap-stack-md">${btn('Cancel', { variant: 'secondary', attrs: 'data-dialog="cancel"' })}${btn(o.confirm, { variant: o.destructive ? 'destructive' : 'primary', attrs: 'data-dialog="ok"' })}</div></div>`;
  $('dialog-root').appendChild(d);
  d.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dialog]');
    if (!b) return;
    d.close();
    if (b.dataset.dialog === 'ok') o.onConfirm();
  });
  d.addEventListener('close', () => d.remove());
  d.showModal();
}

// Theme -----------------------------------------------------------------------
function applyTheme() {
  if (state.theme === 'light' || state.theme === 'dark') document.documentElement.setAttribute('data-theme', state.theme);
  else document.documentElement.removeAttribute('data-theme');
}
// Printing always uses the Light mode of the system, then restores the chosen theme.
window.addEventListener('beforeprint', () => document.documentElement.setAttribute('data-theme', 'light'));
window.addEventListener('afterprint', applyTheme);

// Header ----------------------------------------------------------------------
const MARGINS = 'px-(--layout-margin-sm) lg:px-(--layout-margin-lg)';
const WIDE = 'mx-auto w-full max-w-(--layout-content-max-width)';
function navTabs() {
  const t = [['Dashboard', '#/dashboard', 'dashboard', 'layout-dashboard'], ['Catalogue', '#/catalogue', 'catalogue', 'book-open'], ['My progress', '#/progress', 'progress', 'award'], ['Community', '#/community', 'community', 'message-square']];
  if (state.role === 'lead') t.push(['Course lead', '#/lead/courses', 'lead', 'clipboard-check']);
  return t;
}
const LEAD_NAV = [['Course management', '#/lead/courses', 'courses', 'list'], ['Create course', '#/lead/create', 'create', 'plus'], ['Cohort analytics', '#/lead/analytics', 'analytics', 'chart-column']];
const NAV_ITEM = 'flex items-center gap-stack-md min-h-target-comfortable lg:min-h-control-md px-inset-md rounded-control type-label text-default ' + FOCUS_IN;
const navItem = (label, href, ic, current) => `<li><a href="${href}" ${current ? 'aria-current="page"' : ''} class="${NAV_ITEM} border-s-2 ${current ? 'bg-selected border-selected' : 'border-transparent hover:bg-hover'}">${icon(ic, 'size-icon-md ' + (current ? 'text-icon-brand' : 'text-icon-default'))}${label}</a></li>`;

function renderHeader(view) {
  const signedIn = state.onboarded;
  const roleName = state.role === 'lead' ? 'Course lead' : 'Educator';
  const util = [['Qualifications', '#/page/qualifications'], ['Exams office', '#/page/exams-office'], ['Help and support', '#/page/help']];
  const tabs = navTabs().map(([l, h, k]) => `<li class="flex"><a href="${h}" ${view.section === k ? 'aria-current="page"' : ''} class="flex items-center px-inset-md type-label ${view.section === k ? 'text-default border-b-4 border-action-primary' : 'text-subtle border-b-4 border-transparent hover:text-default hover:bg-hover'} ${FOCUS_IN}">${l}</a></li>`).join('');
  $('site-header').innerHTML = `
    <div class="hidden md:block bg-brand-strong"><nav aria-label="Related sites" class="${WIDE} ${MARGINS} h-10 flex items-center">
      <ul class="flex items-center gap-stack-xl">${util.map(([l, h]) => `<li><a href="${h}" class="type-body-sm text-brand-on-strong hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus">${l}</a></li>`).join('')}</ul></nav></div>
    <div class="bg-default border-b border-default"><div class="${WIDE} ${MARGINS} flex items-center justify-between gap-stack-md h-(--layout-header-height)">
      <div class="flex items-center gap-stack-md lg:gap-stack-lg h-full min-w-0">
        ${signedIn ? `<button type="button" id="menu-btn" data-act="menu-open" aria-haspopup="dialog" class="lg:hidden inline-flex items-center gap-stack-sm min-h-target-comfortable px-inset-sm -ms-inset-sm rounded-control type-label text-default hover:bg-hover ${FOCUS}">${icon('menu', 'size-icon-lg text-icon-default')}<span class="sr-only sm:not-sr-only">Menu</span></button>` : ''}
        <a href="${signedIn ? '#/dashboard' : '#/welcome'}" aria-label="${PRODUCT} home" class="flex items-center gap-stack-md min-w-0 rounded-control ${FOCUS}">
          <span aria-hidden="true" class="grid place-items-center size-icon-xl shrink-0 rounded-control bg-brand-strong text-brand-on-strong type-label">NL</span>
          <span class="type-heading-5 text-default truncate">${PRODUCT}</span></a>
        ${signedIn ? `<nav aria-label="Sections" class="hidden lg:flex h-full"><ul class="flex gap-stack-xs h-full">${tabs}</ul></nav>` : ''}
      </div>
      ${signedIn ? `<div class="flex items-center gap-stack-xs shrink-0"><button type="button" id="search-btn" data-act="search-open" aria-haspopup="dialog" class="inline-flex items-center gap-stack-sm min-h-target-comfortable px-inset-sm rounded-control type-label text-default hover:bg-hover ${FOCUS}">${icon('search', 'size-icon-lg text-icon-default')}<span class="sr-only sm:not-sr-only">Search</span><kbd class="hidden lg:inline type-caption text-subtle border border-default rounded-control px-inset-xs">Ctrl K</kbd></button><div id="account-wrap" class="relative shrink-0">
        <button type="button" id="account-btn" data-act="account-toggle" aria-haspopup="menu" aria-expanded="false" aria-controls="account-menu" class="inline-flex items-center gap-stack-sm min-h-target-comfortable px-inset-sm -me-inset-sm rounded-control type-label text-default hover:bg-hover ${FOCUS}">
          ${icon('user', 'size-icon-lg text-icon-default')}<span class="sr-only">Account: </span><span class="sr-only sm:not-sr-only">${esc(state.name)}</span>${icon('chevron-down', 'size-icon-sm text-icon-default')}</button>
        <div id="account-menu" hidden class="absolute end-0 top-full mt-stack-xs w-70 max-w-[calc(100vw-var(--layout-margin-sm)*2)] rounded-overlay border border-default bg-default shadow-2 py-inset-sm z-popover">
          <div class="px-inset-md py-inset-sm border-b border-soft"><p class="type-body font-semibold text-default">${esc(state.name)}</p><p class="type-body-sm text-subtle">Signed in as ${roleName}</p></div>
          <ul role="menu" aria-labelledby="account-btn" class="py-inset-xs">
            ${[['switch-role', `Switch to ${state.role === 'lead' ? 'Educator' : 'Course lead'}`, 'users'], ['go-progress', 'My progress and certificates', 'award'], ['go-settings', 'Settings and notifications', 'settings']].map(([a, l, ic]) => `<li role="none"><button type="button" role="menuitem" tabindex="-1" data-act="${a}" class="flex items-center gap-stack-md w-full min-h-target-comfortable px-inset-md type-body text-default text-start hover:bg-hover ${FOCUS_IN}">${icon(ic, 'size-icon-md text-icon-default')}${l}</button></li>`).join('')}
            <li role="none" class="border-t border-soft mt-stack-xs pt-stack-xs"><button type="button" role="menuitem" tabindex="-1" data-act="sign-out" class="flex items-center gap-stack-md w-full min-h-target-comfortable px-inset-md type-body text-default text-start hover:bg-hover ${FOCUS_IN}">${icon('log-out', 'size-icon-md text-icon-default')}Sign out</button></li>
          </ul></div></div></div>` : ''}
    </div></div>`;

  // Sidebar for the Course lead area (from 1024px; below that its items are in the Menu drawer).
  const side = $('lead-sidebar');
  if (view.lead && state.role === 'lead' && signedIn) {
    side.hidden = false;
    side.className = 'hidden lg:block w-(--layout-sidebar-width) shrink-0 bg-subtle border-e border-soft py-inset-lg px-inset-md print:hidden';
    side.innerHTML = `<nav aria-label="Course lead"><p class="type-overline text-subtle px-inset-md pb-inset-sm">Course lead</p><ul class="flex flex-col gap-stack-xs">${LEAD_NAV.map(([l, h, k, ic]) => navItem(l, h, ic, view.leadNav === k)).join('')}</ul>
      <p class="type-overline text-subtle px-inset-md pt-inset-lg pb-inset-sm">Learner view</p><ul class="flex flex-col gap-stack-xs">${navItem('Back to dashboard', '#/dashboard', 'arrow-left', false)}</ul></nav>`;
  } else { side.hidden = true; side.className = 'hidden'; side.innerHTML = ''; }
}

function closeAccount(refocus) {
  const m = $('account-menu'), b = $('account-btn');
  if (!m || m.hidden) return;
  m.hidden = true; b.setAttribute('aria-expanded', 'false');
  if (refocus) b.focus();
}
acts['account-toggle'] = () => {
  const m = $('account-menu'), b = $('account-btn');
  if (!m.hidden) return closeAccount(true);
  m.hidden = false; b.setAttribute('aria-expanded', 'true');
  m.querySelector('[role=menuitem]').focus();
};
document.addEventListener('keydown', (e) => {
  const m = $('account-menu');
  if (m && !m.hidden) {
    const items = Array.from(m.querySelectorAll('[role=menuitem]'));
    const i = items.indexOf(document.activeElement);
    const go = (n) => { e.preventDefault(); items[(n + items.length) % items.length].focus(); };
    if (e.key === 'Escape') { e.preventDefault(); closeAccount(true); }
    else if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(items.length - 1);
    else if (e.key === 'Tab') closeAccount(false);
  }
});
acts['switch-role'] = () => {
  state.role = state.role === 'lead' ? 'educator' : 'lead'; save();
  toast('Role switched', `You are now using ${PRODUCT} as ${state.role === 'lead' ? 'a Course lead' : 'an Educator'}.`);
  const target = state.role === 'lead' ? '#/lead/courses' : '#/dashboard';
  if (location.hash === target) renderView(true); else location.hash = target;
};
acts['go-progress'] = () => { closeAccount(false); location.hash = '#/progress'; };
acts['go-settings'] = () => { closeAccount(false); location.hash = '#/settings'; };
acts['sign-out'] = () => { state.onboarded = false; save(); ui = {}; location.hash = '#/welcome'; };
acts.skip = (el, e) => { e.preventDefault(); const h = document.querySelector('#main h1') || $('main'); h.focus(); };
acts['goto-field'] = (el, e) => {
  e.preventDefault();
  const t = $(el.dataset.target);
  if (!t) return;
  const f = t.matches('input,select,textarea,button') ? t : t.querySelector('input,select,textarea,button');
  (f || t).focus();
  (f || t).scrollIntoView({ block: 'center' });
};
acts['bc-expand'] = (el) => {
  const ol = el.closest('ol');
  ol.querySelectorAll('.bc-mid').forEach((x) => x.classList.remove('hidden'));
  ol.querySelectorAll('.bc-ellipsis').forEach((x) => x.remove());
  const first = ol.querySelectorAll('a')[1];
  if (first) first.focus();
};

// Menu drawer (below 1024px) ---------------------------------------------------
acts['menu-open'] = () => {
  const d = document.createElement('dialog');
  d.id = 'menu-drawer';
  d.setAttribute('aria-label', 'Menu');
  const sec = currentView.section, ln = currentView.leadNav;
  d.className = 'm-0 h-dvh max-h-none w-(--layout-sidebar-width) max-w-full bg-subtle shadow-3 p-inset-md backdrop:bg-overlay overflow-y-auto';
  d.innerHTML = `<div class="flex items-center justify-between pb-inset-md"><p class="type-heading-5 text-default px-inset-md">Menu</p>
    <button type="button" data-drawer-close aria-label="Close menu" class="grid place-items-center size-target-comfortable rounded-control hover:bg-hover ${FOCUS}">${icon('x', 'size-icon-lg text-icon-default')}</button></div>
    <nav aria-label="Sections"><ul class="flex flex-col gap-stack-xs">${navTabs().filter((t) => t[2] !== 'lead').map(([l, h, k, ic]) => navItem(l, h, ic, sec === k)).join('')}</ul>
    ${state.role === 'lead' ? `<p class="type-overline text-subtle px-inset-md pt-inset-lg pb-inset-sm">Course lead</p><ul class="flex flex-col gap-stack-xs">${LEAD_NAV.map(([l, h, k, ic]) => navItem(l, h, ic, sec === 'lead' && ln === k)).join('')}</ul>` : ''}
    <p class="type-overline text-subtle px-inset-md pt-inset-lg pb-inset-sm">Account</p><ul class="flex flex-col gap-stack-xs">${navItem('Settings and notifications', '#/settings', 'settings', sec === 'settings')}${navItem('Help and support', '#/page/help', 'info', false)}</ul></nav>`;
  $('dialog-root').appendChild(d);
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-drawer-close]') || e.target.closest('a')) d.close(); });
  d.addEventListener('close', () => d.remove());
  d.showModal();
};

// Footer ----------------------------------------------------------------------
function renderFooter() {
  const groups = [
    ['Learn', [['Course catalogue', '#/catalogue'], ['My progress', '#/progress'], ['Community', '#/community']]],
    ['Support', [['Help and support', '#/page/help'], ['Contact us', '#/page/contact'], ['Community guidelines', '#/page/community-guidelines']]],
    ['About', [['About ' + PRODUCT, '#/page/about'], ['Qualifications', '#/page/qualifications'], ['Exams office', '#/page/exams-office']]],
  ];
  $('site-footer').innerHTML = `<div class="bg-subtle border-t border-soft"><div class="${WIDE} ${MARGINS} py-inset-xl flex flex-col gap-stack-xl">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-stack-xl">${groups.map(([h, ls]) => `<nav aria-label="${h}"><h2 class="type-label text-default mb-stack-sm">${h}</h2><ul class="flex flex-col gap-stack-xs">${ls.map(([l, u]) => `<li><a href="${u}" class="inline-flex items-center min-h-target-min type-body-sm text-default hover:text-link ${FOCUS}">${l}</a></li>`).join('')}</ul></nav>`).join('')}</div>
    <div class="border-t border-soft pt-stack-xl flex flex-col md:flex-row md:justify-between gap-stack-md">
      <p class="type-caption text-subtle">© ${new Date().getFullYear()} ${ORG}. A prototype with placeholder content.</p>
      <nav aria-label="Legal"><ul class="flex flex-wrap gap-x-stack-lg gap-y-stack-sm">${[['Privacy', 'privacy'], ['Accessibility', 'accessibility'], ['Cookies', 'cookies']].map(([l, s]) => `<li><a href="#/page/${s}" class="inline-flex items-center min-h-target-min type-caption text-default rounded-control hover:bg-hover ${FOCUS}">${l}</a></li>`).join('')}</ul></nav>
    </div></div></div>`;
}

// Router ----------------------------------------------------------------------
const routes = [];
const route = (pattern, fn) => routes.push([pattern, fn]);
let currentView = {};
let booted = false;

function resolve(path) {
  if (!state.onboarded && !/^\/(welcome|page\/)/.test(path)) { location.replace('#/welcome'); return null; }
  for (const [re, fn] of routes) {
    const m = path.match(re);
    if (m) return fn(...m.slice(1).map((x) => (x === undefined ? undefined : decodeURIComponent(x))));
  }
  return viewNotFound();
}
function renderView(isNav) {
  let path = location.hash.replace(/^#/, '') || '/dashboard';
  if (path === '/') path = '/dashboard';
  if (path !== currentPath) { ui = {}; isNav = true; }
  currentPath = path;
  const view = resolve(path);
  if (!view) return;
  currentView = view;
  if (isNav) { renderHeader(view); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); }
  const main = $('main');
  const inLead = view.lead && state.role === 'lead';
  main.className = `${inLead ? 'flex-1 min-w-0' : WIDE} ${MARGINS} py-section-sm md:py-section-md outline-none`;
  const body = breadcrumb(view.crumbs) + view.html;
  main.innerHTML = view.wide === false ? `<div class="mx-auto max-w-article flex flex-col gap-stack-xl">${body}</div>` : `<div class="flex flex-col gap-stack-xl">${body}</div>`;
  if (isNav) {
    document.title = `${view.title} · ${PRODUCT}`;
    window.scrollTo(0, 0);
    const h1 = main.querySelector('h1');
    // Focus moves to the new view's heading on every route change, but not on the very first load, so the skip link stays first.
    if (h1 && booted) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    booted = true;
  }
  if (view.after) view.after(main);
}
// Re-render the current view in place, keeping keyboard focus on the same control (matched by id).
function rerender(focusId) {
  const a = document.activeElement;
  const id = focusId || (a && a.id);
  let sel = null;
  if (!focusId && a && a.id && /^(INPUT|TEXTAREA)$/.test(a.tagName)) { try { sel = [a.selectionStart, a.selectionEnd]; } catch (e) { sel = null; } }
  renderView(false);
  if (id) {
    const el = $(id);
    if (el) { el.focus({ preventScroll: !focusId }); if (sel && sel[0] != null) { try { el.setSelectionRange(sel[0], sel[1]); } catch (e) { /* not a text field */ } } }
  }
}

function viewNotFound() {
  return { title: 'Page not found', section: '', html: emptyState({ h: 'h1', icon: 'search', title: 'Page not found', body: 'The page may have moved, or the address may be mistyped. Check the address or go back to your dashboard.', action: btnLink('#/dashboard', 'Go to dashboard', { variant: 'primary' }) }) };
}
function viewLeadOnly(title) {
  return { title, section: 'lead', html: emptyState({ h: 'h1', icon: 'users', title: 'This area is for course leads', body: 'You are using the platform as an Educator. Switch role to create and manage courses. In this prototype anyone can switch.', action: btn('Switch to Course lead', { variant: 'primary', attrs: 'data-act="switch-role"' }) }) };
}
route(/^\/page\/([\w-]+)$/, (slug) => {
  const p = PAGES[slug];
  if (!p) return viewNotFound();
  return { title: p[0], wide: false, section: '', crumbs: state.onboarded ? [['Home', '#/dashboard'], [p[0]]] : [['Welcome', '#/welcome'], [p[0]]],
    html: pageHeader({ title: p[0], intro: esc(p[1]) }) + `<p class="type-body text-default">This is placeholder content for the prototype. Return to ${link(state.onboarded ? '#/dashboard' : '#/welcome', state.onboarded ? 'your dashboard' : 'the welcome page')}.</p>` };
});
// ---------------------------------------------------------------------------
// Overlays: Search modal and the Modal that holds a Resource preview.
// Both are dialogs opened with showModal(), so focus is trapped, Escape closes and the page behind is inert.
// ---------------------------------------------------------------------------
const HINT = 'type-caption text-subtle';
const OVERLAY_BOX = 'm-auto max-sm:m-0 max-sm:mt-auto w-full max-sm:max-w-none flex flex-col overflow-hidden bg-default shadow-4 p-0 backdrop:bg-overlay rounded-overlay max-sm:rounded-b-none';

// Search modal ----------------------------------------------------------------
function searchOptions(q) {
  const t = q.trim().toLowerCase();
  const courses = publishedCourses().filter((c) => !t || c.title.toLowerCase().includes(t) || c.subject.toLowerCase().includes(t) || c.summary.toLowerCase().includes(t));
  const pages = Object.entries(PAGES).filter(([, p]) => t && (p[0].toLowerCase().includes(t) || p[1].toLowerCase().includes(t)));
  return { courses, pages };
}
function searchRow(href, ic, label, tag) {
  return `<li><a href="${href}" data-sr-item class="flex items-center gap-stack-md min-h-control-md px-inset-md py-inset-xs rounded-control text-default hover:bg-hover ${FOCUS_IN}">${icon(ic, 'size-icon-md text-icon-default')}<span class="flex-1 min-w-0 type-body">${label}</span>${tag ? badge(tag) : ''}</a></li>`;
}
function searchBody(q) {
  const t = q.trim();
  const group = (id, title, rows) => `<section aria-labelledby="${id}" class="flex flex-col gap-stack-xs"><h2 id="${id}" class="type-overline text-subtle px-inset-md pt-inset-sm">${title}</h2><ul>${rows}</ul></section>`;
  if (!t) {
    const rec = (state.recent || []).slice(0, 4);
    const pop = publishedCourses().slice(0, 3);
    return (rec.length ? group('sr-recent', 'Recent searches', rec.map((r) => `<li><button type="button" data-sr-item data-act="sr-recent" data-q="${esc(r)}" class="flex w-full items-center gap-stack-md min-h-control-md px-inset-md rounded-control text-default text-start hover:bg-hover ${FOCUS_IN}">${icon('search', 'size-icon-md text-icon-default')}<span class="type-body">${esc(r)}</span></button></li>`).join('')) : '')
      + group('sr-suggested', 'Suggested', pop.map((c) => searchRow(`#/course/${c.id}`, 'file-text', esc(c.title), 'Course')).join(''));
  }
  const { courses, pages } = searchOptions(t);
  if (!courses.length && !pages.length) {
    return `<div role="status" class="mx-auto max-w-article text-center py-section-sm px-inset-lg flex flex-col items-center gap-stack-md">${icon('search', 'size-icon-xl text-icon-default')}
      <h2 class="type-heading-4 text-default">No results for “${esc(t)}”</h2><p class="type-body text-subtle">Check the spelling, try fewer or different words, or browse the catalogue.</p>
      ${btnLink('#/catalogue', 'Browse the catalogue', { variant: 'secondary', attrs: 'data-sr-item' })}</div>`;
  }
  return (courses.length ? group('sr-courses', 'Courses', courses.slice(0, 5).map((c) => searchRow(`#/course/${c.id}`, 'file-text', esc(c.title), c.level)).join('')) : '')
    + (pages.length ? group('sr-pages', 'Guides and pages', pages.slice(0, 3).map(([s, p]) => searchRow(`#/page/${s}`, 'file-text', esc(p[0]), 'Page')).join('')) : '')
    + `<ul><li><button type="button" data-sr-item data-act="sr-all" data-q="${esc(t)}" class="flex w-full items-center gap-stack-md min-h-control-md px-inset-md rounded-control text-default text-start hover:bg-hover ${FOCUS_IN}">${icon('search', 'size-icon-md text-icon-default')}<span class="type-body">View all ${courses.length} ${courses.length === 1 ? 'result' : 'results'} for “${esc(t)}”</span></button></li></ul>`;
}
function openSearch() {
  if (document.getElementById('search-modal')) return;
  const d = document.createElement('dialog');
  d.id = 'search-modal';
  d.setAttribute('aria-label', 'Search');
  d.className = `${OVERLAY_BOX} sm:mt-[clamp(0.5rem,6dvh,4rem)] sm:max-w-[640px] sm:h-[36rem] sm:max-h-[calc(100dvh-clamp(0.5rem,6dvh,4rem)-0.5rem)] max-sm:h-dvh max-sm:max-h-none max-sm:rounded-none`;
  d.innerHTML = `<form role="search" id="search-form" class="flex items-center gap-stack-sm border-b border-subtle px-inset-md sm:px-inset-lg py-inset-md">
      <label class="flex flex-1 min-w-0 items-center gap-stack-sm min-h-control-md px-inset-md rounded-control bg-default border border-interactive focus-within:border-selected focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
        ${icon('search', 'size-icon-md text-icon-default')}<span class="sr-only">Search ${esc(PRODUCT)}</span>
        <input id="search-q" type="search" autocomplete="off" placeholder="Search courses and pages" aria-controls="search-results" class="flex-1 min-w-0 bg-transparent type-body text-default outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden">
        <button type="button" id="search-clear" data-act="sr-clear" hidden aria-label="Clear search" class="grid place-items-center size-control-sm shrink-0 rounded-control hover:bg-hover ${FOCUS}">${icon('x', 'size-icon-sm text-icon-default')}</button></label>
      ${btn('Close', { variant: 'tertiary', id: 'search-close', attrs: 'data-act="sr-close"' })}</form>
    <div id="search-results" aria-live="polite" class="flex-1 overflow-y-auto px-inset-sm py-inset-sm sm:px-inset-md flex flex-col gap-stack-md">${searchBody('')}</div>
    <p class="hidden sm:block [@media(max-height:560px)]:!hidden bg-subtle border-t border-subtle px-inset-lg py-inset-sm ${HINT}">Enter to open · Arrow keys to move · Esc to close</p>`;
  $('dialog-root').appendChild(d);
  d.addEventListener('close', () => { d.remove(); const b = $('search-btn'); if (b) b.focus(); });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.querySelector('#search-form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('search-q').value.trim(); if (q) searchAll(q); });
  d.querySelector('#search-q').addEventListener('input', (e) => {
    $('search-clear').hidden = !e.target.value;
    $('search-results').innerHTML = searchBody(e.target.value);
    const n = e.target.value.trim() ? searchOptions(e.target.value).courses.length : null;
    if (n !== null) announce(n ? `${n} ${n === 1 ? 'result' : 'results'}` : 'No results');
  });
  d.addEventListener('keydown', (e) => {
    const items = Array.from(d.querySelectorAll('[data-sr-item]')), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (items[i + 1] || items[0]) && (items[i + 1] || items[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (i <= 0) $('search-q').focus(); else items[i - 1].focus(); }
  });
  d.showModal();
  $('search-q').focus();
}
function searchAll(q) {
  state.recent = [q].concat((state.recent || []).filter((x) => x !== q)).slice(0, 5); save();
  cat = Object.assign({}, CAT_DEFAULT, { q, sort: cat.sort });
  const d = $('search-modal'); if (d) d.close();
  if (location.hash === '#/catalogue') renderView(true); else location.hash = '#/catalogue';
}
acts['search-open'] = () => openSearch();
acts['sr-close'] = () => { const d = $('search-modal'); if (d) d.close(); };
acts['sr-clear'] = () => { const q = $('search-q'); q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); q.focus(); };
acts['sr-recent'] = (el) => { const q = $('search-q'); q.value = el.dataset.q; q.dispatchEvent(new Event('input', { bubbles: true })); q.focus(); };
acts['sr-all'] = (el) => searchAll(el.dataset.q);
document.addEventListener('click', (e) => { if (e.target.closest('#search-results a')) { const q = ($('search-q') || {}).value; if (q && q.trim()) { state.recent = [q.trim()].concat((state.recent || []).filter((x) => x !== q.trim())).slice(0, 5); save(); } } }, true);
document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && state.onboarded) { e.preventDefault(); openSearch(); } });

// Resource preview in a Modal (LG) -----------------------------------------------
// The first-page image is drawn from system tokens: a stand-in for the image a real service would generate on the server.
const RESOURCES = (c) => [
  { id: 'handbook', name: `${c.title}: handbook`, kind: 'Document page', type: 'PDF', meta: '12 pages · 2.4 MB' },
  { id: 'slides', name: `${c.title}: workshop slides`, kind: 'Document page', type: 'Slides', meta: '18 slides · 6.1 MB' },
  { id: 'reading', name: 'Reading list and references', kind: 'Text excerpt', type: 'Guide', meta: 'Reading time 6 min' },
  { id: 'pack', name: 'Template pack', kind: 'No preview', type: 'ZIP', meta: '5 files · 1.2 MB' },
];
function pagePlaceholder(title) {
  const bar = (w, tone) => `<span class="block h-2 rounded-pill ${tone || 'bg-muted'} ${w}"></span>`;
  return `<div role="img" aria-label="First page of ${esc(title)}. A stand-in image in this prototype." class="flex flex-col gap-stack-sm w-53 h-75 p-inset-lg bg-default border border-subtle shadow-1">
    ${bar('w-3/4', 'bg-icon-default')}${bar('w-1/2')}<span class="block h-stack-sm"></span>${bar('w-full')}${bar('w-full')}${bar('w-5/6')}${bar('w-full')}${bar('w-2/3')}<span class="block h-stack-sm"></span>${bar('w-full')}${bar('w-11/12')}${bar('w-3/5')}</div>`;
}
function resourcePreview(c, r) {
  const surf = 'grid place-items-center rounded-surface border border-default bg-subtle p-inset-lg min-h-80';
  let inner;
  if (r.kind === 'Document page') inner = `<div class="${surf}">${pagePlaceholder(r.name)}</div>`;
  else if (r.kind === 'Text excerpt') inner = `<div class="${surf}"><div class="w-full max-h-75 overflow-hidden bg-default border border-subtle p-inset-lg flex flex-col gap-stack-sm"><h3 class="type-heading-5 text-default">${esc(r.name)}</h3><p class="type-body text-default">${esc(c.summary)} Read the whole response before you award any marks. Then return to each part of the answer and compare it with the indicative content. Award a mark only where the response shows the point clearly, and record the reason so a moderator can follow it.</p><p class="type-body text-subtle">…</p></div></div>`;
  else inner = `<div class="${surf}"><div role="status" class="flex flex-col items-center gap-stack-sm text-center max-w-measure-narrow">${icon('file-text', 'size-icon-xl text-icon-default')}<h3 class="type-heading-5 text-default">No preview available</h3><p class="type-body text-subtle">This kind of file cannot be previewed. Open the resource to use it.</p></div></div>`;
  const caption = r.kind === 'Document page' ? `Page 1 of ${r.meta.split(' ')[0]} · ${r.meta.split('· ')[1]}` : r.meta;
  return `<figure class="flex flex-col gap-stack-md">${inner}<figcaption class="flex items-center gap-stack-sm type-body-sm text-subtle">${badge(r.type)}<span>${esc(caption)}</span></figcaption></figure>`;
}
function openResourcePreview(courseId, resId, opener) {
  const c = getCourse(courseId), r = RESOURCES(c).find((x) => x.id === resId);
  if (!c || !r) return;
  const d = document.createElement('dialog');
  d.id = 'resource-modal';
  d.setAttribute('aria-labelledby', 'resource-title');
  d.className = `${OVERLAY_BOX} sm:max-w-[720px] max-h-[90dvh]`;
  d.innerHTML = `<div class="flex items-center justify-between gap-stack-md px-inset-lg py-inset-md"><h2 id="resource-title" class="type-heading-4 text-default break-words min-w-0">${esc(r.name)}</h2>
      <button type="button" data-act="rp-close" aria-label="Close" class="grid place-items-center size-control-md shrink-0 rounded-control hover:bg-hover ${FOCUS}">${icon('x', 'size-icon-md text-icon-default')}</button></div>
    <div class="flex-1 overflow-y-auto px-inset-lg py-inset-md">${resourcePreview(c, r)}</div>
    <div class="flex flex-wrap justify-end gap-stack-sm border-t border-subtle px-inset-lg py-inset-md">${btn('Download', { variant: 'secondary', icon: 'download', attrs: 'data-act="rp-download"' })}${btn('Open resource', { variant: 'primary', attrs: 'data-act="rp-open"' })}</div>`;
  $('dialog-root').appendChild(d);
  d.addEventListener('close', () => { d.remove(); if (opener && document.contains(opener)) opener.focus(); });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.showModal();
}
acts['rp-open-modal'] = (el) => openResourcePreview(el.dataset.course, el.dataset.res, el);
acts['rp-close'] = () => { const d = $('resource-modal'); if (d) d.close(); };
acts['rp-download'] = () => toast('No file to download', 'This prototype has no real files. A service would send the file here.', 'info');
acts['rp-open'] = () => { const d = $('resource-modal'); if (d) d.close(); toast('Resource opened', 'This prototype has no real files to open.', 'info'); };
// ---------------------------------------------------------------------------
// Welcome, Dashboard, Catalogue, Course detail, Lesson player.
// ---------------------------------------------------------------------------

// Welcome and onboarding ------------------------------------------------------
const STEP_NAMES = ['Your role', 'Your interests', 'Your preferences'];
route(/^\/welcome$/, () => {
  const w = ui.w || (ui.w = { role: state.role, name: state.onboarded ? state.name : '', interests: state.interests.slice(), theme: state.theme, reminders: state.prefs.sessionReminders });
  const step = ui.step || 1, err = ui.errors || {};
  const errs = Object.keys(err).map((k) => ({ target: k, msg: err[k] }));
  const values = [['book-open', 'Short, practical courses', 'Written with practising teachers, in lessons of ten minutes or less.'], ['clipboard-check', 'Check what you have learned', 'A five question assessment at the end of each course. The pass mark is 80%.'], ['award', 'Certificates you can keep', 'Print a certificate for every course you complete and track your record.']];
  let fields = '';
  if (step === 1) {
    fields = field({ id: 'w-name', label: 'Your name', hint: 'Shown on your certificates and community posts.', value: w.name, error: err['w-name'], attrs: 'autocomplete="name" data-input="w-name"' })
      + choiceGroup({ id: 'w-role', legend: 'How will you use the platform?', hint: 'You can switch at any time from the account menu.', value: w.role, attrs: 'data-change="w-role"', options: [['educator', 'Educator: find courses, learn and earn certificates'], ['lead', 'Course lead: create courses and follow a cohort']] });
  } else if (step === 2) {
    fields = choiceGroup({ id: 'w-interests', multiple: true, legend: 'Which subjects interest you?', hint: 'Select all that apply. We use this to order your catalogue.', value: w.interests, error: err['w-interests'], attrs: 'data-change="w-interests"', options: SUBJECTS.map((s) => [s, s]) });
  } else {
    fields = segmented({ id: 'w-theme', name: 'w-theme', legend: 'Theme', hint: 'System follows your device setting.', value: w.theme, attrs: 'data-change="w-theme"', options: [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']] })
      + `<label class="flex items-center gap-stack-md min-h-target-comfortable type-body text-default"><input type="checkbox" id="w-reminders" ${w.reminders ? 'checked' : ''} data-change="w-reminders" class="size-5 shrink-0 accent-action-primary ${FOCUS}"><span>Remind me about live sessions I register for</span></label>`;
  }
  const html = pageHeader({ eyebrow: ORG, title: `Welcome to ${PRODUCT}`, intro: 'Professional learning for educators who teach and assess our qualifications. Set up takes about a minute.' })
    + (step === 1 ? `<ul class="flex flex-col gap-stack-lg">${values.map(([ic, t, b]) => `<li class="flex gap-stack-md">${icon(ic, 'size-icon-lg text-icon-brand')}<div class="flex flex-col gap-stack-xs"><p class="type-body font-semibold text-default">${t}</p><p class="type-body-sm text-subtle">${b}</p></div></li>`).join('')}</ul>` : '')
    + errorSummary(errs)
    + `<form data-form="welcome" novalidate class="flex flex-col gap-stack-lg p-inset-md sm:p-inset-lg rounded-surface border border-default bg-default">
      ${stepIndicator(step, 3)}
      <h2 id="step-title" tabindex="-1" class="type-heading-3 text-default outline-none">${STEP_NAMES[step - 1]}</h2>
      ${fields}
      <div class="flex flex-col-reverse sm:flex-row gap-stack-md">${btn(step === 3 ? 'Go to my dashboard' : 'Continue', { type: 'submit', variant: 'primary', id: 'w-next', trailing: step === 3 ? '' : 'chevron-right' })}${step > 1 ? btn('Back', { variant: 'tertiary', id: 'w-back', attrs: 'data-act="w-back"' }) : ''}</div>
    </form>
    <p class="type-body-sm text-subtle">This is a prototype. There is no real sign-in and everything you enter stays in this browser. ${link('#/page/privacy', 'How your data is stored', { small: true })}.</p>`;
  return { title: 'Welcome', wide: false, section: '', html };
});
inputs['w-name'] = (el) => { ui.w.name = el.value; };
inputs['w-role'] = (el) => { ui.w.role = el.value; };
inputs['w-interests'] = (el) => { const s = new Set(ui.w.interests); if (el.checked) s.add(el.value); else s.delete(el.value); ui.w.interests = Array.from(s); };
inputs['w-theme'] = (el) => { ui.w.theme = el.value; state.theme = el.value; applyTheme(); save(); };
inputs['w-reminders'] = (el) => { ui.w.reminders = el.checked; };
const focusStep = () => { const t = $('error-summary') || $('step-title'); if (t) t.focus(); };
acts['w-back'] = () => { ui.step = (ui.step || 1) - 1; ui.errors = {}; rerender(); focusStep(); };
forms.welcome = () => {
  const w = ui.w, step = ui.step || 1, err = {};
  if (step === 1 && !w.name.trim()) err['w-name'] = 'Enter your name';
  if (step === 2 && !w.interests.length) err['w-interests'] = 'Select at least one subject';
  ui.errors = err;
  if (Object.keys(err).length) { rerender(); focusStep(); return; }
  if (step < 3) { ui.step = step + 1; rerender(); focusStep(); return; }
  Object.assign(state, { onboarded: true, role: w.role, name: w.name.trim(), interests: w.interests, theme: w.theme });
  state.prefs.sessionReminders = w.reminders;
  save();
  toast('You are all set', 'Your dashboard is ready. Change any of this in Settings.');
  location.hash = w.role === 'lead' ? '#/lead/courses' : '#/dashboard';
};

// Shared course pieces --------------------------------------------------------
const courseFacts = (c) => `${c.hours} hour${c.hours === 1 ? '' : 's'} · ${lessonsOf(c).length} lessons`;
function courseBadges(c) {
  return `<div class="flex flex-wrap gap-stack-sm">${badge(c.subject, 'info')}${badge(c.level)}${badge(c.format)}${c.free ? badge('Free', 'success') : ''}</div>`;
}
function bookmarkBtn(c, size) {
  const on = state.bookmarks.includes(c.id);
  return `<button type="button" id="bm-${c.id}" data-act="bookmark" data-id="${c.id}" aria-pressed="${on}" aria-label="${on ? 'Saved' : 'Save'}: ${esc(c.title)}" class="${btnClass('secondary', size || 'md', 'shrink-0')}">${icon('bookmark', 'size-icon-sm ' + (on ? 'fill-current' : ''))}<span>${on ? 'Saved' : 'Save'}</span></button>`;
}
acts.bookmark = (el) => {
  const id = el.dataset.id, i = state.bookmarks.indexOf(id), c = getCourse(id);
  if (i >= 0) state.bookmarks.splice(i, 1); else state.bookmarks.push(id);
  save(); rerender(`bm-${id}`);
  announce(i >= 0 ? `Removed ${c.title} from saved courses` : `Saved ${c.title}`);
};
function myCourseCard(c) {
  const p = courseProgress(c.id);
  return `<li class="flex flex-col gap-stack-md p-inset-md rounded-surface border border-soft bg-default">
    <div class="flex items-start justify-between gap-stack-md"><h3 class="type-heading-5 text-default"><a href="#/course/${c.id}" class="${LINK}">${esc(c.title)}</a></h3>${badge(p.status, p.tone)}</div>
    <p class="type-caption text-subtle">${esc(c.subject)} · ${courseFacts(c)}</p>
    ${progress(p.pct, `${p.done} of ${p.total} lessons`, { aria: `Progress in ${c.title}` })}</li>`;
}

// Dashboard -------------------------------------------------------------------
route(/^\/dashboard$/, () => {
  const ids = Object.keys(state.enrol).filter(getCourse);
  const inProgress = ids.filter((id) => !state.enrol[id].completedAt);
  const lastId = state.enrol[state.lastCourse] && !state.enrol[state.lastCourse].completedAt ? state.lastCourse : inProgress[0];
  const certs = certificates();
  let cont = '';
  if (lastId) {
    const c = getCourse(lastId), p = courseProgress(lastId), nx = nextLesson(lastId);
    const target = p.lessonsDone ? `#/course/${c.id}/quiz` : `#/course/${c.id}/lesson/${nx.id}`;
    cont = `<section aria-labelledby="continue-h" class="flex flex-col gap-stack-lg">${sectionHeading('Continue learning', { id: 'continue-h' })}
      <div class="flex flex-col md:flex-row md:items-center gap-stack-lg rounded-surface border border-selected bg-selected p-inset-md md:p-inset-lg">
        <div class="flex flex-col gap-stack-sm flex-1 min-w-0"><p class="type-overline text-subtle">${esc(c.subject)}</p><h3 class="type-heading-4 text-default"><a href="#/course/${c.id}" class="${LINK}">${esc(c.title)}</a></h3>
          <p class="type-body-sm text-default">${p.lessonsDone ? 'All lessons complete. Next: the assessment.' : `Next lesson: ${esc(nx.title)} (${nx.minutes} min)`}</p>
          ${progress(p.pct, `${p.done} of ${p.total} lessons complete`, { aria: `Progress in ${c.title}` })}</div>
        ${btnLink(target, p.lessonsDone ? 'Take the assessment' : 'Continue', { variant: 'primary', id: 'continue-btn', trailing: 'chevron-right', attrs: `aria-label="${p.lessonsDone ? 'Take the assessment for' : 'Continue'} ${esc(c.title)}"` })}
      </div></section>`;
  }
  const sessions = SEED_SESSIONS.map((s) => {
    const c = getCourse(s.course), on = state.registered.includes(s.id);
    return `<li class="flex flex-col gap-stack-sm p-inset-md rounded-surface border border-soft bg-default">
      <p class="inline-flex items-center gap-stack-sm type-label text-default">${icon('calendar', 'size-icon-sm text-icon-default')}<time datetime="${s.when}">${fmtDateTime(s.when)}</time></p>
      <h3 class="type-heading-5 text-default">${esc(s.title)}</h3>
      <p class="type-body-sm text-subtle">${s.minutes} minutes · Hosted by ${esc(s.host)} · ${c ? link('#/course/' + c.id, esc(c.title), { small: true }) : ''}</p>
      <div class="flex flex-wrap items-center gap-stack-md">${btn(on ? 'Cancel my place' : 'Register', { id: `reg-${s.id}`, size: 'md', variant: 'secondary', attrs: `data-act="register" data-id="${s.id}" aria-label="${on ? 'Cancel my place at' : 'Register for'} ${esc(s.title)}"` })}${on ? status('You are registered', 'success') : ''}</div></li>`;
  }).join('');
  const notices = SEED_ANNOUNCEMENTS.filter((a) => a.notice).map((a) => alertBox('info', a.title, `${esc(a.body)} <span class="text-subtle">Posted <time datetime="${a.date}">${fmtDate(a.date)}</time>.</span>`)).join('');
  const news = SEED_ANNOUNCEMENTS.filter((a) => !a.notice).map((a) => `<li class="flex flex-col gap-stack-xs py-inset-md border-b border-soft last:border-b-0">
    <p class="type-caption text-subtle"><time datetime="${a.date}">${fmtDate(a.date)}</time></p>
    <h3 class="type-body font-semibold text-default">${a.link ? `<a href="${a.link}" class="${LINK}">${esc(a.title)}</a>` : esc(a.title)}</h3>
    <p class="type-body-sm text-default">${esc(a.body)}</p></li>`).join('');
  const html = pageHeader({ wide: true, title: `Welcome back, ${state.name.split(' ')[0]}`, intro: 'Pick up where you left off, see what is coming up and check your record.' })
    + (state.role === 'lead' ? alertBox('info', 'You are signed in as a Course lead', `Manage courses and follow your cohort in the ${link('#/lead/courses', 'Course lead area', { small: true })}.`) : '')
    + (cont || emptyState({ icon: 'book-open', title: 'You have no courses in progress', body: 'Browse the catalogue to find a course and enrol.', action: btnLink('#/catalogue', 'Browse the catalogue', { variant: 'primary' }) }))
    + `<section aria-label="Your record" class="grid grid-cols-1 sm:grid-cols-3 gap-stack-lg">
        ${stat('Certificates earned', String(certs.length), certs.length ? 'View them in My progress' : 'Complete a course to earn one')}
        ${stat('Courses in progress', String(inProgress.length))}
        ${stat('Saved courses', String(state.bookmarks.filter(getCourse).length))}</section>`
    + (ids.length ? `<section aria-labelledby="mine-h" class="flex flex-col gap-stack-lg">${sectionHeading('My courses', { id: 'mine-h', link: link('#/progress', 'View all progress<span class="sr-only"> and certificates</span>', { block: true }) })}
        <ul class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-stack-lg">${ids.map((id) => myCourseCard(getCourse(id))).join('')}</ul></section>` : '')
    + `<div class="grid grid-cols-1 lg:grid-cols-2 gap-stack-xl">
        <section aria-labelledby="live-h" class="flex flex-col gap-stack-lg">${sectionHeading('Upcoming live sessions', { id: 'live-h' })}<ul class="flex flex-col gap-stack-lg">${sessions}</ul></section>
        <section aria-labelledby="news-h" class="flex flex-col gap-stack-sm">${sectionHeading('Recent announcements', { id: 'news-h' })}${notices}<ul class="flex flex-col">${news}</ul></section></div>`;
  return { title: 'Dashboard', section: 'dashboard', html };
});
acts.register = (el) => {
  const id = el.dataset.id, i = state.registered.indexOf(id), s = SEED_SESSIONS.find((x) => x.id === id);
  if (i >= 0) state.registered.splice(i, 1); else state.registered.push(id);
  save(); rerender(`reg-${id}`);
  toast(i >= 0 ? 'Place cancelled' : 'You are registered', i >= 0 ? `You are no longer registered for ${s.title}.` : `${s.title}, ${fmtDateTime(s.when)}.`, i >= 0 ? 'info' : 'success');
};

// Catalogue -------------------------------------------------------------------
const CAT_DEFAULT = { q: '', subject: '', level: '', formats: [], free: false, sort: 'popular', page: 1 };
let cat = Object.assign({}, CAT_DEFAULT);
const PAGE_SIZE = 5;
function catResults() {
  const q = cat.q.trim().toLowerCase();
  const r = publishedCourses().filter((c) => (!q || (c.title + ' ' + c.summary + ' ' + c.subject).toLowerCase().includes(q)) && (!cat.subject || c.subject === cat.subject) && (!cat.level || c.level === cat.level) && (!cat.formats.length || cat.formats.includes(c.format)) && (!cat.free || c.free));
  const s = { popular: (a, b) => b.popularity - a.popularity, updated: (a, b) => new Date(b.updated) - new Date(a.updated), title: (a, b) => a.title.localeCompare(b.title), short: (a, b) => a.hours - b.hours }[cat.sort];
  return r.sort(s);
}
const catActive = () => (cat.subject ? 1 : 0) + (cat.level ? 1 : 0) + cat.formats.length + (cat.free ? 1 : 0);
route(/^\/catalogue$/, () => {
  const all = catResults(), pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  cat.page = Math.min(cat.page, pages);
  const start = (cat.page - 1) * PAGE_SIZE, list = all.slice(start, start + PAGE_SIZE);
  const active = catActive();
  const filters = `<div id="cat-filters" class="${ui.filtersOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-stack-xl p-inset-md lg:p-0 rounded-surface border border-soft lg:border-0 bg-subtle lg:bg-transparent">
      <h2 class="type-heading-5 text-default">Filters</h2>
      ${selectField({ id: 'cat-subject', label: 'Subject', value: cat.subject, attrs: 'data-change="cat-subject"', options: [['', 'All subjects']].concat(SUBJECTS.map((s) => [s, s])) })}
      ${choiceGroup({ id: 'cat-level', legend: 'Level', value: cat.level, attrs: 'data-change="cat-level"', options: [['', 'Any level']].concat(LEVELS.map((s) => [s, s])) })}
      ${choiceGroup({ id: 'cat-format', multiple: true, legend: 'Format', value: cat.formats, attrs: 'data-change="cat-format"', options: FORMATS.map((s) => [s, s]) })}
      ${switchField({ id: 'cat-free', label: 'Free courses only', on: cat.free, attrs: 'data-act="cat-free"' })}
      ${btn('Clear filters', { id: 'cat-clear', variant: 'secondary', attrs: `data-act="cat-clear" ${active || cat.q ? '' : 'disabled'}` })}</div>`;
  const results = list.length ? `<ul class="flex flex-col gap-stack-lg">${list.map((c) => {
    const p = courseProgress(c.id);
    return `<li class="flex flex-col gap-stack-sm p-inset-md rounded-surface border border-soft bg-default">
      <div class="flex items-start justify-between gap-stack-md"><h3 class="type-heading-4 text-default"><a href="#/course/${c.id}" class="${LINK}">${esc(c.title)}</a></h3>${bookmarkBtn(c, 'md')}</div>
      <p class="type-body-sm text-default">${esc(c.summary)}</p>${courseBadges(c)}
      <p class="type-caption text-subtle">${courseFacts(c)} · Updated ${fmtShort(c.updated)}${p.enrolled ? ` · <span class="font-semibold text-default">${p.status === 'Completed' ? 'Completed' : 'Enrolled'}</span>` : ''}</p></li>`;
  }).join('')}</ul>${pagination(cat.page, pages, `Showing ${start + 1} to ${start + list.length} of ${all.length} courses`, 'cat-page')}`
    : emptyState({ title: cat.q ? `No courses match “${cat.q}”` : 'No courses match these filters', body: 'Check the spelling, try fewer or different words, or remove some filters.', action: btn('Clear search and filters', { variant: 'secondary', attrs: 'data-act="cat-clear"', id: 'cat-clear-empty' }) });
  const html = pageHeader({ wide: true, title: 'Course catalogue', intro: 'Find professional learning by subject, level and format.' })
    + `<form role="search" data-form="cat-search" class="flex flex-col sm:flex-row gap-stack-md max-w-article">${searchField({ id: 'cat-q', label: 'Search courses', value: cat.q, input: 'cat-q', cls: 'flex-1' })}
        ${btn(`Filters${active ? ` (${active})` : ''}`, { id: 'cat-toggle', variant: 'secondary', icon: 'funnel', cls: 'lg:hidden', attrs: `data-act="cat-toggle" aria-expanded="${ui.filtersOpen ? 'true' : 'false'}" aria-controls="cat-filters"` })}</form>
      <div class="flex flex-col lg:flex-row gap-stack-xl lg:gap-section-md">
        <div class="lg:w-(--layout-related-width) shrink-0">${filters}</div>
        <section aria-labelledby="results-h" class="flex flex-col gap-stack-lg flex-1 min-w-0 max-w-article">
          <div class="flex flex-wrap items-end justify-between gap-stack-md"><h2 id="results-h" class="type-heading-4 text-default">${all.length} ${all.length === 1 ? 'course' : 'courses'}</h2>
            ${selectField({ id: 'cat-sort', label: 'Sort by', value: cat.sort, attrs: 'data-change="cat-sort"', cls: 'w-full sm:w-60', options: [['popular', 'Most popular'], ['updated', 'Recently updated'], ['title', 'Title A to Z'], ['short', 'Shortest first']] })}</div>
          ${results}</section></div>`;
  return { title: 'Course catalogue', section: 'catalogue', html };
});
function catRefresh(focusId) {
  rerender(focusId);
  const n = catResults().length;
  announce(n ? `${n} ${n === 1 ? 'course' : 'courses'} found` : 'No courses found');
}
forms['cat-search'] = () => catRefresh();
inputs['cat-q'] = (el) => { cat.q = el.value; cat.page = 1; catRefresh(); };
inputs['cat-subject'] = (el) => { cat.subject = el.value; cat.page = 1; catRefresh(); };
inputs['cat-level'] = (el) => { cat.level = el.value; cat.page = 1; catRefresh(); };
inputs['cat-format'] = (el) => { const s = new Set(cat.formats); if (el.checked) s.add(el.value); else s.delete(el.value); cat.formats = Array.from(s); cat.page = 1; catRefresh(); };
inputs['cat-sort'] = (el) => { cat.sort = el.value; cat.page = 1; catRefresh(); };
acts['cat-free'] = () => { cat.free = !cat.free; cat.page = 1; catRefresh('cat-free'); };
acts['cat-clear'] = () => { cat = Object.assign({}, CAT_DEFAULT, { sort: cat.sort }); catRefresh('cat-q'); };
acts['cat-toggle'] = () => { ui.filtersOpen = !ui.filtersOpen; rerender('cat-toggle'); };
acts['cat-page'] = (el) => { cat.page = Number(el.dataset.page); rerender(); const h = $('results-h'); h.setAttribute('tabindex', '-1'); h.focus(); announce(`Page ${cat.page}`); };

// Course detail ---------------------------------------------------------------
function viewCourseMissing() {
  return { title: 'Course not found', section: 'catalogue', wide: false, crumbs: [['Home', '#/dashboard'], ['Catalogue', '#/catalogue'], ['Course not found']],
    html: pageHeader({ title: 'Course not found' }) + alertBox('error', 'We could not find that course', 'It may have been unpublished or the address may be wrong. Your progress in other courses is not affected.') + `<div class="flex flex-wrap gap-stack-md">${btnLink('#/catalogue', 'Browse the catalogue', { variant: 'primary' })}${btnLink('#/dashboard', 'Go to dashboard', { variant: 'secondary' })}</div>` };
}
const visibleCourse = (id) => { const c = getCourse(id); return c && (c.status === 'published' || state.enrol[id] || state.role === 'lead') ? c : null; };
route(/^\/course\/([\w-]+)$/, (id) => {
  const c = visibleCourse(id);
  if (!c) return viewCourseMissing();
  const p = courseProgress(id), e = state.enrol[id];
  let n = 0;
  const syllabus = accordion(c.modules.map((m, mi) => ({ title: `Module ${mi + 1}: ${m.title}`, subtitle: `${m.lessons.length} lessons · ${m.lessons.reduce((a, x) => a + x.minutes, 0)} minutes`, open: mi === 0,
    body: `<ol class="flex flex-col divide-y divide-soft">${m.lessons.map((x) => { n += 1; const done = e && e.done.includes(x.id);
      return `<li class="flex items-center justify-between gap-stack-md py-inset-sm min-h-target-comfortable"><span class="type-body text-default">${n}. ${p.enrolled ? `<a href="#/course/${c.id}/lesson/${x.id}" class="${LINK}">${esc(x.title)}</a>` : esc(x.title)}</span><span class="inline-flex items-center gap-stack-sm type-caption text-subtle whitespace-nowrap">${done ? `${icon('circle-check', 'size-icon-sm text-icon-success')}Complete · ` : ''}${x.minutes} min</span></li>`; }).join('')}</ol>` }))
    .concat([{ title: 'Assessment', subtitle: `5 questions · Pass mark ${PASS_MARK}%`, body: `<p class="type-body text-default">${p.enrolled ? `A short assessment on the whole course. ${link(`#/course/${c.id}/quiz`, p.passed ? 'Review or retake the assessment' : 'Go to the assessment')}.` : 'Enrol to take the assessment and earn a certificate.'}</p>` }]));
  const nx = p.enrolled ? nextLesson(id) : null;
  const cta = !p.enrolled ? btn(c.free ? 'Enrol for free' : 'Enrol', { variant: 'primary', id: 'enrol-btn', cls: 'w-full', attrs: `data-act="enrol" data-id="${c.id}"` })
    : p.status === 'Completed' ? btnLink(`#/certificate/${c.id}`, 'View certificate', { variant: 'primary', id: 'enrol-btn', cls: 'w-full', icon: 'award' })
    : p.lessonsDone ? btnLink(`#/course/${c.id}/quiz`, 'Take the assessment', { variant: 'primary', id: 'enrol-btn', cls: 'w-full' })
    : btnLink(`#/course/${c.id}/lesson/${nx.id}`, p.done ? 'Continue course' : 'Start course', { variant: 'primary', id: 'enrol-btn', cls: 'w-full', trailing: 'chevron-right' });
  const related = publishedCourses().filter((x) => x.subject === c.subject && x.id !== c.id).slice(0, 3);
  const html = `<div class="grid grid-cols-1 lg:grid-cols-[minmax(0,var(--layout-article-width))_minmax(0,1fr)] gap-stack-xl lg:gap-section-md items-start">
      <div class="flex flex-col gap-stack-xl min-w-0">
        ${pageHeader({ eyebrow: c.subject, title: c.title, intro: esc(c.summary), meta: `${badge(c.level)}${badge(c.format)}${c.free ? badge('Free', 'success') : ''}${c.status !== 'published' ? badge(c.status === 'draft' ? 'Draft' : 'Unpublished', 'warning') : ''}` })}
        <section class="flex flex-col gap-stack-md"><h2 class="type-heading-3 text-default">Who it is for</h2><p class="type-body text-default">${esc(c.audience)}</p></section>
        <section class="flex flex-col gap-stack-md"><h2 class="type-heading-3 text-default">What you will learn</h2>
          <ol class="type-list-numbered text-default list-decimal list-inside marker:text-default [&>li+li]:mt-stack-sm">${c.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ol></section>
        <section class="flex flex-col gap-stack-md"><h2 class="type-heading-3 text-default">Syllabus</h2>${syllabus}</section>
        <section aria-labelledby="res-h" class="flex flex-col gap-stack-md"><h2 id="res-h" class="type-heading-3 text-default">Course resources</h2>
          <ul class="flex flex-col gap-stack-sm">${RESOURCES(c).map((r, ri) => `<li class="flex items-center gap-stack-md bg-default border border-default rounded-surface p-inset-md">${icon('file-text', 'size-icon-lg text-icon-default')}
            <div class="flex-1 min-w-0"><p class="type-label text-default break-words">${esc(r.name)}</p><p class="type-caption text-subtle">${esc(r.type)}, ${esc(r.meta)}</p></div>
            ${btn('Preview', { variant: 'secondary', size: 'sm', id: `res-preview-${ri}`, attrs: `data-act="rp-open-modal" data-course="${c.id}" data-res="${r.id}" aria-label="Preview ${esc(r.name)}"` })}</li>`).join('')}</ul></section>
      </div>
      <aside aria-label="Course summary" class="lg:justify-self-end w-full lg:max-w-measure-narrow row-start-2 lg:row-start-1 lg:col-start-2">${card(`
        <h2 class="type-heading-4 text-default">${p.enrolled ? 'Your progress' : 'About this course'}</h2>
        ${p.enrolled ? progress(p.pct, `${p.done} of ${p.total} lessons`, { aria: `Progress in ${c.title}` }) + `<p class="flex items-center gap-stack-sm type-body-sm text-default">Status: ${badge(p.status, p.tone)}</p>` : ''}
        <dl class="flex flex-col divide-y divide-soft">${[['Duration', `${c.hours} hour${c.hours === 1 ? '' : 's'}`], ['Lessons', String(lessonsOf(c).length)], ['Level', c.level], ['Format', c.format], ['Cost', c.free ? 'Free' : 'Included in your centre’s licence'], ['Assessment', `5 questions, pass mark ${PASS_MARK}%`]].map(([k, v]) => `<div class="flex justify-between gap-stack-md py-inset-sm"><dt class="type-body-sm text-subtle">${k}</dt><dd class="type-body-sm text-default text-end">${esc(v)}</dd></div>`).join('')}</dl>
        ${cta}${bookmarkBtn(c)}
        ${p.enrolled ? `<p class="type-body-sm text-default">${link(`#/community/${c.id}`, 'Course discussions', { small: true })}</p>` : ''}`)}</aside>
    </div>`
    + (related.length ? `<section aria-labelledby="related-h" class="flex flex-col gap-stack-lg">${sectionHeading('Related courses', { id: 'related-h' })}
      <ul class="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">${related.map((r) => `<li class="flex"><a href="#/course/${r.id}" class="flex flex-col gap-stack-sm w-full p-inset-md rounded-surface border border-soft bg-default hover:bg-action-faint hover:border-action-soft hover:shadow-1 ${FOCUS}">
        <h3 class="type-heading-5 text-default">${esc(r.title)}</h3><p class="type-body-sm text-default">${esc(r.summary)}</p><p class="type-caption text-subtle">${esc(r.level)} · ${esc(r.format)} · ${courseFacts(r)}</p></a></li>`).join('')}</ul></section>` : '');
  return { title: c.title, section: 'catalogue', crumbs: [['Home', '#/dashboard'], ['Catalogue', '#/catalogue'], [c.title]], html };
});
acts.enrol = (el) => {
  const id = el.dataset.id, c = getCourse(id);
  if (!state.enrol[id]) state.enrol[id] = { at: new Date().toISOString(), done: [], last: lessonsOf(c)[0].id, attempts: [], passedAt: null, completedAt: null };
  state.lastCourse = id; save(); rerender('enrol-btn');
  toast('You are enrolled', `${c.title} is now in My courses.`);
};

// Lesson player ---------------------------------------------------------------
route(/^\/course\/([\w-]+)\/lesson\/([\w-]+)$/, (id, lid) => {
  const c = visibleCourse(id);
  if (!c) return viewCourseMissing();
  const ls = lessonsOf(c), i = ls.findIndex((x) => x.id === lid), x = ls[i];
  const crumbs = [['Home', '#/dashboard'], ['Catalogue', '#/catalogue'], [c.title, `#/course/${c.id}`]];
  if (!x) return { title: 'Lesson not found', section: 'catalogue', wide: false, crumbs: crumbs.concat([['Lesson not found']]), html: pageHeader({ title: 'Lesson not found' }) + alertBox('error', 'We could not find that lesson', `It may have been removed from the course. ${link(`#/course/${c.id}`, 'Go to the course page', { small: true })}.`) };
  const e = state.enrol[id];
  if (!e) return { title: x.title, section: 'catalogue', wide: false, crumbs: crumbs.concat([[x.title]]), html: pageHeader({ title: x.title, intro: `Lesson ${i + 1} of ${ls.length} in ${esc(c.title)}.` }) + alertBox('info', 'Enrol to open this lesson', 'Lessons, notes and the assessment are available once you have enrolled.') + `<div>${btnLink(`#/course/${c.id}`, 'Go to the course page', { variant: 'primary' })}</div>` };
  if (e.last !== lid || state.lastCourse !== id) { e.last = lid; state.lastCourse = id; save(); }
  const p = courseProgress(id), done = e.done.includes(lid);
  const tocList = `<ul class="flex flex-col gap-stack-xs">${c.modules.map((m) => `<li><p class="px-inset-sm py-inset-sm type-label text-default">${esc(m.title)}</p>
      <ul class="ms-inset-sm border-s border-soft flex flex-col">${m.lessons.map((l) => { const cur = l.id === lid, d = e.done.includes(l.id);
        return `<li><a href="#/course/${c.id}/lesson/${l.id}" ${cur ? 'aria-current="page"' : ''} class="flex items-start justify-between gap-stack-sm ps-inset-md pe-inset-sm py-inset-sm min-h-control-md type-body-sm ${cur ? 'font-semibold text-default bg-selected border-s-2 border-selected' : 'text-default hover:bg-action-faint hover:text-link'} ${FOCUS_IN}"><span>${esc(l.title)}</span>${d ? `<span class="flex items-center h-5">${icon('check', 'size-icon-sm text-icon-success')}<span class="sr-only">Complete</span></span>` : ''}</a></li>`; }).join('')}</ul></li>`).join('')}</ul>`;
  const paras = [`In this lesson we look at ${x.title.toLowerCase()} and why it matters for ${c.title.toLowerCase()}. The examples are generic so that you can apply them in any subject.`,
    'Start with one piece of work or one plan you already have. Compare it with the checklist in the lesson, note one thing you would keep and one thing you would change, and bring both to the discussion.',
    'To finish, write a sentence in your notes that begins “Next time I will…”. Colleagues who do this are more likely to change what they do the following week.'];
  const html = `<div class="grid grid-cols-1 lg:grid-cols-[var(--layout-toc-width)_minmax(0,var(--layout-article-width))_minmax(0,var(--layout-related-width))] gap-stack-xl lg:justify-between items-start">
    <div class="lg:col-start-2 lg:row-start-1">${pageHeader({ eyebrow: `Lesson ${i + 1} of ${ls.length}`, title: x.title, meta: `<span class="type-caption text-subtle">${x.minutes} minutes · ${esc(c.title)}</span>${done ? badge('Complete', 'success', 'check') : ''}` })}</div>
    <div class="lg:col-start-1 lg:row-start-1 lg:row-span-2">
      <nav aria-labelledby="toc-h" class="hidden lg:block"><h2 id="toc-h" class="type-overline text-subtle px-inset-sm pb-inset-sm">Lessons in this course</h2>${tocList}</nav>
      <details class="group lg:hidden rounded-surface border border-soft bg-subtle"><summary class="flex items-center justify-between min-h-target-comfortable px-inset-md py-inset-sm cursor-pointer list-none type-overline text-subtle rounded-surface ${FOCUS}">Lessons in this course${icon('chevron-down', 'size-icon-md text-icon-default transition-transform duration-(--duration-base) group-open:rotate-180')}</summary><nav aria-label="Lessons in this course" class="px-inset-sm pb-inset-sm">${tocList}</nav></details>
    </div>
    <article class="flex flex-col gap-stack-xl min-w-0 lg:col-start-2 lg:row-start-2">
      <figure class="flex flex-col gap-stack-sm"><div role="img" aria-label="Video for ${esc(x.title)}, ${x.minutes} minutes, with captions. A stand-in image: no video plays in this prototype." class="aspect-video w-full grid place-items-center rounded-surface border border-default bg-muted"><span class="grid place-items-center size-icon-xl rounded-pill bg-default border border-interactive">${icon('play', 'size-icon-md text-icon-default')}</span></div>
        <figcaption class="flex items-start gap-stack-sm type-caption text-subtle">${icon('captions', 'size-icon-sm text-icon-default')}<span>Video · ${x.minutes} minutes · Captions available. No video plays in this prototype, so the transcript below has the full lesson.</span></figcaption></figure>
      <div class="flex flex-wrap items-center gap-stack-md">${done ? btn('Mark as not complete', { id: 'complete-btn', variant: 'secondary', attrs: `data-act="lesson-toggle" data-id="${c.id}" data-lid="${lid}"` }) + status('You completed this lesson', 'success') : btn('Mark as complete', { id: 'complete-btn', variant: 'primary', icon: 'check', attrs: `data-act="lesson-toggle" data-id="${c.id}" data-lid="${lid}"` })}</div>
      ${(() => { const m = c.modules.find((mm) => mm.lessons[mm.lessons.length - 1].id === lid); return m ? `<section aria-labelledby="ext-h" class="flex flex-col gap-stack-sm rounded-surface border border-default bg-subtle p-inset-lg"><h2 id="ext-h" class="type-heading-5 text-default">Practice activity: ${esc(m.title)}</h2>
        <p class="type-body text-default">This activity opens on Moodle, a different site, in a new tab. You leave ${esc(PRODUCT)}; come back here to mark the lesson complete.</p>
        <div><a href="https://moodle.example.org/activity/${esc(c.id)}-${esc(lid)}" target="_blank" rel="noopener" class="${btnClass('secondary', 'md')}"><span>Open the activity on Moodle<span class="sr-only"> (opens in a new tab)</span></span>${icon('external-link', 'size-icon-sm')}</a></div></section>` : ''; })()}
      ${accordion([{ id: 'transcript', title: 'Transcript', subtitle: 'Read the lesson instead of watching', body: `<div class="flex flex-col gap-stack-md">${paras.map((t) => `<p class="type-body text-body">${esc(t)}</p>`).join('')}</div>` }])}
      <div class="flex flex-col gap-stack-sm">${field({ id: 'notes', label: 'My notes for this lesson', hint: 'Only you can see these. They save as you type.', rows: 5, value: state.notes[lid] || '', attrs: `data-input="lesson-notes" data-lid="${lid}"` })}<p id="notes-status" role="status" class="type-caption text-subtle min-h-5">${state.notes[lid] ? 'Notes saved in this browser.' : ''}</p></div>
      <nav aria-label="Previous and next lesson" class="flex flex-col sm:flex-row gap-stack-md">${i > 0 ? pageLink('Previous', `#/course/${c.id}/lesson/${ls[i - 1].id}`, ls[i - 1].title) : '<span class="hidden sm:block flex-1"></span>'}${i < ls.length - 1 ? pageLink('Next', `#/course/${c.id}/lesson/${ls[i + 1].id}`, ls[i + 1].title) : pageLink('Next', `#/course/${c.id}/quiz`, 'Assessment')}</nav>
    </article>
    <aside aria-label="Course progress" class="lg:col-start-3 lg:row-start-1 lg:row-span-2">${card(`<h2 class="type-heading-5 text-default">Course progress</h2>${progress(p.pct, `${p.done} of ${p.total} lessons`, { aria: `Progress in ${c.title}` })}
      <p class="type-body-sm text-default">${p.lessonsDone ? (p.passed ? 'You have completed this course.' : 'All lessons complete. Take the assessment to finish.') : 'Complete every lesson, then pass the assessment to earn your certificate.'}</p>
      ${p.passed && p.lessonsDone ? link(`#/certificate/${c.id}`, 'View certificate', { small: true, block: true, cls: 'self-start' }) : link(`#/course/${c.id}/quiz`, 'Go to the assessment', { small: true, block: true, cls: 'self-start' })}${link(`#/community/${c.id}`, 'Course discussions', { small: true, block: true, cls: 'self-start' })}`, 'p-inset-md')}</aside>
  </div>`;
  return { title: `${x.title} · ${c.title}`, section: 'catalogue', crumbs: crumbs.concat([[x.title]]), html };
});
acts['lesson-toggle'] = (el) => {
  const { id, lid } = el.dataset, e = state.enrol[id], c = getCourse(id), i = e.done.indexOf(lid);
  if (i >= 0) e.done.splice(i, 1); else e.done.push(lid);
  if (i >= 0 && e.completedAt) e.completedAt = null;
  const earned = checkCompletion(id);
  save(); rerender('complete-btn');
  const p = courseProgress(id);
  if (earned) toast('Certificate earned', `You have completed ${c.title}.`);
  else toast(i >= 0 ? 'Lesson marked as not complete' : 'Lesson complete', `${p.done} of ${p.total} lessons complete in ${c.title}.`, i >= 0 ? 'info' : 'success');
};
let notesTimer = null;
inputs['lesson-notes'] = (el) => {
  state.notes[el.dataset.lid] = el.value;
  clearTimeout(notesTimer);
  notesTimer = setTimeout(() => { save(); const s = $('notes-status'); if (s) s.textContent = `Notes saved at ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}.`; }, 400);
};
// ---------------------------------------------------------------------------
// Assessment (quiz and results), My progress, Certificate.
// ---------------------------------------------------------------------------
function quizGuard(id) {
  const c = visibleCourse(id);
  if (!c) return { view: viewCourseMissing() };
  const crumbs = [['Home', '#/dashboard'], ['Catalogue', '#/catalogue'], [c.title, `#/course/${c.id}`]];
  if (!state.enrol[id]) return { view: { title: 'Assessment', section: 'catalogue', wide: false, crumbs: crumbs.concat([['Assessment']]), html: pageHeader({ title: `Assessment: ${c.title}` }) + alertBox('info', 'Enrol to take this assessment', 'The assessment is available once you have enrolled on the course.') + `<div>${btnLink(`#/course/${c.id}`, 'Go to the course page', { variant: 'primary' })}</div>` } };
  return { c, crumbs, e: state.enrol[id], quiz: getQuiz(c) };
}
function answered(q, a) {
  if (q.type === 'checkbox') return !!(a && a.length);
  if (q.type === 'date') return !!(a && (a.day || a.month || a.year));
  return a != null && String(a).trim() !== '';
}
function quizProgressHTML(quiz) {
  const n = quiz.questions.filter((q) => answered(q, (ui.answers || {})[q.id])).length;
  return progress((n / quiz.questions.length) * 100, 'Questions answered', { valueText: `${n} of ${quiz.questions.length}`, aria: 'Questions answered' });
}
route(/^\/course\/([\w-]+)\/quiz$/, (id) => {
  const g = quizGuard(id);
  if (g.view) return g.view;
  const { c, quiz, e } = g, ans = ui.answers || (ui.answers = {}), err = ui.errors || {};
  const errs = quiz.questions.filter((q) => err[q.id]).map((q) => ({ target: err[q.id].target, msg: err[q.id].msg }));
  const qs = quiz.questions.map((q, i) => {
    const fid = `quiz-${q.id}`, er = err[q.id] && err[q.id].msg, legendCls = 'type-body-lg font-semibold';
    let control;
    if (q.type === 'radio') control = choiceGroup({ id: fid, legend: q.text, legendCls, hint: 'Select one answer.', value: ans[q.id], error: er, attrs: `data-change="quiz-answer" data-q="${q.id}"`, options: q.options.map((o, oi) => [oi, o]) });
    else if (q.type === 'checkbox') control = choiceGroup({ id: fid, multiple: true, legend: q.text, legendCls, hint: q.hint, value: ans[q.id] || [], error: er, attrs: `data-change="quiz-answer" data-q="${q.id}"`, options: q.options.map((o, oi) => [oi, o]) });
    else if (q.type === 'date') control = dateField({ id: fid, legend: q.text, legendCls, hint: q.hint, value: ans[q.id], error: er, errorParts: err[q.id] && err[q.id].parts, attrs: `data-input="quiz-answer" data-q="${q.id}"` });
    else control = `<div class="flex flex-col gap-stack-sm"><label for="${fid}" class="${legendCls} text-default">${esc(q.text)}</label><p id="${fid}-hint" class="type-body-sm text-subtle">${esc(q.hint)}</p>${er ? errorText(`${fid}-error`, er) : ''}
      <input id="${fid}" type="text" value="${esc(ans[q.id] || '')}" maxlength="120" autocomplete="off" ${describedBy(fid, true, er)} data-input="quiz-answer" data-q="${q.id}" class="${INPUT} ${er ? 'border-feedback-error' : 'border-interactive'} sm:max-w-80"></div>`;
    return `<li class="flex flex-col gap-stack-md p-inset-md sm:p-inset-lg rounded-surface border ${er ? 'border-feedback-error' : 'border-soft'} bg-default"><p class="type-overline text-subtle">Question ${i + 1} of ${quiz.questions.length}</p>${control}</li>`;
  }).join('');
  const html = pageHeader({ eyebrow: 'Assessment', title: c.title, intro: `Five questions on the whole course. The pass mark is ${PASS_MARK}%, which is four correct answers. You can try as many times as you need.` })
    + (e.passedAt ? alertBox('success', 'You have already passed this assessment', `You passed on ${fmtDate(e.passedAt)}. You can retake it for practice; your pass will stand.`) : '')
    + errorSummary(errs)
    + `<div id="quiz-progress">${quizProgressHTML(quiz)}</div>
      <form data-form="quiz" data-id="${c.id}" novalidate class="flex flex-col gap-stack-xl"><ol class="flex flex-col gap-stack-lg">${qs}</ol>
      <div class="flex flex-col sm:flex-row gap-stack-md">${btn('Submit answers', { type: 'submit', variant: 'primary', id: 'quiz-submit' })}${btnLink(`#/course/${c.id}`, 'Leave without submitting', { variant: 'tertiary' })}</div></form>`;
  return { title: `Assessment · ${c.title}`, section: 'catalogue', wide: false, crumbs: g.crumbs.concat([['Assessment']]), html };
});
inputs['quiz-answer'] = (el) => {
  const q = el.dataset.q, a = ui.answers || (ui.answers = {});
  if (el.type === 'radio') a[q] = el.value;
  else if (el.type === 'checkbox') { const s = new Set(a[q] || []); if (el.checked) s.add(el.value); else s.delete(el.value); a[q] = Array.from(s); }
  else if (/-(day|month|year)$/.test(el.id)) { a[q] = Object.assign({}, a[q]); a[q][el.id.split('-').pop()] = el.value; }
  else a[q] = el.value;
  const c = getCourse(currentPath.split('/')[2]);
  if (c && $('quiz-progress')) $('quiz-progress').innerHTML = quizProgressHTML(getQuiz(c));
};
function validateQuiz(quiz, ans) {
  const err = {};
  quiz.questions.forEach((q, i) => {
    const n = i + 1, a = ans[q.id], fid = `quiz-${q.id}`;
    if (q.type === 'radio' && !answered(q, a)) err[q.id] = { msg: `Select an answer to question ${n}`, target: `${fid}-0` };
    if (q.type === 'checkbox' && !answered(q, a)) err[q.id] = { msg: `Select at least one option for question ${n}`, target: `${fid}-0` };
    if (q.type === 'text') {
      if (!answered(q, a)) err[q.id] = { msg: `Enter an answer to question ${n}`, target: fid };
      else if (String(a).trim().length > 100) err[q.id] = { msg: `Answer to question ${n} must be 100 characters or fewer`, target: fid };
    }
    if (q.type === 'date') {
      const d = a || {}, parts = ['day', 'month', 'year'], missing = parts.filter((p) => !String(d[p] || '').trim());
      if (missing.length === 3) err[q.id] = { msg: `Enter a date for question ${n}`, target: `${fid}-day`, parts };
      else if (missing.length) err[q.id] = { msg: `The date in question ${n} must include a ${missing.join(' and ')}`, target: `${fid}-${missing[0]}`, parts: missing };
      else {
        const nonNum = parts.filter((p) => !/^\d+$/.test(String(d[p]).trim()));
        const [dd, mm, yy] = parts.map((p) => Number(d[p]));
        const dt = new Date(yy, mm - 1, dd);
        if (nonNum.length) err[q.id] = { msg: `The ${nonNum.join(' and ')} in question ${n} must be a number`, target: `${fid}-${nonNum[0]}`, parts: nonNum };
        else if (String(d.year).trim().length !== 4) err[q.id] = { msg: `The year in question ${n} must have 4 digits`, target: `${fid}-year`, parts: ['year'] };
        else if (dt.getFullYear() !== yy || dt.getMonth() !== mm - 1 || dt.getDate() !== dd) err[q.id] = { msg: `The date in question ${n} must be a real date, for example 27 3 2027`, target: `${fid}-day`, parts };
      }
    }
  });
  return err;
}
function markQuiz(quiz, ans) {
  return quiz.questions.map((q) => {
    const a = ans[q.id];
    if (q.type === 'radio') return { ok: Number(a) === q.answer, given: q.options[Number(a)], correct: q.options[q.answer] };
    if (q.type === 'checkbox') { const s = (a || []).map(Number).sort(); return { ok: s.join() === q.answer.slice().sort().join(), given: s.map((x) => q.options[x]).join('; '), correct: q.answer.map((x) => q.options[x]).join('; ') }; }
    if (q.type === 'date') { const g = new Date(Number(a.year), Number(a.month) - 1, Number(a.day)), k = new Date(q.answer.year, q.answer.month - 1, q.answer.day); return { ok: g.getTime() === k.getTime(), given: fmtDate(g), correct: fmtDate(k) }; }
    const t = String(a).trim();
    return { ok: q.accept.includes(t.toLowerCase().replace(/[.\s]+$/g, '')), given: t, correct: q.answerText };
  });
}
forms.quiz = (f) => {
  const id = f.dataset.id, c = getCourse(id), quiz = getQuiz(c), e = state.enrol[id];
  const err = validateQuiz(quiz, ui.answers || {});
  ui.errors = err;
  if (Object.keys(err).length) { rerender(); $('error-summary').focus(); return; }
  const results = markQuiz(quiz, ui.answers), score = results.filter((r) => r.ok).length, total = results.length;
  const pct = Math.round((score / total) * 100), pass = pct >= PASS_MARK;
  e.attempts.push({ at: new Date().toISOString(), score, total, results });
  if (pass && !e.passedAt) e.passedAt = new Date().toISOString();
  const earned = checkCompletion(id);
  state.lastCourse = id; save();
  location.hash = `#/course/${id}/quiz/results`;
  setTimeout(() => {
    announce(`Result: ${score} out of ${total}, ${pct}%. ${pass ? 'Passed.' : `Not passed. The pass mark is ${PASS_MARK}%.`}`);
    if (earned) toast('Certificate earned', `You have completed ${c.title}.`);
  }, 100);
};
route(/^\/course\/([\w-]+)\/quiz\/results$/, (id) => {
  const g = quizGuard(id);
  if (g.view) return g.view;
  const { c, quiz, e } = g, at = e.attempts[e.attempts.length - 1], crumbs = g.crumbs.concat([['Assessment', `#/course/${c.id}/quiz`], ['Results']]);
  if (!at) return { title: 'Results', section: 'catalogue', wide: false, crumbs, html: pageHeader({ title: 'No results yet' }) + alertBox('info', 'You have not taken this assessment', 'Your result and feedback will appear here after you submit your answers.') + `<div>${btnLink(`#/course/${c.id}/quiz`, 'Take the assessment', { variant: 'primary' })}</div>` };
  const pct = Math.round((at.score / at.total) * 100), pass = pct >= PASS_MARK, p = courseProgress(id);
  const feedback = at.results ? `<section aria-labelledby="fb-h" class="flex flex-col gap-stack-lg"><h2 id="fb-h" class="type-heading-3 text-default">Feedback on each question</h2><ol class="flex flex-col gap-stack-lg">${quiz.questions.map((q, i) => { const r = at.results[i];
    return `<li class="flex flex-col gap-stack-sm p-inset-md rounded-surface border border-soft bg-default">
      <div class="flex items-center justify-between gap-stack-md"><p class="type-overline text-subtle">Question ${i + 1}</p>${badge(r.ok ? 'Correct' : 'Incorrect', r.ok ? 'success' : 'error', r.ok ? 'check' : 'x')}</div>
      <p class="type-body font-semibold text-default">${esc(q.text)}</p>
      <p class="type-body-sm text-default"><span class="text-subtle">Your answer:</span> ${esc(r.given)}</p>
      ${r.ok ? '' : `<p class="type-body-sm text-default"><span class="text-subtle">Correct answer:</span> ${esc(r.correct)}</p>`}
      <p class="type-body-sm text-default">${esc(q.why)}</p></li>`; }).join('')}</ol></section>` : `<p class="type-body text-subtle">Question by question feedback is not kept for this earlier attempt.</p>`;
  const next = pass
    ? (p.lessonsDone ? btnLink(`#/certificate/${c.id}`, 'View certificate', { variant: 'primary', id: 'result-primary', icon: 'award' }) : btnLink(`#/course/${c.id}/lesson/${nextLesson(id).id}`, 'Continue the lessons', { variant: 'primary', id: 'result-primary' })) + btnLink(`#/course/${c.id}/quiz`, 'Retake for practice', { variant: 'secondary', id: 'retry-btn' })
    : btnLink(`#/course/${c.id}/quiz`, 'Try again', { variant: 'primary', id: 'retry-btn', icon: 'arrow-left' }) + btnLink(`#/course/${c.id}`, 'Review the lessons', { variant: 'secondary' });
  const html = pageHeader({ eyebrow: `Assessment result · ${c.title}`, title: pass ? 'You passed' : 'You did not pass this time' })
    + `<div role="status" id="quiz-result" class="flex flex-col gap-stack-lg p-inset-lg rounded-surface border border-default bg-subtle">
        <div class="flex flex-col gap-stack-xs"><p class="type-label text-subtle">Your score</p><p class="type-display text-default">${at.score} out of ${at.total}</p><p class="type-body text-default">${pct}% · Pass mark ${PASS_MARK}% · Attempt ${e.attempts.length}</p></div>
        ${progress(pct, 'Score', { showValue: false, srLabel: true, aria: 'Score' })}</div>`
    + (pass ? alertBox('success', 'Assessment passed', p.lessonsDone ? 'You have completed the course. Your certificate is ready.' : `Complete the remaining ${p.total - p.done} lesson${p.total - p.done === 1 ? '' : 's'} to earn your certificate.`, { role: false })
      : alertBox('warning', `You need ${Math.ceil((PASS_MARK / 100) * at.total)} correct answers to pass`, 'Read the feedback below, revisit the lessons if you need to, then try again.', { role: false }))
    + `<div class="flex flex-col sm:flex-row gap-stack-md">${next}</div>` + feedback;
  return { title: `${pass ? 'Passed' : 'Not passed'} · Assessment · ${c.title}`, section: 'catalogue', wide: false, crumbs, html };
});

// My progress and certificates ------------------------------------------------
route(/^\/progress$/, () => {
  const sort = ui.sort || (ui.sort = { key: 'title', dir: 'asc' });
  const rows = Object.keys(state.enrol).filter(getCourse).map((id) => { const c = getCourse(id), p = courseProgress(id), e = state.enrol[id]; return { id, c, p, e }; });
  const sorted = sortRows(rows, sort, { title: (r) => r.c.title.toLowerCase(), status: (r) => r.p.status, pct: (r) => r.p.pct, at: (r) => r.e.at, done: (r) => r.e.completedAt || '' });
  const cols = [
    { key: 'title', label: 'Course', sortable: true, rowHeader: true, render: (r) => `<a href="#/course/${r.id}" class="${LINK}">${esc(r.c.title)}</a>` },
    { key: 'status', label: 'Status', sortable: true, render: (r) => badge(r.p.status, r.p.tone) },
    { key: 'pct', label: 'Progress', sortable: true, render: (r, cardMode) => `<div class="${cardMode ? 'w-32' : 'min-w-32'}">${progress(r.p.pct, `${r.p.done} of ${r.p.total} lessons`, { aria: `Progress in ${r.c.title}`, srLabel: true })}</div>` },
    { key: 'at', label: 'Enrolled', sortable: true, render: (r) => `<time datetime="${r.e.at}" class="whitespace-nowrap">${fmtShort(r.e.at)}</time>` },
    { key: 'done', label: 'Completed', sortable: true, render: (r) => (r.e.completedAt ? `<time datetime="${r.e.completedAt}" class="whitespace-nowrap">${fmtShort(r.e.completedAt)}</time>` : '<span aria-hidden="true">–</span><span class="sr-only">Not completed</span>') },
    { key: 'act', label: 'Next step', render: (r) => (r.e.completedAt ? link(`#/certificate/${r.id}`, `Certificate<span class="sr-only"> for ${esc(r.c.title)}</span>`, { small: true }) : r.p.lessonsDone ? link(`#/course/${r.id}/quiz`, `Assessment<span class="sr-only"> for ${esc(r.c.title)}</span>`, { small: true }) : link(`#/course/${r.id}/lesson/${nextLesson(r.id).id}`, `Continue<span class="sr-only"> ${esc(r.c.title)}</span>`, { small: true })) },
  ];
  const certs = certificates();
  const html = pageHeader({ wide: true, title: 'My progress and certificates', intro: 'Every course you have enrolled on, with its status and dates.' })
    + `<section aria-labelledby="courses-h" class="flex flex-col gap-stack-lg">${sectionHeading('My courses', { id: 'courses-h' })}
        ${selectField({ id: 'progress-sort', label: 'Sort by', cls: 'sm:hidden', value: `${sort.key}:${sort.dir}`, attrs: 'data-change="progress-sort-select"', options: [['title:asc', 'Course, A to Z'], ['pct:desc', 'Progress, highest first'], ['pct:asc', 'Progress, lowest first'], ['at:desc', 'Enrolled, newest first'], ['done:desc', 'Completed, newest first'], ['status:asc', 'Status']] })}
        ${dataTable({ id: 'progress', caption: 'My courses. Column headers with buttons can be sorted.', columns: cols, rows: sorted, sort, sortAct: 'progress-sort', empty: { title: 'You have not enrolled on a course yet', message: 'Courses you enrol on will be listed here with your progress.', action: btnLink('#/catalogue', 'Browse the catalogue', { variant: 'primary' }) } })}</section>
      <section aria-labelledby="certs-h" class="flex flex-col gap-stack-lg">${sectionHeading(`Certificates (${certs.length})`, { id: 'certs-h' })}
        ${certs.length ? `<ul class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">${certs.map((id) => { const c = getCourse(id); return `<li class="flex items-center gap-stack-md p-inset-md rounded-surface border border-soft bg-default">${icon('award', 'size-icon-xl text-icon-brand')}<div class="flex flex-col gap-stack-xs flex-1 min-w-0"><h3 class="type-heading-5 text-default">${esc(c.title)}</h3><p class="type-caption text-subtle">Completed ${fmtDate(state.enrol[id].completedAt)}</p>${link(`#/certificate/${id}`, `View and print certificate<span class="sr-only"> for ${esc(c.title)}</span>`, { small: true, block: true })}</div></li>`; }).join('')}</ul>`
        : emptyState({ icon: 'award', h: 'h3', title: 'No certificates yet', body: 'Complete every lesson in a course and pass its assessment to earn a certificate.' })}</section>`;
  return { title: 'My progress and certificates', section: 'progress', html };
});
acts['progress-sort'] = (el) => { ui.sort = nextSort(ui.sort, el.dataset.key); rerender(); announce(`Sorted by ${el.textContent.trim().split(',')[0]}, ${ui.sort.dir === 'asc' ? 'ascending' : 'descending'}`); };
inputs['progress-sort-select'] = (el) => { const [key, dir] = el.value.split(':'); ui.sort = { key, dir }; rerender(); };

route(/^\/certificate\/([\w-]+)$/, (id) => {
  const c = getCourse(id), e = state.enrol[id];
  const crumbs = [['Home', '#/dashboard'], ['My progress', '#/progress'], ['Certificate']];
  if (!c) return viewCourseMissing();
  if (!e || !e.completedAt) {
    const p = courseProgress(id);
    return { title: 'Certificate not available', section: 'progress', wide: false, crumbs, html: pageHeader({ title: 'Certificate not available yet' }) + alertBox('info', `You have not completed ${c.title}`, p.enrolled ? `${p.done} of ${p.total} lessons complete. Assessment ${p.passed ? 'passed' : 'not yet passed'}.` : 'Enrol on the course, complete every lesson and pass the assessment.') + `<div>${btnLink(`#/course/${id}`, 'Go to the course page', { variant: 'primary' })}</div>` };
  }
  const html = `<div class="print:hidden">${pageHeader({ title: 'Your certificate', intro: `For completing ${esc(c.title)}. Print it or save it as a PDF from the print dialog.`, actions: btn('Print certificate', { variant: 'primary', icon: 'printer', id: 'print-btn', attrs: 'data-act="print"' }) })}</div>
    <section aria-label="Certificate preview" class="certificate flex flex-col items-center gap-stack-lg text-center p-inset-lg sm:p-section-md rounded-surface border-4 border-brand-accent bg-default">
      ${icon('award', 'size-icon-xl text-icon-brand')}
      <p class="type-overline text-subtle">${ORG} · ${PRODUCT}</p>
      <h2 class="type-heading-2 text-default">Certificate of completion</h2>
      <p class="type-body text-default">This certifies that</p>
      <p class="type-heading-1 text-default break-words max-w-full">${esc(state.name)}</p>
      <p class="type-body text-default">has completed every lesson and passed the assessment for</p>
      <p class="type-heading-3 text-brand">${esc(c.title)}</p>
      <p class="type-body-sm text-default">${esc(c.subject)} · ${esc(c.level)} · ${c.hours} hour${c.hours === 1 ? '' : 's'} of professional learning</p>
      <dl class="grid grid-cols-1 sm:grid-cols-2 gap-stack-lg w-full pt-inset-lg border-t border-soft">
        <div class="flex flex-col gap-stack-xs"><dt class="type-caption text-subtle">Date completed</dt><dd class="type-body font-semibold text-default">${fmtDate(e.completedAt)}</dd></div>
        <div class="flex flex-col gap-stack-xs"><dt class="type-caption text-subtle">Certificate number</dt><dd class="type-code text-default">${certId(id)}</dd></div></dl>
    </section>
    <p class="type-body-sm text-subtle print:hidden">The printed page always uses the Light theme. ${link('#/progress', 'Back to My progress', { small: true })}.</p>`;
  return { title: `Certificate · ${c.title}`, section: 'progress', wide: false, crumbs, html };
});
acts.print = () => window.print();
// ---------------------------------------------------------------------------
// Community: discussion list per course, thread view, reply form.
// ---------------------------------------------------------------------------
const TOOLBAR = 'flex flex-wrap items-center gap-stack-sm min-h-(--layout-toolbar-height) px-inset-md py-inset-sm bg-subtle border border-default rounded-surface';
const lastActivity = (t) => (t.replies.length ? t.replies[t.replies.length - 1].date : t.date);
function communityCourses() {
  const ids = new Set(Object.keys(state.enrol).concat(state.threads.map((t) => t.course)));
  return publishedCourses().filter((c) => ids.has(c.id));
}
route(/^\/community(?:\/([\w-]+))?$/, (cid) => {
  const courses = communityCourses();
  const c = cid ? getCourse(cid) : courses.find((x) => state.threads.some((t) => t.course === x.id)) || courses[0];
  if (cid && !c) return viewCourseMissing();
  const f = ui.f || (ui.f = { q: '', filter: 'all' }), err = ui.errors || {}, d = ui.newPost || { title: '', body: '' };
  const q = f.q.trim().toLowerCase();
  const all = state.threads.filter((t) => t.course === c.id);
  const list = all.filter((t) => (!q || (t.title + ' ' + t.body).toLowerCase().includes(q)) && (f.filter === 'all' || (f.filter === 'unanswered' && !t.replies.length) || (f.filter === 'mine' && t.author === state.name)))
    .sort((a, b) => new Date(lastActivity(b)) - new Date(lastActivity(a)));
  const errs = Object.keys(err).map((k) => ({ target: k, msg: err[k] }));
  const form = ui.newOpen ? `<form data-form="thread-new" data-course="${c.id}" novalidate class="flex flex-col gap-stack-lg p-inset-md sm:p-inset-lg rounded-surface border border-default bg-default">
      <h2 id="new-h" tabindex="-1" class="type-heading-4 text-default outline-none">Start a discussion</h2>${errorSummary(errs)}
      ${field({ id: 'nt-title', label: 'Title', hint: 'A short question or topic.', value: d.title, error: err['nt-title'], attrs: 'maxlength="120" data-input="nt"' })}
      ${field({ id: 'nt-body', label: 'Your post', hint: 'Do not include candidate names or other personal data.', rows: 5, value: d.body, error: err['nt-body'], attrs: 'data-input="nt"' })}
      <div class="flex flex-col sm:flex-row gap-stack-md">${btn('Post discussion', { type: 'submit', variant: 'primary', id: 'nt-submit' })}${btn('Cancel', { variant: 'tertiary', attrs: 'data-act="thread-new-toggle"' })}</div></form>` : '';
  const html = pageHeader({ wide: true, title: 'Community', intro: 'Ask questions and share practice with other educators on your courses.' })
    + `<div class="max-w-article">${selectField({ id: 'cm-course', label: 'Course', value: c.id, attrs: 'data-change="cm-course"', options: courses.concat(courses.includes(c) ? [] : [c]).map((x) => [x.id, x.title]) })}</div>
      <section aria-labelledby="threads-h" class="flex flex-col gap-stack-lg max-w-measure-wide">
        <h2 id="threads-h" class="type-heading-3 text-default">Discussions in ${esc(c.title)}</h2>
        <div role="group" aria-label="Discussion tools" class="${TOOLBAR}">
          ${searchField({ id: 'cm-q', label: 'Search discussions', value: f.q, input: 'cm-q', cls: 'w-full sm:w-80' })}
          ${selectField({ id: 'cm-filter', label: 'Filter discussions', hideLabel: true, value: f.filter, cls: 'flex-1 sm:flex-none sm:w-52', attrs: 'data-change="cm-filter"', options: [['all', 'All discussions'], ['unanswered', 'Unanswered'], ['mine', 'Started by me']] })}
          <span class="hidden sm:block flex-1"></span>
          ${ui.newOpen ? '' : btn('Start a discussion', { variant: 'primary', id: 'nt-open', icon: 'plus', cls: 'w-full sm:w-auto', attrs: 'data-act="thread-new-toggle"' })}</div>
        ${form}
        <p class="type-body-sm text-subtle">${list.length} of ${all.length} discussion${all.length === 1 ? '' : 's'}</p>
        ${list.length ? `<ul class="flex flex-col gap-stack-lg">${list.map((t) => `<li class="flex flex-col gap-stack-sm p-inset-md rounded-surface border border-soft bg-default">
          <h3 class="type-heading-5 text-default"><a href="#/community/thread/${t.id}" class="${LINK}">${esc(t.title)}</a></h3>
          <p class="type-body-sm text-default line-clamp-2">${esc(t.body)}</p>
          <p class="flex flex-wrap items-center gap-x-stack-md gap-y-stack-xs type-caption text-subtle"><span>Started by ${esc(t.author)}</span><span class="inline-flex items-center gap-stack-xs">${icon('message-square', 'size-icon-sm text-icon-default')}${t.replies.length} ${t.replies.length === 1 ? 'reply' : 'replies'}</span><span>Last activity ${fmtShort(lastActivity(t))}</span>${t.replies.length ? '' : badge('Unanswered', 'warning')}</p></li>`).join('')}</ul>`
        : emptyState({ icon: 'message-square', h: 'h3', title: all.length ? 'No discussions match' : 'No discussions yet', body: all.length ? 'Try a different search or change the filter.' : 'Be the first to ask a question about this course.', action: all.length ? btn('Clear search and filter', { variant: 'secondary', id: 'cm-clear', attrs: 'data-act="cm-clear"' }) : '' })}
      </section>`;
  return { title: `Community · ${c.title}`, section: 'community', crumbs: cid ? [['Home', '#/dashboard'], ['Community', '#/community'], [c.title]] : null, html };
});
inputs['cm-course'] = (el) => { location.hash = `#/community/${el.value}`; };
inputs['cm-q'] = (el) => { ui.f.q = el.value; rerender(); };
inputs['cm-filter'] = (el) => { ui.f.filter = el.value; rerender(); };
acts['cm-clear'] = () => { ui.f = { q: '', filter: 'all' }; rerender('cm-q'); };
inputs.nt = (el) => { ui.newPost = ui.newPost || { title: '', body: '' }; ui.newPost[el.id === 'nt-title' ? 'title' : 'body'] = el.value; };
acts['thread-new-toggle'] = () => { ui.newOpen = !ui.newOpen; ui.errors = {}; rerender(); (ui.newOpen ? $('nt-title') : $('nt-open')).focus(); };
forms['thread-new'] = (f) => {
  const d = ui.newPost || { title: '', body: '' }, err = {};
  if (!d.title.trim()) err['nt-title'] = 'Enter a title';
  if (!d.body.trim()) err['nt-body'] = 'Enter your post';
  else if (d.body.length > 2000) err['nt-body'] = 'Your post must be 2,000 characters or fewer';
  ui.errors = err;
  if (Object.keys(err).length) { rerender(); $('error-summary').focus(); return; }
  const t = { id: 't' + Date.now(), course: f.dataset.course, title: d.title.trim(), author: state.name, date: new Date().toISOString(), body: d.body.trim(), replies: [] };
  state.threads.push(t); save();
  toast('Discussion posted', t.title);
  location.hash = `#/community/thread/${t.id}`;
};

route(/^\/community\/thread\/([\w-]+)$/, (tid) => {
  const t = state.threads.find((x) => x.id === tid);
  if (!t) return { title: 'Discussion not found', section: 'community', wide: false, crumbs: [['Home', '#/dashboard'], ['Community', '#/community'], ['Discussion not found']], html: pageHeader({ title: 'Discussion not found' }) + alertBox('error', 'We could not find that discussion', `It may have been removed. ${link('#/community', 'Go to Community', { small: true })}.`) };
  const c = getCourse(t.course), err = ui.errors || {}, v = ui.reply || '';
  const post = (p, i) => `<article ${i != null ? `id="reply-${i}" tabindex="-1"` : ''} class="flex flex-col gap-stack-sm p-inset-md rounded-surface border border-soft ${i == null ? 'bg-subtle' : 'bg-default'} outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
      <header class="flex flex-wrap items-center justify-between gap-stack-sm"><p class="inline-flex items-center gap-stack-sm type-body font-semibold text-default">${icon('user', 'size-icon-md text-icon-default')}${esc(p.author)}${p.author === state.name ? badge('You') : ''}</p><p class="type-caption text-subtle"><time datetime="${p.date}">${fmtDate(p.date)}</time></p></header>
      <p class="type-body text-body whitespace-pre-line break-words">${esc(p.body)}</p></article>`;
  const html = pageHeader({ eyebrow: `Discussion · ${c ? c.title : 'Course'}`, title: t.title })
    + post(t)
    + `<section aria-labelledby="replies-h" class="flex flex-col gap-stack-lg"><h2 id="replies-h" class="type-heading-3 text-default">${t.replies.length} ${t.replies.length === 1 ? 'reply' : 'replies'}</h2>
        ${t.replies.length ? `<ol class="flex flex-col gap-stack-lg">${t.replies.map((r, i) => `<li>${post(r, i)}</li>`).join('')}</ol>` : '<p class="type-body text-subtle">No replies yet. Yours can be the first.</p>'}</section>
      <form data-form="reply" data-tid="${t.id}" novalidate class="flex flex-col gap-stack-lg p-inset-md sm:p-inset-lg rounded-surface border border-default bg-default">
        <h2 class="type-heading-4 text-default">Add a reply</h2>
        ${field({ id: 'reply-body', label: 'Your reply', hint: 'Up to 1,000 characters. Do not include candidate names or other personal data.', rows: 5, value: v, error: err['reply-body'], attrs: 'data-input="reply-body"' })}
        <div>${btn('Post reply', { type: 'submit', variant: 'primary', id: 'reply-submit' })}</div></form>
      <p class="type-body-sm text-default">${link(`#/community/${t.course}`, `Back to discussions${c ? ` in ${esc(c.title)}` : ''}`, { small: true, block: true })}</p>`;
  return { title: `${t.title} · Community`, section: 'community', wide: false, crumbs: [['Home', '#/dashboard'], ['Community', '#/community'], [c ? c.title : 'Course', `#/community/${t.course}`], [t.title]], html };
});
inputs['reply-body'] = (el) => { ui.reply = el.value; };
forms.reply = (f) => {
  const t = state.threads.find((x) => x.id === f.dataset.tid), v = (ui.reply || '').trim(), err = {};
  if (!v) err['reply-body'] = 'Enter a reply';
  else if (v.length > 1000) err['reply-body'] = `Reply must be 1,000 characters or fewer. You have ${v.length.toLocaleString('en-GB')}`;
  ui.errors = err;
  if (Object.keys(err).length) { rerender('reply-body'); announce(`Error: ${err['reply-body']}`); return; }
  t.replies.push({ author: state.name, date: new Date().toISOString(), body: v });
  ui.reply = ''; save(); rerender();
  const el = $(`reply-${t.replies.length - 1}`);
  if (el) el.focus();
  toast('Reply posted', `Your reply was added to “${t.title}”.`);
};
// ---------------------------------------------------------------------------
// Course lead area: course management, create course (3 steps), cohort analytics.
// ---------------------------------------------------------------------------
const STATUS_TONE = { published: ['Published', 'success'], draft: ['Draft', 'warning'], unpublished: ['Unpublished', 'neutral'] };
const leadCrumbs = (name) => [['Home', '#/dashboard'], ['Course lead', '#/lead/courses'], [name]];

route(/^\/lead\/courses$/, () => {
  if (state.role !== 'lead') return viewLeadOnly('Course management');
  const f = ui.f || (ui.f = { q: '', status: '' }), sort = ui.sort || (ui.sort = { key: 'updated', dir: 'desc' });
  const q = f.q.trim().toLowerCase();
  const rows = allCourses().filter((c) => (!q || c.title.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q)) && (!f.status || c.status === f.status)).map((c) => ({ c, n: c.status === 'draft' ? 0 : enrolCount(c.id) }));
  const sorted = sortRows(rows, sort, { title: (r) => r.c.title.toLowerCase(), status: (r) => r.c.status, n: (r) => r.n, updated: (r) => r.c.updated });
  const actions = (r, cardMode) => {
    const c = r.c, size = cardMode ? 'md' : 'sm', a = [];
    if (c.custom && c.status === 'draft') a.push(btn('Edit', { size, id: `edit-${c.id}`, attrs: `data-act="lead-edit" data-id="${c.id}" aria-label="Edit ${esc(c.title)}"` }));
    if (c.status === 'published') a.push(btn('Unpublish', { size, id: `pub-${c.id}`, attrs: `data-act="lead-status" data-id="${c.id}" data-to="unpublished" aria-label="Unpublish ${esc(c.title)}"` }));
    else a.push(btn('Publish', { size, id: `pub-${c.id}`, attrs: `data-act="lead-status" data-id="${c.id}" data-to="published" aria-label="Publish ${esc(c.title)}"` }));
    if (c.custom) a.push(btn('Delete', { size, variant: 'tertiary', id: `del-${c.id}`, icon: 'trash-2', attrs: `data-act="lead-delete" data-id="${c.id}" aria-label="Delete ${esc(c.title)}"` }));
    return `<div class="flex flex-wrap gap-stack-sm ${cardMode ? '' : 'justify-end'}">${a.join('')}</div>`;
  };
  const cols = [
    { key: 'title', label: 'Course', sortable: true, rowHeader: true, render: (r) => `<span class="flex flex-col gap-stack-xs"><a href="#/course/${r.c.id}" class="${LINK}">${esc(r.c.title)}</a><span class="type-caption font-normal text-subtle">${esc(r.c.subject)} · ${esc(r.c.level)}</span></span>` },
    { key: 'status', label: 'Status', sortable: true, render: (r) => status(STATUS_TONE[r.c.status][0], STATUS_TONE[r.c.status][1]) },
    { key: 'n', label: 'Enrolled', sortable: true, align: 'end', render: (r) => r.n.toLocaleString('en-GB') },
    { key: 'updated', label: 'Updated', sortable: true, render: (r) => `<time datetime="${r.c.updated}" class="whitespace-nowrap">${fmtShort(r.c.updated)}</time>` },
    { key: 'act', label: 'Actions', srOnly: true, align: 'end', render: actions },
  ];
  const html = pageHeader({ wide: true, title: 'Course management', intro: 'Publish, unpublish and edit the courses you lead. Published courses appear in the catalogue.' })
    + `<div role="group" aria-label="Course tools" class="${TOOLBAR}">
        ${searchField({ id: 'lc-q', label: 'Search courses', value: f.q, input: 'lc-q', cls: 'w-full sm:w-80' })}
        ${selectField({ id: 'lc-status', label: 'Filter by status', hideLabel: true, value: f.status, cls: 'flex-1 sm:flex-none sm:w-48', attrs: 'data-change="lc-status"', options: [['', 'All statuses'], ['published', 'Published'], ['draft', 'Draft'], ['unpublished', 'Unpublished']] })}
        <span class="hidden sm:block flex-1"></span>${btnLink('#/lead/create', 'Create course', { variant: 'primary', icon: 'plus', cls: 'w-full sm:w-auto', attrs: 'data-act="lead-new"' })}</div>
      <p class="type-body-sm text-subtle">${rows.length} of ${allCourses().length} courses</p>
      ${selectField({ id: 'lc-sort', label: 'Sort by', cls: 'sm:hidden', value: `${sort.key}:${sort.dir}`, attrs: 'data-change="lc-sort-select"', options: [['updated:desc', 'Updated, newest first'], ['title:asc', 'Course, A to Z'], ['n:desc', 'Enrolled, highest first'], ['status:asc', 'Status']] })}
      ${dataTable({ id: 'lc', caption: 'Courses you lead. Column headers with buttons can be sorted.', columns: cols, rows: sorted, sort, sortAct: 'lc-sort', empty: { title: 'No courses match', message: 'Try a different search, or clear the filter to see every course.', action: btn('Clear search and filter', { id: 'lc-clear', attrs: 'data-act="lc-clear"' }) } })}`;
  return { title: 'Course management', section: 'lead', lead: true, leadNav: 'courses', crumbs: leadCrumbs('Course management'), html };
});
inputs['lc-q'] = (el) => { ui.f.q = el.value; rerender(); };
inputs['lc-status'] = (el) => { ui.f.status = el.value; rerender(); };
inputs['lc-sort-select'] = (el) => { const [key, dir] = el.value.split(':'); ui.sort = { key, dir }; rerender(); };
acts['lc-clear'] = () => { ui.f = { q: '', status: '' }; rerender('lc-q'); };
acts['lc-sort'] = (el) => { ui.sort = nextSort(ui.sort, el.dataset.key); rerender(); announce(`Sorted by ${el.textContent.trim().split(',')[0]}, ${ui.sort.dir === 'asc' ? 'ascending' : 'descending'}`); };
acts['lead-status'] = (el) => {
  const id = el.dataset.id, to = el.dataset.to, c = getCourse(id);
  if (c.custom) { const x = state.custom.find((k) => k.id === id); x.status = to; x.updated = new Date().toISOString(); } else state.statusOverride[id] = to;
  save(); rerender(`pub-${id}`);
  toast(to === 'published' ? 'Course published' : 'Course unpublished', to === 'published' ? `${c.title} is now in the catalogue.` : `${c.title} is hidden from the catalogue. Enrolled learners keep access.`, to === 'published' ? 'success' : 'info');
};
acts['lead-delete'] = (el) => {
  const id = el.dataset.id, c = getCourse(id);
  confirmDialog({ title: 'Delete this course?', body: `“${c.title}” will be removed for everyone. This cannot be undone.`, confirm: 'Delete course', destructive: true, onConfirm: () => {
    state.custom = state.custom.filter((x) => x.id !== id); delete state.enrol[id]; save(); rerender();
    const h = document.querySelector('#main h1'); if (h) h.focus();
    toast('Course deleted', c.title, 'info');
  } });
};
const newDraft = () => ({ editing: null, step: 1, title: '', summary: '', audience: '', subject: '', level: '', format: '', hours: '', free: false, outcomes: '', lessons: [{ k: 1, title: '' }, { k: 2, title: '' }], files: [], seq: 2 });
acts['lead-new'] = () => { if (state.draft && state.draft.editing) { state.draft = null; save(); } };
acts['lead-edit'] = (el) => {
  const c = state.custom.find((x) => x.id === el.dataset.id);
  state.draft = Object.assign(newDraft(), JSON.parse(JSON.stringify(c.source)), { editing: c.id, step: 1 });
  save(); location.hash = '#/lead/create';
};

// Create course ---------------------------------------------------------------
const CREATE_STEPS = ['Course details', 'Syllabus', 'Review and publish'];
route(/^\/lead\/create(?:\/([123]))?$/, (s) => {
  if (state.role !== 'lead') return viewLeadOnly('Create course');
  const d = state.draft || (state.draft = newDraft());
  if (s) d.step = Number(s);
  const step = d.step, err = ui.errors || {};
  const errs = Object.keys(err).map((k) => ({ target: k, msg: err[k] }));
  let body = '';
  if (step === 1) {
    body = field({ id: 'cc-title', label: 'Course title', hint: 'Up to 80 characters.', value: d.title, error: err['cc-title'], attrs: 'maxlength="80" data-input="cc"' })
      + field({ id: 'cc-summary', label: 'Summary', hint: 'One or two sentences shown in the catalogue.', rows: 3, value: d.summary, error: err['cc-summary'], attrs: 'data-input="cc"' })
      + field({ id: 'cc-audience', label: 'Who it is for', rows: 2, value: d.audience, error: err['cc-audience'], attrs: 'data-input="cc"' })
      + selectField({ id: 'cc-subject', label: 'Subject', value: d.subject, error: err['cc-subject'], attrs: 'data-change="cc"', options: [['', 'Select a subject']].concat(SUBJECTS.map((x) => [x, x])) })
      + choiceGroup({ id: 'cc-level', legend: 'Level', value: d.level, error: err['cc-level'], attrs: 'data-change="cc"', options: LEVELS.map((x) => [x, x]) })
      + choiceGroup({ id: 'cc-format', legend: 'Format', value: d.format, error: err['cc-format'], attrs: 'data-change="cc"', options: FORMATS.map((x) => [x, x]) })
      + field({ id: 'cc-hours', label: 'Duration in hours', hint: 'A whole number from 1 to 40.', value: d.hours, error: err['cc-hours'], width: 'max-w-28', attrs: 'inputmode="numeric" maxlength="2" data-input="cc"' })
      + field({ id: 'cc-outcomes', label: 'Learning outcomes', optional: true, hint: 'One outcome on each line.', rows: 4, value: d.outcomes, attrs: 'data-input="cc"' })
      + `<label class="flex items-center gap-stack-md min-h-target-comfortable type-body text-default"><input type="checkbox" id="cc-free" ${d.free ? 'checked' : ''} data-change="cc" class="size-5 shrink-0 accent-action-primary ${FOCUS}"><span>This course is free to enrol on</span></label>`;
  } else if (step === 2) {
    body = `<fieldset id="cc-lessons" class="flex flex-col gap-stack-md min-w-0"><legend class="type-label text-default">Lessons</legend>
      <p class="type-body-sm text-subtle">Add at least two lessons and put them in teaching order. Every course ends with a five question assessment.</p>
      ${err['cc-lessons'] ? errorText('cc-lessons-error', err['cc-lessons']) : ''}
      <ol class="flex flex-col gap-stack-md">${d.lessons.map((l, i) => { const e2 = err[`cc-lesson-${l.k}`];
        return `<li class="flex flex-col gap-stack-sm p-inset-md rounded-surface border ${e2 ? 'border-feedback-error' : 'border-soft'} bg-subtle">
          <label for="cc-lesson-${l.k}" class="type-label text-default">Lesson ${i + 1} title</label>${e2 ? errorText(`cc-lesson-${l.k}-error`, e2) : ''}
          <input id="cc-lesson-${l.k}" type="text" maxlength="80" value="${esc(l.title)}" ${e2 ? `aria-invalid="true" aria-describedby="cc-lesson-${l.k}-error"` : ''} data-input="cc-lesson" data-k="${l.k}" class="${INPUT} ${e2 ? 'border-feedback-error' : 'border-interactive'}">
          <div class="flex flex-wrap gap-stack-sm">
            ${btn('Move up', { id: `up-${l.k}`, icon: 'chevron-up', attrs: `data-act="cc-move" data-k="${l.k}" data-d="-1" aria-label="Move lesson ${i + 1} up" ${i === 0 ? 'disabled' : ''}` })}
            ${btn('Move down', { id: `down-${l.k}`, icon: 'chevron-down', attrs: `data-act="cc-move" data-k="${l.k}" data-d="1" aria-label="Move lesson ${i + 1} down" ${i === d.lessons.length - 1 ? 'disabled' : ''}` })}
            ${btn('Remove', { id: `rm-${l.k}`, variant: 'tertiary', icon: 'trash-2', attrs: `data-act="cc-remove" data-k="${l.k}" aria-label="Remove lesson ${i + 1}${l.title ? `, ${esc(l.title)}` : ''}"` })}</div></li>`; }).join('')}</ol>
      <div>${btn('Add a lesson', { id: 'cc-add', icon: 'plus', attrs: 'data-act="cc-add"' })}</div></fieldset>`;
  } else {
    body = `<h3 class="type-heading-5 text-default">Check your answers</h3>`
      + summaryList([
        { label: 'Course title', value: esc(d.title), change: '#/lead/create/1' }, { label: 'Summary', value: esc(d.summary), change: '#/lead/create/1' }, { label: 'Who it is for', value: esc(d.audience), change: '#/lead/create/1' },
        { label: 'Subject', value: esc(d.subject), change: '#/lead/create/1' }, { label: 'Level and format', value: `${esc(d.level)}, ${esc(d.format)}`, change: '#/lead/create/1' },
        { label: 'Duration and cost', value: `${esc(d.hours)} hour${String(d.hours) === '1' ? '' : 's'}, ${d.free ? 'free' : 'included in centre licence'}`, change: '#/lead/create/1' },
        { label: 'Lessons', value: `<ol class="type-list-numbered list-decimal list-inside [&>li+li]:mt-stack-xs">${d.lessons.map((l) => `<li>${esc(l.title)}</li>`).join('')}</ol>`, change: '#/lead/create/2' },
        { label: 'Assessment', value: `Five questions from the ${esc(d.subject)} question bank. Pass mark ${PASS_MARK}%.` }])
      + `<div class="flex flex-col gap-stack-sm"><h3 class="type-heading-5 text-default">Course handbook <span class="type-body font-normal text-subtle">(optional)</span></h3>
          <p id="cc-file-hint" class="type-body-sm text-subtle">Attach files learners can download, for example a PDF handbook. Only the file name and size are kept in this prototype.</p>
          ${d.files.length ? `<ul class="flex flex-col gap-stack-sm">${d.files.map(fileRow).join('')}</ul>` : ''}
          <div><label for="cc-file" class="${btnClass('secondary', 'md')} has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus">${icon('upload', 'size-icon-sm')}<span>${d.files.length ? 'Attach another file' : 'Attach a file'}</span><input type="file" id="cc-file" multiple aria-describedby="cc-file-hint" data-change="cc-file" class="sr-only"></label></div></div>`;
  }
  const nav = step < 3
    ? btn('Save and continue', { type: 'submit', variant: 'primary', id: 'cc-next', trailing: 'chevron-right' }) + (step > 1 ? btn('Back', { variant: 'tertiary', id: 'cc-back', attrs: 'data-act="cc-back"' }) : btnLink('#/lead/courses', 'Cancel', { variant: 'tertiary' }))
    : btn('Publish course', { type: 'submit', variant: 'primary', id: 'cc-publish' }) + btn('Save as draft', { variant: 'secondary', id: 'cc-draft', attrs: 'data-act="cc-save-draft"' }) + btn('Back', { variant: 'tertiary', id: 'cc-back', attrs: 'data-act="cc-back"' });
  const html = pageHeader({ title: d.editing ? 'Edit course' : 'Create course', intro: 'Three steps: describe the course, build the syllabus, then check and publish.' })
    + errorSummary(errs)
    + `<form data-form="cc" novalidate class="flex flex-col gap-stack-lg p-inset-md sm:p-inset-lg rounded-surface border border-default bg-default">
        ${stepIndicator(step, 3)}<h2 id="step-title" tabindex="-1" class="type-heading-3 text-default outline-none">${CREATE_STEPS[step - 1]}</h2>${body}
        <div class="flex flex-col sm:flex-row flex-wrap gap-stack-md pt-inset-sm">${nav}</div></form>`;
  return { title: `${d.editing ? 'Edit' : 'Create'} course: step ${step} of 3`, section: 'lead', lead: true, leadNav: 'create', wide: false, crumbs: leadCrumbs(d.editing ? 'Edit course' : 'Create course'), html };
});
inputs.cc = (el) => { const k = el.id.replace(/-native$/, '').replace('cc-', '').replace(/-\d+$/, ''); state.draft[k] = el.type === 'checkbox' ? el.checked : el.value; save(); };
inputs['cc-lesson'] = (el) => { const l = state.draft.lessons.find((x) => String(x.k) === el.dataset.k); if (l) { l.title = el.value; save(); } };
inputs['cc-file'] = (el) => {
  const d = state.draft, added = Array.from(el.files || []);
  added.forEach((f) => d.files.push({ name: f.name, type: (f.name.split('.').pop() || 'file').toUpperCase(), size: f.size > 1048576 ? `${(f.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB` }));
  save(); rerender('cc-file');
  announce(`${added.length} file${added.length === 1 ? '' : 's'} attached. ${d.files.length} in total.`);
};
acts['file-remove'] = (el) => { const d = state.draft, f = d.files.splice(Number(el.dataset.i), 1)[0]; save(); rerender('cc-file'); announce(`Removed ${f.name}`); };
acts['cc-add'] = () => { const d = state.draft; d.seq += 1; d.lessons.push({ k: d.seq, title: '' }); save(); rerender(`cc-lesson-${d.seq}`); announce(`Lesson ${d.lessons.length} added`); };
acts['cc-remove'] = (el) => {
  const d = state.draft, i = d.lessons.findIndex((x) => String(x.k) === el.dataset.k);
  d.lessons.splice(i, 1); save();
  const nx = d.lessons[Math.min(i, d.lessons.length - 1)];
  rerender(nx ? `cc-lesson-${nx.k}` : 'cc-add');
  announce(`Lesson removed. ${d.lessons.length} lesson${d.lessons.length === 1 ? '' : 's'} left.`);
};
acts['cc-move'] = (el) => {
  const d = state.draft, i = d.lessons.findIndex((x) => String(x.k) === el.dataset.k), j = i + Number(el.dataset.d);
  if (j < 0 || j >= d.lessons.length) return;
  const [l] = d.lessons.splice(i, 1); d.lessons.splice(j, 0, l); save();
  const same = `${Number(el.dataset.d) < 0 ? 'up' : 'down'}-${l.k}`;
  rerender(same);
  if ($(same).disabled) $(`${Number(el.dataset.d) < 0 ? 'down' : 'up'}-${l.k}`).focus();
  announce(`${l.title || 'Lesson'} moved to position ${j + 1} of ${d.lessons.length}`);
};
function validateCreate(d, step) {
  const err = {};
  if (step === 1) {
    if (!d.title.trim()) err['cc-title'] = 'Enter a course title';
    if (!d.summary.trim()) err['cc-summary'] = 'Enter a summary';
    if (!d.audience.trim()) err['cc-audience'] = 'Enter who the course is for';
    if (!d.subject) err['cc-subject'] = 'Select a subject';
    if (!d.level) err['cc-level'] = 'Select a level';
    if (!d.format) err['cc-format'] = 'Select a format';
    const h = Number(d.hours);
    if (!String(d.hours).trim()) err['cc-hours'] = 'Enter the duration in hours';
    else if (!/^\d+$/.test(String(d.hours).trim()) || h < 1 || h > 40) err['cc-hours'] = 'Duration must be a whole number from 1 to 40';
  } else if (step === 2) {
    if (d.lessons.length < 2) err['cc-lessons'] = 'Add at least two lessons';
    d.lessons.forEach((l, i) => { if (!l.title.trim()) err[`cc-lesson-${l.k}`] = `Enter a title for lesson ${i + 1}`; });
  }
  return err;
}
function createFocus() { const t = $('error-summary') || $('step-title'); if (t) t.focus(); window.scrollTo(0, 0); }
function saveCourse(status) {
  const d = state.draft, id = d.editing || `x${Date.now().toString(36)}`;
  const source = JSON.parse(JSON.stringify(d)); delete source.editing; delete source.step;
  const outcomes = d.outcomes.split('\n').map((x) => x.trim()).filter(Boolean);
  const course = { id, custom: true, status, source, title: d.title.trim() || 'Untitled course', subject: d.subject || SUBJECTS[0], level: d.level || LEVELS[0], format: d.format || FORMATS[0], free: !!d.free, hours: Number(d.hours) || 1, popularity: 50, updated: new Date().toISOString(),
    summary: d.summary.trim(), audience: d.audience.trim(), outcomes: outcomes.length ? outcomes : ['Apply the ideas from each lesson in your own setting'], quiz: QUIZ_BY_SUBJECT[d.subject] || 'q-design', files: d.files,
    modules: [{ title: 'Course content', lessons: d.lessons.filter((l) => l.title.trim()).map((l, i) => ({ id: `${id}-l${l.k}`, title: l.title.trim(), minutes: 8 + (i % 3) * 2 })) }] };
  const i = state.custom.findIndex((x) => x.id === id);
  if (i >= 0) state.custom[i] = course; else state.custom.push(course);
  state.draft = null; save();
  return course;
}
forms.cc = () => {
  const d = state.draft, step = d.step;
  let err = validateCreate(d, step);
  if (step === 3) { const e1 = validateCreate(d, 1), e2 = validateCreate(d, 2); if (Object.keys(e1).length) { d.step = 1; err = e1; } else if (Object.keys(e2).length) { d.step = 2; err = e2; } }
  ui.errors = err;
  if (Object.keys(err).length) { save(); if (location.hash !== '#/lead/create') { const keep = ui; history.replaceState(null, '', '#/lead/create'); currentPath = '/lead/create'; ui = keep; } rerender(); createFocus(); return; }
  if (step < 3) { d.step = step + 1; save(); goCreate(); return; }
  const c = saveCourse('published');
  toast('Course published', `${c.title} is now in the catalogue.`);
  location.hash = `#/course/${c.id}`;
};
// Steps share one route, so moving between them re-renders in place and moves focus to the step heading.
function goCreate() {
  ui.errors = {};
  if (location.hash !== '#/lead/create') { history.replaceState(null, '', '#/lead/create'); currentPath = '/lead/create'; }
  rerender(); createFocus();
  document.title = `${currentView.title} · ${PRODUCT}`;
}
acts['cc-back'] = () => { state.draft.step -= 1; save(); goCreate(); };
acts['cc-save-draft'] = () => {
  if (!state.draft.title.trim()) { state.draft.step = 1; ui.errors = { 'cc-title': 'Enter a course title before saving a draft' }; save(); rerender(); createFocus(); return; }
  const c = saveCourse('draft');
  toast('Draft saved', `${c.title} is saved as a draft. Publish it from Course management.`);
  location.hash = '#/lead/courses';
};

// Cohort analytics ------------------------------------------------------------
route(/^\/lead\/analytics$/, () => {
  if (state.role !== 'lead') return viewLeadOnly('Cohort analytics');
  const list = allCourses().filter((c) => c.status !== 'draft' && !c.custom);
  const c = getCourse(ui.course) || list[0], rows = cohort(c.id), sort = ui.sort || (ui.sort = { key: 'name', dir: 'asc' });
  const sorted = sortRows(rows, sort, { name: (r) => r.name.toLowerCase(), pct: (r) => r.pct, score: (r) => (r.score == null ? -1 : r.score), last: (r) => r.last, status: (r) => r.status });
  const completed = rows.filter((r) => r.status === 'Completed').length, scored = rows.filter((r) => r.score != null);
  const avg = scored.length ? Math.round(scored.reduce((a, r) => a + r.score, 0) / scored.length) : 0, active = rows.filter((r) => r.last <= 7).length, risk = rows.filter((r) => r.status === 'At risk').length;
  const tone = { Completed: 'success', 'In progress': 'info', 'At risk': 'error', 'Not started': 'neutral' };
  const cols = [
    { key: 'name', label: 'Learner', sortable: true, rowHeader: true, render: (r) => esc(r.name) },
    { key: 'pct', label: 'Lessons', sortable: true, render: (r, cardMode) => `<div class="${cardMode ? 'w-32' : 'min-w-32'}">${progress(r.pct, `${r.done} of ${r.total}`, { aria: `Lessons completed by ${r.name}`, valueText: `${r.done} of ${r.total}`, srLabel: true })}</div>` },
    { key: 'score', label: 'Assessment', sortable: true, align: 'end', render: (r) => (r.score == null ? '<span aria-hidden="true">–</span><span class="sr-only">Not taken</span>' : `${r.score}%`) },
    { key: 'last', label: 'Last active', sortable: true, render: (r) => (r.last === 0 ? 'Today' : `${r.last} day${r.last === 1 ? '' : 's'} ago`) },
    { key: 'status', label: 'Status', sortable: true, render: (r) => status(r.status, tone[r.status]) },
  ];
  const mods = c.modules.map((m, i) => { const r = rng(c.id + i)(); return progress(Math.round(95 - i * 18 - r * 12), `Module ${i + 1}: ${m.title}`, { aria: `Learners who completed module ${i + 1}` }); }).join('');
  const html = pageHeader({ wide: true, title: 'Cohort analytics', intro: 'How the current cohort is getting on. Figures are sample data for the prototype.' })
    + `<div class="flex flex-wrap items-end gap-stack-md p-inset-md bg-subtle border border-default rounded-surface">${selectField({ id: 'an-course', label: 'Course', value: c.id, cls: 'w-full sm:w-96', attrs: 'data-change="an-course"', options: list.map((x) => [x.id, x.title]) })}<p class="type-body-sm text-subtle sm:pb-inset-sm">Cohort: Spring ${new Date().getFullYear()} · ${rows.length} learners</p></div>
      <section aria-label="Key figures" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-stack-lg">
        ${stat('Learners enrolled', String(rows.length), '2 more than last cohort', 'up')}
        ${stat('Completion rate', `${Math.round((completed / rows.length) * 100)}%`, `${completed} of ${rows.length} learners completed`)}
        ${stat('Average assessment score', scored.length ? `${avg}%` : 'No data', scored.length ? `${scored.length} learner${scored.length === 1 ? '' : 's'} assessed · pass mark ${PASS_MARK}%` : 'No one has taken the assessment')}
        ${stat('Active in the last 7 days', String(active), risk ? `${risk} learner${risk === 1 ? '' : 's'} at risk of dropping out` : 'No learners at risk', risk ? 'down' : null)}</section>
      <section aria-labelledby="mod-h" class="flex flex-col gap-stack-lg max-w-article"><h2 id="mod-h" class="type-heading-3 text-default">Completion by module</h2><div class="flex flex-col gap-stack-lg">${mods}</div></section>
      <section aria-labelledby="learners-h" class="flex flex-col gap-stack-lg"><h2 id="learners-h" class="type-heading-3 text-default">Learners</h2>
        ${selectField({ id: 'an-sort', label: 'Sort by', cls: 'sm:hidden', value: `${sort.key}:${sort.dir}`, attrs: 'data-change="an-sort-select"', options: [['name:asc', 'Learner, A to Z'], ['pct:desc', 'Lessons, most first'], ['pct:asc', 'Lessons, fewest first'], ['score:desc', 'Assessment, highest first'], ['last:asc', 'Most recently active'], ['status:asc', 'Status']] })}
        ${dataTable({ id: 'an', caption: `Learners on ${c.title}. Column headers with buttons can be sorted.`, columns: cols, rows: sorted, sort, sortAct: 'an-sort', empty: { title: 'No learners yet', message: 'Learners appear here when they enrol.' } })}</section>`;
  return { title: 'Cohort analytics', section: 'lead', lead: true, leadNav: 'analytics', crumbs: leadCrumbs('Cohort analytics'), html };
});
inputs['an-course'] = (el) => { ui.course = el.value; rerender(); announce(`Showing ${getCourse(el.value).title}`); };
inputs['an-sort-select'] = (el) => { const [key, dir] = el.value.split(':'); ui.sort = { key, dir }; rerender(); };
acts['an-sort'] = (el) => { ui.sort = nextSort(ui.sort, el.dataset.key); rerender(); announce(`Sorted by ${el.textContent.trim().split(',')[0]}, ${ui.sort.dir === 'asc' ? 'ascending' : 'descending'}`); };
// ---------------------------------------------------------------------------
// Settings and notifications, then start-up.
// ---------------------------------------------------------------------------
const LANGS = [['en', 'English'], ['cy', 'Cymraeg (Welsh)'], ['es', 'Español (Spanish)'], ['fr', 'Français (French)']];
const EMAIL_TOPICS = [['announcements', 'Announcements from the exam board'], ['certificates', 'Certificates and results'], ['replies', 'Replies to my discussions'], ['courses', 'New courses in my subjects']];
route(/^\/settings$/, () => {
  const p = state.prefs, err = ui.errors || {}, name = ui.name != null ? ui.name : state.name;
  const panel = (inner) => `<section class="flex flex-col gap-stack-lg p-inset-md sm:p-inset-lg rounded-surface border border-default bg-default">${inner}</section>`;
  const html = pageHeader({ title: 'Settings and notifications', intro: 'Switches and the theme take effect straight away. Forms are saved with their button.' })
    + panel(`<h2 class="type-heading-4 text-default">Appearance and language</h2>
        ${segmented({ id: 'set-theme', name: 'set-theme', legend: 'Theme', hint: 'System follows your device setting.', value: state.theme, attrs: 'data-change="set-theme"', options: [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']] })}
        ${selectField({ id: 'set-lang', label: 'Language', hint: 'Your preferred language for emails and certificates. The prototype interface stays in English.', value: state.language, cls: 'sm:max-w-80', attrs: 'data-change="set-lang"', options: LANGS })}`)
    + panel(`<h2 class="type-heading-4 text-default">Notifications</h2>
        <div class="flex flex-col divide-y divide-soft">
          ${switchField({ id: 'sw-sessionReminders', label: 'Live session reminders', hint: 'A reminder the day before a session you registered for.', on: p.sessionReminders, attrs: 'data-act="set-switch" data-k="sessionReminders"' })}
          ${switchField({ id: 'sw-replyAlerts', label: 'Reply alerts', hint: 'Show an alert when someone replies to your discussion.', on: p.replyAlerts, attrs: 'data-act="set-switch" data-k="replyAlerts"' })}
          ${switchField({ id: 'sw-weeklyDigest', label: 'Weekly digest', hint: 'One summary each Monday in place of separate messages.', on: p.weeklyDigest, attrs: 'data-act="set-switch" data-k="weeklyDigest"' })}</div>
        <form data-form="set-email" novalidate class="flex flex-col gap-stack-lg pt-inset-md border-t border-soft">
          ${choiceGroup({ id: 'set-email', multiple: true, legend: 'Email me about', hint: 'Select all that apply.', value: ui.email || p.email, attrs: 'data-change="set-email"', options: EMAIL_TOPICS })}
          <div>${btn('Save email preferences', { type: 'submit', variant: 'primary', id: 'set-email-save' })}</div></form>`)
    + `<form data-form="set-profile" novalidate class="flex flex-col gap-stack-lg p-inset-md sm:p-inset-lg rounded-surface border border-default bg-default"><h2 class="type-heading-4 text-default">Your details</h2>
        ${field({ id: 'set-name', label: 'Name', hint: 'Shown on your certificates and community posts.', value: name, error: err['set-name'], attrs: 'autocomplete="name" data-input="set-name"' })}
        ${summaryList([{ label: 'Role', value: `${state.role === 'lead' ? 'Course lead' : 'Educator'}. <button type="button" id="set-role" data-act="switch-role" class="type-link ${LINK}">Switch to ${state.role === 'lead' ? 'Educator' : 'Course lead'}</button>` }])}
        <div>${btn('Save details', { type: 'submit', variant: 'primary', id: 'set-name-save' })}</div></form>`
    + panel(`<h2 class="type-heading-4 text-default">Prototype data</h2><p class="type-body text-default">Everything is stored in this browser. Resetting removes your progress, notes, posts and the courses you created, and restores the sample data.</p>
        <div>${btn('Reset all data', { variant: 'destructive', id: 'set-reset', attrs: 'data-act="set-reset"' })}</div>`);
  return { title: 'Settings and notifications', section: 'settings', wide: false, crumbs: [['Home', '#/dashboard'], ['Settings and notifications']], html };
});
inputs['set-theme'] = (el) => { state.theme = el.value; save(); applyTheme(); announce(`Theme set to ${el.value}`); };
inputs['set-lang'] = (el) => { state.language = el.value; save(); toast('Language preference saved', LANGS.find((l) => l[0] === el.value)[1]); };
acts['set-switch'] = (el) => { const k = el.dataset.k; state.prefs[k] = !state.prefs[k]; save(); rerender(el.id); };
inputs['set-email'] = (el) => { const s = new Set(ui.email || state.prefs.email); if (el.checked) s.add(el.value); else s.delete(el.value); ui.email = Array.from(s); };
forms['set-email'] = () => { if (ui.email) state.prefs.email = ui.email; save(); toast('Email preferences saved', `You will get email about ${state.prefs.email.length} topic${state.prefs.email.length === 1 ? '' : 's'}.`); };
inputs['set-name'] = (el) => { ui.name = el.value; };
forms['set-profile'] = () => {
  const v = (ui.name != null ? ui.name : state.name).trim();
  ui.errors = v ? {} : { 'set-name': 'Enter your name' };
  if (!v) { rerender('set-name'); announce('Error: Enter your name'); return; }
  state.name = v; ui.name = null; save(); renderHeader(currentView); rerender('set-name-save'); toast('Details saved', `Your name is shown as ${v}.`);
};
acts['set-reset'] = () => confirmDialog({ title: 'Reset all data?', body: 'Your progress, notes, posts, settings and created courses will be removed and the sample data restored. This cannot be undone.', confirm: 'Reset all data', destructive: true, onConfirm: () => {
  try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
  load(); save(); applyTheme(); cat = Object.assign({}, CAT_DEFAULT); ui = {}; location.hash = '#/welcome';
} });

// Start -----------------------------------------------------------------------
load();
save();
applyTheme();
renderFooter();
window.addEventListener('hashchange', () => renderView(true));
if (!location.hash) history.replaceState(null, '', state.onboarded ? '#/dashboard' : '#/welcome');
renderView(true);
})();
