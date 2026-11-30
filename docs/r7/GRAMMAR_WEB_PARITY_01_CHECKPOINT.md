# MI ESPAÑOL MAX — GRAMMAR-WEB-PARITY-01
Date: 2026-11-30. User direction "¡Hasta la meta!" continued prior approved instruction "minimum passes, maximum result".
Scope: one **integrated cross-platform grammar navigation** update, not a new accepted historical major pass.

## Source baseline and real changes
- Latest prior native product code SHA `cca27841c9fbdb1e9e8c4297d76183d6c8ea578a`: native offline 73-table search and previous/next, unaccepted on the iPhone at start of this pass.
- `src/core.js` web product:
  - `ad278ba`: add HTML grammar search by section/table title, header, rows and Spanish examples, 25 visible results and choose actual table; previous/next across 16 chapters, no progress writes or fabricated curriculum.
  - `b92777e`: fix Unicode combining-accent stripping and whitespace regex, found in source smoke QA; `cafe` and `café` both find `Ударение`.
  - HTML originally showed `Открыть оригинал страницы ${section+1}`, implying exact source sheet equivalence without proof. Now shows `Открыть архив 16 оригиналов` and opens the complete archive for manual selection. No source IDs or WebP originals altered.
- `64e7098`: new `tests/web-library-search.test.cjs`, parses/evaluates actual HTML search functions in a sandbox and asserts parity with Expo `mobile/library-index.js`, 73 table IDs/co-ordinates, Unicode search, bounds, absence of progress writes and escape of HTML results.
- `93891b1` local Mac verifier and `8707e34` GitHub workflow register the test.
- Latest product CODE+TEST SHA before this documentation: `8707e3445626a88ec11b634bbb02242d2d538bb2`. Subsequent commits should be classified as DOC-only if they are.

## Verification performed
- Fetched `src/core.js`, `data/core.json`, `mobile/library-index.js`, test file from live private GitHub. `new Function(web source)`: JS syntax PASS. Evaluated extracted real HTML grammar search functions using actual `data/core.json` with 16 chapters: **73 items**, `cafe` and `café` both -> `Ударение`, `артикли` -> 4 matches, first boundary blocks, cross-chapter previous/next works. Product content comes from actual sources, not invented.
- **Not run**: full node --test suite in Mac, Web HTML build `tools/build_r7_preview.py`, browser Safari / phone HTML, native Expo bundle, physical iPhone on latest SHA, full linguistic audit 16 originals. The new Node test itself is committed but NOT externally executed here. Do not call integration device PASS.
- All 25 source pages, 483 words, 8 digital schemes and their practice, native letter-tap owner acceptance and 3/3 previous audio diagnostics, protected R6/R7 progress keys and SDK dependency stashes untouched.
- Approved exact LOGO asset not recovered; temporary M is not approved final brand.

## Next QA and substantive milestones
1. Owner Mac `cd ~/Projects/Mi-Espanol-R7; git status --short; git pull --ff-only origin r7-adaptive-learning; bash tools/verify_r7_local.sh --expo`, preserve local node_modules/stashes/data. Record full SHA and QA evidence; stop at conflict.
2. HTML in Safari/desktop: Library -> Digital Tables search `cafe`/`café`/`артикли`, open match, next/prev crossing section; verify archive opens original pages manually and learning history retained after reload.
3. iPhone Expo Grammar -> Rules: same search and next/previous, alphabet direct-tap speech, voice chooser and A1 step resume remain working.
4. High-impact original-content completion: source-by-source 16 grammar / 7 handwritten notes / 2 vocabulary scans; full substantive A1–B2 course, native/HTML learning feature parity, safely restore previously approved original logo, standalone icon/splash.
5. Update `CURRENT_POINTER`, append-only `CHRONOLOGY`, `FEATURE_MATRIX`, `NEXT_ACTIONS`, `START_HERE` and private MAX Hub, then re-fetch.

Historical approved 15 major passes: Nov 3 handover marked #1–10 complete, #11 open, nominal 5 left; technical accepted remainder remains unreconciled. This source-only package is NOT deducted.
