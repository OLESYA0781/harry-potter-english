> Reading and grammar Parts D–E have since moved to [Homework 6](HOMEWORK6.md), retaining their canonical answer keys. Lesson 6 now has eight blocks; its remaining grammar parts are A–C.

# Lesson 6 — The Great New Year's Competition

Expanded the existing Lesson 6 in place, retaining storage ID `lesson-6` and every `new-year/v1/gift/*` choice. The lesson remains first in the existing menu. No duplicate Lesson 6, Block 10, homework, authentication changes or database migration.

## Nine blocks

1. Existing five-part gift-shop warm-up: 12 illustrated gifts, eight hidden scripts, changeable/clearable saved choices, oral explanations, extra questions and personal present. The grandfather script now follows the new prompt exactly (“history and old books”). Teacher scripts remain independent of student reveals.
2. Eight illustrated competition words; seven shuffled word/picture matches with stable picture IDs; six oral riddles with independent reveal buttons and teacher scripts.
3. Verbatim BBC: Best Home Cook text from printed page 24; three saved True/False answers.
4. Four original New Year cake illustrations, Cake A–D only; oral descriptions, word support and seven discussion questions.
5. Original video exercises 2B/2C/2D: three winner-name fields, six participant matches and six binary choices. Printed material information only, no embedded media or playback controls.
6. Ten question words; coloured to-be/Present-Simple patterns and five comparisons; original page 25 Exercise 3A (six gaps); 12 Presenter's Notes full-question fields; original page 99 Exercise 1 (ten questions/answers, first is the printed completed example and nine are editable).
7. Three oral speaking cards with categories and a present question.
8. Audio 2.09 metadata; three matches, ten tickable Key Phrases; oral recall cards and a button temporarily hiding Parts A/B without losing answers.
9. Something Is Wrong!: the original user-supplied static cake-competition illustration and the approved oral instruction. The former Meet the Guests activities are completely retired. Teacher-only notes list all 13 approved oddities and English examples, accepting other observations.

A separate collapsible glossary contains all 23 approved English/Russian/example entries in two categories. My Vocabulary → Lesson 6 shows the same approved order. Earlier records (e.g. friendly/married) are reused with unchanged IDs and earlier lesson views; no duplicates differing only by a/an.

## Original sources

`Speakout_A1_Unit_2D_Lesson_6.pdf`, uploaded to main during implementation, contains printed pages 24, 25 and 99, Audio 2.09 audioscript and page 172 videoscript. These were read as text and visually checked. The initial reading/Grammar Bank fallback captions were replaced with the originals after the source arrived.

- Reading source is reproduced without simplification.
- Grammar Bank retains the exact word bank, all ten question/answer pairs, the first completed example, names Verona/Michael/Sheila/Kiera and email domway34@hetmail.ac.com.
- Video key from the provided videoscript: winners Suzie/Robin/Katie (any order); matches c/d/a/e/f/b; choices Best/Claudia/36/34/Italy/Manchester.
- Audio 2.09 key from the provided script: Judi=c, Dennis=b, Kenji=a; tick phrases 1/4/6/8/9/10. Teacher notes explain the differences “she/he” and “a daughter/two sons” and include the transcript.
- Page 24 1A role illustrations are newly created to match the supplied word list; their shuffled picture letters are intentionally local to the interactive exercise.

No new audio/video files, media players, synthetic speech or external media links. Old lessons retain their existing media.

## Saving and teacher visibility

65 new scalar fields use `competition-6/v1/*` inside the existing Lesson 6 record and existing individual server revisions. No lesson snapshot replacement or copying old answers to new IDs. Checkbox false is persisted; the tick activity counts once in progress, not as ten required true answers. Old eight gift fields remain on their original keys. Reveal/recall/navigation/dialog UI is local state.

Teacher mode reuses the site's existing `canTeach` permission and toggle pattern; source answer modules and guest facts are loaded lazily only for teacher notes. Student descriptions are never opened by the teacher toggle.

## Artwork and navigation

New competition/cake/party assets in `public/art/lesson-6/`. Party scene and portraits are regions of one consistently illustrated atlas, guaranteeing matching appearances. Source image files are preserved. All large art, including existing warm-up pictures, opens a full-screen native dialog with buttons/wheel zoom, mouse/touch pan, two-finger pinch, reset, Escape/close and focus/scroll restoration. No image re-encoding is used.

Desktop side menu and mobile block selector navigate exactly nine blocks. The glossary is separate. Scoped competition CSS keeps earlier lessons unchanged. Tables scroll inside their containers on phones.

## Changed files

- `src/lessons/competition/`: lesson shell, nine-block content, data, field controls/model, illustration viewer, teacher content/source keys, scoped styling and tests.
- `src/lessons/newYear/NewYearLesson.tsx`, `Art.tsx`, `data.ts`: reuse warm-up as Block 1, enable illustration zoom, restore the requested grandfather wording. Gift model/IDs remain untouched.
- `src/lessons/registry.ts`: updated existing Lesson 6 title/component/summary.
- `src/vocabulary/lesson6.ts`, `model.ts`, `MyVocabulary.tsx`: approved dictionary, deduplication and examples. `model.test.ts` permits examples for newly introduced Lesson 6 terms.
- `public/art/lesson-6/{competition,cakes,party}.png`: new illustration atlases.
- `tests/browser/competition.spec.ts`, existing warm-up browser/page tests: full lesson and regression coverage.
- `tests/cloud/sync.spec.ts`: new SQL-backed two-context offline test.

## Checks

133 unit tests passed before the source PDF arrived; the changed source/grammar/dictionary tests were rerun afterward (11 passed). Phone/tablet/desktop scenarios passed for all nine blocks, saving/reload, teacher hiding, artwork zoom, no media/automatic grades, glossary and no page overflow. Pinch/pan passed on a touch-enabled mobile context. SQL-backed two-browser synchronization passed, retaining old gift revisions and other homework. Final browser/source, project-path build and deployment results are reported with the PR.

After the uploaded source was integrated, the SQL offline test was repeated including Grammar Bank question 2; it passed and retained every pre-existing gift revision. Final production-path browser checks passed for the source reading, ten Grammar Bank questions, teacher video keys, artwork paths and Lesson 6 vocabulary. The touch viewer close control explicitly handles touch release as well as keyboard/mouse click so it remains responsive immediately after pinch/pan.

## Block 9 replacement — Something Is Wrong!

`lesson-6-crazy-new-year.png` (1672 × 941) was copied byte for byte to `public/art/lesson-6/crazy-new-year.png`; SHA256 `8d566cce3b82280126b1f5509055eccb782e0c09091a59d3681539aff5efead5`. No generation, crop or re-encoding. Full-width display uses the whole image and the existing full-screen viewer with zoom/pan, touch pinch and close. No exercise hotspots, annotations, hints, counters, timers, written fields or grading. The 13 bilingual teacher examples are lazy teacher-only content below the image. Existing internal block ID `party` is retained for navigation compatibility; it displays only Something Is Wrong! now.

Blocks 1–8, vocabulary, answer model, authorization, synchronization and previous lessons/homeworks are unchanged. Former guest facts/cards are removed from lesson code. The retired party illustration file is unused and was not deleted. New checks cover 390/820/1440px, original aspect ratio and PNG hash, viewer zoom/pan/close and touch pinch, hidden teacher notes and unchanged saved answers.

Block 9 replacement validation: production build passed; 11 selection/lesson-model unit tests passed; four browser scenarios passed (390/820/1440px plus touch pinch/close). Browser checks confirm the exact original PNG SHA256 and aspect ratio, full-width display, zoom/pan, 13 teacher-only notes, no oral-answer fields and unchanged stored grammar/gift/homework answers.
