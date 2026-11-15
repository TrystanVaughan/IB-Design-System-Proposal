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
