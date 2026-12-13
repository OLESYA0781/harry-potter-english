# Homework 5 — Family and Friends

2026-12-13. Route: `#/homework/5`. Appears first in the existing homework menu.

## Scope

Task 1 reuses the entire former Lesson 5 / book Lesson 2B listening activity: the original 2.05 recording, Part A (3 written answers), Part B (20 fact cells for Mia/Jessica/Justin/Emma/David, with unmentioned facts optional), Part C (8 True/False choices), and Part D (5 written answers). Existing table geometry, mobile cards, native audio controls, teacher keys, and table-reviewed checkbox are retained. The wording follows the supplied instructions. There is no automatic scoring and no additional task.

The lesson now has ten blocks. Speaking — Missing Information is block 9; Final Speaking — Family Interview is block 10. The listening activity is absent from lesson navigation/rendering and from its progress requirements. A saved active block of `listening` opens Missing Information without rewriting that saved navigation value. Other lesson activities are unchanged.

## Saved-answer preservation

The new homework uses the original canonical source fields, not copied answers or new defaults:

`answers:@vika/lesson/lesson-2b/~sync/answers/family-2b/v1/listening/...`

`homeworkFive/model.ts` reads the existing family lesson via `readLesson` and applies only listening-field patches through `updateLesson`. The existing codec, durable queue and `sync_lesson_answers` continue to assign each answer its own revision/mutation ID. Older offline clients and the new homework therefore address the same answers. No data migration, field deletion, ID replacement, auth change or database/schema change occurs.

The lesson summary no longer counts listening work. Homework completion counts sixteen written/choice responses plus the existing table-reviewed flag; optional unmentioned facts do not prevent completion. Old listening facts remain stored in the original lesson record, including any empty cells, even though that block is no longer displayed in the lesson.

## Architecture

- `src/lessons/homeworkFive/HomeworkFive.tsx`: a normal homework page with one named Task 1 section and Part A–D navigation. Additional sections can be appended when supplied; no future task placeholders were added.
- `src/lessons/homeworkFive/model.ts`: source-field read/write adapter and homework-only summary.
- `src/lessons/family/Listening.tsx`: one reused activity, not a duplicate implementation.
- Existing `FamilyContext`, form controls, lazy `TeacherAnswers` and `canTeach` gate are reused. The main App passes its existing progress state and setter, exactly as for other homeworks.
- `src/lessons/homeworkCatalog.ts` and `src/App.tsx`: existing menu/route registration.
- Lesson edits are limited to removing the listening block, excluding transferred work from its summary, resolving old saved navigation, and numbering the final speaking sections 9/10.
- The original MP3 remains `033_SO3_A1_SB_2B_Audio_2_05.mp3`. No audio generation or external service is used.

Previous homework content, vocabularies, answer IDs and lessons 0–4 are unchanged. Existing test changes only update menu expectations and move listening-specific tests to the new route. The earlier teacher-key transcription caveat remains documented in `docs/LESSON_2B.md`.

## Verification

Unit checks cover reuse of seeded original answers, immutable old data, exact canonical pending-field addresses, independent revisions and completion without filling unmentioned facts. Browser checks cover all four parts, old-answer restoration, new text/table/choice restoration after reload, no lesson duplicate, 9/10 numbering, first menu position, teacher/student disclosure and phone/tablet/desktop geometry. The existing SQL-backed cloud harness checks two independent contexts, offline recovery, old revisions and server-acknowledged Saved. Production project-prefix tests verify actual playback, pause/seek/resume, original MP3 bytes and the correct new route.

Final command results are appended below. These use test data and the existing SQL/route harness; no live learner answers are modified during tests.

### Final results

- `npm test`: **116 unit tests in 28 files passed**.
- Production root and `/harry-potter-english/` builds passed (existing bundle-size advisory only).
- **17 browser scenarios passed**: all remaining lesson blocks, Homework 5, Homework 4 regression, menu order and teacher/student gates; 320/390/820/1440 px where applicable.
- **1 new SQL-backed two-browser cloud scenario passed**: original revisions retained, Saved only after acknowledgement, offline reload/reconnect, independent-field merge and unchanged old homework/grammar fields.
- Project-prefix checks: **both original recording play/seek/resume checks and public-file byte integrity passed**; **four general hosting viewports passed on recheck**. The initial general desktop hosting scenario exceeded its default 30-second limit under concurrent load; rerunning that existing hosting subset with a 90-second test budget passed. No lesson code was changed to address that timing issue.
- `git diff --check` passed. No live learner account, real passwords, production schema or saved answers were used for testing.
