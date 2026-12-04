# MI ESPAÑOL — APPEND-ONLY CHRONOLOGY / CHANGE LEDGER
**Never rewrite or erase historical entries. Append session IDs with date, base SHA, code SHA, accepted SHA, decisions, tests, OPEN items, next action.** Evidence levels: SOURCE, STATIC, NODE, BROWSER, BUNDLE, DEVICE, OWNER. Historical references are not live pointers: current status is `CURRENT_POINTER.json`.

| Date | Evidence / source | Historical milestone | What remains OPEN |
|---|---|---|---|
| <=2026-11-03 | user master v3 (18 pages) and `Mi_Espanol_v3_Requirements_Gap_and_Draft_QA_2026-11-03.md` | Earlier internal HTML candidate recorded 459 vocabulary entries, 58 exercises, 85 grammar tables, 84 day questions + 84 free responses, 24 listening situations, 25 originals. These figures describe a **different candidate** and browser-checkpoint, not automatically R7 data. | Exact original HTML assets/version access, mapping of 85 vs 73 tables, provenance/source line comparison, real-device acceptance |
| 2026-11-03 | `Mi_Espanol_MASTER_PROJECT_HANDOVER_2026-11-03.docx` exact 5-page handover | Historical pass **№1–10 noted as completed**, **№11 open**, nominal remaining **5/15 including №11**; original executable Stage10 and Stage11 HTML missing; 131-word recovery candidate cannot replace them. | Historic numerical count is NOT fully verified deliverable completeness; no code or QA to accept historic Stage10/11. |
| 2026-11-03 | `Mi_Espanol_v3_Curriculum_Checkpoint_2026-11-03.md` exact source | Separate HTML candidate: **12 newly authored conjugation tables appended to original 73 = 85**; 115 added authored theme words, 84 custom daily questions, 84 self-expression prompts, 24 listening situations. These were **authored additions**, not demonstrated original 16-page transcriptions. | Check if original candidate HTML and asset scripts recoverable; source/ID review before reintroducing, no blind count merge. |
| 2026-11-05/06 | `main` R4 tag `r4-checkpoint-2026-11-05`, `docs/CURRENT_STATUS.md` | R4 483 vocabulary entries, 73 tables/16 sections, 8 schemes, 25 images, 84 *technical* dayPlans, backups and historical R2 iPhone word-audio PASS | 18 ambiguous source entries; R4 physical acceptance, real 84 lessons |
| 2026-11-06 | `r5-content-review` `docs/r5/RESTORATION_R5.md` | R5 364 table rows compared to 16 originals, 10 grammar corrections, 483 vocab reviewed, 6 Spanish + 56 Russian corrections, 103 new examples with provenance, 7 scheme-to-note links, 8th unsourced | Full source transcription, all exceptions, source IDs, user tests |
| 2026-11-07 | `r6-a1-lessons` `docs/r6-quality-review/REPORT.md` | Six A1 lessons reviewed; 858 old IDs retained, 36 additional IDs, refined explanations, 41 controls, error-based review, safeguard of drafts/progress; historical R6 baseline | A2/B1/B2 not published; ELE editorial review, real-device reviewed build |
| 2026-11-22/23 | `r7-adaptive-learning` `PROJECT_CONTINUITY.md` | Standalone HTML R7 preview + mobile Expo course (six A1 lessons, 120 steps), adaptive daily plan, local history; export JSON; read-only restoration preview | Sound, import, parity and actual content coverage |
| 2026-11-29 | Owner Mac terminal `.audit/qa/local-r7-20261129T235739Z` | Node 0, Web build 0 and Expo JS bundle PASS_BUNDLE_ONLY on code `93cb6d98` | Device, audio, content |
| 2026-11-30 | Owner Mac terminal `.audit/qa/local-r7-20261130T043429Z` | Fast-forwarded R7 to `293c65f6`, stashed dependency changes without dropping older stashes, Node 0, Web 0, iOS JS bundle PASS_BUNDLE_ONLY | No visual/device confirmation of that bundle yet |
| 2026-11-30 | Owner iPhone QA `docs/r7/IPHONE_QA_2026-11-30_293c65f6.md` | 4 PASS: source groups, sampled source pages, zoom/rotate/pages, A1 persisted step; 2 FAIL: alphabet UI and audible Spanish speech | 25/25 image proof, audio, native UI acceptance |
| 2026-11-30 | `docs/r7/DEVICE_QA_FIX_CANDIDATE_2026-11-30.md` | New alphabet verdict display + two independent voice diagnostic paths, tests. | Real audio and alphabet device re-test |
| 2026-11-30 | code sequence `2768cb6` → `9b4bb64` → `b7fa796` → `2375d77` → `2ecd946` → `ba5312e` | Candidate R7 replaced grammar long feed with compact **Rules/Schemes/Alphabet/Originals** screens; reused eight digital schemes from older Web source; explicit retry/record-error path; partial settings with saved voice speed; in-app wordmark/loading; Expo display name Mi Español. | This code was never formally Mac-built or iPhone-accepted. Splash/icon and full settings not delivered, HTML parity incomplete. |
| 2026-11-30 | **GOV-MI-CONTINUITY-001** (this audit and owner request) | Audited earlier branches, exact v3 and MAX Hub. Created stable `START_HERE.md`, chronology and source-to-feature/roadmap records. | Verify Hub pointer, Mac QA on latest code, native preview visual, source fidelity, approved 15-pass ledger. |

## MANDATORY NEW SESSION ENTRY
```text
YYYY-MM-DD / SESSION-ID / owner request exact summary
Before: live head SHA, last owner-accepted SHA
Scope & decision: APPROVED/PROPOSED/OPEN
Change: file paths and commits
Verification: source / Node / browser / Expo bundle / iPhone / owner, each separately
Risk & rollback: preserved data and last verified code
After: new live head and next action; update CURRENT_POINTER and Hub
```
No auto-claims from HEAD, CI, test counts, or historical summaries. Historical 15 major product passes: confirmed remaining UNKNOWN. No scheduled background work.

| 2026-11-30 | **INPUT-QUALITY-01** `docs/r7/INPUT_QUALITY_01_CHECKPOINT.md`, base code `ba5312e`, latest code+test `70453ff` | Added isolated short-answer input guard `mobile/answer-quality.js`, inline A1 answer invalid warning (no fake grade), repeat answer route guard, test + local/CI registration. Original A1 `café` corrected via reasoned spelling not nonsense penalty. JS pure smoke static PASS only. | Mac Node/Web/Expo NOT RUN on this SHA; iPhone/owner NOT ACCEPTED; audio still FAIL last tested, full content and settings open. |

| 2026-11-30 | INPUT-QUALITY-01 correction `a9cebd4` | On retrieved source, actual pure-function smoke found `cafè` was incorrectly blocked by character guard; permit this as a meaningful typo to be corrected by grading, no change to valid Spanish key. | New Mac Node/Expo/iPhone unverified. |

| 2026-11-30 | Owner: “Проверил. Работает. Выглядит всё уже круто.” (no exact SHA specified) | Positive qualitative UX feedback about current Mi Español; no separately reported audio PASS or complete test gates. | Do not overwrite exact last SHA of detailed iPhone QA without new evidence. |
| 2026-11-30 | **SCHEME-PRACTICE-01**: source-based native digital scheme exercise commits `872ff18`, `8a5f014`, `6383cf5`, `67e2bb9`, `5c607dc`; checkpoint `docs/r7/SCHEME_PRACTICE_01_CHECKPOINT.md` | 8 native schemes expose 14 authored phrase translation questions, exact model comparison/feedback, next, accent keyboard and access to notes group; no schema/progress change. GitHub-source smoke: 14/14 model answers + UI regex contracts. | Full Node/Expo/Mac/iPhone/HTML browser acceptance OPEN; handwritten source mapping and Spanish audible TTS OPEN. |

| 2026-11-30 | SCHEME-SOURCES-01: code `6365e72`, `cb5f0ad`, `d9c84fa`, `47a1059`, `003eff2`; checkpoint `docs/r7/SCHEME_SOURCES_01_CHECKPOINT.md` | Inspected exact R5 restoration and unverified reports; made 7 thematic links visibly non-final, 8th scheme explicitly no confirmed manuscript; honest archive navigation, tests; isolated GitHub-source smoke PASS. | Exact NOTES page pairing, line-by-line handover, Mac Expo and iPhone tests OPEN. |

| 2026-11-30 | WEB-SCHEME-PARITY-01, code `10b51db`, tests `0a0d82e`, local/CI `a5e2eb3`/`ef928bc`; checkpoint `docs/r7/WEB_SCHEME_PARITY_01_CHECKPOINT.md` | HTML now displays exact limits of first seven thematic-note links and eighth unsourced scheme, including archive notice. Source-regex smoke matched, controls preserved; files reread from GitHub. | Full Node/HTML browser/Expo/iPhone NOT RUN on this code; exact notes pages and audio open. |

| 2026-11-30 | **AUDIO-ROUTE-02** owner: “произношение пропало”. Code `8eec14b`; audio regression `d400027`; CI `53836d7`/`1aa0807`; existing test correction `4e8a654`. Checkpoint `docs/r7/AUDIO_ROUTE_02_CHECKPOINT.md`. | Shared expo-speech now defaults to system-managed iOS session, volume 1, third diagnostic compares app session. Fetched source regex contracts 88/88; no actual iPhone audio proof. | Owner audible speech FAIL; full Mac/Expo/iPhone QA OPEN, do not award listening credit without hearing. |

| 2026-11-30 | AUDIO-ROUTE-02 physical device follow-up: owner reports AUTO voice PASS, installed Español PASS, app session PASS. Detailed QA `docs/r7/AUDIO_ROUTE_02_DEVICE_QA_2026-11-30.md` | **All three diagnostic output modes audibly PASS on iPhone.** This does not change prior detailed 293c65f6 historic failures and no exact local SHA was printed. | Word/lesson/scheme/alphabet, listening confirmation, Mac/Expo build logs, Safari audio are still OPEN. |

| 2026-11-30 | **ALPHABET-VOICE-PICKER-01** owner iPhone screenshots `IMG_8086.PNG`, `IMG_8087.PNG`; code `1faec9b`, tests `5f51f6e` and reconciled `c5e8c36`/`3e834b4`/`6ebc5a5`, CI `9fcca5d`/`8e6a4b6`. `docs/r7/ALPHABET_VOICE_PICKER_01_CHECKPOINT.md` | 27 separate letter-name audio buttons and independent example audio; list/select/persist real installed Spanish voices and apply across shared speech routes. Explicit seven-day vs 28-day progress windows. GitHub code-source checks 107/107. | Native Mac Node+Expo and physical voice-picker/letter sound UNTESTED; last diagnostic 3/3 audible PASS remains, full Spanish content not complete. |

| 2026-11-30 | **ALPHABET-TAP-02 / LOGO-RECOVERY** user rejects temporary M, requests pronunciation by tapping letters. Code `87c23ca`, tests `87cf745` and `4e541a3`, checkpoint `docs/r7/ALPHABET_TAP_02_LOGO_RECOVERY.md` | Alphabet tap directly invokes Spanish name TTS, no redundant button; example audio preserved. 94/94 static source regex contracts matched. Repo/Project search did not recover exact approved logo artwork; temporary monogram NOT accepted, native icon/splash absent. | Mac/Expo/iPhone unverified on new code; correct original logo asset and both clients' brand integration OPEN. |

| 2026-11-30 | ALPHABET-TAP-02 owner follow-up: “работает. Алфавит стал лучше”; `docs/r7/ALPHABET_TAP_02_OWNER_QA_2026-11-30.md`. | Owner confirms changed alphabet tap interaction functions and UX improved. New code candidate `4e541a3`; no exact local SHA provided. | Approved original logo still missing; no per-letter linguistic proof, voice selector persistence and all-platform release QA yet. |

| 2026-11-30 | **GRAMMAR-NAV-01** owner “за минимум проходов, максимум результата”; code `6f078bf` (pure index), `f01aeae` (native interface), `13db369` (tests), `e28bb38`/`cca2784` (local+CI), `docs/r7/GRAMMAR_NAV_01_CHECKPOINT.md` | One integrated improvement: all 73 source-data tables searchable by Russian/Spanish titles/rows/examples, accent-insensitive café/cafe, previous/next across 16 sections. Pure JS actual data smoke passed 73 entries; 63/63 source UI assertions matched. | Full Mac/Expo/iPhone & Safari browser not tested, source line-by-line audit and exact approved logo still open. No historical major pass deducted. |

| 2026-11-30 | **GRAMMAR-WEB-PARITY-01** source `ad278ba` corrected `b92777e`, tests `64e7098`, local+CI `93891b1`/`8707e34`; `docs/r7/GRAMMAR_WEB_PARITY_01_CHECKPOINT.md` | HTML library now matches Expo's search by 73 grammar tables in 16 chapters incl accent-insensitive cafe/café, Russian topics and prev/next; removes unverified exact original page mapping. GitHub source JS parsing / functional snippet smoke PASS. | Full Mac Node, HTML actual browser, Expo bundle and iPhone NOT TESTED; approved logo original and source transcription still OPEN. |

| 2026-11-30 | **GRAMMAR-PRACTICE-BRIDGE-01** one integrated package: 38 authored A1 task→digital rule links (`47e08b5`), Expo two-way navigation (`193e9c0`), due-review explanation (`d8ca191`), HTML grammar practice navigation (`eaaac09`), tests `8d4afa9`/`9909ae6`/fix `3ae2bd0`, CI `25e145e`/`df6cee0`; QA `docs/r7/GRAMMAR_PRACTICE_BRIDGE_01_CHECKPOINT.md` | 38/38 source links point to real A1 questions and existing grammar tables; source-checked 73/73 frontend assertions, HTML JS syntax valid. No progress or source asset changes. | Full Mac Node/Web build/Expo bundle/Safari/iPhone NOT RUN; link editorial and error recovery device acceptance OPEN. No 15-pass deduction. |

| 2026-11-30 | **TABLE-RECALL-01** source model `11a4109`, native interface `befb29d`, navigation-reset fix `d093be2`, regression `d0e35bb`, local+CI `f23d695`/`9c25491`; `docs/r7/TABLE_RECALL_01_CHECKPOINT.md` | One integrated self-recall mode for all 73 grammar tables / 364 original source rows, first column prompt, reveal original remaining cells, next/restart; protected saved student progress and course IDs. Real source JS check 364/364, UI contracts 65/65. | Full Mac Node/HTML build/Expo bundle/Safari/iPhone not tested; 364 are self-recall cells NOT graded authored exercises. Historic major-pass count unchanged. |

| 2026-11-30 | **A2-01-CROSS-PLATFORM-01** source `0250410`, native publish `66f9673`, UI `9a7a08e`, web shared lesson runtime `ee222c9` with fixes `34d3fd7`/`0b96306`, HTML library `eb1add3`, R7 builder `058e2d4` fixed `909ce17`; tests `74db409`/`11cba01` and earlier test count adjustments, CI `84b0505`/`d213df9`; checkpoint `docs/r7/A2_01_CROSS_PLATFORM_01_CHECKPOINT.md` | New **authored A2-01: 20 steps**, 4 explanations, 10 words, 8 dialogue turns, reading, listening, writing, speaking, 7 control steps. Same source in Expo and HTML, **7 total published lessons / 140 steps**, original 6 A1/120 steps identical. Isolated JS source QA and 20/20 HTML simulated progression, old A1 preserved; no false verified HTML listening. | Full Mac Node+HTML build/Expo iOS/Safari/iPhone NOT RUN; A2-01 is one lesson, not a completed CEFR A2 level; 15 historical major-pass count not deducted. |

## 2026-11-30 — A2-WEB-SAVE-ROLLBACK-01 (non-accepted reliability patch)
- Base live branch HEAD before edits: `10b27dcf3bfc98d9aee6e336d2773b98357d7a72` (7 documentation commits after product SHA `d213df9`).
- HTML `src/a2-web.js` code `d53e017`: if browser `save()` returns false or throws, restore previous in-memory `state.miA2Web` on step advancement AND restart; do not silently advance after persistence failure.
- Regression `tests/web-a2-course.test.cjs` code `0b177c6`: false-return, thrown save and failed completed-lesson restart; existing tests remain. Test execution not available in connector environment, **NODE/CI/BUILD/BROWSER/EXPO/IPHONE/OWNER NOT RUN**. GitHub source readback required.
- Original 6 A1 lessons/120 task IDs + A2-01/20 tasks and source scans unchanged; local browser and Expo progress remain independent. Historical 15-pass count UNCHANGED (nominal 5, verified remaining unknown). Next: execute `bash tools/verify_r7_local.sh --expo` and Safari/iPhone persistence QA; continue A2/B1/B2 authored curriculum.

## 2026-11-30 — A2-02-DUAL-PLATFORM-01 (authored curriculum; owner acceptance OPEN)
- Starting live HEAD `34489edc403fd96d1aa71dd4c803a3ae5ee4ae45`. New original authored `mobile/content/a2-02.js`; publish append-only via `mobile/learning.js`, shared-source standalone HTML via `src/a2-web.js` and `tools/build_r7_preview.py`; 8 lessons, 160 unique steps, 2 A2 lessons (A1 all 120 IDs and A2-01 all 20 preserved), B1/B2 unpublished. Old browser `miA2Web` untouched; new A2-02 uses `miA2Web02`.
- Regression tests added and counts updated; local verifier and workflow include new A2-02 test. Isolated JS execution: authored A2-02 20 unique steps, 7 controls, 4 explanations, 10 lexicon, 8 dialogue, complete expected answers; HTML simulated 20/20 each course and preserved old A1 state, no listening verification claim. Full Node/CI/Mac/Web build/Expo/Safari/iPhone/owner QA NOT RUN.
- Detailed file `docs/r7/A2_02_DUAL_PLATFORM_01_CHECKPOINT.md`. Exact owner-approved logo, all source-to-digital proof of 25 scans, substantive remaining A2/B1/B2 and native restore OPEN. 15 historic passes: nominal 5 remaining, verified remaining unknown, no new accepted pass deducted.

## 2026-12-01 — A2-02-REGRESSION-01 (tests added; execution pending)
- Session verified live branch HEAD at start `34489edc403fd96d1aa71dd4c803a3ae5ee4ae45`; current branch already contained A2-02 dual-platform implementation: shared lesson data `mobile/content/a2-02.js`, course registry `mobile/learning.js`, HTML selector/storage `src/a2-web.js`, build injection `tools/build_r7_preview.py`, prior source candidate `4edc890aa4771960b513ad7c05cf3ea9b4c2e9b9`. Existing pointer recorded isolated V8 20-step/HTML smoke, not full Mac/iPhone QA.
- This session added regression assertions in `tests/a2-01-course.test.cjs`: A2-02 completeness and stable IDs, answer/listening assessment, and additive A1/A2-01 progress preservation. Commit `b2a8f7d57d06acee5c414a7686308a0ea004d532`.
- No curriculum or app source changed in this test-only commit. Test execution, complete HTML build, Expo export, Safari/iPhone, and owner acceptance **NOT RUN**. A2-02 exists as 2nd A2 lesson; B1/B2 remain unpublished.
- Next: run targeted Node suites and HTML build, then Expo bundle and device QA for both A2 lessons; only then author A2-03.
- Historical 15-pass ledger unchanged: 10 historical claims, #11 open, 5 nominal; verified count still UNKNOWN.


## 2026-12-04 — R7 full local QA diagnosis and targeted fixes

- Owner ran `bash tools/verify_r7_local.sh --expo` twice on `a8efa8a0`.
- Evidence: selective A2 suite 19/19 and standalone HTML build PASS; full Node suite 129/130. The only failure was an exact UI-label assertion in `tests/native-scheme-practice.test.cjs`: app navigation already opened the notes archive, but the button text no longer matched `Открыть рукописные конспекты`.
- Expo dependency check reported `expo@58.1.0` where `~58.1.1` is expected and `expo-file-system@58.0.15` where `~58.0.16` is expected.
- Targeted fixes committed: `7133229` changes only the notes-entry button label, preserving its existing route; `6a4be08` aligns the two package versions in `mobile/package.json`. Test assertion was not weakened or removed.
- Both fixes were read back from GitHub. Full Node/Expo verification on the new candidate is pending. No physical-device or Safari acceptance is claimed.


## 2026-12-04 — R7 second stale handwritten-notes label assertion repaired

- Owner diagnostic on local HEAD `7d171e28fdb15b40cc327bdcc196a1423fa221ed` confirmed that `tests/native-scheme-practice.test.cjs` already expected the current label `Открыть рукописные конспекты`, while the actual remaining Node failure was in `tests/native-scheme-sources.test.cjs:30`.
- The second test still expected the retired label `Посмотреть архив семи конспектов`. Updated only that exact UI-label assertion to `Открыть рукописные конспекты`; preserved the source-uncertainty assertions, test coverage, app navigation and progress behavior.
- Fix committed as `3c3f5a2a59c247dea5e9a2fbbf459577946f85a0`. `docs/CURRENT_POINTER.json` updated in `109e83a7088d6a3e13c29dfb7d434af861ae9d3d`.
- Await owner pull and rerun of the complete local verifier. Prior run on `7d171e28`: HTML build PASS; Expo iOS JS bundle PASS_BUNDLE_ONLY; Node suite failed only the stale assertion above. No new Node/HTML/Expo run yet on the fixed candidate; physical iPhone/Safari and owner acceptance remain OPEN.

## 2026-12-04 — R7 automated QA passed on owner Mac

- Owner fast-forwarded `r7-adaptive-learning` from `7d171e28` to `dea17bfa` and ran `bash tools/verify_r7_local.sh --expo`.
- Terminal evidence: Node test exit **0**; separate HTML build exit **0**; Expo iOS JS bundle **PASS_BUNDLE_ONLY**.
- QA evidence directory: `.audit/qa/local-r7-20261204T204306Z`.
- This validates the automated local gates on the owner checkout. It does not validate physical iPhone execution/audio/visuals, Safari runtime, or owner acceptance. The terminal output says to compare `git-before.txt` and `git-after.txt`, but does not include the comparison result; this remains to be inspected.
- Next gate: owner tests A2-01/A2-02 on iPhone Expo Go, verifies independent lesson resume and preservation of prior A1 progress, then tests both A2 lessons and independent progress persistence in standalone HTML/Safari. No historical 15-pass ledger deduction is made.

