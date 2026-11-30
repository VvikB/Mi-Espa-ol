# MI ESPAÑOL R7 — ALPHABET-TAP-02 + APPROVED LOGO RECOVERY
Date: 2026-11-30. Owner: "Логотипа нет, что согласовали. А можно сделать произношение в алфавите каждой буквы когда на нее нажимаешь, а не отдельной кнопкой?"

## Actual code delivered
- `87c23ca10902021755bbd77be4cccb62d9a1cb6f`: `mobile/App.js` tapping any letter's Pressable `onPress` now selects/reset checks and directly calls `say(l.name)`, reusing selected Spanish voice and previously owner-heard native audio session. Standalone name audio button removed. Independent word example button remains.
- Test assertions updated in `tests/native-voice-picker.test.cjs` commit `87cf745`, `tests/native-alphabet.test.cjs` commit `4e541a3`. GitHub-read static regex smoke **94/94 MATCH** on `mobile/App.js` and related tests; no complete Node/Expo/iPhone on this code.
- Current **product-code+tests SHA** `4e541a34fbae82f9ee67cde428967e2e90f5e364`. After this checkpoint compare newer Git HEAD and classify docs-only.
- Learner storage `mi-espanol-r7-native-preview-v1`, voice selection `PREF_KEY`, 25 originals, 483 words, A1 course, five text-only bottom tabs untouched. No saved progress migration.

## Original logo recovery — MUST NOT MISREPRESENT
- Owner states an earlier specific **logo was approved** and is still absent. Repo `mobile/App.js` renders hand-built `BrandSignature` with temporary navy rounded box, plain letter `M` and typographic accent; `mobile/app.json` has name/color but **no** `expo.icon`, `expo.splash` or platform icon asset paths.
- Searched project files/Library for approved Mi Español logo and examined `docs/r7/PREMIUM_VISUAL_01.md`: only a visual identity direction (ivory/navy/blue/gold), not proof of the exact earlier approved mark. No exact approved logo bitmap/source filename/commit recovered. No replacement logo invented and no false completion.
- Mandatory future product work: locate actual user-approved logo reference/asset in earlier chats or archives. Preserve original composition/colors faithfully, generate derivative app icon / launch image only from verified source, integrate `BrandSignature` equivalent in BOTH Expo and HTML, place asset paths in `mobile/app.json` for standalone builds, audit physical iPhone and HTML favicon. Don't promise Expo Go loading screen can be fully branded like an installed native app.
- **Status:** BRAND-LOGO-APPROVED-ASSET = MISSING/UNVERIFIED. Needs exact approved artwork to implement faithfully; neither temporary M nor a fresh arbitrary design is acceptable.

## Owner QA next
1. Mac `git status --short`, safe fast-forward from `r7-adaptive-learning` preserving prior 3 Expo SDK stashes + user data; `bash tools/verify_r7_local.sh --expo`.
2. iPhone Grammar → Alphabet: tap A/H/Ñ/Z directly and hear correct **letter names**; tap current letter repeatedly (should replay); test word example separately and switch chosen Spanish voice.
3. If approved logo is supplied/recovered, integrate actual asset in Expo+HTML and test build. No major pass accepted/deducted until owner QA.
4. Work on full A1–B2 digital grammar and handwritten source reconciliation after current UI/audio acceptance.
