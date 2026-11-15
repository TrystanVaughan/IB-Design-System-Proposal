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
