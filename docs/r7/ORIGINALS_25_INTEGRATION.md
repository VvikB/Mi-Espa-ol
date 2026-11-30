# Mi Español R7 — ORIGINALS-25: native source-library integration
Date: 2026-11-30. **Status: CODE INTEGRATED / DEVICE QA OPEN / NOT A FULL CONTENT TRANSCRIPTION.**

## Scope completed in code
- The **existing, untouched** original source assets `assets/pages/GRAMMAR-01.webp` ... `GRAMMAR-16.webp`, `NOTES-01.webp` ... `NOTES-07.webp`, and `7529.webp` / `7530.webp` are now all statically referenced by `mobile/originals.js`.
- **25 entries** split into visible groups: 16 grammar pages, 7 handwritten notes pages, 2 personal vocabulary pages. Native `mobile/App.js` displays all three groups inside the existing Grammar library. Five text-only bottom tabs are unchanged.
- A1 lesson source buttons use `referencesForLesson()`; it now preserves numeric vocabulary source IDs `7529` and `7530`, which previously disappeared when filtered for string-only IDs.
- Native `OriginalViewer` uses descriptive names for all groups, supports button zoom up to 600%, OS pinch zoom declared up to 6×, and adds a 90° rotate button with reset on page change. This is image presentation only; **no original bytes, course JSON records, local settings or storage keys changed**. Orientation layout/gesture behavior requires live device QA.
- Strengthened `tests/native-originals.test.cjs`: checks all 25 original asset files for RIFF/WEBP headers, SHA-256 against `data/images.json`, exact 25 static Metro imports, three groups, lesson refs including numeric IDs, 6× controls and old lesson count. Actual filesystem hash tests require the full Node checkout; connector-side JS smoke check verified all 25 manifest paths mapped, 16/7/2 group sizes, numeric ID normalization and JS parsing of edited test module.

## Commits (feature bundle)
- `22f5b9a`: 25 native static source imports; preserved lesson source references; three groups.
- `69ab1cd`: Expo library shows all 25 grouped originals.
- `ce12f88`: source labels, 6× zoom declarations and rotation controls.
- `d7f22b0`: original source identity / hash / lesson reference regression tests.

## Known gaps / acceptance
- **Full real Node test execution and Expo iOS JS bundle after these four code edits: NOT EXECUTED** in assistant runtime. Previous user-reported Mac checks covered older commit `93cb6d9`, not this candidate.
- **Physical iPhone tests not performed** for NOTES and vocabulary images, zoom/pan/rotation layout, memory usage or lesson links.
- The user reported audible Spanish TTS FAIL and progress after restart FAIL on old tested build; later candidate fixes await real device acceptance. Never erase SQLite / Expo Go data.
- 25 files being *accessible* does not mean 16 original grammar pages, 7 handwritten notes pages or 2 vocabulary pages have been fully transcribed, checked for fidelity, linked to every needed exercise or integrated as eight interactive speech schemes. These remain a separate educational-content gate.
- Older HTML original asset registry remains 25 files; no edits were made to HTML code by this feature. HTML browser/Safari QA is separate and open.
- All current 5 bottom tabs and existing original teaching content remain unchanged; no migration or import logic was introduced.

## Next action after fetching this checkpoint on Mac
1. Before `git pull`: `git status --short`, preserve local SDK dependency changes and `mobile/package-lock.json` safely. Never use `git reset --hard`, `git clean -fd`, clear Expo Go or `git stash pop` blindly.
2. Fetch branch `r7-adaptive-learning` with `git pull --ff-only` **only if Git indicates it is safe**, then `bash tools/verify_r7_local.sh --expo`.
3. On physical iPhone (after verified JS bundle), inspect three library groups, open NOTES-01/07 and 7529/7530, test next/back, zoom, pan and rotation, then open lessons linking to these pages.
4. Recheck save after hard restart and audio diagnostics on that exact commit. Record separate PASS/FAIL and any screenshots/console logs without personal progress in public sources.
5. Continue approved integrated roadmap `docs/r7/INTEGRATED_RELEASE_ROADMAP_2026-11-30.md`: real content transcription, eight diagrams, grammar, alphabet, logo, settings, A1–B2 with both HTML + Expo parity. Not a claim of major-pass completion.

**Historical 15 development-pass ledger: remaining UNKNOWN pending primary verified ledger; do not subtract any pass from this unaccepted feature.**
