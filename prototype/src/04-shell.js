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
