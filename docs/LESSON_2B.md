# Lesson 5 — Family and Friends

Implementation date: 2026-12-12. Display renumbered to Lesson 5 at the owner’s request. Existing React/Vite project; published storage/route ID `lesson-2b` and route `#/lessons/lesson-2b` are retained so previous links and saved answers continue to work. The book’s original unit remains 2B. The original MP3s were uploaded to main before this work. The supplied detailed task specification is the source for exercise text; textbook pages 20–21 were not attached to this turn, so exact page-image correspondence is not claimed.

## Lesson content

1. Whose bag is it? Four illustrated students, four illustrated open bags, saved owner selections and an oral explanation. Keys/examples only in Teacher’s Mode.
2. Family and People: eight horizontal text-only pairs, three family-group diagrams and eleven other words. No images, photographs, icons or emojis in this block. All 30 terms have Russian translations and full example sentences. My Vocabulary has a separate Lesson 2B section; global search still searches all lesson sections without duplicates.
3. Regular and irregular plurals, five noun/verb comparisons, ten sentence transformations and eight correction items. Before possessive ’s.
4. Possessive ’s: theory, rules, apostrophe placement and contrast with is; eight phrase tasks, ten separately saved ’s meaning choices across eight sentences, eight corrections.
5. The Mystery Family Album: nine original character portraits, three generations, eight full-sentence questions, six speaker riddles, three oral learner riddles. James/Sophie both accepted for “Our daughter is seven”; Emma/Oliver can speak for both siblings. An expandable sticky reference keeps the tree available during answers, with horizontal scrolling and larger portraits on small screens.
6. Syllables and stress: 15 undivided words, separate syllable count and stress-number selections; original recording 2.04. Student cards show the same four stress-number choices for every word, without spelling fragments or a revealing number of buttons. Syllable divisions remain only in Teacher’s Mode; existing answer IDs and saved values are unchanged.
7. Possessive adjectives: full pronoun table, six linked examples, five short-form contrasts.
8. Grammar Challenge: twelve full-sentence corrections, each with a separate saved “already correct” choice. No automatic marking.
9. An International Family: original recording 2.05, three initial questions, 20 optional fact cells, eight T/F choices, five full-sentence answers. Missing audio facts can remain blank. A learner-controlled table-reviewed flag records completion without requiring invented facts.
10. Missing Information: three student cards, six missing fields; complete teacher cards and model questions hidden in Teacher’s Mode.
11. Family Interview: eight topic prompts, original learner questions and a 7–8 sentence oral report; no ready-made questions in student mode.

No homework, letter reading, translation challenge or extra post-listening plurals block was added.

## Warm-up vocabulary audit

The old dictionary was inspected before adding family vocabulary. Content words absent from its records were replaced with existing words, as requested:

| Requested | Familiar substitute |
|---|---|
| headphones | phone |
| football (object) | umbrella |
| T-shirt | purse |
| pencils | pens |
| tea | a cup of tea |
| bus ticket | bank card |

Descriptions use familiar literature, books, to enjoy, to paint, laptop, notebook, tea, school, park and existing transport expressions. Unlisted interests/coffee wording and read/take descriptions were rewritten with familiar have/enjoy/drink/paint expressions. Bag key remains **A Daniel, B Oliver, C Alice, D Emma**, with overlapping books/water/laptops. The bag atlas was visually inspected against the list: all four objects per bag are visible, D has two separate books, C has two pens, and there is no helmet.

## Persistence and teacher mode

All edits go through the existing `LessonProps.setState` → `updateLesson` → existing journal/outbox → `sync_lesson_answers` path. No custom storage, replacement learner ID, new account, SQL migration or auth change.

Lesson answers use stable `family-2b/v1/…` IDs within the existing `@vika/lesson/lesson-2b` record. The existing codec splits them into individual fields:

`answers:@vika/lesson/lesson-2b/~sync/answers/family-2b/v1/…`

The first edit also creates the ordinary record/name/step metadata; subsequent edits retain per-answer base revisions and mutation IDs. Text fields, bag choices, each ’s choice, stress number, T/F choices, listening-table cells, correct flags, oral practice flags and active navigation are preserved. “Already correct” is Vika’s opinion, not an automatic grade. No new Saved status: the existing server-acknowledged status remains authoritative.

`canTeach` comes from the existing app. The teacher toggle is local UI state gated by that value. Teacher notes are lazy loaded only when requested. Teacher notes include acceptable plural/wording variants, oral examples, full Missing Information cards and saved responses.

## Audio and source limits

Original root files, imported through Vite `?url` for root and GitHub project-prefix compatibility:

- `032_SO3_A1_SB_2B_Audio_2_04.mp3` — 66.528 seconds.
- `033_SO3_A1_SB_2B_Audio_2_05.mp3` — 115.344 seconds.

Each player has native pause/repeat seeking controls, a clear Russian recording label and a load-error state. No microphone, voice recognition in the product, synthetic speech or runtime AI API.

Audio playback tests and factual-key verification are separate checks. The audio-understanding tool could not expose audible input to the active model. The first local transcription-model download was blocked by Cloud network policy; the access confirmation did not complete and no settings changed. A second, offline PocketSphinx model distributed with its Python package was subsequently used successfully. No audio or learner data were uploaded. Teacher keys are grounded in that local transcription, with the supplied names used to resolve recognition spelling. They are explicitly labelled as locally prepared rather than an official publisher key; a disputed fact should be replayed. Mia’s short “eight” phrase was recognized ambiguously as “a” in the top hypothesis, with “eight” among the close alternatives; its age context supports eight. This residual transcription uncertainty is documented rather than presented as a perfect verbatim transcript. All other tasks have keys/model answers.

Pronunciation keys use normal careful speech. “Family” permits two or three syllables, first stressed; no automatic score is assigned.

## Changed files

- New lesson: `src/lessons/family/{Lesson2B,Controls,Warmup,Vocabulary,Plurals,Possessive,Detective,Pronunciation,Adjectives,Listening,Speaking,TeacherAnswers}.tsx`, `data.ts`, `model.ts`, `listeningKeys.ts`, `family.css`, `model.test.ts`.
- Registration: `src/lessons/registry.ts`.
- Vocabulary: `src/vocabulary/lesson2b.ts`, `model.ts`, `MyVocabulary.tsx`, `model.test.ts`.
- Artwork: `public/art/lesson-2b/{bags,family,students}.webp`, `README.md`.
- Tests: `tests/browser/family-lesson.spec.ts`, existing menu expectations in `tests/browser/platform.spec.ts` and four existing unit files, new two-context scenario in `tests/cloud/sync.spec.ts`.
- This document.

Previous lesson component/content files, existing dictionary source lists, existing art, homeworks, Supabase/auth/sync implementation and SQL migrations are unchanged. Existing unit tests were adjusted only where they assert the complete lesson-menu order or the former absence of example sentences in every dictionary entry.

## Validation

Results are recorded after the final verification run. Browser/SQL integration uses the existing local Supabase-route + PGlite harness, not a live learner account. This verifies compatibility, per-answer revisions and offline retry behavior without touching Vika’s real data. Physical iPhone and Russian network availability are outside these tests.

### Final results

- `npm test`: **114 tests in 27 files passed**.
- `npm run test:sql`: existing migration/integration, answer-level CAS/RLS/teacher and private photo-policy suites all passed.
- Browser regression (Family, old Lesson 4, Homework 4, My Vocabulary and platform): **27 scenarios passed** in the final combined run. Includes new lesson at 320/390/820/1440 px, saved answers after reload, paired word-card geometry, image-free vocabulary and teacher/learner disclosure.
- Existing Cloud/PGlite harness: **1 new two-context scenario passed**. It checks server-acknowledged Saving/Saved, independent fields, an offline edit surviving a failed offline reload and later reconnect, merge from a second browser, and unchanged old revisions/learner row.
- Production root build and project-prefix build passed. Existing bundle-size advisory remains.
- GitHub Pages project-prefix suite: **7 scenarios passed**, including both original audio files playing, advancing, pausing/seeking to 20 seconds and resuming, byte-for-byte media checks, all public assets and four hosting viewports.
- A direct comparison with the pre-change vocabulary model verified unchanged lists/IDs/translations/order for Trial (53), Lesson 0 (25), Lesson 1 (25), Lesson 2 (9), Lesson 3 (38), Lesson 4 (15).
- `git diff --check` passed.

No blocking implementation issue remains. Source caveat: the factual audio keys are developer-prepared from local recognition, not publisher-approved; the short Mia-age utterance has the recognition ambiguity described above. No claim is made to a perfect verbatim transcription, live production Supabase testing, or physical-device testing. No user passwords, IDs or saved data were changed.

### Display-number and listening-table follow-up

The site heading, main lesson picker/cards, lesson navigation labels, teacher notes label and My Vocabulary section now say **Lesson 5**. No saved record, answer ID, dictionary entry ID, route, artwork path or source recording was renamed. The block 9 table uses a fixed 110 px name column, four equally sized response columns and no-wrap row names. At narrow widths the existing stacked cards remain, with full names and no page-level horizontal overflow.

Follow-up validation: production build, all 114 unit tests, 11 browser scenarios (including equal-column geometry and no-wrap names at 320/390/820/1440 px) and the existing SQL-backed two-context offline/sync scenario passed. No source audio, answer IDs or auth/sync code changed.

### Listening moved to Homework 5 (2026-12-13)

The initial eleven-block version documented above has been updated: listening is now Task 1 of `#/homework/5`, with the original field addresses and MP3. The lesson contains ten blocks; Missing Information is 9 and Family Interview is 10. Transferred fields remain stored but are counted only in Homework 5. See `docs/HOMEWORK5.md` for the current transfer architecture and validation.
