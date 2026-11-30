# MI ESPAÑOL MAX — A2-01-CROSS-PLATFORM-01
Date 2026-11-30. Owner direction: move to full A1–B2 academy **without loss or simplification** and with maximum useful work per major pass.
Status: **PRODUCT+TEST CODE SAVED, SOURCE-LEVEL CHECKS PERFORMED; FULL MAC BUILD / PHYSICAL IPHONE / SAFARI NOT EXECUTED**.

## Published authored instructional material
- New `mobile/content/a2-01.js` (`0250410`): **A2-01 — «Что я уже сделал(а)»** (recent experience and pretérito perfecto compuesto), a real authored 20-step lesson. This is newly authored for Mi Español; it is NOT asserted to be a verbatim transcription from the user's seven source PDF books or the 25 original scans. OriginalMaterials is an honest empty array.
- Lesson includes **4 substantial explanations with supplemental detailed references**, including *haber + participio*, irregular participles *hecho/visto/escrito/vuelto*, *ya/todavía no*, present week vs completed past and authentic geographic variation; **10 lexical supports**, **8 dialogue turns**, authored reading, a different listening script, 20 steps (3 study exposures, input/choice, reading, listening, free writing and speaking with nonobjective rubrics, **7 controls**).
- `mobile/learning.js` (`66f9673`): appends A2-01 to existing immutable six A1 lessons. Total **7 published lessons and 140 total steps**, and all 120 A1 records remain byte-equivalent in source data; no ID migration, no progress reset. `mobile/journey.js` dynamically now marks A2 *available* (1 lesson) and B1/B2 unpublished; this does not certify proficiency.
- `mobile/App.js` (`9a7a08e`): dynamic level label instead of hard-coded A1, accurate 7-published-lesson count, explanation of new author-made material and no false original-to-lesson page mapping; A2 practice uses the same previously implemented checked answers and confirms heard audio on iPhone.

## Standalone HTML cross-platform integration
- `src/a2-web.js` (`ee222c9`, fixed `34d3fd7`, `0b96306`): interactive 20-step A2 lesson from the same canonical data. Includes explanations, notes, actual dialogue/lexicon, TTS on click, reading, listening, writing/speaking self-practice, choices, feedback, progress and deliberate restart. Stores `state.miA2Web` separately inside existing browser save; does not claim synchronization with native Expo progress.
- HTML listening cannot independently confirm that the entire utterance was heard; therefore it is **practice without objective listening credit**, even if written question is answered. This is deliberate honesty, not hidden grading reduction.
- `src/core.js` (`eb1add3`) adds **Library → «Урок A2 · новый»**, alongside original four tabs (not replacing them).
- `tools/build_r7_preview.py` (`058e2d4`, corrected `909ce17`) compiles exact same JavaScript authored A2 object to JSON via Node and injects it into separate R7 HTML; no hand-copied second lesson, no overwriting stable R6 HTML/ZIP. Syntax checker covers appended JS. Exact full HTML build on Mac still UNVERIFIED.

## Regression and source checks
- `tests/a2-01-course.test.cjs` (`74db409`) validates 6 legacy A1 preserved unchanged, 7 lesson/140 ID uniqueness, meaningful components, 7 controls, honest TTS/self-grading, proper journey and resume of older saved A1 results.
- `tests/mobile-course.test.cjs` (`43b859e`) and `tests/native-journey.test.cjs` (`9636a87`) updated for 7 vs previous 6, 140 vs 120, A2 now available; other B levels unpublished.
- `tests/web-a2-course.test.cjs` (`11cba01`, VM export fix `738d0af`) runs a complete 20-step HTML lesson simulation with legacy state, blank-answer guard and no objective audio credit; registered in both local and CI.
- Local/CI latest product+test code SHA before documentation: **`d213df9b530b2043363004a89442dfc343747fd4`**.
- In direct GitHub-fetch JavaScript smoke tests performed here: compiled authored A2 module and learning/journey with dependency stubs; 7 lessons / 140 unique task IDs, **all original A1 objects JSON-identical**, 20 A2 steps, 7 control, 4 explanations, 10 lexicon, 8 dialogue, no missing objective expected/choice options; older A1 course progress survives beginning A2 and 3 A2 listening tasks grant no objective credit unless truly heard in native route. Evaluated actual HTML 20-step browser lesson logic with mocked DOM/save: **20/20 steps**, blank answer does not advance, old A1 state retained, listening self-credit false, syntax of web JS parsed. These are isolated source-level checks **not** full Node suite or browser app user test.

## Limitations / gates
- **Full local project Node test suite, full HTML build on Mac, Safari visual runtime, Expo iOS export, physical iPhone and real TTS playback of A2 NOT RUN**. Do not mark accepted release or claim user has completed the A2 level.
- A2-01 is ONE new fully authored lesson, not whole A2 and not A1–B2 complete. Existing A1 remains six authored lessons / 120 steps. B1 and B2 remain unpublished; C1–C2 architecture extensible by adding lessons.
- Do not falsely state accurate PDF transcription: all 16 grammar pages, 7 notes, 2 personal word list scans still require source-by-source editorial proof; approved exact Mi Español logo not recovered, temporary M not final. HTML vs Expo each persist separately; no fabricated cloud sync.
- Preserve prior user's accepted 27-letter tappable alphabet and Spanish speech diagnostic 3/3 PASS on earlier SHA; they were not retested on newest branch.

## Next QA and continued delivery
1. On Mac `cd ~/Projects/Mi-Espanol-R7`; inspect `git status --short`; safe fast-forward `git pull --ff-only origin r7-adaptive-learning`; run `bash tools/verify_r7_local.sh --expo` preserving all local SDK stashes, caches and student data. Send exit status and SHA, do not reset or reinstall unnecessarily.
2. On iPhone open **Уроки → A2-01**, read notes/dialogue, complete some new tasks, close/reopen to prove A2 resume. Verify **old A1 progress remains**. On HTML build open **Библиотека → Урок A2 · новый**, complete steps and reopen; verify A2 Web progress separately, and that existing R6 HTML data is not reset.
3. Continue meaningful A2 units, B1/B2 authored content and full source-index editorial reconciliation in large integrated packages, not minor button passes; acquire the exact approved logo original and apply to both clients/standalone icon/splash.

## Original 15-pass accounting
Historical 2026-11-03 handover marked 10 major passes complete, #11 open, five nominal remaining. Exact Stage10/11 executables were unavailable so independently verified accepted modern remainder remains UNKNOWN. **No new major pass deducted until successful user acceptance**.
