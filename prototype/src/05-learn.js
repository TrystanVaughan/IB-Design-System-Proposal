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
