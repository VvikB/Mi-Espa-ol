# MI ESPAÑOL PREMIUM ACADEMY — Visual Transformation 01
Status: approved direction; work package implementation in progress. Date: 2026-11-30.

## Product decision
Upgrade **both** first-class experiences (standalone HTML R7 and Expo R7), drawing on proven FORGE Classic UI architecture and visual polish, **not** copying FORGE’s habit-tracking identity. The result is a calm premium language academy. Existing five **text-only** tabs remain intentional. No removal of A1–B2 scope, original 16 sheets, 483 words, 73 tables, six existing A1 lessons, persisted state or R6 Web progress.

## Reference / constraints
- FORGE repo `VvikB/Forge`, reference branch `feature/free-classic-r1-rc`, inspected `package.json`: Expo Router, RN Paper, TS, Zustand. These are possible technical references, **not dependencies to add wholesale**. The current Mi Español React Native app is a single App.js with StyleSheet.
- Existing Mi Español `r7-adaptive-learning` retains all course logic, SQLite KV key `mi-espanol-r7-native-preview-v1`, browser StateStore and separate R7 cockpit.
- Refactor only presentation; make no storage-schema migration. Never delete/clear Expo data. Web and Expo stay two separate native implementations with common design values.

## Visual design contract v1
- Identity: warm ivory paper, deep academic navy, crisp cobalt blue, restrained warm gold for small accents; high contrast and legible Spanish diacritics.
- Quiet spacing; large legible lesson titles; generous tappable controls; simple accessible info cards; uncluttered 5 text-only tabs.
- Academy Today shows a hero summarizing today's real practice and suggested plan, followed by actual actions. Progress reports actual measured/user-recorded study, never invented mastery/streaks.
- Responsive browser cockpit remains an overlay at this stage; its original R6 content remains untouched. A redesigned full HTML shell is planned only after browser QA.
- Only add decorative assets where instructional context benefits; no copying FORGE media, no image-heavy redesign.

## Acceptance / rollback gate
- Shared visual token file must be valid JSON, directly consumed in Expo and tested. Web CSS must reflect the same palette. No new native dependencies needed in VISUAL-01.
- Confirm original five tabs, backup entry point, 16 source pages, lesson controls and fonts remain present; no changes to local persistent keys.
- Check `node --test` and `npx expo export --platform ios`, build separate HTML; then inspect iPhone, including long Russian tab labels and Dynamic Type. Until evidence, mark UI as UNVERIFIED.
- Rollback using specific commit prior to this package, not app data deletion.

## Rollout estimate (overlapping with existing A1–B2 delivery, not automatically additive)
1. Shared design system and first Today redesign.
2. Lessons, routing and lesson journey.
3. Vocabulary, grammar originals, audio UI.
4. Adaptive Smart Guide and reports.
5. Onboarding, accessibility, restore UX.
6. Integration QA, polish and owner acceptance.

Do not count VISUAL-01 as one of the historical 15 completed major product passes until QA and acceptance.
