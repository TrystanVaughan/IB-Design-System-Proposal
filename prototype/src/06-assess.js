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
