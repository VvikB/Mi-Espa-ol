# MI ESPAÑOL MAX — A2-02-DUAL-PLATFORM-01
Date: 2026-11-30. Base HEAD: `34489edc403fd96d1aa71dd4c803a3ae5ee4ae45`.
Status: AUTHORED COURSE CODE + LIMITED EXECUTABLE V8 HTML SMOKE; full Mac/Node/Expo/Safari/iPhone/OWNER NOT RUN.

## Actual course delivery
- New `mobile/content/a2-02.js`: authored A2-02 «Как прошёл мой день» (pretérito indefinido, completed past narratives), 4 explanatory sections and exceptions, 10 lexical supports, 8 dialogue turns, original reading (449 chars) and listening text (326 chars), 20 authored steps including reading, listening, written and spoken non-objective practice and 7 control steps. The material is original Mi Español writing, NOT a verified transcription of user's seven textbooks or 25 scanned originals. `originalMaterials:[]` honestly declares this.
- Existing six A1 lessons and A2-01 authored content are not edited. `mobile/learning.js` append-only: 8 published lessons / 160 task IDs; 6 A1/120 and A2-01/20 retain their identities; A2 now has 2 lessons, B1/B2 still unpublished. Learning storage schema `miMobileCourse7` not migrated.
- HTML `src/a2-web.js` adds explicit A2-01/A2-02 selector with separate `state.miA2Web` and `state.miA2Web02` slots, so existing A2-01 browser progress remains where it was, A2-02 starts independently. Both lessons derive from canonical JS authored modules via `tools/build_r7_preview.py`, no handwritten duplicate. Web and Expo local progress remain separate; browser listening cannot count as verified heard audio.
- New course tests `tests/a2-02-course.test.cjs`, extended `tests/a2-01-course.test.cjs`, `tests/mobile-course.test.cjs`, `tests/native-journey.test.cjs`, `tests/web-a2-course.test.cjs`, registered in `tools/verify_r7_local.sh` and `.github/workflows/r7-preview.yml`.

## QA evidence and risk
- GitHub-fetched actual JS A2-02 executed using isolated JS runtime: 20 unique task IDs, 7 controls, 4 explanations, 10 lexicon, 8 dialogue, nonempty validated objective answers, all choice targets present, 160 published total IDs unique across existing A1 + A2-01 + A2-02.
- GitHub-fetched HTML logic executed with simulated DOM/save: switch A2-01 → A2-02, run 20/20 A2-02 steps, restore A2-01 previously recorded step, run 20/20 A2-01 steps, preserve separate existing A1 result. PASS for these limited scenarios (40 step advancements, save count 40).
- FULL Node test suite, Mac HTML build, Expo iOS export, real Safari browser, physical iPhone audio and saved A1/A2 after process restart and owner acceptance: **NOT EXECUTED / OPEN**. Source assertions and simulated DOM cannot count as device PASS. No accepted historic pass deducted.
- Risks: real HTML shell integration and native Expo runtime unverified; no cross-client sync or migration; A2 not complete, B1/B2 not authored. 25 source scans still await line-by-line fidelity; original owner-approved logo asset still missing.

## Mandatory next physical QA
1. On Mac (do not reset/stash-pop): `git status --short`; if clean `git pull --ff-only origin r7-adaptive-learning`; `bash tools/verify_r7_local.sh --expo`. Record exact head, log paths and three exit codes.
2. iPhone Expo Go: **Уроки → A2-01**, complete several new steps, terminate/relaunch, verify exact step and saved old A1 result. Then open **A2-02** and complete/check/resume; confirm A2-01 step remains. Test pronunciation on an actual learning screen, not just three past diagnostics.
3. Safari standalone R7 HTML: Библиотека → Урок A2 · новый; A2-01 progress before and after A2-02 switch/reload, A2-02 progress, existing R6/A1 history. No claimed objective HTML listening.
4. Continue substantive A2 sequence, plan B1/B2 lesson metadata + source-to-digital 25 originals and exact approved logo recovery, without reducing v3 scope.

## Historical 15 pass accounting
2026-11-03 handover claims 10 of 15 completed historically, #11 open, five nominally remaining; independently verified remaining unknown because original Stage10/11 artifacts were missing. This code package is **not accepted or deducted**.
