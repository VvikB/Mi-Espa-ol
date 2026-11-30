# MI ESPAÑOL R7 — SCHEME-PRACTICE-01
Date: 2026-11-30. Working branch `r7-adaptive-learning`. Owner previously said latest build "Работает. Выглядит всё уже круто." **No explicit SHA/individual QA gate or sound result was provided**; record as qualitative positive owner UX feedback only, not a new full-device acceptance or audio PASS.

## Delivered in product code
- Added `mobile/scheme-practice.js`: a pure exercise engine built on the existing eight historical schemes from `data/core.json`. It reads *existing source quiz pairs*, doesn't fabricate tasks, change scholarly facts, create streaks, or write user progress.
- 8 schemes provide **14** source-defined phrase translations (counts 2,2,2,2,2,2,1,1). The engine validates indices and separates empty attempts from checked responses, normalized accents remain significant, trims whitespace and question punctuation, and returns the model answer.
- Updated `mobile/App.js`: each digital scheme shows a short Spanish translation prompt, free-entry response with accent chips, explicit model-based feedback, next exercise, and navigation to handwritten originals. Switching the scheme clears temporary answer/feedback. User's five bottom tabs unchanged.
- Added `tests/native-scheme-practice.test.cjs`; linked into `tools/verify_r7_local.sh` and `.github/workflows/r7-preview.yml`.
- Code commits: `872ff18` engine; `8a5f014` native practice UI; `6383cf5` tests; `67e2bb9` Mac runner; `5c607dc` GitHub workflow. Latest code+test before this checkpoint: `5c607dcfbbd4983353645cb0be3a9b527cd2a1b7`.
- Preserved the last tested `293c65f6` baseline, original 25 files, 483 words, 73 source tables, native local SQLite KEY `mi-espanol-r7-native-preview-v1` and locally stored progress.

## Verification
- Actual GitHub-fetched JS module was evaluated in an isolated JS runtime with the **real `data/core.json`**. All **14/14** source quiz model answers evaluate as correct. Index guards and empty-vs-wrong responses checked. App contract regex checks matched the current `mobile/App.js`.
- **NOT RUN**: complete Node suite, Expo JS export, physical iPhone / user testing, Safari browser. No claim of owner acceptance for this new work.
- **KNOWN LIMITATION**: exact match to one authored answer is formative practice, NOT proof that another grammatically correct paraphrase is wrong. UI explicitly says this. These questions do NOT change stored course results; credit/repetition requires a separately designed, reviewed data model.
- **SOURCE GAP**: numeric scheme source IDs `7573..7580` in `data/core.json` are NOT proven equivalent to the 7 `NOTES-01..07` asset IDs. "Open handwritten notes" navigates to the notes group but not a verified one-to-one mapped original. Do not invent the eighth manuscript.
- **SOUND**: this feature reuses unverified `expo-speech`; owner previously reported audible Spanish FAIL on 293c65f6. No new audible PASS evidence.
- **HTML**: older HTML has digital scheme practice modules. Functional parity with this new native UX needs explicit browser acceptance; no Web source files changed.

## Next
1. Mac safe `git status --short`, fast-forward `r7-adaptive-learning` preserving 3 historical Expo dependency stashes and untracked `node_modules/.expo/audit` from prior user logs, then `bash tools/verify_r7_local.sh --expo`.
2. iPhone Grammar → My Schemes: SER input `Somos amigos.` gives model match; try `Somos familiares.` for mismatch; select ESTAR, see draft reset; next question; open handwritten notes. Check accent keyboard.
3. Independently check real Spanish audio in Progress with silent switch OFF. Do not claim audio fixed just because app opens.
4. Next substantive content gate: correctly map the seven handwritten note scans to eight digital schemes, digitize/source-audit them line-by-line, connect exact digital references and genuine per-error practice; complete 16 grammar originals and two personal vocabulary sheets. Continue brand/Settings and full A1–B2 both Web/Expo.
5. Historical 15 major passes: initial source notes #1–10 completed and #11 open / nominal 5 remaining, but modern verified remaining still **UNRECONCILED**. No major pass accepted/deducted for this untested candidate.
