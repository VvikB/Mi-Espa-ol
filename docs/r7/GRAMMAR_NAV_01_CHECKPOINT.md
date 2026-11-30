# MI ESPAÑOL MAX — GRAMMAR-NAV-01 integration package (2026-11-30)
Owner request: **«за минимум проходов, максимум результата»**. This is ONE integrated package, not a new historical major work pass counted as completed.

## Baseline
- Working `r7-adaptive-learning`. Last owner accepted alphabet-tap code candidate `4e541a34fbae82f9ee67cde428967e2e90f5e364`, with owner words «работает. Алфавит стал лучше». User also reported 3/3 audible voice diagnostics PASS in earlier QA. Precise local git SHA still not provided.
- Protected: five bottom text-only tabs, direct alphabet tap TTS, chosen voice and session, `mi-espanol-r7-native-preview-v1` learner progress, 25 original scans, 483 word entries, 8 speech schemes/14 old exercises, standalone HTML course.
- Previously approved exact LOGO remains missing, and temporary M is NOT accepted branding.

## Product changes (single integration)
1. `6f078bf` new pure `mobile/library-index.js`: offline searchable index generated from the existing 16 sections / **73 actual digital grammar tables**, including titles, row text, examples and headers. Accent-insensitive Unicode search supports `cafe` and `café` without modifying original accents. Multi-term AND matching, 25-item maximum visible result, stable table IDs, previous/next across section boundaries, no out-of-range navigation.
2. `f01aeae` `mobile/App.js`: native Grammar → Rules includes visible search field and compact result rows; selecting a result navigates to its actual source table, search clears, and table viewer has previous/next controls across all existing tables. No invented source page mapping and no content/learner schema changes.
3. `13db369` new `tests/native-library-index.test.cjs` checks exact counts, IDs, Spanish diacritics, matching rows, boundaries and UI path. `e28bb38`, `cca2784` include it in local Mac and GitHub test suites.
- Latest **CODE+TEST SHA** before checkpoint documentation: `cca27841c9fbdb1e9e8c4297d76183d6c8ea578a`.

## QA and proof
- Fetched actual `mobile/content/course.json`, `mobile/library-index.js`, `mobile/App.js` and test code from GitHub. Evaluated the pure source index with its actual course atlas: **73 items**, `cafe` and `café` both find `Ударение`, `артикли` finds multiple tables, first/last boundary returns null, cross-section transition correct. **63/63 UI source regex contracts** matched.
- Not tested: complete Mac Node test suite, native Expo bundle, iPhone visual/interaction acceptance, HTML Safari runtime, full technical/linguistic verification of all original source pages. Source-contract matches are not a deployed app test.
- This change only improves native navigation. HTML has its own library navigation; parity for new search specifically remains OPEN.

## Next acceptance
1. Owner Mac `git status --short`, safe `git pull --ff-only origin r7-adaptive-learning`, `bash tools/verify_r7_local.sh --expo` and do not remove SDK stashes, `node_modules`, Expo Go data or `audit` local output.
2. On iPhone Grammar → Rules search `cafe`, `café`, `артикли`; choose result and view actual table; next/previous across section boundary. Check letter-tap audio still works and saved A1 step still survives restart.
3. Return to high-value content: exact user-approved logo asset recovery, digital source comparison (16 grammar/7 notes/2 handwritten vocabulary), full A1–B2 content and HTML parity. Refuse shortcuts; do not invent approved logo or signed source transcription.
4. After device feedback, record exact iPhone accepted SHA and new regression report in both Mi and MAX.

## Pass accounting
Original 2026-11-03 handover says historical #1–10 reported complete, #11 OPEN, **5 nominally left**, but exact Stage10/11 source missing and technically verified remaining UNRECONCILED. This new integration package does not reduce that approved 15-pass ledger.
