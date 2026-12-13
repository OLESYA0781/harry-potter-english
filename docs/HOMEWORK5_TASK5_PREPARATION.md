# Homework 5 Task 5 preparation

The approved Russian instructions and a reusable full-viewport image viewer are prepared in `src/lessons/homeworkFive/MagicalFamily.tsx` and `ImageViewer.tsx`.

The original illustration is visible inline in the conversation but is not available as an attachment file in this workspace. Do not generate, crop, re-encode or substitute an image. Task 5 is deliberately not mounted or published until the exact supplied JPG/PNG file is available.

After receiving the file, copy its original bytes into `public/art/homework-lesson-5/`, append `MagicalFamily` after Task 4 in `HomeworkFive.tsx`, and pass its URL through the existing base-path asset helper. No answer keys, completion flags or progress changes are needed for this oral task.

The development-only fixture `tests/fixtures/magical-family.html` uses an existing project image strictly to exercise viewer gestures; this is not the Task 5 illustration and is not included in production builds.

Viewer: original aspect ratio, full-width thumbnail, native modal dialog, close/Escape and focus restoration, buttons/wheel/keyboard zoom, mouse/touch pan and two-pointer pinch, resize clamping, body scroll restoration. No image processing or canvas.

Checks: production build passed; 3 geometry unit tests passed; 4 browser scenarios passed (320/820/1440px with zoom/pan/reset/close/Escape, plus mobile two-finger pinch and touch pan). These verify the viewer using the development fixture, not the unavailable original illustration. Previous homework components and answer persistence files are unchanged.
