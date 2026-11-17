# Mark a response (fuller example): planning

## Information architecture

- **Marking queue** `/queue` (Marker) — App header, Table, Pagination
  - **Mark a response** `/queue/:id` (Marker) — Page header, Progress, Callout, Mark entry (new), Textarea, Button
  - **Moderation overview** `/moderation` (Supervisor) — Stat, Table

## Journey: Mark a queue of responses

Persona: Marker. Goal: Record accurate marks for every response in my allocation

1. **Open** (Neutral): Marking queue
2. **Mark** (Neutral): Mark a response
   - pai: Free-text marks allow values outside the scheme
   - pai: Out-of-range marks are only found in moderation, days later
   - opportunity: A mark field that knows the maximum and says what is allowed
   - opportunity: Keyboard-first entry with no mouse
3. **Next** (Delighted): Mark a response
