# Lesson 7 — The Mystery of the Messy Room

## Scope

Warm-up followed by exactly ten blocks, plus a separate Lesson 7 dictionary. No Homework 7. The later user corrections restrict the randomizer to exactly **15 pictures**, all from previous lessons, with no prepositions and no Lesson 7 vocabulary. The full approved Lesson 7 dictionary is retained.

## Sources

`Lesson_7_Source_Pages.pdf` contains printed pages 28, 29, 30, 31, 89, 100, 101 and 128. `sources/lesson-7/source-pages.txt` is an extracted audit copy. The first five original scanned image streams are extracted directly into `public/art/lesson-7/source-00*.jpg`; original photographs are displayed by viewport cropping, without generating substitutes. Page 128 is rendered as a local PNG for its colour exercise. The eight complete favourite-thing posts are transcribed verbatim, with line wraps normalized. Questions follow those posts.

Page 30 has **one** desk photograph, not two. The interface therefore asks the original question about that photograph instead of inventing a second desk. The Sandy/computer tick is the printed given example.

All seven original MP3 files supplied by the user are connected via Vite asset imports: 048/3.01, 049/3.02, 050/3.03, 051/3.04, 052/3.05, 056/VB3.01 and 057/VB3.02. No synthetic audio, external media links or microphone. The supplied PDF has no audio transcripts or listening answer key. Desk-listening facts and VB3.02 answers are therefore left for the teacher to verify from the recordings; no guessed key is shown. Grammar Banks 100–101 inform the grammar references; no unrequested extra practice blocks were added.

## Implementation

- `src/lessons/messyRoom/`: lesson shell, content, teacher notes, illustrations/zoom, reusable movement board, object and progress model, listening imports, hotel story and tests.
- `src/components/randomizer/`: reusable shuffled queue/session logic and React warm-up.
- `src/vocabulary/lesson7.ts`, `model.ts`: approved translations/examples, new lesson membership, canonical word reuse; prior IDs and prior lesson displays remain intact.
- `src/lessons/registry.ts`: first lesson entry. Existing lesson IDs are unchanged.
- `tests/browser/lesson-seven.spec.ts`: phone/tablet/desktop navigation, no page overflow, reload, teacher hiding, room zoom/switch, movement, hotel events, cup award and actual original audio playback/seek. Mouse and touch tests check that moves are committed only at release.
- `tests/cloud/sync.spec.ts`: SQL-backed two-context offline merge test, retaining old lesson fields and revisions.
- Existing catalogue unit assertions are updated only for the newly inserted first lesson; earlier exercises are unchanged.

## Artwork

All art is local. `hotel-atlas.png` has six main characters, two additional contestants, three cakes, the new cup, reception, lost-property counter, competition hall and closed present. `hotel-scenes.png` supplies empty-surface reception/lost-property/competition backgrounds, so decorative background objects cannot remain behind after an actual object is moved. `room.png` is the shared reference/room-comparison furniture plate. `rooms-atlas.png` contains six coloured hotel rooms. `object-atlas.png` contains transparent object sprites. `furniture-atlas.png` illustrates furniture and distinctions such as table/desk and single key/key set. `randomizer-15.png` contains the 15 agreed previous-lesson scenes and the initial gift. The larger superseded randomizer artwork was **not added** to the repository.

Reference/comparison room object placements are explicit vector compositions over the illustration so stated differences stay deterministic. Zoom supports mouse wheel, controls, dragging, pinch and full-screen switching between Emma/Jack. No difference counters or hotspots.

## Saving and gameplay

The existing lesson adapter and per-answer field splitter are used under `@vika/lesson/lesson-7`, with stable `messy-room/v1/` answer IDs. Written answers, navigation, randomizer queue/history/current cursor, dialogue index, stage, guest assignments, events, open containers, winner, completion and **each object placement separately** use the current synchronization/outbox. Pointer movement is local transient state; only release or a completed tap action writes a placement.

Every hotel object has a unique ID, immutable owner and one placement. Containers reference those IDs; moving a container changes the effective room of its contents without making copies. Cycle checks reject self/nested-container loops. Story events relocate existing objects once. The current competition cup has an ID distinct from King Cat’s old prize. Any contestant may win. Continue buttons acknowledge discussion, not correctness. Teacher controls allow stage/event selection, repeat, relocation and confirmed room/game reset. Reset does not touch other lesson answers.

## Verification

Final build, unit, browser and SQL-backed synchronization results are recorded in the PR and completion report. No production database migrations or authentication changes.

### Final results

- Production build with `/harry-potter-english/` base: passed.
- Full unit suite: 147 tests in 33 files passed.
- Lesson 7 browser suite: six scenarios passed at 390 / 820 / 1440 px, including actual playback/pause/seek of seven recordings, mouse/touch release-only persistence, room viewer and complete hotel flow.
- SQL-backed two-context offline synchronization: passed, including unchanged pre-existing revisions and original student row.
- GitHub Pages production-prefix test: passed; all seven served MP3 bodies match their original source bytes and the hotel-scene CSS resolves under the project prefix.
- Existing eight lesson dictionary display projections: unchanged.
- No missing textbook pages or requested audio remain. Audio transcripts and authoritative desk-listening/VB3.02 keys were not supplied; these are explicitly left for teacher review from the original recordings.

### Created files

- `docs/LESSON7.md`
- `public/art/lesson-7/furniture-atlas.png`
- `public/art/lesson-7/hotel-atlas.png`
- `public/art/lesson-7/hotel-scenes.png`
- `public/art/lesson-7/object-atlas.png`
- `public/art/lesson-7/randomizer-15.png`
- `public/art/lesson-7/room.png`
- `public/art/lesson-7/rooms-atlas.png`
- `public/art/lesson-7/source-000.jpg`
- `public/art/lesson-7/source-001.jpg`
- `public/art/lesson-7/source-002.jpg`
- `public/art/lesson-7/source-003.jpg`
- `public/art/lesson-7/source-004.jpg`
- `public/art/lesson-7/source-128.png`
- `sources/lesson-7/source-pages.txt`
- `src/components/randomizer/Randomizer.tsx`
- `src/components/randomizer/model.ts`
- `src/lessons/messyRoom/Activities.tsx`
- `src/lessons/messyRoom/Art.tsx`
- `src/lessons/messyRoom/ArtViewer.tsx`
- `src/lessons/messyRoom/Board.tsx`
- `src/lessons/messyRoom/Controls.tsx`
- `src/lessons/messyRoom/Hotel.tsx`
- `src/lessons/messyRoom/Lesson7.tsx`
- `src/lessons/messyRoom/MoveObjects.tsx`
- `src/lessons/messyRoom/Teacher.tsx`
- `src/lessons/messyRoom/data.ts`
- `src/lessons/messyRoom/hotelData.ts`
- `src/lessons/messyRoom/lesson7.css`
- `src/lessons/messyRoom/model.test.ts`
- `src/lessons/messyRoom/model.ts`
- `src/lessons/messyRoom/randomizerArt.json`
- `src/lessons/messyRoom/randomizerEntries.ts`
- `src/vocabulary/lesson7.ts`
- `tests/browser/lesson-seven.spec.ts`
- `tests/pages/lesson-seven.spec.ts`

### Modified files

- `src/lessons/family/model.test.ts`
- `src/lessons/homeworkOne/model.test.ts`
- `src/lessons/lostBag/model.test.ts`
- `src/lessons/mysteryHouse/model.test.ts`
- `src/lessons/newYear/model.test.ts`
- `src/lessons/presentSimple/model.test.ts`
- `src/lessons/registry.ts`
- `src/vocabulary/model.test.ts`
- `src/vocabulary/model.ts`
- `tests/cloud/sync.spec.ts`

### Native touch follow-up

A seventh browser scenario exercises native CDP two-finger pinch and one-finger pan at 390×844, then closes the viewer by touch. It exposed a suppressed synthetic click after a gesture; the close button now handles touch pointer release directly, consistent with the site's existing image viewer. The native pinch/pan/close regression passed.
