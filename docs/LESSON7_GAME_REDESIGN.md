# Lesson 7: illustrated game scenes (Blocks 3 and 10 only)

## What changed

- Student placement selectors, coordinate panels, labelled furniture buttons and object cards are removed.
- `Board.tsx` now renders a layered illustrated scene, individual transparent object images and a picture-only inventory directly underneath. Mouse and native touch support free release coordinates; tap-to-pick/tap-to-place is also available. Movement is transient until release.
- `sceneGeometry.ts` defines separate geometry for the practice room and nine hotel scenes. Placement semantics come from the release point and furniture/object geometry. Desk surface, below, behind and foreground occupy different regions/depths. Clipped furniture foreground layers occlude objects behind/under them. Surface hints appear only during manipulation.
- Clicking a container or an actual drawer opens its enlarged illustrated interior. Items remain unique instances; storing, taking out, nesting, closing and reopening retain their individual placement fields. A carry bag transports the same item between rooms.
- `HotelMap.tsx` provides illustrated room/door navigation and free-room selection, locks for later story sections and occupant portraits. There is no student room dropdown. Guest inventories are scoped to that guest, requested supplies and genuinely carried items.
- Eight independent transparent character PNGs use separate head/arm/body masks plus eye, mouth, greeting, surprise, joy and celebration animation layers. They are not framed portraits or a whole-picture sway. Motion reduction is respected.
- The competition is a staged scene with a presenter, judge, organiser, last year's winner, three contestants next to three transparent cakes, and the actual movable current cup. Dropping the cup on a contestant gives that same cup to the chosen winner. There is no correctness test. Real CSS confetti and character reactions celebrate the choice.
- Full-screen scenes keep the same React instance and coordinates. Existing task/item/container IDs, per-answer Supabase synchronization and offline queue remain in use. No auth, schema or hosting changes.

## Compatibility

No saved answers are deleted or rewritten during loading. Legacy manual-target placements have a **pure display projection** into the relevant scene geometry; the original persisted value stays unchanged until the user actually moves that item. New placements add optional version/depth/carry metadata to the same canonical field. Existing container references, assignments, stages, history, completion and winner fields remain usable. The old cup and current cup remain different IDs.

The approved instruction file, hotel dialogue file and all unaffected Lesson 7 blocks were SHA-256 checked against the pre-change copies: unchanged. Earlier lessons/homework and dictionary files were not edited.

## Code and assets

Changed: `Board.tsx`, `Hotel.tsx`, `MoveObjects.tsx`, `model.ts` under `src/lessons/messyRoom/`. New: `GameArt.tsx`, `HotelMap.tsx`, `sceneGeometry.ts`, `sceneGeometry.test.ts`, `gameObjectSizes.json`, `gameScenes.css`.

`public/art/lesson-7/game/` contains individual transparent object/character PNGs, enlarged open-container art, separate six-bedroom WebP files, distinct reception/lost-property/hall backgrounds and the illustrated hotel map. Existing lesson atlases are retained for the unchanged blocks.

Tests updated only for the replaced UI: `tests/browser/lesson-seven.spec.ts`, the Lesson 7 scenario in `tests/cloud/sync.spec.ts`, and `tests/pages/lesson-seven.spec.ts`. New browser coverage: `tests/browser/lesson-seven-scenes.spec.ts`.

## Browser evidence

All captures are actual Playwright/Chromium renders, not design mockups. Desktop: 1440px. Phone: native touch context at 390px. Fixed platform chrome is hidden only while capturing a game element, to avoid it covering the screenshot when scrolled.

- [Block 3 with placed objects](screenshots/lesson7-redesign/01-block3-placed.jpg)
- [Opened container with a stored passport](screenshots/lesson7-redesign/02-open-container.jpg)
- [Hotel map](screenshots/lesson7-redesign/03-hotel-map.jpg)
- [Reception](screenshots/lesson7-redesign/04-reception.jpg)
- [Blue room](screenshots/lesson7-redesign/05-blue-room.jpg)
- [Red room](screenshots/lesson7-redesign/06-red-room.jpg)
- [Green room](screenshots/lesson7-redesign/06-green-room.jpg)
- [Purple room](screenshots/lesson7-redesign/06-purple-room.jpg)
- [Yellow room](screenshots/lesson7-redesign/06-yellow-room.jpg)
- [Pink room](screenshots/lesson7-redesign/06-pink-room.jpg)
- [Lost and Found](screenshots/lesson7-redesign/07-lost-and-found.jpg)
- [Competition after the cup handoff](screenshots/lesson7-redesign/08-competition-winner.jpg)
- [Phone: Block 3](screenshots/lesson7-redesign/09-phone-block3.jpg)
- [Phone: map](screenshots/lesson7-redesign/10-phone-map.jpg)
- [Phone: reception](screenshots/lesson7-redesign/11-phone-reception.jpg)

## Validation

- Full unit suite: 152 tests passed, including geometry, cycle rejection, canonical field storage and old-value preservation.
- Combined Lesson 7 browser suites: 10 scenarios passed. Actual manipulation, item uniqueness, container close/reopen persistence, visual room navigation, guest-only belongings, transfer between rooms, real cup dragging, full-screen coordinate stability, reload and native touch are exercised.
- SQL-backed two-context offline merge scenario passed with pre-existing answer revisions unchanged.
- Production build and project-prefix media/scene checks are run before release.
- All seven original audio tracks and unrelated Lesson 7 blocks remain covered by regression checks.

Cloudflare Pages is the existing GitHub integration for `vika-english`. Deployment is confirmed through its GitHub check-run for the merged main commit. Direct HTTP access to `pages.dev` from this execution environment returns the environment proxy's 403, so post-deploy network verification uses Cloudflare's own check result; browser interaction checks use the built/local application.

## Dialogue display update

Block 10 now displays the current English line immediately on entry, on Previous/Next, when changing a guest/event/owner/participant, and when replaying a dialogue. The “Listen to your teacher.” placeholder is removed. Optional Hide/Show message remains available, without placeholder text. Dialogue wording, saved line indices, objects and other blocks are unchanged. The hotel browser workflow checks immediate lines, next/previous, optional hiding and the next guest's automatic line.
