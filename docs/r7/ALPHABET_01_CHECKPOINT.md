# MI ESPAÑOL R7 — ALPHABET-01 / first live implementation checkpoint
Date: 2026-11-30. Branch: `r7-adaptive-learning`. **CODE SAVED; NODE/EXPO/DEVICE RE-VERIFICATION OPEN.**

## Current implementation
- `mobile/alphabet.js`: 27 modern Spanish letters with names, examples and Russian meanings; explicitly no independent CH/LL letters. Minimal teaching notes: silent h, ñ/n contrast, qu, accent stress, regional c/z differences.
- `mobile/App.js`: alphabet reference/recall panel within the already approved five-tab navigation, specifically in Grammar. Letter selection, free text check, reveal the correct name, Spanish example with existing TTS action; no objective audio credit, new store namespace, or fake progress counters.
- `tests/native-alphabet.test.cjs`: alphabet length/order/uniqueness, ñ, notes, and native source connection; linked into `.github/workflows/r7-preview.yml` and `tools/verify_r7_local.sh`.
- No changes to original image assets, `mobile/content/course.json` authored A1 lessons, `data/images.json`, SQLite KEY, historical R6 Web state, or five navigation labels.

## Commits
- `9af16ea`: add portable alphabet A1 data
- `75f97b1`: embed native alphabet recall UI
- `118cc6b`: test alphabet and Expo source contract
- `17b1b3d`: register test in CI
- `53b38a6`: register test in Mac verifier

## Honest limits
- First native learning UI only; **not yet** full adaptive spaced repetition for alphabet, voice-confirmed listening, independent phonetics recording, or an HTML feature-parity implementation. Do not misstate it as a finished alphabet curriculum.
- The owner previously reported Spanish voice **FAIL** and progress restoration **FAIL** on iPhone. Candidate fixes are not device-signed. Alphabet TTS uses same voice path and must not be marked PASS without real audio.
- No standalone Expo/HTML app branding or splash asset created here; original 25-source viewer code from ORIGINALS-25 still awaits real Mac run and physical user QA.
- Source-only GitHub verification and JS model checks are not equivalent to Node test run, real iOS export, or physical iPhone QA.

## Next actions (strict order)
1. On Mac carefully inspect `git status --short` and local SDK dependency changes/stash before `git pull --ff-only`; do NOT reset or delete Expo Go data.
2. Run `bash tools/verify_r7_local.sh --expo` on current branch and capture exact PASS/FAIL including `native-alphabet.test.cjs`, `native-originals.test.cjs`.
3. On iPhone: verify all 25 originals plus NOTES and vocabulary, zoom and orientation; in Grammar test alphabet A, Ñ, H, Z, answer checks, manual example pronunciation. Test cold restart with lesson progress and diagnostic voice output.
4. Fix confirmed QA errors, then implement a matching Web alphabet panel on separate R7 preview without breaking existing Web R6 app.
5. After both baseline blockers close, next major content step: exact transcription and interactive implementation of all 7 notes and 8 speech schemes, complete 16-sheet grammar; in parallel brand logo/onboarding, settings and A1–B2 full course.

**Remaining historic 15-major-pass count is UNKNOWN until original ledger is verified. No pass counted as completed by this checkpoint.**
