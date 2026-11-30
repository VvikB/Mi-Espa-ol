# MI ESPAÑOL R7 — SCHEME-SOURCES-01, 2026-11-30

## Goal
Continue source-correct integration of 8 digital speech schemes with 7 personal handwritten notes, without fabricating 1:1 links or falsely saying all material was transcribed.

## Exact inspected evidence
- `docs/r5/RESTORATION_R5.md` states 7 schemes had thematic links to handwritten sources and an eighth had no confirmed original.
- `docs/r5/UNVERIFIED.md` explicitly says eighth `dársele bien/mal` has **no confirmed page** among seven notes and that the other seven have thematic (not necessarily verbatim) relationships. Exact per-page `NOTES-0N` IDs not established by this source.
- `data/core.json` has 8 historical numeric `source` fields `7578,7577,7575,7574,7576,7579,7580,7573`; these are **not** the IDs of the preserved WebP `NOTES-01..07`. Do not equate them without documentary evidence.

## Code changes
- `6365e72`: new `mobile/scheme-sources.js`, 8 conservative provenance records. First seven: THEMATIC_NOT_PAGE_VERIFIED and `noteId=null`; last: NO_CONFIRMED_MANUSCRIPT, `noteId=null`. Source number preserved. Original NOTES IDs catalogued without inferred pairing.
- `cb5f0ad`: `mobile/App.js` My Schemes shows evidence status and legacy number clearly; moves into original 7-note library with a candid label. Digital practice, five text-only tabs and storage preserved.
- `d9c84fa`: tests assert 8 records, seven originals, no invented IDs, unsourced eighth and honest UI.
- `47a1059`, `003eff2`: hook regression into Mac local verification and GitHub Actions.
- Latest code+test SHA before documentation-only commits: `003eff2548ef02e5ee2697c708aed902170a63f4`.

## QA proof and limitations
- Verified by re-fetching `mobile/scheme-sources.js`, real `data/core.json` and `mobile/App.js`: 8 records; first seven thematic/unmapped; eighth explicit no manuscript; seven asset IDs; source-contract regex matched app. This was a **limited isolated JS source test**, not a full Node/Expo/Safari/iPhone verification.
- Existing `SCHEME-PRACTICE-01` 14 authored questions preserved; no new grammar assertions, original image edits, course key changes, learner data changes or false audio credit.
- **NOT TESTED** on updated Mac app, Expo JS export, iPhone, actual HTML browser. Legacy audible Spanish failure remains unresolved; owner latest positive UX comment was general, not per-feature signoff.
- Accepted manuscript source mapping for each of seven still OPEN until readable original-page evidence + exact mapping can be inspected; individual blurry fragments remain OPEN. Do not invent the eighth source.

## Next objective
1. Mac `git status --short`, safe fast-forward of `r7-adaptive-learning` preserving SDK stashes and local data, then `bash tools/verify_r7_local.sh --expo`.
2. iPhone Grammar → My Schemes → SER/skills: source provenance and archive chooser, 14 practice prompts, actual audio route; record exact PASS/FAIL.
3. Perform exact 7 page source reconciliation (7 scans vs historical numeric IDs, paragraph links and exception classifications) when source image bytes are directly accessible for content review; don't rely on manifest alone.
4. Finish SOURCE-01 line-by-line 16 grammar originals, SOURCE-03 2 vocabulary photos, HTML parity, beginner diagnostics, Settings, native logo/icon and full A1–B2.
5. Save further work to `docs/CURRENT_POINTER.json`, append-only `docs/CHRONOLOGY.md`, `docs/FEATURE_MATRIX.md`, `docs/NEXT_ACTIONS.md`, and private MAX Hub; confirm by re-fetch.

Historical 15 approved working passes: original handover claimed 1–10 done, 11 open/5 nominal remain, but modern verified completion count is UNRECONCILED. This small code packet is NOT an accepted major pass.
