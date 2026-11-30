# Homework — Lesson 4

## Sources and scope

- Student's Book page 19, Exercise 5D: exact shared source text from `countries/data.ts`, all four introductory blog paragraphs, May/June/July, six bold adjective occurrences, five unchanged sentences. Source blog photographs/captions are reused from the existing verified lesson assets. Only Exercise 5D is removed from the main lesson's Reading block; the blog and all other tasks remain.
- Grammar Bank page 96, Exercise 3: exact Alex/Bridget conversation, unchanged word box and all numbered positions 1–13. Position 1 is the original prefilled ’s example; positions 2–13 remain independently editable. Exercises 1–2 and the reference remain in the main lesson. No added grammar reminders, examples or learner hints are included.
- Workbook page 8, Lesson 1C: user screenshot 1000026996.jpg, Exercise 3 A/B/C only. Original instructions, Student Card fields and six printed answers retained. Four other page activities are excluded.
- Workbook page 5, Lesson 1A: user screenshot 1000026995.jpg, right-hand Writing column only, Exercises 8A/8B/9. Original eight chat messages retained, including all original mistakes and missing punctuation. The six numbered table gaps and six prefilled cells retain their original positions. Exercise 9 keeps Meera, Patrick, Nina and their exact home/current locations. No sample dialogue is shown to the learner.
- The user's screenshots were cross-checked against the exact corresponding printed pages in the publisher's original free sample: https://www.pearson.pl/fileadmin/poland/english/Documents/Paczki_plikow_PDF/9781292407340_-_Speakout_3e_A1_WB.pdf . PDF zero-based indices 5 and 8. Unrelated exercises visible on those pages, especially Exercise 7 and its audio 1.04, are not included.

## Original photograph source — resolved

The user supplied `Homework_Lesson_4_pages.pdf` during implementation. SHA-256: `79d5e407b5efbfbf1c6d3b451dfa3639333695ded53a717bb7fc54e1c4f35143`. Four PDF leaves were checked visually and by their printed numbers: 19, 96, 8 and 5. The newly available PDF resolves the earlier image-file/network limitation. No additional network approval or source images are needed.

Five lossless WebP crops are included in `public/art/homework-lesson-4/`: page 8 photos A/B and page 5 portraits Meera/Patrick/Nina. Crops use PDF leaf 3 image bounds (xrefs 198/199) and leaf 4 bounds (253/254/255), rendered at 2× through the PDF's original colour space. Direct DCT extraction ignores that source colour treatment and appears inverted, so rendered source crops are used. Encoded WebP pixels were checked against those rendered crops; no regeneration, replacement people, retouching or upscaling model is used. Browser checks verify all five images load.

## Original audio

The user added these files to main while implementation was underway. The branch incorporates that commit without modifying their bytes:

- `SO3_A1_WB_1C_Audio_1_08.mp3` — Workbook 1.08, 117.216 seconds, one shared player for Exercises 3A and 3B.
- `SO3_A1_WB_1C_Audio_1_09.mp3` — Workbook 1.09, 72.360 seconds, player follows all six written questions in 3C.

Both use Vite URL imports, so project-prefix production builds retain correct media URLs. Failed playback replaces the control with a clear retry notice. No 1.04, Student's Book recording, synthetic speech, microphone or registration is added. The prior homework's 1.12 recording remains unchanged.

## Saving without migration

Transferred questions keep their existing source-of-truth addresses, not copied snapshots:

- `answers:@vika/lesson/lesson-4/~sync/answers/countries/v1/p19/5d/{1..5}`
- `answers:@vika/lesson/lesson-4/~sync/answers/countries/v1/p96/3/{2..13}`

Homework reads and writes those exact original fields through `readLesson` / `updateLesson`. The original main-lesson answers are not removed. Opening homework causes no migration, initialization writes or server revision changes. An old device's queued edits therefore merge into the same field addresses instead of racing against a copied homework record.

New answers are separate scalar root fields using `answers:@vika/lesson/lesson-4-homework/v1/` plus `wb8/3a/photo`, each `wb8/3b/{name|nationality|address|phone}`, `wb8/3c/{1..6}`, `wb5/8a/{1..6}`, `wb5/8b/{1..8}` and `wb5/9/chat`. This follows the existing homework field convention. Each editable chat message has its own field; unedited messages display their original text without marking responses complete. The original 8A chat is immutable even when 8B is edited. Automatic spelling correction and capitalization are disabled.

The existing learner owner, per-answer RPC revisions, durable offline queue, reconciliation and server-acknowledged Saved status are reused. No SQL, account, learner ID or database changes. Completion counts filled responses without judging correctness. Teacher's Mode is the existing `canTeach` gate; no separate teacher identity.

## Teacher review

Grammar, adjective and table keys are taken directly from verified materials. 8B has a teacher-only corrected chat, identifying the original seven capitals/four full stops/four question marks. Exercise 9 is manual, without a ready-made dialogue. 3A/3B keys were verified against the original Workbook's transcript (printed page 68) and answer key (page 79), consistent with the supplied 1.08 recording: photo B; Isabel Fernandez; Spanish; 5 Lennox Street, Bristol; 713 9205. Source: https://fliphtml5.com/Succeed/WORKBOOK/81/ and the original Workbook transcript indexed at https://e-tk.lntu.edu.ua/pluginfile.php/26129/mod_folder/content/0/SpeakOut%20B1%203rd%20Workbook.pdf?forcedownload=1 (the host filename is misleading; the matching document content is the A1 Workbook). 3C uses the original key, with grammatically correct alternatives accepted manually. An automated local speech pass was used only to locate matching transcript details, never to invent unclear digits or spelling.

## Validation

- Unit tests cover original typo-bearing messages, numbering, six table gaps, no automatic completion from displayed original messages, preserved previous answers, and exactly the two independent outgoing fields for a mixed moved/new edit.
- Browser tests exercise 320/390/820/1440 widths: four parts/eight tasks, source text/bold words, gap counts and numbering, original/edited chat isolation, autocorrect disabled, audio metadata loading, selected photo labels, reload, teacher visibility and page overflow. All five original Workbook photo assets are checked for successful loading; no missing-source notice remains.
- Two independent-browser SQL integration tests use existing PGlite migrations and intercepted Supabase requests. They verify Saving until server acknowledgement, durable offline reload, concurrent separate chat messages, original revision addresses for moved responses, preservation of unchanged prior revisions, warm-up/previous lesson/homework data and one learner row.
- Root production build and unit/browser checks are run for this branch. Test emulation does not claim a physical iPhone or access to Vika's live Supabase account.

Final results: 107 unit tests pass; 14 distinct browser scenarios pass (Homework 4 at four widths, main Lesson 4 at four widths, newest-first menu at two widths, previous Homework 3 at three widths and Trial reset regression); two targeted SQL/two-context sync scenarios pass; five project-prefix hosting/resource scenarios pass. Root and `/harry-potter-english/` production builds pass with the pre-existing bundle-size advisory. The CI-only live Supabase preflight is not claimed as a local check; it uses the existing repository configuration when published. No original photograph or recording remains missing.

## Part 5 — You've Got a Letter!

Appends the user's unedited Emma letter and notebook-only mission after Parts 1–4. The letter's four numbered groups contain seven individual questions; the layout keeps the original numbering while placing each question on its own line. No letter translation, text-answer controls, model answers, example questions or grammar guidance are added. The Russian notebook instruction and completion label are the supplied assignment text.

`EmmaLetter.tsx`, `letter.ts` and `emmaLetter.css` isolate the addition. A new warm 3D owl/envelope/wax-seal illustration is served locally as `public/art/homework-lesson-4/emma-owl.webp`; the original generated PNG is retained in the execution workspace. Letter text is accessible HTML on a light parchment background, not generated lettering in the illustration. Parts 1–4 source sections were compared byte-for-byte against the base commit and remain unchanged.

The existing `Done` control and BookContext/readAnswer/writeAnswers save one boolean at `answers:@vika/lesson/lesson-4-homework/v1/creative/letter-emma/notebook-done`. No initialization write is made. Existing 43 text/choice fields retain their IDs and data; overall progress adds one completion item (44 total), counted only when the flag is boolean true. Unchecking writes false and synchronizes through the unchanged per-field queue/RPC. No schema, authentication or learner-ID changes.

Validation for the addition: 109 unit tests; four phone/tablet/desktop Homework 4 scenarios checking the complete approved letter, seven separate question lines, visible numbering, no text inputs in Part 5, image loading and check/uncheck after reload; two targeted SQL/two-context scenarios covering existing answers plus the new boolean, delayed server acknowledgement, offline uncheck/reload and non-overlapping edits on another device. Five project-prefix hosting scenarios check the deployed image path and persisted marker. The database integration uses the existing PGlite/Supabase interception harness, not Vika's live account. Production builds pass with the existing bundle-size advisory.
