## Owner acceptance after successful automated QA — 2026-12-04

- Owner fast-forwarded to branch HEAD `dea17bfa9a30bc1a81b65910a371e56eaa35b8d9` and ran `bash tools/verify_r7_local.sh --expo`.
- **PASS:** Node suite (exit 0); separate R7 HTML build (exit 0); Expo iOS JS bundle (`PASS_BUNDLE_ONLY`). Evidence: `.audit/qa/local-r7-20261204T204306Z`.
- **Still open:** physical iPhone, audible speech across lesson/word/scheme routes, visual acceptance, Safari runtime, and owner acceptance. A JS bundle is not proof of physical-device behavior.
- Next: on iPhone Expo Go, open A2-01, complete part of a lesson, close/reopen the app and verify exact-step persistence and unchanged earlier A1 progress; open A2-02, switch back to A2-01, close/reopen and verify each lesson resumes independently. On Safari, open the standalone R7 preview, verify A2-01 and A2-02 selectors, independent browser progress keys, and reload persistence. Do not clear Expo Go or browser storage.
- Inspect `git-before.txt` and `git-after.txt` in the QA evidence folder and report whether the verifier observed any source changes. Do not infer the answer from the summary line alone.
- No historical major pass is closed or deducted by this technical QA run.

## Immediate next QA — A2-02-REGRESSION-01 (2026-12-01)
1. Run `node --test tests/a2-01-course.test.cjs tests/native-journey.test.cjs tests/web-a2-course.test.cjs`.
2. Run `python3 tools/build_r7_preview.py` and verify both A2 lesson selectors, independent browser progress keys and reload persistence.
3. Run Expo export; owner verifies A2-01/A2-02 on iPhone and old A1 progress survives close/reopen.
4. Only after these checks, author and integrate A2-03; B1/B2 remain in the release scope.
5. Do not deduct any of the historical 15 passes until a complete package is accepted.

## A2-02-DUAL-PLATFORM-01 — NEXT PHYSICAL & EDITORIAL QA (2026-11-30)
- Added complete new A2-02 in Expo and separate R7 HTML from canonical JS, 20 steps; now 8 published lessons / 160 unique tasks. A2-01 and all 120 A1 source task IDs unchanged. HTML A2-01 saves in `miA2Web`; A2-02 in `miA2Web02`. Limited runtime JS/DOM simulated both 20-step lessons PASS; full local Node/Web build/Expo export, Safari and physical iPhone NOT RUN.
- Next Mac safe `git status --short; git pull --ff-only origin r7-adaptive-learning; bash tools/verify_r7_local.sh --expo` on clean/reconciled tree. Device: finish part of A2-01, restart and confirm exact step plus prior A1 result; A2-02 start, return A2-01, restart. Safari: separate A2 keys and no R6 data loss. Exact approved logo recovery, scan fidelity and remaining substantive A2/B1/B2 open. Never deduct historical nominal 5 until owner-accepted QA.

## A2-WEB-SAVE-ROLLBACK-01 — pending executable QA (2026-11-30)
- Product HTML state rollback `d53e017`, tests `0b177c6`: failed/throwing save no longer falsely commits in-memory A2 step or restart. No changes to lesson content, student data schema or Expo. Node/CI/Safari/iPhone **NOT RUN**; source readback pending.
- Run `bash tools/verify_r7_local.sh --expo` on clean or safely reconciled local branch, then Safari A2 navigation with storage save failure and restart; verify 120 old A1 IDs, current A2, Expo content and sound. No major historic pass counted.

## A2-01-CROSS-PLATFORM-01 — REAL CONTENT MILESTONE, NEXT QA (2026-11-30)
- Latest product/test SHA `d213df9b530b2043363004a89442dfc343747fd4`. FIRST real authored A2-01 «Что я уже сделал(а)» in Expo + R7 HTML using SAME source. 20 new steps with full explanation/dialogue/lexicon/reading/listening/writing/speaking, 7 controls; old 6 A1/120 steps unchanged, now 7 published/140 steps. Source isolated checks PASS, HTML 20/20 mocked steps, no false listening credit. Full Mac `node --test`/Web build/Expo/Safari/iPhone NOT RUN. `docs/r7/A2_01_CROSS_PLATFORM_01_CHECKPOINT.md`.
- Mac: `git status --short`, safe `git pull --ff-only origin r7-adaptive-learning`, `bash tools/verify_r7_local.sh --expo`; preserve local Expo SDK stash, cached node modules, progress; record exact SHA and log. iPhone open A2-01, complete a task, restart and resume; A1 prior lesson progression unchanged. HTML separate R7 preview Library→A2, navigate/answer/reload, ensure historic R6 browser data untouched.
- Continue real lesson authoring for A2 then B1/B2, source-by-source fidelity 16 grammar/7 notes/2 vocab, recover exact user-approved logo. A2 lesson is additive, not certified full level. Historical nominal 5/15 pending accepted ledger reconciliation.

## TABLE-RECALL-01 — CURRENT NEXT QA (2026-11-30)
- Latest product+test code `9c254919abff00f1f445f38873952ee1bcba0306`: Expo full source-based reveal practice across 73 digital tables / **364 table rows**, matching HTML hide/reveal principle. Checkpoint `docs/r7/TABLE_RECALL_01_CHECKPOINT.md`. Actual source JS: 364/364 rows and 65/65 UI source checks PASS; full Mac Expo/browser/iPhone **not run**.
- Mac status, safe pull from `r7-adaptive-learning`, `bash tools/verify_r7_local.sh --expo` (preserve Expo SDK local stashes, caches, learner storage). iPhone Grammar→Правила→Ударение→«Тренировать формы»→«Показать ответы»→«Следующая форма», change table resets reveal, return full table; verify old A1 step and accepted alphabet letter tap.
- Do not count 364 as A1-B2 authored/scored questions. Next real curriculum package: original-to-digital source audit 16 grammar + 7 notes + 2 vocab, full authored A1–B2 and exact approved logo recovery. Historic 15-pass ledger unchanged.

## GRAMMAR-PRACTICE-BRIDGE-01 — NEXT ACCEPTANCE 2026-11-30
- Latest product+test candidate `3ae2bd003c40dbf39f50db6893dc3e1ee8be7a38` links 38 existing native A1 objective tasks to related digital rules; error/review→rule, return to lesson and reverse table→published lesson. HTML hidden forms→separate practice. Full QA report `docs/r7/GRAMMAR_PRACTICE_BRIDGE_01_CHECKPOINT.md`. Source static checks: 38/38 links, 73/73 contracts, JS syntax PASS; **no Mac full tests or device/browser acceptance on candidate**.
- Mac safe status/pull (no destructive reset/stash pop), `bash tools/verify_r7_local.sh --expo`. iPhone A1-01 task:05 `cafe` wrong→«Почему?»→Ударение→return to SAME task→`café`, ensure no duplicate scoring. Due-review explanation-to-rule no automatic grade. Safari Grammar Table hidden cells and Practice navigation; preserve learning progress. Prior accepted tap alphabet and 3/3 audible diagnostics must remain.
- Important remaining substantive work: original approved logo asset NOT recovered, 16 grammar/7 note/2 vocabulary originals complete digital source audit, full authored A1–B2, two-client parity, safe native import/restore and release QA. This is one integration packet, not a counted accepted historical major pass.

## GRAMMAR-WEB-PARITY-01 — HIGHEST NEXT QA (2026-11-30)
- Latest product CODE+TEST `8707e3445626a88ec11b634bbb02242d2d538bb2`: HTML Digital Tables now searches 73 rows-based tables incl cafe/café, follows prev/next across chapters as Expo, links to ORIGINAL ARCHIVE instead of unverified assumed page. Pure JS source smoke PASS; full Mac Node/Web/Safari/Expo/iPhone NOT RUN. `docs/r7/GRAMMAR_WEB_PARITY_01_CHECKPOINT.md`.
- Run safe Mac `git status --short; git pull --ff-only origin r7-adaptive-learning; bash tools/verify_r7_local.sh --expo` preserving SDK stashes, Web/Expo progress. Safari test HTML search and navigating returned grammar table, across-section next, manual original archive; same flow on iPhone Expo. Preserve owner-accepted alphabet and 3/3 voice diagnostic PASS.
- After validation, invest in source-based 16 grammar/7 note/2 vocabulary complete digitization, full A1–B2 content and recovering exact previously approved logo (temporary M is not approved). Do not reduce historical 15-pass budget for source-only changes.

## GRAMMAR-NAV-01 — NEXT INTEGRATED USER QA
- Latest product code `cca27841c9fbdb1e9e8c4297d76183d6c8ea578a`, one package: fully offline searchable 16 sections/73 tables + next/previous across sections. GitHub-source pure checks 73 and 63/63 UI contracts, full Mac/Expo/iPhone NOT RUN. Report `docs/r7/GRAMMAR_NAV_01_CHECKPOINT.md`.
- Mac safe status + fast-forward + `bash tools/verify_r7_local.sh --expo`; iPhone Grammar→Правила: search `cafe`/`café` and `артикли`, open result, next/previous boundary, verify accepted alphabet tap and saved lesson state unchanged.
- Product priority after: exact earlier approved logo file still missing, 16 grammar/7 notes/2 vocabulary source-to-digital editorial proof, A1–B2 full lessons, HTML parity. Single integrated packages rather than button-by-button counts; 15 historical major-pass ledger unaltered.

## ALPHABET-TAP-02 — OWNER CONFIRMED WORKS (2026-11-30)
- Owner: “работает. Алфавит стал лучше”. Alphabet letter-tap interaction now **PASS_OWNER**, report `docs/r7/ALPHABET_TAP_02_OWNER_QA_2026-11-30.md`. Precise locally tested SHA not printed; cannot infer 27 individual sound/phonetic checks or installed-voice persistence from general result.
- Preserve working behavior; priority remains exact previously approved **logo not recovered** (temporary M rejected), source-fidelity 16 grammar / 7 note / 2 vocab and A1–B2 completion. No regression to old letter-audio button.

## ALPHABET-TAP-02 + MISSING APPROVED LOGO — CURRENT NEXT STEP (2026-11-30)
- User requested that pressing any letter immediately speaks its name instead of separate name button. Latest product/test code `4e541a34fbae82f9ee67cde428967e2e90f5e364`; source patterns **94/94 MATCH**, no full build/iPhone QA. `docs/r7/ALPHABET_TAP_02_LOGO_RECOVERY.md`.
- User reminds that previously APPROVED LOGO remains absent. Existing `BrandSignature` is temporary letter M; `mobile/app.json` has no native icon/splash file. Exact previously approved artwork was NOT recovered in checked docs/project file search. Do NOT substitute an invented graphic or claim final branding; recover exact design/asset first, then implement same identity in HTML and Expo.
- Next Mac status, safe pull, `bash tools/verify_r7_local.sh --expo`; real iPhone tap A,H,Ñ,Z to hear names immediately, tap example word separately, chosen voice playback. Preserve local progress & SDK stashes.

## ALPHABET-VOICE-PICKER-01 — CURRENT NEXT ACTION (2026-11-30)
- Owner sent actual iPhone Progress screenshots (18 installed Spanish voices, preferred Mónica es-ES) and requested **individual pronunciation of every alphabet letter and a true voice selector**. Product code `1faec9bc91d26f966c0695d76e1921c794d2cead`; latest code/test SHA `8e6a4b6cc044640a8ad4331f4c8206a76bec0a53`. Source contracts **107/107** match, full Mac/Expo/iPhone on this SHA **not run**. Checkpoint `docs/r7/ALPHABET_VOICE_PICKER_01_CHECKPOINT.md`.
- QA Mac safe status/pull without stashes cleanup, `bash tools/verify_r7_local.sh --expo`. iPhone alphabet pronounce names A/H/Ñ/Z and examples separately; Settings → choose 2 different Spanish voices, sample, relaunch, verify persistent choice on words and schemes; 7-day weekly 0 min versus 28-day skill activity is explicitly explained. Preserve AUDIO-ROUTE-02 3/3 physically audible diagnostic PASS, do not regress.
- Continue full 16 grammar / 7 notes / 2 vocabulary digital provenance, teaching A1–B2, HTML native parity, polish settings/voice UX and standalone logo/icon after acceptance.

## AUDIO-ROUTE-02 — DEVICE VOICE 3/3 AUDIBLE PASS (2026-11-30)
- Owner actually heard automatic, installed Español and app-session playback: all PASS. Report `docs/r7/AUDIO_ROUTE_02_DEVICE_QA_2026-11-30.md`. Do not repeat historic general FAIL as current diagnostic status. Last detailed original test at 293c65f6 remains historically valid; user's precise new local SHA not printed.
- Next acceptance: real iPhone pronounce a Word card (`café`), A1 dialogue/lexicon, digital SER scheme and alphabet; listening task must ask confirmation `Да, я услышал(а) запись`, transcript only counts reading. Verify no false listening credit. Mac Node/Web/Expo and Safari runtime not evidenced for latest candidate.
- No changes to working speech implementation until specific failed scenario emerges; protect all source assets and stored progress, Mac SDK stashes. Then return to full source reconciliation and A1–B2.

## AUDIO-ROUTE-02 — P0 SOUND REGRESSION, current next action (2026-11-30)
- User says pronunciation disappeared. Do not continue content authoring ahead of audible Spanish restoration. Latest product-code+test candidate `4e8a654e278447dbe47ef02d835d7c5e21de40d9`, checkpoint `docs/r7/AUDIO_ROUTE_02_CHECKPOINT.md`; only 88 regex-source assertions checked, not Mac Expo or physical audio PASS.
- Next: `git status --short`, safe fast-forward in `r7-adaptive-learning`, `bash tools/verify_r7_local.sh --expo`. On iPhone mute OFF, media volume up, Bluetooth disconnected. Progress → Settings → Spanish pronunciation: compare auto voice / selected Español / app audio session. Capture number/name of installed voices, visible status and whether voice is heard, test Words and Schemes. Do NOT reset Expo Go / SQLite data / SDK stashes or auto-grade unheard listening.
- Once iPhone audio is actually heard, mark device PASS at exact tested SHA and update pointer, chronology and MAX Hub. If FAIL, diagnose voice route/audio session; never accept callbacks as proof of hearing.

## WEB-SCHEME-PARITY-01 — NEXT STEP 2026-11-30
- Latest product-code/test candidate `ef928bca956d005c20912a5014309309110f6237`: HTML scheme and original archive now explicitly distinguish 7 thematic-unmapped note links and missing eighth manuscript, same as Expo. Checkpoint `docs/r7/WEB_SCHEME_PARITY_01_CHECKPOINT.md`. Source regex smoke only; full Mac/phone/browsers OPEN.
- Mac: `git status --short`, safe `git pull --ff-only origin r7-adaptive-learning` (do not reset local SDK package stashes or wipe SQLite); `bash tools/verify_r7_local.sh --expo`. Safari: schemes SER and УМЕНИЯ notice in scheme and originals archive. iPhone: check notes/progress and audible voice independently.
- Follow up source-page digital reconciliation (7 notes / 16 grammar / 2 vocabulary), complete A1–B2 and full branding/settings; preserve 15 historical passes without unverified completion claims.

## SCHEME-SOURCES-01 CURRENT NEXT ACTION — 2026-11-30
- Latest product candidate code `003eff2548ef02e5ee2697c708aed902170a63f4` adds explicit source status for 8 schemes and 7 notes; no fabricated exact pairing. Source-smoke verified only; Mac full Node/Web/Expo and iPhone NOT TESTED. `docs/r7/SCHEME_SOURCES_01_CHECKPOINT.md`.
- Read older R5 `docs/r5/RESTORATION_R5.md` and `docs/r5/UNVERIFIED.md`: 7 thematic links, 8th dársele bien/mal lacks confirmed manuscript; numeric source refs 7573–7580 not a NOTEs ID mapping.
- Next: Mac status → safe fast-forward → `bash tools/verify_r7_local.sh --expo`; iPhone SER and UМЕНИЯ provenance and 14 exercises, then exact per-note source verification, clear audio FAIL, HTML/Expo learning parity. User data/stashes untouchable.

## SCHEME-PRACTICE-01 CURRENT NEXT ACTION — 2026-11-30
- New latest product candidate code `5c607dcfbbd4983353645cb0be3a9b527cd2a1b7` (8 native speech schemes / 14 authored practice prompts) has source-smoke **14/14** only. Details in `docs/r7/SCHEME_PRACTICE_01_CHECKPOINT.md`. Owner's prior “works/looks great” does not prove new code device PASS.
- After safe Mac status + fast-forward, `bash tools/verify_r7_local.sh --expo`; on iPhone My Schemes→ SER `Somos amigos.`, source mismatch, next exercise, switch scheme clears draft; notes original access; source links need reconciliation. Test audio separately.
- Most important content work after UX acceptance: per-original notes mapping (7 notes vs 8 schemes), full 16 grammar scans and 2 vocabulary photos digital provenance; HTML and Expo parity; native Settings/brand icon; full A1–B2. Do not claim audio PASS or historical 15 pass deduction.

## INPUT-QUALITY-01: newest code candidate / ACTION BEFORE FEATURE EXPANSION
- At last verified product-code/test SHA `70453ffd6b03237edafd106a067e9f2fab881267` (after prior UI candidate `ba5312e`), short nonsense in A1 and short review is rejected without a knowledge-score event. Real word `cafe` still receives an educational accent error. See `docs/r7/INPUT_QUALITY_01_CHECKPOINT.md`.
- **No new real Mac or iPhone checks** on this candidate. Safe local Git status and pull, then `bash tools/verify_r7_local.sh --expo`. On iPhone, A1-01 step 05 test `café`, `cafe`, nonsensical accented characters, edit to correct; Grammar 4 subviews and source links; Settings; Spanish TTS. Previous tested SHA `293c65f6` remains distinct.
- Historical code R6 + R7 progress, 3 stashes and all original source assets must be preserved. Continue full source/curriculum and brand only after PRODUCT FIRST visual/device gate.

## CANONICAL NEXT ACTIONS — 2026-11-30 GOV-MI-CONTINUITY-001
1. First read `START_HERE.md`, `docs/CURRENT_POINTER.json`, `docs/CHRONOLOGY.md`, `docs/FEATURE_MATRIX.md`, `docs/ROADMAP_EXECUTION.md`; verify live branch and classify documentation-only commits since current candidate `ba5312e`.
2. Do **not** overwrite 2026-11-30 Mac/iPhone-tested `293c65f6`. Preserve current newer untested candidate and local Expo SDK stash; run `bash tools/verify_r7_local.sh --expo` on Mac checkout after safe fetch. Real visual iPhone+Safari QA for grammar tabs, schemes, partial settings, feedback and source originals.
3. Reproduce meaningful error vs random answer in A1 café with feedback retry; verify alphabet Ñ/eñe and ene; investigate audible Spanish separately. Never claim TTS PASS from callback alone. User has rejected long Grammar feed; candidate compact redesign is NOT accepted until physical review.
4. Recover original v3 Stage10/11 bytes when possible: older 12 added authored conjugation tables (85 total), 84 day questions, 84 original self-expression prompts, 24 listening scenarios. Keep the 73 source tables untouched; do exact ID/content/provenance comparison and do not invent missing files. Source: `Mi_Espanol_MASTER_PROJECT_HANDOVER_2026-11-03.docx` and `Mi_Espanol_v3_Curriculum_Checkpoint_2026-11-03.md`.
5. Close source-by-source 16 grammar, 7 notes, 2 vocabulary photos; both HTML/Expo parity; real settings and brand assets; 12-week authored A1–B2, preserving future C1–C2 model.
6. Every major work pass: code+tests+artifact report, append CHRONOLOGY, update CURRENT_POINTER and MATRIX, re-fetch links and sync private MAX Hub history/registry. Historical passes 1–10 reported completed, #11 OPEN and nominal five remaining, but SOURCE-CODE verification absent for #10/11; do not claim five accepted modern passes remain.

## Latest physical iPhone QA and bugfix trial (2026-11-30)
- On exact tested `293c65f6`: **PASS** originals groups/readability sampled/zoom-rotate and A1 step after cold restart; **FAIL** alphabet Ñ/eñe vs ene UI and audible speech. `docs/r7/IPHONE_QA_2026-11-30_293c65f6.md`.
- New untested code candidate: `bc1dea7` explicit correct/incorrect alphabet UI with reset; `b64b2d7` compare default speech and voice `identifier`; tests `390d7a0`, `b8330ff`. Details `docs/r7/DEVICE_QA_FIX_CANDIDATE_2026-11-30.md`. No device conclusion yet.
- Next *without destruction*: after `git status --short`, safe pull, `bash tools/verify_r7_local.sh --expo`; physically test Ñ/eñe then ene; Progress voice both options, exact count/name/status, audible yes/no, no credit for silent TTS. Keep independent browser QA and full A1–B2 scope open.

## LOCAL QA ACTUAL PASS — 2026-11-30 (owner's Mac)
- At local commit `293c65f6`, owner ran full `bash tools/verify_r7_local.sh --expo`: Node exit 0; separate HTML build exit 0; iOS Expo bundle `PASS_BUNDLE_ONLY`. Files written under user's `.audit/qa/local-r7-20261130T043429Z`. All three old stashes are preserved. Precise transcript and limitations in `docs/r7/LOCAL_QA_2026-11-30_293c65f6.md`.
- Next **DEVICE acceptance only**: `cd ~/Projects/Mi-Espanol-R7/mobile && npx expo start --clear`; verify physical iPhone read/zoom/rotate NOTES-01/07, vocab sheets 7529/7530 and lesson source links, alphabet H/Ñ/Z and answer feedback, voice diagnostic/audibility, A1 step persistence after full Expo Go restart. Do not reset Expo Go/SQLite or reapply stash.
- When reporting results separate Mac technical PASS from device PASS/FAIL and actual HTML browser QA. Need source-content reconciliation after device acceptance.

## ALPHABET-01 и ручная приёмка ORIGINALS-25 (2026-11-30)
- Новый Expo A1 alphabet: `mobile/alphabet.js`, панель «Алфавит · 27 букв» внутри «Грамматики»; `tests/native-alphabet.test.cjs` внесён в CI и локальный QA. Читай `docs/r7/ALPHABET_01_CHECKPOINT.md` для коммитов и честных ограничений. Полный Web parity alphabet и интервальное повторение ещё OPEN.
- Следующая реальная проверка на Mac: `git status --short`, безопасно обновить `r7-adaptive-learning` с учётом локальных зависимостей Expo и stash; `bash tools/verify_r7_local.sh --expo`; записать исходы Node/Web/Expo отдельно. На устройстве проверить имена букв Ñ/H/Z, ручной ввод, звук, все 25 оригиналов, хранение прогресса после restart. Не обнулять данные.
- После аппаратного QA: продолжить полную грамматику, семь листов конспектов и восемь схем, словарные фотографии; HTML/Expo равноправны. Новая индивидуальная функция не может уменьшать ранее утверждённый MASTER SPEC v3.0.

## ORIGINALS-25 — следующий приоритет после 2026-11-30 (см. PROJECT_CONTINUITY)
- Код для 25 оригинальных страниц (16 грамматических + 7 рукописных конспектов + 2 словарных листа) уже закоммичен. Не создавать дубликаты изображений; работа по полному переносу правил, схем и словарных строк ещё не выполнена.
- На Mac: `git status --short` до безопасного `git pull --ff-only`; сохранить локальные совместимые Expo-зависимости и stash. Выполнить `bash tools/verify_r7_local.sh --expo`, сохранить SUMMARY/logs; не приравнивать JS export к тесту на телефоне.
- На iPhone: открыть группы «Грамматические оригиналы», «Личные конспекты», «Словарные листы». Проверить NOTES-01, NOTES-07, 7529, 7530, pinch/панорамирование/поворот/переключение и возвращение в A1-урок. Отдельно повторить холодный запуск с сохранённым прогрессом и диагностику испанского звука. Если FAIL — зафиксировать текст ошибки и не очищать данные.
- Следующие обязательные рабочие направления: полная цифровизация 7 страниц/8 схем, грамматика по всем 16 страницам без пропусков, фирменный логотип/splash (с различием Expo Go и самостоятельной сборки), самостоятельный алфавит 27 букв, настройки, поэтапное авторское A1–B2 плюс поддержка C1–C2 в архитектуре. Обе платформы HTML+Expo равноправны.
- Руководящие документы: `docs/r7/ORIGINALS_25_INTEGRATION.md`, `docs/r7/INTEGRATED_RELEASE_ROADMAP_2026-11-30.md`, `docs/r7/FULL_SCOPE_AUDIT_2026-11-30.md`. Ничего не считать завершённым или принятым без реальной QA. Исторический 15-проходный остаток UNKNOWN.

# Следующие действия — Mi Español R7 (2026-11-23)

Источник актуальной точки: [PROJECT_CONTINUITY.md](../PROJECT_CONTINUITY.md), [CURRENT_STATUS.md](CURRENT_STATUS.md), [R7 STATUS](r7/STATUS.md). Не возвращаться к старому R6-плану как к текущему.

## CROSS-PROJECT LEARNING SYSTEM v1.0 — утверждённый приоритет
- Спецификация: docs/r7/CROSS_PROJECT_LEARNING_SYSTEM_V1.md. FORGE: UX; B.E.S.T.: методика; TEMPORIQ: таймер и данные; NUMERIA: адаптивные мини-игры; MAX Hub: QA.
- Не копировать код/ассеты без проверки прав и регрессии. Не менять 5 текстовых вкладок, HTML/Expo, A1–B2 и существующий прогресс.
- Закрыть сборки, CI и реальную приёмку VISUAL-01, затем LEARN-02 — учебный маршрут, реальные уроки, понимание и обратная связь.
- Codex: сначала PROJECT_CONTINUITY.md, AGENTS.md, CROSS_PROJECT_LEARNING_SYSTEM_V1.md, сверка HEAD, scope, rollback; затем отдельная ветка и проверяемый PR.
- Документальная фиксация, не готовая реализация; остаток 15 продуктовых проходов требует сверки.

## Приоритет A — Dual-platform QA без потери данных
1. Проверить GitHub Actions на `r7-adaptive-learning`: Node-regression, создание отдельного Web R7 preview, Expo iOS JS bundle. Фиксировать URL run, SHA и фактический outcome; отсутствие данных не считать PASS.
2. На Mac выполнить `git status --short`, `git branch --show-current`, `git rev-parse HEAD`; не делать `git pull --ff-only` поверх локальных изменений. Сначала сохранить локальные изменения в отдельный commit или stash и проверить их состав.
3. Web: открыть отдельный HTML R7 preview, проверить старые R6 уроки, 16 оригиналов, навигацию, 28-дневный календарь, звук, backup v3, продолжение прежней работы; сохранить browser QA evidence.
4. Expo: после `npm install` и `npx expo install --fix` проверить на физическом iPhone пять вкладок, GRAMMAR-01/06/16 (открытие, zoom, перелистывание, возврат, offline), TTS с выключенным silent mode, оценки и возврат к уроку, сохранность текущих записей.
5. Экспортировать две раздельные личные резервные копии: Web R6 v3 и native R7 JSON. Проверить SHA-256, содержимое и фактическое наличие файла в выбранном месте; не загружать личные данные в публичный GitHub.

## Промежуточный кодовый checkpoint (2026-11-23)
- Добавлены `mobile/restore-preview.js`, `tests/native-restore-preview.test.cjs`: проверка native R7 backup и сравнение записей без записи/слияния. Модуль не включён в пользовательский интерфейс, результат содержит только обзор и запрет auto-apply.
- Тестовый набор подключён в `.github/workflows/r7-preview.yml`.
- Проверено: наличие трёх файлов и их повторное чтение через GitHub. НЕ проверено: реальное выполнение Node тестов, зелёный CI, Expo runtime, физический iPhone. Сетевая попытка локального clone не удалась из-за недоступного DNS; это НЕ является тестом кода.
- До реализации интерактивного импорта обязательно закрыть QA и проверку приватной копии, conflict-policy, backup-before-write и rollback.

## Приоритет B — Следующий крупный функциональный пакет
1. Реализовать **только после подтверждённого backup/QA** безопасный импорт/слияние native backup + ограниченный R6 bridge: проверка schema/version/hash, preview diff, явное подтверждение пользователя, idempotency, конфликтная политика, backup-before-write, rollback и негативные тесты.
2. Не выдавать односторонний импорт за двухстороннюю синхронизацию, не засчитывать ручные занятия как объективно выполненные задания.
3. Исправить реальные дефекты звука и масштабирования, если воспроизводятся; без случайного добавления зависимостей.
4. Продолжить качество обоих интерфейсов и уроков A1, затем расширение A1–B2 на основе утверждённого MASTER SPECIFICATION v3.0.

## Гейт отчётности
- По завершении крупного прохода: код/тесты/чекпоинт/решения/следующие задачи в GitHub, коммит SHA, повторное чтение сохранённого, CI/bundle/browser/device/owner статусы отдельно.
- Исторические 15 продуктовых проходов вести отдельно от R1–R7; остаток сейчас UNKNOWN, пока не восстановлен исходный реестр.
- Прежний R6 отчет остаётся в `docs/r6-quality-review/`; не удалять.


## Immediate next action — after 2026-12-04 second QA repair

1. From repository root, run `git pull --ff-only origin r7-adaptive-learning`. Latest fix commit is `3c3f5a2`; continuity documentation follows it.
2. Preserve the local untracked `audit/r7-preview/`, `mobile/.expo/`, `mobile/node_modules/`, and `mobile/package-lock.json`; do not delete, reset, clean, or stage these artifacts as part of this QA step. Preserve the local `mobile/package.json` modification made by `expo install --fix` and inspect it before any further action.
3. Run `bash tools/verify_r7_local.sh --expo` from repository root. Send the new QA directory path, `SUMMARY.txt`, and the failing sections of `node.log` / `expo.log` if any gate fails.
4. The previous run at `7d171e28` showed HTML build PASS, Expo iOS JS bundle PASS_BUNDLE_ONLY, and one Node failure: `tests/native-scheme-sources.test.cjs:30` expected the retired notes button label. That assertion is now aligned with the current UI label in commit `3c3f5a2`; no rerun has yet been performed on the fix.
5. Do not claim iPhone/Safari acceptance until owner tests A2-01/A2-02 on device and the standalone HTML preview in Safari.
