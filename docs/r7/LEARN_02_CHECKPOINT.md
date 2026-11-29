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
