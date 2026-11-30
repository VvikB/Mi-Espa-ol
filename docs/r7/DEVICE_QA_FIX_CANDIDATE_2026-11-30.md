# MI ESPAÑOL R7 — Device QA follow-up: alphabet and audio diagnostic candidate
Date: 2026-11-30; branch `r7-adaptive-learning`; **unaccepted bugfix candidate**, following owner iPhone check of `293c65f6`.

## Ground truth
Owner reported 4 PASS (originals groups visible, representative handwritten scans open, zoom/rotate/next works, A1 lesson+step persists after cold start) and 2 FAIL (Ñ→eñe accepted / ene rejected in UI; audible Spanish voice). See `docs/r7/IPHONE_QA_2026-11-30_293c65f6.md`. DO NOT rewrite this historical QA result to PASS when code changes.

## Work completed and provenance
- `bc1dea7`: `mobile/App.js` alphabet recall now renders an explicit **✓ Правильно / ✕ Пока неверно** verdict, shows the submitted answer and canonical name, preserves immutable snapshot of the entered text, disables check for blank input, and clears previous verdict on any edit/letter switch. It reuses existing `alphabet.checkName`; exact input comparison was already logically correct in pure JS, so a true device root cause is **still UNKNOWN**. The fix addresses hidden/stale/ambiguous UI feedback.
- `b64b2d7`: TTS diagnosis has two separate test actions in Progress: default `es-ES` voice vs. selected installed Spanish system voice `identifier` returned by `Speech.getAvailableVoicesAsync`; displays available Spanish voice count, preferred voice name/language, mode and native callbacks. This is **not a confirmed fix for audible speech**. Expo SDK 58 reference: https://docs.expo.dev/versions/v58.0.0/sdk/speech/ ; physical iOS silent mode suppresses expo-speech output; `Speech.speak` accepts a `voice` identifier. Neither onStart nor onDone alone proves sound was heard.
- `390d7a0`, `b8330ff`: tests assert explicit answer snapshot/resets and both voice paths. Existing old alphabet assertion updated for snapshot-based grading.
- **Static readback verified** by fetching GitHub: 27 letters, eñe accepted and ene rejected by actual `alphabet.js`; all 18 regex contracts in `tests/native-alphabet.test.cjs` match the new `mobile/App.js` text; source test module parses under direct JS syntax check. **Not** a full on-Mac Node suite, Expo JS export, actual Metro launch or physical iPhone test.

## Safety contract
- Same local data key `mi-espanol-r7-native-preview-v1`; no user data clearing, migrations, imports, reset, stash operations, modification of original 25 source assets, or renaming of five text-only tabs.
- Previously accepted 4 device checks remain PASS for `293c65f6`; new code needs focused regression so don't silently transfer their device status to new candidate.
- No HTML source changed in this fix; HTML alphabet parity and independent content validation remain pending.

## Next actions
1. **Mac**: from `~/Projects/Mi-Espanol-R7` run `git status --short` first. Previous local dependency backup `stash@{0}` (as observed earlier), two older stashes, and untracked `node_modules/`, `.expo/`, `audit/r7-preview/` must remain intact. When safe, `git pull --ff-only origin r7-adaptive-learning`, then `bash tools/verify_r7_local.sh --expo`.
2. **Physical iPhone**: test Grammar → Alphabet Ñ: type eñe, tap Check; verify **✓** and exact submitted text; edit to ene, tap Check, verify **✕**. Record precise symptoms if either fails, ideally screenshot.
3. **Speech**: Progress → sound panel: use both **Автоматический голос** and **Выбрать голос Español**; silent switch OFF and media volume up. Report exact visible Spanish voice count and preferred voice label, callback status, and whether each mode was actually audible. If still silent, treat as unresolved and diagnose iOS device route/settings before replacing engine; NEVER count unheard audio as objective listening success.
4. After QA, proceed to full source-transcription/grammar, 8 interactive handwritten schemes, settings, brand, alphabet HTML parity, and full A1–B2 course under MASTER SPEC v3.0 without extra undocumented passes. Preserve all existing prior results.

## QA status at this checkpoint
CODE=WRITTEN/GITHUB-READBACK; STATIC=CHECKED; LOCAL_NODE=NOT_TESTED on new SHA; HTML_BUILD=NOT_TESTED on new SHA; EXPO_BUNDLE=NOT_TESTED on new SHA; DEVICE=NOT_TESTED on new SHA; OWNER_ACCEPTANCE=OPEN. 15 historically approved major passes: remaining **UNKNOWN** pending original ledger check; do not deduct a pass.
