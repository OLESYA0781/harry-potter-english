# Homework 6 — The Great New Year's Competition

Homework 6 is first in the existing homework list and has exactly eight main tasks. It uses the existing account, root progress, per-answer RPC revisions, offline journal and teacher permission. No schema migration, ID replacement, data copying or deletion.

## Tasks and original materials

1. BBC Best Home Cook: existing full page 24 text and three True/False selections; add independently saved corrections shown only for False. Hidden correction text remains stored when switching to True.
2. All twelve Presenter's Notes prompts and full-question fields, transferred from Lesson 6 grammar Part D.
3. Original page 99 Exercise 1, all ten question/answer pairs and original word bank. The first is the supplied completed example; nine original fields remain editable.
4. Twelve Missing Questions mini-dialogues, exactly as supplied, with no word bank, auxiliaries list, answer options or hints.
5. Twelve Presenter's Mistakes sentences, unmarked and ungraded, with full-sentence fields.
6. Complete original In the family article plus the three requested parts only: A has 15 notebook questions and no fields/checklist; B has ten True/False selections with preserved conditional corrections; C has ten inline family-word fields. No Part D or interview. The illustrated Toronto bakery has five adult family workers, cakes/bread/sandwiches/pizzas, light New Year decorations and no names/ages/relationship labels; it opens the existing zoom/pan/pinch viewer.
7. Complete original Homework 4 listening, Workbook 1C page 8, 3A/3B/3C, photographs, Student Card, six written questions, original players 1.08 and 1.09, teacher keys and saved-response review. The original source component JSX and its audio/photo helper implementation were extracted without changing their content.
8. Complete original An International Family listening from Homework 5, all A–D, table/optional facts, True/False, full answers, existing review flag, recording 2.05 and existing teacher keys/saved responses. The underlying `family/Listening.tsx` and audio file are unchanged. Homework 5 had no other listening tasks.

Original content is from `sources/homework-6/student-book-p24.txt`, `student-book-p99.txt` and `workbook-p15.txt`, added to main while work was in progress. Existing changes were retained during the fast-forward. The Baxter article is reproduced completely, joining only layout line wraps; a unit test compares it with the original right-hand source column. No invented replacement text. The supplied advanced Tasks 4/5 and Baxter A/B/C exercises follow the user's expanded specification rather than substituting the shorter Workbook exercise variants.

## Canonical storage addresses

| Work | Existing address retained |
| --- | --- |
| Task 1 True/False | `answers:@vika/lesson/lesson-6/~sync/answers/competition-6/v1/reading/tf/<n>` |
| Task 2 | same lesson record, `competition-6/v1/grammar/notes/<n>` |
| Task 3 | same lesson record, `competition-6/v1/grammar/bank/<n>` |
| Task 7 | `answers:@vika/lesson/lesson-4-homework/v1/wb8/...` |
| Task 8 | `answers:@vika/lesson/lesson-2b/~sync/answers/family-2b/v1/listening/...` |
| New responses | independent scalar root fields `answers:@vika/lesson/lesson-6-homework/v1/...` |

57 new scalar fields cover Tasks 4/5, reading corrections and Baxter responses. Existing source adapters are reused directly. Source fields remain physically stored in their original records, including original server revisions. No eager migration runs on page load. New False/True correction fields are never cleared on hide. Table facts not present in the recording remain optional as before.

Lesson 6 has eight remaining blocks after removing reading; grammar retains only A–C. Source field definitions remain available to Homework 6 but are excluded from the lesson completion summary. Homework 4 retains reading, grammar, writing and Emma's letter; Homework 5 retains riddles, blog, chat and magical-family speaking. Remaining visual part/task numbering is contiguous while all existing section IDs and answer keys remain unchanged. Other exercise content and dictionaries are unchanged.

## Media

No generated or replacement audio. Original MP3 hashes:

- Workbook 1.08: `cc67b4eb88210fc4a453b663a8a98184cb9d8b1747294ef1efd855c7a135c2c8`
- Workbook 1.09: `f307e44b14853a4b418ed750b6a2c2e231d0316117511c8f63ac5c7541da8c66`
- Student's Book 2.05: `e223148153fcdc927e4481d90a06c2f4b015a193beb3998329aafd232b909212`

All three original players were tested for actual playback, pause, seek to ten seconds and resume. Original photographs and their choice interaction are retained.

## Files

- `src/lessons/homeworkSix/`: homework shell, supplied content, original Baxter article, teacher examples/rules, canonical field adapters, progress model, scoped CSS and tests.
- `src/App.tsx`, `src/lessons/homeworkCatalog.ts`: existing route and first-menu entry.
- `src/lessons/competition/Activities.tsx`, `CompetitionLesson.tsx`, `data.ts`, `model.ts`, `TeacherContent.tsx`: extract/reuse transferred activities; remove only moved UI/teacher sections; count remaining lesson work.
- `src/lessons/homeworkFour/Listening.tsx`: unchanged extracted listening content. Original homework/model/teacher/letter files remove transferred UI and renumber remaining headings; original key access remains available.
- `src/lessons/homeworkFive/`: remove listening UI, keep canonical adapter, renumber remaining headings/navigation and count remaining written work.
- `public/art/lesson-6/baxter-bakery.png`: new requested bakery illustration.
- Model and browser/page regression tests: adjusted for new owners and visual numbering. `tests/cloud/sync.spec.ts`: new SQL-backed two-context offline migration-preservation scenario.

## Verification

- 139 unit tests passed (32 files), including source text equality, field uniqueness, immutable edits and retained canonical addresses.
- Four browser scenarios passed: complete eight-task workflow at 390px, tablet/desktop checks at 820/1440px, reload persistence, conditional correction retention, notebook-only A, exactly A/B/C for Baxter, teacher hiding, artwork viewer, source removal/renumbering and no horizontal page overflow.
- All three original recordings actually played and sought successfully.
- SQL-backed two-browser test passed: old answers are visible in Homework 6; offline new fields and an old Grammar Bank field merge with online changes to both original listening stores. Corrections survive True/False changes. All untouched pre-existing field revisions remain identical, including gifts and other homework. Only the original student row is used; no duplicate source copies appear.
- Production build with the GitHub Pages project path passed. The production preview test passed: original audio URLs resolve under the project prefix and all three served MP3 files are byte-identical to their source files; canonical answers survive reload.

## Notebook and numbering update

Task 5 is now completed in the notebook: its twelve sentences and teacher keys are unchanged, and input fields are removed. Existing stored `mistakes/*` answers remain readable and are not deleted; these fields no longer count toward online completion. Baxter Part A explicitly displays decimal question numbers, as does Task 5. The mobile browser workflow verifies visible list numbering and no Task 5 inputs.
