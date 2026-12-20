> This initial warm-up report is superseded by [the complete Lesson 6 report](LESSON6_COMPETITION.md). The existing Lesson 6 and saved gift IDs are retained.

# Lesson 6 — The Perfect New Year’s Present

The new lesson appears first in the existing lesson menu. Its only block is the oral warm-up; no homework or later lesson material is created.

## Activities

1. New Year's Shop: all 12 numbered gifts and English descriptions are visible immediately. Original generated 4 × 3 atlas shows the specified colours and quantities, including two books, small white headphones and large black headphones.
2. Eight illustrated relatives: descriptions are initially absent from the student DOM. Each button opens/closes its own description; opening another closes the previous one. Selecting, changing or clearing a gift is ungraded. A thumbnail appears in the character card; the storefront marks assignments in neutral gold without removing gifts. Duplicate choices are permitted for discussion.
3. Explain your choice: both requested oral examples, no text fields.
4. Ten oral questions, initially hidden behind a toggle.
5. A present for me: the requested oral instruction, no sample questions or written fields.

Teacher notes use the existing `canTeach` permission and toggle pattern, show all eight scripts and correct gifts, remaining gifts 2/4/8/10 and ten possible discussion answers. Teacher visibility is independent of student reveal state. No microphone, audio recording, TTS, automatic checking or correctness feedback is added.

## Vocabulary review

Checked `src/vocabulary/entries.json`, `sharedLessonTerms.ts`, `lesson3.ts`, `lesson4.ts`, `lesson2b.ts` and previous lesson/exercise content. Core family words, places, colours, transport and grammar are reused. `digital designer` and `expensive` are absent from the shortened dictionary but appear in the existing Lesson 4 blog and Homework 3, so the supplied descriptions are preserved. `on foot` appears in Lesson 1. `interesting`, coffee and computer games also occur earlier.

Optional unfamiliar `history` is replaced with `London`: “He likes London and old books.” The supplied gift-identifying terms headphones, backpack, handbag and pencil case remain because their colour/size contrasts are integral to the requested matching task; each has a clear illustration. No dictionaries are changed or expanded.

## Storage

Lesson ID `lesson-6`; eight scalar keys `new-year/v1/gift/<relative-id>`. The existing lesson record codec maps them to individual revision paths `answers:@vika/lesson/lesson-6/~sync/answers/new-year/v1/gift/<relative-id>`. Clear selection is the empty string, synchronized through the existing offline queue. Revealed descriptions, discussion toggle and teacher toggle are local UI state and reset closed after page reload. Progress counts filled choices, not correctness.

No existing lesson storage ID, authorization, Supabase schema or migration changes. Previous content and dictionary files remain untouched. Existing unit tests that asserted the complete lesson order now include Lesson 6 first and preserve the relative order of every older lesson.

## Files

- `src/lessons/newYear/`: component, data, illustration helpers, selection model, teacher notes, scoped CSS and unit tests.
- `src/lessons/registry.ts`: register Lesson 6 first.
- `public/art/lesson-6/presents.png`, `relatives.png`: two consistent illustration atlases (CSS sprites, original generation files preserved).
- `tests/browser/new-year.spec.ts`: phone/tablet/desktop, visibility, selection/clear/reload, teacher notes and menu order.
- `tests/cloud/sync.spec.ts`: append one SQL-backed two-context offline/reload/clear test with per-answer revisions and old progress preservation.
- Five existing unit test files: update only lesson-order expectations.

The shared My Vocabulary navigation now falls back to the existing vocabulary index for a lesson without its own dictionary (this revision-only warm-up). All previous lesson dictionary links retain their existing destinations. No empty Lesson 6 vocabulary is created.

Fresh character cards show only portrait, relationship and reveal button; the gift selector appears with the revealed description. Previously saved choices remain visible as thumbnails so they are not lost when another script is opened. Selecting a different character closes only the other script, never erases its chosen gift.

## Validation

- Root production build passed; project-path production build passed (existing large-bundle advisory remains).
- All 128 unit tests passed (30 files), including six new selection/codec/key tests.
- Browser tests cover 320/820/1440px: all 12 gifts, all eight reveal/close controls, accordion behavior, selection/change/clear, reload restoration, teacher notes, questions toggle, no text inputs/audio/grading, no page overflow and first-menu position.
- SQL-backed two-context test covers server acknowledgement before Saved, offline durable queue and reload, independent answer revisions, selection clear propagation, learner teacher-mode gating and unchanged old lesson/homework revisions. An initial run during concurrent full tests exceeded its 120s setup/runtime limit; the isolated rerun passed.
- GitHub project-path browser test verifies both PNG URLs, rendered sprite asset paths, teacher visibility independent of student reveal state and the vocabulary-index fallback.
- Artwork reviewed at full size and phone screenshots inspected. Narrow screens use an image/name row to keep “headphones” readable without splitting the word.
