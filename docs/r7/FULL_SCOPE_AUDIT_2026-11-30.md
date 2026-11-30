# MI ESPAÑOL — FULL-SCOPE GAP AUDIT (2026-11-30)

**Audit type:** evidence-based requirements-vs-implementation, *not* a claim of complete line-by-line source-material transfer or device sign-off.
**Normative source:** user-supplied `Mi_Espanol_MASTER_SPECIFICATION_v3_0_2026-11-03(3).docx` (18 pages, including Appendix A1–A13), approved no-loss scope A1–B2 with extensibility to C1–C2. Repository baseline: `VvikB/Mi-Espa-ol` / `r7-adaptive-learning` checked after user iPhone QA, with latest code before this report at `b200090`. The user's actual local checkout and stash are not modified by this audit.

## Executive determination

**The current R7 is a working limited preview, not the complete approved academy.** Three iPhone user acceptance outcomes PASS: navigation, basic A1 lesson interaction, original grammar opening/zoom; two FAIL: audible Spanish speech, progress as experienced after restarting the app. Recent persistence/TTS diagnosis patches on GitHub are **NOT DEVICE-RETESTED**. Mac logs from user: Node suite exit 0, separate HTML R7 build exit 0, Expo iOS JS export PASS_BUNDLE_ONLY (on checkout `93cb6d98`); these facts do not prove content completeness or current device correctness.

The highest-priority evidence is the discrepancy between **25 scanned originals present in `data/images.json`** (16 grammar + 7 personal notes + 2 handwritten vocabulary sheets) and only **16 grammar images exposed by `mobile/originals.js`**. The Expo JSON lesson references do mention NOTES-01..07 and 7529/7530, yet `referencesForLesson()` explicitly discards every reference absent from its 16-item PAGES mapping. This is a demonstrable omission in the *mobile interface*, not proof that the source files were deleted. Source-original existence, digitisation, use in exercises and iPhone viewer support are distinct requirements.

## Source inventory and educational completeness

| Requirement / source | Repository observation | Status / acceptance still needed |
| --- | --- | --- |
| S01 — 16 original grammar pages | 16 GRAMMAR WebP assets registered; exactly 16 Expo static requires; owner opened and zoomed grammar originals | **Partial PASS**: availability/zoom device-confirmed; row-by-row verification of every rule, footnote and exception not evidenced |
| S02 — 7 handwritten personal notes (`Spanish.pdf`) | 7 NOTES WebP in `data/images.json`, used in R6 HTML image base. **None** are registered by native `mobile/originals.js`. Some native lesson metadata references NOTES IDs | **BLOCKER content access in Expo**: restore authentic original viewer (25 pages), verify each one, connect to individual lessons and digital schemes |
| S03 — 2 handwritten vocabulary pages, IMG_7529/7530 | 2 scanned sheets in source asset manifest and R6 HTML. Native lesson metadata includes 7529/7530, but native viewer mapping excludes them | **BLOCKER content access in Expo** and full transcription/sourcePage reconciliation outstanding |
| 8 speech schemes (ser, estar, tener, ir, questions, time, place, skills) | `data/core.json` has 8 schemes and `src/schemes.js` implements interactive HTML scheme panels; `mobile/App.js` has no native schemes navigator / scheme-specific lesson view | **Missing in Expo**, not missing from older HTML; full page-to-scheme matching and QA open |
| 73 digital grammar tables in 16 sections | Both `data/core.json` and `mobile/content/course.json` carry 16 sections / 73 tables | **Implemented as counts**, but no verified full original-to-digital line-level matrix; Expo lacks independent full grammar-table drill modes of the normative APP-05 |
| 483 Expo vocabulary items | `mobile/content/course.json` contains 483. R6 build uses baseline 131 + 352 recovered words; source requirement was all legible records in the two personal sheets; 288 was an earlier verified checkpoint, **not** the source-transfer target | **Partial**. Count does not prove source provenance, correct accent/translation, removal of duplicates, original handwritten entries or full metadata |
| 45 historical tasks minimum and 120 native A1 tasks | Native R7 contains 6 × 20 = 120 authored A1 steps, including 18 ungraded gaps/study and other modes; R6 has separate historic data and tasks | **Partial**. Native count is not evidence that every historic exercise/stable ID and both legacy records were preserved as an accessible equivalent; no signed ID-level parity table |
| Ten referenced sources S04–S11 (books and don Quijote, plus S12 partial material) | MASTER SPEC v3.0 lists authors/page counts and explicitly says reading is selective; no verified per-page integration ledger for all books found in audited R7 content | **Source-methodology review OPEN**; copyrighted books may guide original lessons, not be copied verbatim |
| Relevant Skyeng / FluentU / BeBest / KimGid / VK material | Methodological principles described in normative spec; VK attachments explicitly unverified | **Method adoption partial / primary evidence unverified**. Never claim all attachments/books studied |
| Independent A1–B2 course | Native 6 real A1 lessons. A2, B1, B2 have route tiles but zero native published lessons. C1–C2 reserved for later extension | **BLOCKER for full approved content**; future CEFR expandability must be designed, not misrepresented as already populated |
| 12-week curriculum / 84 dayPlans | `data/routes.json`: 12 × 7 = 84 technical route entries for older Web. Native has daily adaptive suggestions and six A1 lessons, no native 84-day authored curriculum | **Partially technical, not academically complete**; 84 entries do not satisfy 36 independent taught lessons, 24 review variants, 12 checks and 12 realistic scenarios required by Appendix A5 |
| 6 visual vocab scenes | Existing HTML code `src/visual.js` has body, house, street, emotions; `src/visual-extension.js` adds kitchen and clothing; these are reauthored technical graphics. Native Expo app does not provide comparable scenes | **HTML source implementation yes, native missing**, quality/touch/real sound still require QA |
| 12+ communicative scenarios, cultural activities, open answers | Native six A1 lessons with authored dialogues, writing/speaking marked self-assessed; no verified 12 distinct scenarios or B1/B2 long-form coverage | **Incomplete** |

## APP-01..APP-15 acceptance matrix (each platform separate)

Legend: **YES(code)** exists in inspected code; **PARTIAL** some pieces; **MISSING** required feature not implemented in audited Expo; **NOT TESTED** evidence not present; **FAIL(device)** user experienced failure.

| ID | Required capability | Standalone HTML / R6+R7 | Expo R7 | Priority |
| --- | --- | --- | --- | --- |
| APP-01 | Five sections, usable navigation, settings inside Progress | Five tabs + settings exist; Web R7 cockpit optional overlay, real browser QA pending | Five text-only tabs device PASS, but names Today/Lessons/Words/Grammar/Progress **differ** from v3 document's Today/Library/Vocab/Practice/Progress; names are a later user-approved choice; settings MISSING | P0 settings; reconcile tab mapping by explicit approval, don't silently rename |
| APP-02 | Entry diagnosis, 12-week personalised plan, 10/20/30 min | 12 routes/84 entries + technical diagnostic entry points; depth unproven | No full entry diagnostic, authored 12-week route, 10/20/30 selection as a complete module | P0 |
| APP-03 | Lessons per week/level and safe resume | R6 lessons plus historical journeys, no audited full B2 set | 6 A1 lessons, step assessment; persisted progress **FAIL(device)**, candidate code fix not retested | BLOCKER |
| APP-04 | Preserve grammar originals + full line-by-line transcription | 16 original grammar assets + 73 digital tables | 16 scanned grammar pages and 73 digital tables | P0; compare all rows and exceptions |
| APP-05 | Interactive grammar/table drill, accent-sensitive, mistake-by-form | Historical `src/schemes.js`, table drill and exercises available | General tasks and accent input; full table-specific trainer insufficient / unverified | P0 |
| APP-06 | Traceable bilingual lexicon from source pages, cards both directions | Historical 131+352 word recovery and cards; provenance parity open | 483 words, search and flashcards; no complete handwritten-page source trace, both-direction drill needs direct test | P0 |
| APP-07 | Unified Spanish audio, voice/rate settings, fallback, physically audible | `src/audio.js`, `src/settings.js` implementation; real Safari sound not accepted | `expo-speech` implemented; **FAIL(device)**, no persistent voice speed setting / complete unified AudioService | BLOCKER |
| APP-08 | Error-aware spaced repetitions | Existing Web review code; actual browser behavior unconfirmed | Due-task and card reviews from learning module; user acceptance incomplete | PARTIAL |
| APP-09 | 6+ exercise formats, reading, dialogue, audio, free response | Prior R6 tasks/HTML UI, editorial audit pending | Native task types input/reading/listening/writing/speaking/gap; transformation and full dialogue/visual modes not fully verified | PARTIAL |
| APP-10 | Six responsive interactive visual scenes | Six scenes in source modules; touch and accessibility acceptance open | Native scene module MISSING | P1 |
| APP-11 | **All 25 originals**, 1–6× zoom/pan/reset/rotation | All 25 in source manifest and built HTML; actual Safari acceptance open | Only **16/25** original-page sources accessible in viewer; zoom implementation max ~3× vs required 6×, per-sheet rotation control not seen | BLOCKER |
| APP-12 | Progress and settings/theme/voice pace, etc. | Settings screen with theme and voice speed in `src/settings.js`; full behavior/QA open | Progress summary exists; settings screen and theme switch **MISSING**; voice pace setting **MISSING**; persistence FAIL(device) | BLOCKER |
| APP-13 | Backup, validated import/restore, migrations, no-loss | Historical Web export/import code; end-to-end QA unverified | JSON export with checksum; read-only restoration preview module exists but **not a safe user import/merge flow**; real state restore FAIL(device) | BLOCKER |
| APP-14 | Current build passport, numeric manifest, changes, QA provenance | `src/settings.js` has release passport but old R3 hardcoded info; verify runtime fresh | Native settings/build passport MISSING | P1 |
| APP-15 | Offline, accessibility, large targets, privacy, no involuntary sync | HTML intended offline; full Safari/offline network QA not proven | Static original bundling; keyboard/accessibility partial; no complete Dynamic Type/reduced-motion/contrast audit | P1 |

## User test and technical status

| Quality evidence | Result |
| --- | --- |
| Native Node test suite on owner's Mac checkout `93cb6d98` | **PASS (exit 0)** |
| Standalone R7 HTML build on owner's Mac checkout `93cb6d98` | **PASS (exit 0)**; actual HTML Safari UX not signed |
| Expo iOS JavaScript bundle on owner's Mac checkout `93cb6d98` | **PASS_BUNDLE_ONLY** |
| Physical iPhone: native tab navigation | **PASS (owner)** |
| Physical iPhone: basic A1 lesson controls/answer flow | **PASS (owner)** |
| Physical iPhone: opening and zooming original grammar pages | **PASS (owner)** — does not test all 25 |
| Physical iPhone: Spanish audible voice | **FAIL (owner)** |
| Physical iPhone: perceived progress after restart | **FAIL (owner)** |
| Recent persistence/voice diagnostics fixes on GitHub `b200090` | **CODE ONLY, unverified on physical device** |
| Full source-by-source/pagination review; all 25 original viewer entries; 12-week pedagogy; A1–B2; independently checked Spanish translations | **NOT ACCEPTED** |

## Ordered remediation gates (not permission to simplify scope)

**G0 — No-loss evidence and source restoration (blocker).** Keep current Expo SQLite key and historical Web R6 state. Reconcile 25 scanned files against original reference/manifests; ensure 7 NOTES and 2 vocabulary sheets join all 16 grammar pages in native library without re-encoding. Add viewer per-source navigation, 1–6× zoom/pan/reset and orientation controls; test on iPhone. Safely repair progress restart failure and audio heard/not-heard with objective evidence.

**G1 — Content traceability.** Set per-original-page verification matrix: 16 grammar pages (rows, variants, exceptions, accent marks), 7 notes pages (all speech diagrams, source-to-digital link), 2 vocab photos (every readable ES/RU pair and illegibility log). Preserve original source IDs. Reconcile 483 native words with written originals, derived Web recovery and any newly authored records. Avoid manufactured entries or misleading claims.

**G2 — Parity of essential screens.** Native settings under Progress (system/light/dark, voice/rate, accessibility, version passport, diagnostics, export/privacy controls); original library and interactive 8 speech schemes; full grammar trainer and two-way word drilling. Keep the five user-approved text tabs; do not silently revert their labels to the older 2026-11-03 v3 example.

**G3 — Actual teaching volume.** Diagnostic onboarding and skills map; 84 dayPlans wired to at least 36 substantive lessons, 24 meaningful review variants, 12 weekly checks, 12 real scenarios, authored A1/A2/B1/B2 learning and feedback, 6 interactive lexical scenes on both platforms. C1–C2 only as extension-ready architecture with zero fictional content today.

**G4 — Safe persistence and audio.** Native save/readback must be confirmed across hard restarts, errors surfaced, private backup actually saved in Files, restore preflight and explicit data-safe import only after backup-before-write/rollback and agreed conflict policy. Spanish sound actually audible with live iPhone device toggles and diagnostics; no false auto-grading when the sound is unheard.

**G5 — QA gates.** Per-ID no-loss diff, full Node/CI, Web full offline/Safari/browser checks, Expo native QA, 25-page viewer test, end-to-end book/content provenance review, owner acceptance. Non-final artifacts only until blockers resolved. Never treat passing CI as academic-content acceptance.

## Audit integrity

This report is based on **the reopened exact 18-page MASTER SPEC v3.0**, fetched GitHub source for R7 (including full `mobile/App.js`, `mobile/originals.js`, `mobile/content/course.json`, `src/schemes.js`, `src/settings.js`, `src/visual*.js`, `data/images.json`, `data/routes.json`, build script, and current project status), and user-supplied Mac/iPhone outcomes. **Individual page imagery and each commercial book were not re-read line-by-line in this audit**; therefore a claim of 100% source transfer would be false. Original handwritten materials may be archived in HTML assets but their fidelity, transcription and native access need the explicit G0/G1 gates.

Historical 15 major development passes: **remaining UNKNOWN pending original validated ledger**. No pass was accepted or deducted for writing this audit. No production code, personal data, storage keys or original images changed.
