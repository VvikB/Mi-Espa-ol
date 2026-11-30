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
