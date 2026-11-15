# Northlight Learning (prototype): planning

## Information architecture

- **Welcome and onboarding** `#/welcome` (New user) — Step indicator, Radio group
- **Learn** (Educator)
  - **Dashboard** `#/dashboard` (Educator) — Progress, Resource card, Stat
  - **Catalogue** `#/catalogue` (Educator) — Search field, Select, Radio group, Checkbox group, Pagination, Empty state
    - **Search** — Search modal
    - **Course detail** `#/course/:id` — Breadcrumb, Accordion, Button
      - **Lesson player** `#/course/:id/lesson/:n` — Media, Table of contents, Pagination, Textarea
      - **Assessment** `#/course/:id/assessment` — Radio group, Checkbox group, Date input, Error summary, Progress
        - **Assessment results** — Alert, Callout
      - **Practice activity** — External content
  - **My progress** `#/progress` — Table, Tag
    - **Certificate** `#/certificate/:id` — Page content
  - **Community** `#/community` — Toolbar, Card
    - **Discussion thread** `#/community/thread/:id` — Textarea, Error summary
- **Course lead** (Course lead)
  - **Course management** `#/lead/courses` — Table, Toolbar
    - **Create course (3 steps)** `#/lead/create` — Step indicator, Form panel, Summary list, File attachment row
  - **Cohort analytics** `#/lead/analytics` — Stat, Table, Progress
- **Settings** `#/settings` (Educator, Course lead) — Checkbox group, Select, Segmented control
- **Help and information pages** `#/page/:slug` — Page header, Footer

## Journey: Complete a course and earn a certificate

Persona: Educator. Goal: Finish a course and download a certificate

1. **Find** (Neutral): Catalogue; Search
   - pai: Too many results to compare
   - opportunity: Saved filters
   - opportunity: Recommended by subject
2. **Decide** (Comfortable): Course detail
3. **Learn** (Neutral): Lesson player; Practice activity
   - pai: Practice opens on another site
   - opportunity: Say before the click that it opens elsewhere
   - opportunity: Sync completion
4. **Assess** (Uneasy): Assessment; Results
   - pai: Failing with no hint on what to revisit
   - opportunity: Link each wrong answer to its lesson
5. **Celebrate** (Delighted): Certificate

## Journey: Publish a course

Persona: Course lead. Goal: Create a course and release it to the catalogue

1. **Plan** (Neutral): Course management
2. **Build** (Neutral): Create course, step 1 and 2
   - pai: Reordering lessons is fiddly
   - opportunity: Drag and drop plus keyboard
3. **Review** (Comfortable): Create course, step 3
4. **Release** (Delighted): Course management; Cohort analytics
