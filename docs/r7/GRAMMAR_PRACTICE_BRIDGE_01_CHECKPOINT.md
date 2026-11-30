# MI ESPAÑOL MAX — GRAMMAR-PRACTICE-BRIDGE-01 (2026-11-30)

Owner: "¡Seguimos hasta la meta! 🇪🇸🚀" continuing approved goal: minimum passes, maximum product result. ONE integration package; not another historical major pass counted as accepted.

## Product baseline
- Active branch `r7-adaptive-learning`; prior candidate `8707e3445626a88ec11b634bbb02242d2d538bb2` completed HTML and Expo 73-table grammar search and navigation at **code/static** level. User had previously approved direct alphabet tap and confirmed audible diagnostics 3/3 PASS. The newer product candidate had not received Mac bundle/browser/iPhone QA.
- All prior 25 original source assets, 16 grammar sections/73 digital tables, 483 words, 8 digital speech schemes/14 existing prompts, 6 A1 lessons/120 steps and local lesson progress preserved; no learner state migration or native package upgrade. The exact previously approved Mi Español logo asset is still missing, temporary M not approved.

## Actual integrated changes
1. `47e08b5`: `mobile/grammar-links.js` contains **38 explicit, editorially reviewed links** from immutable, already authored A1 task IDs to related existing digital grammar tables; e.g. `A1-01:task:05` (café accent) → `Ударение`, `A1-02:task:05` (estar) → `Presente: ser, estar, ir`, `A1-05:task:06` (de + el) → `Сочетание de + el / a + el`. The links are thematic learning guidance, not claims that the table has line-by-line matching evidence in the original handwritten/printed scan.
2. `193e9c0`: Expo `mobile/App.js` adds a "Почему? Открыть подходящее правило" action from an A1 task, with **return to the same active lesson step**, reverse "Связанные задания A1" per digital table, and links to already published lessons. No automatic scoring, no increment to review count merely from opening the reference.
3. `d8ca191`: review due task feedback also offers "Открыть правило для повторения" without recording an answer. Only deliberate review confirmation can persist an attempt.
4. `eaaac09`: HTML `src/core.js` adds in-table hidden-form recall (using already existing hidden-cell machinery) and "Перейти к упражнениям" to the separately published web practice page. Because HTML has a different question catalog, **does NOT claim every web exercise is matched to current grammar table**. All original digital tables remain.
5. Tests `8d4afa9` `tests/native-grammar-links.test.cjs`, `9909ae6` `tests/web-grammar-practice.test.cjs`; integration into Mac local verifier and GitHub workflow `25e145e`, `df6cee0`. Test `a53f3ee` updated for review navigation and `3ae2bd0` corrected a brittle old wording assertion. Latest **PRODUCT+TEST SHA before this documentary checkpoint** `3ae2bd003c40dbf39f50db6893dc3e1ee8be7a38`.

## What was actually verified
- Fetched live GitHub `mobile/grammar-links.js`, real `mobile/content/course.json`, `mobile/App.js`, `src/core.js`, tests. Evaluated the actual JS mapping in an isolated function: **38/38 explicit links resolve** to real authored task IDs and existing table titles, no missing entries; 73 digital table rows available.
- Executed **73 source-regex contract assertions in an isolated JS check**, all matched, after correcting the stale hidden-cell wording test. `src/core.js` JS syntax evaluated PASS.
- **NOT RUN**: complete Node suite via project checkout, HTML standalone build, Expo iOS bundling, physical iPhone navigation, Safari HTML runtime, editorial line-by-line 25 originals. Do not mark product release accepted based on static source checks.
- **Known semantic limitations**: Editorial links are topical (not automatically certified verbatim derivations). 38 mapped out of 120 native A1 steps, remaining tasks include study stages, reading, dialogue and scenarios where a single grammar rule link is not appropriate. No new A2/B1/B2 authoring was completed in this package. HTML grammar practice uses its own saved-state mechanisms; no fabricated cross-client progress sync. Current native "return" uses existing in-memory active lesson route; cold-restart/resume remains covered by established progress persistence but specific new route recovery not yet tested.

## Acceptance steps
1. Mac `cd ~/Projects/Mi-Espanol-R7; git status --short; git pull --ff-only origin r7-adaptive-learning; bash tools/verify_r7_local.sh --expo` preserving SDK stashes and student data; record exact full SHA and .audit/qa log.
2. Physical iPhone: A1-01 step 05 enter `cafe`, check error → "Почему? Открыть подходящее правило" → "Ударение" → "Вернуться к текущему заданию"; correct `café` and check there was no extra attempt for merely opening grammar. Also choose an indexed grammar table with linked A1 lessons and open lesson; test due-review "Открыть правило" without crediting unsubmitted review.
3. Safari standalone HTML: Library → Digital Tables → e.g. "Ударение" → "Тренировать формы" (cells initially hidden), reveal cell, "Перейти к упражнениям". Ensure HTML progress remains intact; no source page falsely implied.
4. Continue full content editorial: exact 16 grammar scans, 7 handwritten notes, 2 original vocabulary sheets, A1–B2 substantive lessons, full designed quiz alternatives, actual approved logo source fidelity, Android/iOS and browser acceptance.

## Historical 15-pass ledger
Original 2026-11-03 handover marked passes 1–10 completed, #11 open, five nominally remaining, but original Stage10/11 executables absent. Verified accepted remaining passes are UNRECONCILED. This one code+test package is NOT yet owner accepted and NO major approved pass was deducted.
