# MI ESPAÑOL R7 — ALPHABET-VOICE-PICKER-01
Date: 2026-11-30. User submitted physical iPhone screenshots `IMG_8086.PNG`, `IMG_8087.PNG`, requested individual letter pronunciation and real selection among multiple installed Spanish voices; asked what further improvements are required.

## Evidence from user screenshots
- Physical iPhone Settings/Progress displays **18 Spanish voices**, preferred **Mónica (es-ES)**, and synthesized speech status completed. User's prior explicit AUDIO-ROUTE-02 report confirmed **3/3 audible diagnostic modes PASS**. Screenshot itself does not independently prove an audio waveform.
- Progress 7-day tiles report `0` minutes in last week, calendar/skill evidence report `10 min · 1 day` for vocabulary and a highlighted earlier date. These metrics use **different 7-day and 28-day windows**, so numerical disparity alone is not data loss; the UI previously failed to explain it.
- UI has a branded header, five text-only tabs and an independently visible large blue floating gear whose attribution has not been verified in repository source. Do not claim it is a native Mi Español control without direct proof.

## Actual code changes
- Product code commit **`1faec9bc91d26f966c0695d76e1921c794d2cead`**, `mobile/App.js`:
  - Grammar → Alphabet: pronunciation of the **Spanish name** of each of all **27** alphabet letters via separate `say(alphabet.getLetter(alphabetLetter).name)`; retain independent pronunciation of the example word.
  - Progress → Settings → Spanish pronunciation: list real installed `Speech.getAvailableVoicesAsync()` filtered to `es*` with per-voice name and locale, compact scroll, automatic option and "listen selected" action.
  - Voice identifier stored under existing separate preferences `mi-espanol-r7-interface-preferences-v1`, along with existing voiceRate. Each normal word/lesson/scheme/alphabet speech call uses selected voice via shared `say`; explicit automatic/diagnostic voice overrides remain available. Saved preferences are read at startup. No changes to course progress key or old data.
  - Explain that last-7-day summary differs from last-28-day skill metrics in Progress and the weekly report.
- `5f51f6e` new `tests/native-voice-picker.test.cjs`; existing test contracts were reconciled in `c5e8c36`, `3e834b4`, `6ebc5a5` with new voice selection and letter-name action.
- Local and GitHub CI test lists extended in `9fcca5d`, `8e6a4b6` (latest **code+tests** SHA **`8e6a4b6cc044640a8ad4331f4c8206a76bec0a53`**).

## Verification level
- Re-fetched `mobile/App.js`, actual 27-letter `mobile/alphabet.js`, and four test sources from GitHub; tested JavaScript source regex contracts: **107/107 MATCH**, zero mismatches. Executed alphabet data pure-module initialization and counted **27** entries.
- **NOT EXECUTED**: complete `node --test` runner, Expo iOS bundle, physical iPhone new features, HTML/Safari, actual selected voice speech after reload. Do not claim release/owner acceptance merely because source contracts passed.
- Last detailed full iPhone QA for older code `293c65f6`: 4 PASS / 2 FAIL. Later owner confirms 3/3 speech diagnostic modes audibly PASS under AUDIO-ROUTE-02, exact tested full local SHA not supplied. This new feature is a fresh **untested** candidate on top of that successful audio route.

## Safety / design constraints
- Preserve all 25 source images, 483 words, 73 grammar tables, 8 schemes/14 authored practice prompts, five text-only bottom tabs, local learner progress and existing SDK dependency stashes.
- Selected voice must be one of device-reported `es*` identifiers or null for automatic; if no installed Spanish voices, remain in automatic mode.
- No auto-credit for listening just because `onDone` fires. Actual learner confirms audible sample or chooses transcript, which is reading only. New UI does not migrate data or overwrite course schema.
- A letter name in isolation is spoken using device TTS, not a verified phoneme/recorded narrator; exact phonetic sound and region variation still need editorial and physical listening acceptance. Native app icon/splash and HTML alphabetical parity remain open.

## Next QA / quality work
1. Mac working checkout `~/Projects/Mi-Espanol-R7`: inspect `git status --short`, safely `git pull --ff-only origin r7-adaptive-learning` only if clean tracked source, preserve local caches/stashes and prior iPhone progress, then `bash tools/verify_r7_local.sh --expo`. Record full SHA and resulting .audit/qa path.
2. iPhone Grammar → Alphabet: Ñ name `eñe` plays and separate example `año` plays; test A/H/Z and quick switching without crashes.
3. Progress → Settings → Spanish pronunciation: tap select voice, verify list names and locales; choose Mónica vs another installed Spanish voice, listen each, close/reopen Expo Go, verify selection survives and word `café` / scheme uses selected voice. Test automatic fallback and unchanged pace settings. No claim of passage until user explicitly reports audibility and selected voice effects.
4. Progress: check explanation of different 7-day/28-day windows vs user screenshot, no fake minute inflation. Source original 16+7+2 page-by-page digitization and A1–B2 course/HTML parity are large remaining items. Do not certify 15 major passes complete from candidate code.
