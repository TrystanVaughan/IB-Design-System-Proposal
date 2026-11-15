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
