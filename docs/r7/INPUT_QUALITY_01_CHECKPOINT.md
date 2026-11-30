# MI ESPAÑOL R7 — INPUT-QUALITY-01 focused engineering pass
Date 2026-11-30. Owner instruction: "Давай. Жду результат" continuing PRODUCT-FIRST audit and implementation on latest R7 code candidate.

## Immutable source/code baseline
- Last owner-tested Mac+iPhone code: `293c65f67180f8644dfd0b11ad7c6ba7a88f83a0`, Node/Web/Expo JS bundle PASS (owner), 4 of 6 physical scenarios PASS; alphabet answer feedback and audible TTS FAIL.
- Last newer product code candidate at pass start: `ba5312e0d81cc4d1fc35664c7ccd3cb575a342bb`; later changes to R7 were only governance/documentation before this pass (verified in 13-file compare). Reorganized Grammar, partial Settings and in-app wordmark had not been owner-tested.
- Current implementation edits in this packet:
  - `721c4c9`: new pure `mobile/answer-quality.js` validates short objective answers *before scoring*: rejects excessive length, emoji, Cyrillic, unsupported symbols, repeated letters and excessive accent spam; allows meaningful mistakes such as `cafe` vs `café`; leaves free writing and speaking untouched.
  - `7f8564a`: native A1 lesson answer path shows a specific input warning, does **not** call `learning.assess` or persist an error for junk, clears warning when input changes.
  - `5ecf97b`: `tests/native-answer-quality.test.cjs` covers real A1 task `A1-01:task:05` and adversarial input.
  - `a484016`: update old accent-chip contract test for warning reset.
  - `0a18dcb`, `e133813`: register new test in local script and GitHub workflow.
  - `789d942`: also protect short repeated tasks from nonsense in `submitReview`.
  - `70453ff`: contract test for repeated-task validation.
- **No change to** `KEY='mi-espanol-r7-native-preview-v1'`, user data, original WebP source bytes, lesson JSON, five bottom text tabs, native IDs, audio path, R6 HTML storage or backups.

## Evidence truth
- Connector-side STATIC/SOURCE CHECK: fetched new module from GitHub and ran its exported pure function in JS; `cafe` passes *input quality* (but remains incorrectly accented in actual grading), huge accent spam and `cafe😀` fail. Audited regex source assertions after first code edit, found one expected old chip pattern, corrected it.
- **NOT EXECUTED**: full Node suite, standalone HTML build, Expo iOS bundle/Metro after latest changes, real iPhone/screenshot/owner acceptance. A source-regex test is not a teaching device test.
- Behavioral limitations: heuristic only recognizes evident malformed short inputs; it is **not** a Spanish spell-checker or semantic classifier. A pronounceable nonsense string can still be scored wrong and sent to review. Free writing/speaking remain self-assessed, never objectively graded. Does not fix current audible Spanish speech FAIL.
- Earlier source-completeness issues remain: 16 grammar sheets incomplete digitally, seven note originals/8 schemes not fully trained, original v3 authored 12 additional conjugation tables and 84 free-response questions need source recovery, A2/B1/B2 incomplete, logo/splash assets not done. BrandSignature is an *in-app wordmark* and must not be presented as native Expo Go splash.

## Local and physical QA instructions
1. At Mac checkout `~/Projects/Mi-Espanol-R7`, inspect `git status --short`, preserve original local Expo SDK dependency stashes and untracked `node_modules`, `.expo`, `audit/r7-preview`.
2. When safe, fast-forward only the active `r7-adaptive-learning` branch to latest code+docs; run `bash tools/verify_r7_local.sh --expo`; capture exact QA evidence path and SHA.
3. On real iPhone, inspect Grammar → Rules/Schemes/Alphabet/Originals, Settings via Progress, the in-app logo, Spanish sound diagnostic. For A1-01 step 05: `café` correct, `cafe` actionable wrong (without invalid-input warning), `i¿¿úóáéíóúüüíééíóíí` invalid input **without recording a knowledge error**, and clean edit to `café`; close/reopen without lost progress.
4. Safari standalone HTML runtime QA independently; no screenshot review completed for current UI.

## Gate
CODE_SAVED=YES; PURE_JS_SMOKE=YES; REGRESSION_TEST_REGISTERED=YES; MAC_NODE=NOT_TESTED; WEB_BUILD=NOT_TESTED; EXPO_BUNDLE=NOT_TESTED; IPHONE=NOT_TESTED; OWNER=NOT_ACCEPTED. Product pass count from original 15: historical 1–10 marked completed, #11 OPEN nominal 5 remaining; executable proof for historic versions unavailable, current accepted count UNRECONCILED. **Do not deduct a completed major pass** for this packet.

## Follow-up correction during source QA
- `a9cebd4`: original adversarial test intentionally included `cafè`, a plausible accent typo, but initial validator incorrectly rejected `è` as garbage. Updated allowed characters so `cafè` is a *meaningful wrong answer*, not valid Spanish and not discarded from learning. This was caught by actual function evaluation in the assistant's GitHub-source JS smoke check before handing over. Latest code SHA `a9cebd48fe60325db883002a4472fa2e96c8e8a6` after this fix; Mac/Expo/iPhone checks remain OPEN.
