# Homework 5 — Tasks 2, 3 and 4

2026-12-13. Added only the three supplied tasks below existing Task 1 at `#/homework/5`.

## Content and interface

- **Task 2. Family Riddles:** all ten approved sentences in their original order, with a separate free-text field beneath each. No dropdown, choice bank or answer hint.
- **Task 3. The Family Blog:** Olivia’s six approved paragraphs under “About my family”, with all twelve numbered gaps implemented as real inline text inputs. The seven-word bank is static and remains intact when words are reused. Both English and Russian instructions are displayed.
- **Task 4. The Secret Interview — Family Chat:** existing Emma portrait, name and Online label; pale grey Emma bubbles on the left and pale green Vika bubbles on the right. The supplied opening example is plain, non-editable text. All ten replies and the closing message are rendered immediately and never generated. Ten independent question textareas grow/shrink with their text and adapt on resize. There is no send button, microphone, runtime AI service or grading.
- The footer counts nonblank questions as `Questions completed: n / 10`. Whitespace does not count; incorrect grammar still counts as a filled response. It is not a score.
- One existing Teacher’s Mode toggle controls both the unchanged listening keys and the new lazy-loaded keys/examples. Other grammatically valid chat questions are explicitly accepted for manual review. Saved new responses can also be inspected by the teacher.

The approved prompts, replies, example and paragraph wording were preserved. The ten riddle answers (including “only child”) were checked against the existing Lesson 5 family dictionary, and all seven possessive adjectives are part of the existing lesson’s grammar. Supporting family/job/place/transport language uses the supplied context. Proper names and the supplied contextual wording were not replaced. No dictionary or lesson content was changed.

## Persistence and preservation of Task 1

New stable scalar IDs:

- `@vika/lesson/lesson-5-homework/v1/riddles/1` … `/10`;
- `@vika/lesson/lesson-5-homework/v1/blog/1` … `/12`;
- `@vika/lesson/lesson-5-homework/v1/chat/1` … `/10`.

The existing root setter, write-ahead queue, per-answer mutation/base revisions and `sync_lesson_answers` RPC save these 32 fields. Writes for new tasks do not call `updateLesson` on the family lesson at all. Task 1 continues to use its original `lesson-2b/family-2b/v1/listening/…` addresses; mixed patches preserve both sets. No migration, deletion, new learner ID, schema/auth/RLS or sync-core change.

The original listening component, its keys, and `033_SO3_A1_SB_2B_Audio_2_05.mp3` are byte-for-byte identical to main before this work. Its rendered section and teacher component call are unchanged. Only the overall homework progress calculation expands from 17 listening responses/activities to 49 for the complete homework; the listening subtotal remains exactly as before.

## Changed files

- `src/lessons/homeworkFive/HomeworkFive.tsx`: append the new navigation, tasks and teacher notes; retain Task 1.
- `src/lessons/homeworkFive/extensionsData.ts`: approved student content and stable field list.
- `src/lessons/homeworkFive/Extensions.tsx`: riddles, inline blog and auto-growing messenger fields.
- `src/lessons/homeworkFive/extensionKeys.ts`, `ExtensionTeacherAnswers.tsx`: teacher-only keys and saved-response review.
- `src/lessons/homeworkFive/model.ts`, `model.test.ts`: route new scalar fields separately, completion counting and preservation tests.
- `src/lessons/homeworkFive/homeworkFive.css`: scoped styling for the new tasks only.
- `tests/browser/homework-five-extensions.spec.ts`: phone/tablet/desktop, exact message order, input growth, persistence, counter, disclosure and layout.
- Existing `tests/browser/homework-five.spec.ts` and `tests/browser/family-lesson.spec.ts`: scope old listening-note assertions to their original panel now that a second teacher panel exists.
- `tests/cloud/sync.spec.ts`: new SQL-backed two-context offline/sync test with exact old-revision preservation.
- This report. Production build/playback results are appended after verification.

No production files in `src/lessons/family`, vocabulary sources, previous homework directories, auth, Supabase schema or sync implementation were changed.

## Final verification

- **119 unit tests in 28 files passed**, including all prior tests, 32 unique new fields, known family vocabulary, old listening summary preservation, immutable source data and exact new pending-field addresses.
- **9 browser scenarios passed**: the four viewport sizes 320/390/820/1440 for new tasks plus the existing Task 1 regression/student-gate cases. Verified all supplied Emma messages are present before input and unchanged after it, fixed sample read-only, no send button, inline gaps, persistent word bank, text-area growth/shrinkage, reload restoration and teacher keys/review.
- **1 SQL-backed two-context synchronization scenario passed**: server-acknowledged Saved, offline edits/reload/reconnect, independent new fields, shared chat counter and every original Task 1/lesson/homework revision unchanged. An initial run timed out during browser fixture setup under concurrent load; the isolated rerun with a 120-second fixture budget passed. No product code was changed to address that setup timeout.
- Final production **root and GitHub project-prefix builds passed**; existing bundle-size advisory only.
- **2 existing original-audio regression cases passed** under the project prefix, including actual play, pause, seek to 20 seconds, resume and byte-for-byte source checks. Homework 5’s original 2.05 player remains working.
- Original source comparisons: `Listening.tsx` SHA-256 prefix `50950e1c0463cf18`; `listeningKeys.ts` `0c3460e60f77afdb`; original 2.05 MP3 `e223148153fcdc92`. All three match the pre-change main exactly.
- `git diff --check` passed. Tests used local fixtures/SQL harnesses; no real learner data or passwords were changed.
