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
