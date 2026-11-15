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
