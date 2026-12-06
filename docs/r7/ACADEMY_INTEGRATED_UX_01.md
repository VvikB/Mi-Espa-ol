# Mi Español — ACADEMY-INTEGRATED-UX-01
Date: 2026-12-06
Branch: feature/r7-academy-integrated-ux
Base: r7-adaptive-learning
Status: integrated implementation package opened; no acceptance or release-pass closure implied.

## Owner direction
Deliver one coherent improvement package rather than a sequence of cosmetic micro-releases. Preserve the current five text-only bottom tabs, all original assets and content, all stable IDs, A1 progress, the standalone HTML experience, and the approved A1–B2 scope. Do not restart, simplify, or silently remove existing features.

## Product outcomes
1. Navigation that always provides a clear way back to the alphabet, lesson catalogue, completed lessons, grammar library and current learning position.
2. A standalone, calmer Settings destination, available from every primary tab, with grouped controls and truthful capability status.
3. Compact grammar browsing without removing any of the 73 existing tables, search, recall/cloze, adjacent navigation or original scans.
4. Eight coloured memory diagrams, complementary to (never replacements for) the eight digital schemes and the original handwritten pages. Each diagram must preserve the existing source facts, ordering, groupings, arrows/relationships and contrasts. If the original manuscript cannot be mapped page-by-page, label the diagram as an authored learning visual, not a facsimile.
5. Speech that recovers safely from stale iOS voice identifiers. A missing saved voice must fall back to automatic available Spanish speech; it must not create repeated unhandled promise errors or false listening credit.
6. Honest native backup lifecycle: create/export now; validate and preview import; only implement restore when a document-picker/import path, rollback, conflict policy and device QA are proven. Never describe preview as restore.
7. Equivalent navigation and learning entry points in Expo and standalone HTML, with separate platform storage until a verified sync design exists.

## Existing evidence and constraints
- Native storage keys remain `mi-espanol-r7-native-preview-v1` and `mi-espanol-r7-interface-preferences-v1`; preserve them.
- Native save performs write/read-back verification. Do not migrate or reset SQLite/AsyncStorage progress.
- Native `backup.js` currently exports and validates a SHA-256 envelope. `restore-preview.js` is deliberately read-only; no import is implemented. SHA-256 detects accidental corruption but is not encryption/authentication.
- Native settings are currently rendered only when Progress > Settings. This is a discoverability limitation, not an absent settings implementation.
- Alphabet is nested under Grammar > Alphabet. Provide a direct shortcut without removing the nested route.
- Completed lesson results are already stored and displayed in Progress; add a convenient route from Today and keep repeat capability.
- Grammar uses section/table chips and may become visually dense. Preserve full data and existing search, previous/next and recall.
- Eight schemes exist in `data/core.json`. Seven personal-note pages are retained, but exact one-to-one page mapping is not proven. Scheme 8 (Habilidades / dársele bien/mal) has no confirmed handwritten source.
- Standalone HTML has its own data/storage and must not be overwritten by Expo state.

## Visual language for memory diagrams
Use one consistent semantic palette:
- blue: grammatical subject/person or central topic;
- green: conjugated forms / core structure;
- orange: construction, preposition or syntax connector;
- violet: meaning, context and memory association;
- red: exception, contrast or common trap.
Colour must reinforce labels, never be the only carrier of meaning. Provide readable text, arrows, grouping and examples; support zoom and fit. Each diagram has two layers: (A) source-faithful reconstruction where manuscript evidence exists; (B) clearly labelled pedagogical enhancement. Keep the original scan one tap away.

## Integrated workstreams (one package)
### A. Reliability and data safety
- Resolve stale voice identifier with a runtime inventory check and fallback to an available Spanish voice / system automatic voice.
- Serialize speech requests; stop previous utterance; ignore stale callbacks; surface a concise status rather than repeated alerts.
- Preserve audio evidence rules: synthesis completion is not proof that the learner heard sound.
- Retain backup export and read-only validation; add restore only after a separately reviewed import mechanism and rollback.
- Confirm storage keys and progress are unchanged.

### B. Navigation and learning continuity
- Global Settings entry point and independent Settings screen.
- Direct Today shortcuts: Alphabet, Continue, Lesson catalogue, Completed lessons, Grammar, Words.
- Breadcrumb/back routes from alphabet, original scans, schemes and tables.
- Completed / in progress / available lesson states and explicit repeat action.
- Preserve five text-only bottom tabs.

### C. Grammar and source library
- Reduce simultaneous chips and vertical bulk with compact section/table selectors and progressive disclosure.
- Keep search, table recall/hide-answer, previous/next, all 73 tables and all 16 grammar scans.
- Provide return links from table to catalogue and original source.
- Never claim all 16 scans are fully transcribed until source reconciliation proves it.

### D. Eight memory diagrams
1. SER — identity, origin, profession, defining qualities; contrast with ESTAR.
2. ESTAR — location, state, ongoing action, selected adjective contrasts.
3. TENER — age, sensations/needs, tener que + infinitive.
4. IR — movement/destination and ir a + infinitive plans.
5. Questions — interrogative words, function and accent marks.
6. Time — clock time, periods, desde, desde hace, hace and purpose/deadline distinctions.
7. Place — spatial relations and direction expressions.
8. Habilidades — se me/te/le/nos/os/les da(n) bien/mal; electronic scheme, not a confirmed manuscript facsimile.
- Verify each Spanish form and example against the existing source data before release.
- Pair each diagram with the existing digital table, examples, audio and a recall task.

### E. Settings architecture
- Appearance: theme, text size, contrast and reduced motion (show only working controls).
- Pronunciation: voice inventory, chosen voice, rate and sound test.
- Learning: daily target, review and hints.
- Data: export, validation, import status and last backup (no fabricated backup timestamp).
- Library: source inventory and direct access.
- About/diagnostics: version, platform, local-only storage and diagnostic status.
- Do not present planned but unimplemented settings as active toggles.

### F. Expo / standalone HTML parity
- Maintain a parity matrix for routes, settings, schemes, audio and backup.
- Platform-specific persistence stays separate until explicit tested sync is delivered.
- Preserve the standalone HTML build and its manifest integrity checks.

## Acceptance gates
- Automated: Node tests; HTML build; R7 final manifest SHA; Expo iOS bundle export; no source changes during QA except intentional changes.
- Native device: stale voice ID fallback; auto Spanish voice audible; dictionary, alphabet, schemes and lesson audio; navigation and cold-start resume; completed lesson revisit; backup export.
- Web Safari: alphabet shortcut, completed lessons route, compact grammar, all eight schemes and diagrams, persistence after reload, backup/export behavior.
- Data: original image hashes unchanged; course IDs and progress keys unchanged; no A1 history loss; no HTML/Expo state blending.
- Visual: owner review of grammar density, settings screen, diagrams and navigation.
- No claim of physical-device PASS from a JS bundle alone.

## Known non-goals / safety
- No C1–C2 course in this release.
- No automatic HTML↔Expo progress sync before a verified conflict-safe design.
- No destructive restore or database replacement before explicit confirmation, pre-restore backup, transaction/rollback and tested import path.
- No use of the temporary M mark as an approved logo.
- No removal of original scans, OCR tables, existing schemes, vocabulary, lesson records or progress.

## Work status
- Branch created from the latest known `r7-adaptive-learning` head.
- This document records approved package intent only; code implementation, local tests, Safari/iPhone QA and owner acceptance remain pending.
- No historical major pass is closed or deducted by this package.
