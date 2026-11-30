# LEARN-02 — first code checkpoint (2026-11-30)

**State:** CODE WRITTEN AND READBACK PENDING; integration acceptance OPEN. Related approved scope: [Cross-Project Learning System v1.0](CROSS_PROJECT_LEARNING_SYSTEM_V1.md), [Premium Academy Visual 01](PREMIUM_VISUAL_01.md).

## Deliverables
- `mobile/journey.js`: pure read-only derived course route. Uses exact `mobile/content/course.json`, `learning.read` and `learning.lessonProgress`; distinguishes available, started, active and completed lessons without modifying state. A2/B1/B2 display as not published until actual authored lessons exist. No CEFR level is certified by the app.
- `mobile/App.js`: Expo Lessons screen presents four level tiles, actual A1 cards, honest assessment counts, and point-of-resume from saved active state. Existing five text-only bottom tabs and local key are untouched.
- `src/adaptive/web.js`: the existing R7 floating cockpit offers an A1 lesson list driven by original R6 LESSON_DATA, calling existing LessonUI.show. Browser does not import or invent native A1 progress. Future levels explicitly not published.
- Tests: `tests/native-journey.test.cjs` covers unpublished levels, resume, subjective/objective distinction and separation of R6 data; `tests/premium-visual.test.cjs` adds integration contract checks. Added suite to `.github/workflows/r7-preview.yml`.

## Acceptance gates
1. Source and storage contracts: no write in journey module, no schema migration, original identifiers and original grammar assets unchanged.
2. Node: run full R7 workflow, including new native journey tests; capture test logs and actual result.
3. HTML: build separate preview and verify lesson buttons navigate to real R6 lesson, preserve browser R6 saved results, no blank screens.
4. Expo: bundle and test on actual iPhone; active lesson at step N stays step N; continue and score remain correct; grammar originals and sound unaffected; five labels readable.
5. Release: visual and owner acceptance remain separate gates; prior VISUAL-01 also awaits confirmation.

## Rollback
Use project Git history to revert individual LEARN-02 code commits. Do not reset Expo Go, delete SQLite records or overwrite Web R6 storage. No state migration was applied.

## Known open QA
This checkpoint proves source changes only, not green CI or live functional quality. User-tested Expo sound, font scaling, browser routes, offline source sheets, and both private backup flows require real QA. Do not count LEARN-02 as a completed major product pass.

## LEARN-02 feedback increment — 2026-11-30
- Added pure read-only `mobile/feedback.js` based on each existing authored task: independently identifies objective verified answers, incorrect answers, self-assessed writing/speaking, study exposure, and unverified audio. The reference answer is shown only when the response was objectively checked. Explanations come from the authored task, with no generated factual corrections or invented score.
- Native `mobile/App.js` now uses this feedback view, separates checked and unverified states, and invalidates old feedback whenever an answer is edited before advancing. Existing `learning.assess`, saved task identifiers, state schema, originals and the five text tabs remain unchanged.
- New `tests/native-feedback.test.cjs` (five scenarios) plus native UI integration contract tests in `tests/premium-visual.test.cjs`; CI workflow includes the new suite.
- Commits: `913b1f2` model, `f2af252` tests, `f9b8df9` native view, `c3ec8b2` CI, `730b83e` stale feedback fix, `0dfed53` writing edit fix, `264c6ff` visual contract.
- STATUS: GitHub source readback to verify. Actual Node test execution, browser, Expo bundle, iPhone, sound and owner QA **NOT VERIFIED**. Direct GitHub clone in execution container failed DNS. Do not call this a completed major pass.
- Next after actual QA: Web R6 assessment feedback review and true A1 completion/understanding criteria; do not alter R6 original materials silently.


## LEARN-02 quality and comprehension increment — 2026-11-30
- Fixed a **real Web R7 bug**: `src/adaptive/web.js` had `state=StateStore.loadProgress()` inside a strict-mode function without a local binding. On time save/manual practice this could throw `ReferenceError` after the persistent write; now the readback is returned without assigning an undeclared variable. No R6 storage keys or schemas changed.
- Added `tests/web-study-save.test.cjs`: VM mounts actual `src/adaptive/web.js`, opens cockpit, saves planned minutes and checks persisted state and no alert. Included in `.github/workflows/r7-preview.yml`.
- `mobile/journey.js` now computes an explicit `needsReview` flag from wrong objectively checked answers or existing targeted task-review state; a successful later short review clears this UI warning, while historical full-lesson scores remain untouched.
- `mobile/App.js` renders completed lesson as `✓ ЗАВЕРШЁН · ЕСТЬ ОШИБКИ` when applicable, not a misleading all-clear. Added nonmutating journey regression to `tests/native-journey.test.cjs`.
- Code commits: `d106303` Web strict bug; `3a43bec` browser-state VM test; `80d5753` review signal; `3f6e294` Expo UI; `75ede7e` regression; `7e9a96f` CI inclusion.
- QA **OPEN**: files saved via GitHub; actual execution of test suite / HTML preview / Expo iOS bundle / physical iPhone / real Web browser / owner sign-off is not claimed. Regression and owner acceptance are required before VISUAL-01 or LEARN-02 can be closed as a major product pass.
- Safety: no state migration, deletion, import, archive upload or changes to the 16 original grammar sheets, word counts and lesson IDs. Roll back code commits only, never user data.

## LEARN-02 accessibility/navigation hardening — 2026-11-30
- Web R7 cockpit `src/adaptive/web.js` now gives explanatory fallback when optional `LessonUI.show` or `setLib` handler is absent. Previously selecting a lesson did nothing, and missing library handler closed the cockpit without showing its warning.
- Expanded `tests/web-study-save.test.cjs` with navigation fallback and library fallback cases. Existing test suite is already referenced by R7 workflow; no additional dependencies.
- Code commits: `82100ba` Web UI fallback, `9370fb2` browser VM regressions. This is a targeted correction; unrelated course and state files untouched.
- QA: source saved and readback pending. No green CI, real browser, Expo bundle, iPhone, device audio, or owner-acceptance proof. Do not close VISUAL-01 or LEARN-02.

## Executed sandbox verification and reliability fixes — 2026-11-30
- **Actual executable checks:** 7/7 direct JavaScript tests of retrieved canonical A1 course, lesson journey, feedback and Web syntax; 3/3 mocked DOM interaction checks for HTML cockpit plan saving and missing navigation handlers. Then 8/8 direct executable checks after new corrections, including native data integrity, valid/invalid resume boundaries, review flags and unverified listening. These checks ran in an isolated JavaScript environment over code fetched from GitHub, **not** via Node project test command, Metro, a real browser or iPhone.
- **Reliability fixes:** `mobile/learning.js` previously rejected a resume step only if `step>19`, hard-coding all future lessons to twenty steps. It now checks `step < actualLesson.tasks.length`, allowing future lessons to differ in length while rejecting corrupt progress. `mobile/App.js` now clears the previous feedback result when pressing on-screen á/é/í/ó/ú/ü/ñ/¿/¡ after a graded answer.
- Added regression cases to `tests/mobile-course.test.cjs` (dynamic resume boundary) and `tests/premium-visual.test.cjs` (accent keyboard feedback reset). Existing R7 workflow already includes both files.
- Commits: `0a24a9c` resume boundary, `07e644c` native accent input, `0f557e9` resume test, `1a5a3e5` visual contract.
- **Release status unchanged**: NODE TEST RUN / GITHUB ACTIONS / HTML REAL BROWSER / EXPO iOS BUNDLE / PHYSICAL iPHONE / OWNER acceptance not yet proven. Git clone in execution container still failed host DNS. No new course content, no migration, no state reset. Do not count an official historical product pass until acceptance.

## LEARN-02 cross-lesson resume fix — 2026-11-30
- **Root cause:** `mobile/learning.js::begin` always reset `active.step` to 0 when returning to a previously started lesson after switching to another. Previously saved task results were preserved, but the student was forced to repeat previously answered tasks. No saved-state schema version change required.
- **Fix:** on starting a lesson without matching active pointer, derive the earliest unanswered canonical task from `results` by stable ID. For a lesson with completion marker, a deliberate retake still starts at step 0. Same-lesson active resume is unchanged. `mobile/App.js` route action directly starts/resumes in-progress lessons rather than merely opening their description.
- **Tests:** two new cases in `tests/mobile-course.test.cjs` for switch→return and deliberate retake. After changes, 6/6 executable targeted JavaScript checks passed in isolated V8 using fresh code fetched from GitHub. These are NOT the complete Node suite, CI, Expo bundling, live browser or iPhone verification.
- **Commits:** `e16d375` resume fix, `9b1b669` tests, `cf76613` Expo continuation action.
- **Safety:** no migration, no original-material edits, no deletion or resetting of existing R6/Expo data. Rollback with code revert only.
- **Still open:** full CI, Node suite, HTML build/browser QA, Expo export, iPhone TTS and originals zoom, backups and owner approval. VISUAL-01 / LEARN-02 remain unaccepted product packages.

## LEARN-02 listening-integrity checkpoint — 2026-11-30
**Root cause identified:** the Expo screen could retain a previously checked listening result in the local `feedback` state after the student restarted speech or opened a transcript. `nextTask` previously used this cached result without re-evaluating audio evidence, potentially counting listening that no longer qualified for an objective grade.

**Implemented in `r7-adaptive-learning`:**
- `mobile/learning.js`: pure `reassessBeforeSave(task, answer, flags)` re-evaluates from current answer and current `heard`, `speechCompleted`, `transcript` flags before any learning result or activity event is written. Requires prior check for non-study tasks, rejects a changed answer, and keeps self-assessed speech/writing nonobjective. Does not alter schema, existing saved grades or lesson IDs.
- `mobile/App.js`: `nextTask` saves freshly checked evaluation; `submitTask` only accepts hearing with confirmed finished speech. Restarting audio, opening transcript and subsequently confirming audio invalidate old feedback. Navigation between lessons increments the speech token and stops prior TTS to prevent stale completion callbacks.
- `tests/mobile-course.test.cjs`: three regression scenarios (post-check audio evidence, stale answer/unchecked task, self/study grading). `tests/premium-visual.test.cjs`: code-level UI contract for reset pathways. Both files are already included in the R7 workflow.
- Commits: `74510ed` logic, `c44d4f3` Expo, `1c3cf57` cross-lesson speech reset, `f47c06f` model tests, `e8f7cec` UI contract.

**Executed verification:** nine distinct targeted JavaScript assertions over the latest GitHub-fetched module were actually evaluated in an isolated V8 runtime: **9/9 PASS**. Cases included successful listening, transcript after success, replay, unfinished speech, changed answer, unchecked answer, free speaking, study exposure and UI wiring.

**Not verified:** full native Node test suite, official GitHub Actions runs, Expo iOS export, real HTML/browser rendering, iPhone speaker TTS or owner visuals. Container git clone fails DNS. This incremental code checkpoint does NOT close either VISUAL-01 or LEARN-02 and is not an additional accepted major product pass.

**Rollback:** revert only these code commits if regression; never erase SQLite/Expo Go or R6 browser data. Next mandatory QA: run Node + Web + iOS bundles and inspect real device sound (silent-mode behavior, replay/background, originals). Continue source-linked teaching improvements after stability gates.

## Expanded execution QA checkpoint — 2026-11-30

**GitHub source files were re-fetched and their actual test function bodies executed in an isolated V8 JavaScript harness that emulates the few Node APIs required by the tests.** This is stronger than source inspection, but is NOT a native `node --test` result, real filesystem run, GitHub Actions outcome, browser render or iOS bundle.

| Retrieved test suite | Passed / executed |
| --- | ---: |
| `tests/adaptive-core.test.cjs` | 11/11 |
| `tests/adaptive-bridge.test.cjs` | 4/4 |
| `tests/mobile-course.test.cjs` | 15/15 |
| `tests/native-journey.test.cjs` | 5/5 |
| `tests/native-feedback.test.cjs` | 5/5 |
| `tests/premium-visual.test.cjs` | 7/7 |
| `tests/web-study-save.test.cjs` | 3/3 |
| **TOTAL** | **50/50** |

Technique: fetch exact JavaScript/JSON sources from `r7-adaptive-learning` via GitHub connector; evaluate module functions with V8; load unchanged test bodies using a minimal CommonJS/test/assert/path/fs/vm shim, supporting their actual signatures. Test runner initially failed to resolve pseudo-file paths for two UI suites; harness path handling was corrected and both suites then passed. Those were harness errors, not confirmed app failures. No production code was changed in this checkpoint.

**Strict limits:** This run cannot validate binary WebP assets or their real SHA-256, real native backup cryptography and filesystem, Metro/Expo installation/export, responsive device visual output, TTS, iPhone audio, background/lock behaviour, browser engine rendering, or any GitHub Actions workflow result. `tests/native-backup.test.cjs`, `tests/native-restore-preview.test.cjs` and `tests/native-originals.test.cjs` were not executed. No signed green CI is claimed. GitHub clone from this container remains unavailable due to DNS resolution.

**Next acceptance gate:** On an actual checkout run the current `.github/workflows/r7-preview.yml` full Node suite; separately perform Web HTML build + real browser QA and Expo bundle + device QA (voice, 16 originals/zoom, lesson resumption, durable progress, private verified backups). Preserve R6 and R7 records and do not clear Expo Go/SQLite. VISUAL-01 and LEARN-02 remain **OPEN**, no official historical pass deducted.

## Backup and restoration preflight QA — 2026-11-30
- The execution container has Node.js `v22.16.0`, but `git ls-remote https://github.com/VvikB/Mi-Espa-ol.git HEAD` fails with `Could not resolve host: github.com`. Therefore the checked-out project is not available here and no honest full `node --test`, real iOS export, or HTML build can be claimed.
- Retrieved directly through connected GitHub: `mobile/backup.js`, `mobile/restore-preview.js`, native learning/course and R7 adaptive modules, plus the existing native backup/restore test sources.
- Executed **7/7 targeted JavaScript backup/preflight checks** over GitHub-fetched modules in an isolated V8 runtime: export/validate round-trip; altered payload rejected; read-only equal-state preflight; namespace conflict detection; foreign R6 backup refused; invalid live state refused; export payload detached from live state.
- **CRITICAL LIMIT:** The digest dependency was replaced in this isolated functional test by a deterministic NON-CRYPTOGRAPHIC test function. This checks checksum/control-flow behaviour only: it does **not** validate actual SHA-256, cryptographic security, native filesystem, real JSON import UI, or backup restore on iPhone. No actual restore is implemented; `restore-preview.js` performs zero writes and never returns a replacement state.
- No production code, stored course state or user data modified during these checks. Keep `VISUAL-01` and `LEARN-02` OPEN.
- **Next actions in real checkout:** `node --test tests/adaptive-core.test.cjs tests/adaptive-bridge.test.cjs tests/mobile-course.test.cjs tests/native-backup.test.cjs tests/native-restore-preview.test.cjs tests/native-originals.test.cjs tests/premium-visual.test.cjs tests/native-journey.test.cjs tests/native-feedback.test.cjs tests/web-study-save.test.cjs`; then `python3 tools/build_r7_preview.py`; `cd mobile && npm install --no-audit --no-fund && npx expo install --check && npx expo export --platform ios --output-dir dist-ci`. Capture exact terminal logs and validate original WebP hashes on disk before publishing acceptance status. On device verify sound, offline zoom/originals and private saved backup. Do not clear Expo Go or app storage.

## Local QA execution gate — 2026-11-30
- Added `tools/verify_r7_local.sh` (commit `612910c`) as a **non-destructive, reproducible Mac / checkout verification entrypoint**. It runs the ten exact R7 Node suites, separately builds the R7 HTML preview, and with optional `--expo` checks locally installed Expo dependencies and exports the iOS JS bundle. Evidence is kept at `.audit/qa/local-r7-UTCSTAMP/` with individual logs, source git status before/after, SHA-256 of Web preview where `shasum` is available, and `SUMMARY.txt`.
- Run from a checkout already on `r7-adaptive-learning`: `bash tools/verify_r7_local.sh --expo`. The script deliberately does **not** run git pull, npm install, expo install --fix, backups/import, SQLite reset, or copy private progress to GitHub. If `mobile/node_modules/.bin/expo` is absent it reports Expo as **SKIPPED**, not passed; if Node/Web tests fail it exits nonzero. The current local branch must match.
- This runner was committed but **has not been executed against a full local checkout by this assistant**: container DNS cannot resolve github.com to clone the repository. No CI/browser/iPhone PASS claimed. Detailed acceptance still requires Node logs, HTML browser checks, iPhone voice/originals and owner signoff. VISUAL-01 and LEARN-02 remain open.

## Physical iPhone R7 owner QA — 2026-11-30 (device findings, remediation candidate)
- **Device-confirmed PASS:** all five text-only bottom tabs/navigation, A1 lesson opens/assessment flow, original grammar sheets open and support zoom.
- **Device-confirmed FAIL:** audible Spanish text-to-speech, and progress as experienced after restarting Expo Go. These failures supersede purely simulated test assumptions; do NOT mark LEARN-02 or VISUAL-01 accepted.
- **Verified Mac builds from owner logs:** Node test suite returned exit 0, separate R7 HTML build returned exit 0 and Expo iOS JS export returned PASS_BUNDLE_ONLY at checkout `93cb6d98`. These are build checks, not functional device signoff. Local Expo dependencies were subsequently updated to SDK-compatible variants (Expo ~58.1.0, React Native 0.88.1 per CLI) and may remain modified locally; DO NOT overwrite the Mac user's package-lock or stash blindly.
- **Code inspection:** R7 saves state through `expo-sqlite/kv-store` with `Storage.setItem(KEY, JSON.stringify(next))`, but startup previously restored only `store` and available minutes and always opened initial 'today' tab; this can appear as progress loss when active state exists, but cannot yet explain or rule out actual storage loss.
- **Targeted code fix:** restore active lesson ID and 'lessons' tab on startup when stored course has `active`; immediately read back state after each storage write and reject mismatches with an explicit error (no silent reset). Separately, voice inventory is displayed independently of playback status (prior diagnostic count was immediately overwritten by `say` state updates).
- **Commits:** `d7c13be` restore/write-readback, `f5b86bf` regression contract, `2eea3df` independent voice inventory and `f591916` regression contract. Static code checks only for these commits; **no post-fix Mac build/iPhone PASS yet**.
- **Sound root cause not yet confirmed.** Official Expo speech docs say iOS physical devices are silent when the silent switch is on. First test with silent mode OFF, media volume up, and record both `voiceInventory` and `speechStatus` after the in-app test. Do not claim fixing sound merely by showing diagnostics. Never count an unheard voice as objectively verified listening.
- **Safety:** DO NOT clear Expo Go app data, change R7 storage key, remove SQLite database, reset user results or run `git stash pop` over SDK compatibility changes. Preserve existing original grammar materials, HTML, and R6 browser progress. Next device QA needs raw metrics: visible A1 step before exit and after restart, results count/active status, storage readback warnings if any, voice availability and callback status; capture screen if needed. Browser R7 still needs owner verification. Historical 15-pass ledger unchanged.
