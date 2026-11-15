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
