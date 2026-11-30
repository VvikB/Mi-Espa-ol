# MI ESPAÑOL R7 — AUDIO-ROUTE-02
Date: 2026-11-30. Trigger: owner explicitly reports **"произношение пропало"** (sound/pronunciation unavailable) after prior preview changes. Treat the device speech path as **FAIL** pending owner re-test. Do not fabricate a PASS or claim a confirmed root cause.

## Last proved baseline vs new candidate
- Last complete detailed owner Mac+iPhone QA on SHA `293c65f6`: iPhone Spanish audible TTS FAIL, original-page access/A1 restart PASS; later owner broadly said "works, looks great" without specifically validating audio.
- Latest baseline before this patch `ef928bc`: code was newer than last detailed device test and had only GitHub source/contract checks.
- New product code/tests: `8eec14b` changes shared `say` to use `useApplicationAudioSession:false` by default on all Spanish speech calls, with explicit `volume:1`; `testVoice(useSpecific,appAudioSession)` allows three tests: default system-managed session, explicit installed Spanish voice, alternate app audio session. No change to iOS mute switch settings.
- `d400027` adds `tests/native-audio-session.test.cjs`; `53836d7` and `1aa0807` register it into Mac and GitHub CI; `4e8a654` updates older test against new diagnosis signature. **Latest product/test code SHA before this documentation: `4e8a654e278447dbe47ef02d835d7c5e21de40d9`.**
- Reference: https://docs.expo.dev/versions/v58.0.0/sdk/speech/ . Official Expo SDK 58 supports `useApplicationAudioSession:false` to let iOS manage speech audio session, `volume` is 0–1 and optional voice identifier from available voices. Official docs also state physical iOS `expo-speech` is silent if mute/silent switch is on. Do not promise changing audio session overrides mute.

## Source QA and safety
- Fetched current `mobile/App.js`, `tests/native-audio-session.test.cjs`, `tests/native-alphabet.test.cjs`, `tests/premium-visual.test.cjs` again and evaluated source-contract assertions: **88/88 patterns match**, 0 failures. This is not execution of full Node test or Expo bundle.
- User-learning confirmation remains explicit: TTS callback `onDone` is not proof of audible sound; listening credit requires user to press that they actually heard the sample. The text-only alternative still records reading instead of listening.
- **NOT RUN on new SHA:** full Mac Node, Web HTML build, Expo iOS JS export, real iPhone TTS hearing, Safari browser, full iOS standalone speech. Do NOT mark sound fixed.
- Preservation: R6/R7 data, KEY `mi-espanol-r7-native-preview-v1`, local SDK stashes, 25 scanned originals, 483 words, source HTML, five bottom tabs unchanged. No new native package install, no unsafe Expo upgrades, no change to saved student progress.

## Targeted owner QA
1. On Mac `git status --short` then `git pull --ff-only origin r7-adaptive-learning` only if safe; `bash tools/verify_r7_local.sh --expo`. Do not blindly pop Expo SDK stash, remove Expo Go, reset user storage or wipe caches beyond Metro.
2. iPhone: mute switch OFF, media volume up, no connected Bluetooth headphones, then in **Прогресс → Настройки → Испанское произношение** compare:
    A. `Проверить автоматический голос` (system managed speech session),
    B. `Проверить установленный Español` (same session, selected Spanish identifier),
    C. `Сравнить аудиосессию приложения` (app audio session).
   Record the exact available Spanish voice count and voice name, displayed diagnostic status, and whether **each** option was audible. Settings voice speed default 0.82 can be adjusted to 1 for troubleshooting.
3. Test a normal word in Words and one scheme example. If diagnostics speak but words do not, capture route + status. If all are silent, troubleshoot native iOS output/audio route and consider an alternative controlled audio implementation only after evidence.
4. Save exact device acceptance under QA pointer; if FAIL, keep audiolingual proficiency locked, text fallback and no made-up speaking statistics.
5. Continue master A1–B2 and full personal source digitalization after identifying audio issue; do not silently bypass the critical defect.

## Pass ledger
Historical 15-pass record said ten done, #11 open / five nominal remaining, technical verified remaining still not reconciled. **This is a candidate audio fix, not an accepted major pass.**
