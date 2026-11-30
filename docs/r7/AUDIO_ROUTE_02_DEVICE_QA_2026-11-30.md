# Mi Español R7 — AUDIO-ROUTE-02 physical iPhone owner QA
Date: 2026-11-30. Source: user's explicit result in conversation:
> Mi Español AUDIO-ROUTE-02: Автоматический голос — pass; Установленный Español — pass; Аудиосессия приложения — pass. Продолжай диагностику и сохрани результат в GitHub.

## Confirmed by the owner (audibly heard)
- Automatic Spanish voice: **PASS DEVICE / AUDIBLE**
- Installed Español voice: **PASS DEVICE / AUDIBLE**
- Application audio session: **PASS DEVICE / AUDIBLE**
- **3/3 speech diagnostic modes PASS**, as explicitly reported by the owner on real iPhone. This supersedes the older general audio FAIL **for those 3 diagnostic scenarios** only. The exact locally checked full Git SHA was not independently supplied in this result, so candidate attribution to `4e8a654e278447dbe47ef02d835d7c5e21de40d9` is based on current AUDIO-ROUTE-02 scenario definition, not a verified printed `git rev-parse HEAD`. Do not retroactively alter historical QA on `293c65f6`.

## Source inspection (GitHub code at candidate)
- Current Expo `mobile/App.js` `say(text,callback,voiceId,appAudioSession)` is shared by:
  - word cards in Words;
  - lesson Lexicon and dialogues;
  - scheme example audio;
  - alphabet example;
  - lesson listening with explicit learner heard confirmation.
- Voice diagnostics call that same `say` routine, with explicit system-managed session by default (`useApplicationAudioSession:false`), app session as a separate option and `volume:1`.
- Therefore this is encouraging architectural evidence for other speech buttons, **NOT an owner-proven full cross-screen regression**.
- Listening assessment still requires explicit learner `Да, я услышал(а) запись` after playback and does not grant listening credit when opened as reading transcript. Native iOS silent switch/multimedia volume rules still apply.

## OPEN
1. iPhone native: word card (e.g. `café`) audible, and lesson lexicon/one dialogue example audible.
2. iPhone native: digital scheme SER example audible, alphabet example audible.
3. A1 actual listening task: audible phrase, confirm heard, and separately fallback no-sound = reading not listening. No auto-earned language score.
4. Repeated plays/stop/rapid switch; external headphones/audio route and offline speech behavior as optional extended tests.
5. Mac Node full run / Web build / Expo JS export on candidate latest SHA: no terminal logs provided in this QA message; DO NOT claim verified.
6. Exact local tested SHA printout, Spanish voice inventory count/name/status still absent; not required to accept 3 audible mode outcomes but needed for exact version provenance and future regression comparison.

## Decision and next
- **Close SOUND DIAGNOSTIC 3-MODE acceptance as 3 PASS**.
- Keep comprehensive **AUDIO-01 across all lesson/word/scheme/HTML paths** as PARTIAL DEVICE PASS / owner acceptance pending.
- Continue focused scenario testing; retain working route and no unnecessary changes to audio engine, dependencies, saved progress, originals, tabs or user stashes.
- Checkpoint documentation only, no application code change in this response.
- The previous historical 15-pass ledger remains #1–10 historically claimed complete, #11 open, nominal 5 remaining, actual independently verified completion UNRECONCILED. Do not deduct a major pass.

This document reflects user-supplied real device QA, not a model-run emulation or independent analysis of the speaker's sound.
