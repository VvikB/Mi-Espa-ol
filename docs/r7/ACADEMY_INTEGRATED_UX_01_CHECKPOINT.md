# ACADEMY-INTEGRATED-UX-01 — implementation checkpoint
Date: 2026-12-06
Branch: `feature/r7-academy-integrated-ux`
Base branch: `r7-adaptive-learning`
Pull request: #2 (draft) — https://github.com/VvikB/Mi-Espa-ol/pull/2

## Implemented in this branch
- `mobile/App.js`
  - Adds JSON document selection and guarded restore after an explicit confirmation; creates and verifies a pre-restore safety backup, detects progress changes while the picker/confirmation is open (aborts rather than applying a stale snapshot), and attempts exact rollback if the verified write fails. The UI identifies the local safety-copy path.
  - Adds a Settings entry in the global header, available regardless of the current bottom tab.
  - Makes the existing Settings destination independent of Progress; it returns to the previous academy context.
  - Adds Today quick links to Alphabet, completed lessons/progress, Grammar, Schemes and Words.
  - Checks a persisted voice identifier against the current iOS voice inventory before speaking.
  - Clears a stale selected identifier and retries with the automatic device voice if iOS still rejects a selected identifier.
  - Keeps the five approved text-only bottom tabs unchanged.
  - Adds progressive disclosure for grammar section and table lists; search, previous/next and recall controls remain.
  - Renders a coloured memory map for the selected digital scheme.
- `mobile/scheme-memory-map.js`
  - New source-driven diagram component; uses the existing rule, forms and examples from `data/core.json`.
  - Does not invent grammar facts or claim to reproduce the handwritten page.
- `src/schemes.js`, `src/shell.html`
  - Adds the equivalent source-driven coloured memory map to standalone HTML and its responsive styles.
- `src/routes.js`
  - Adds direct standalone HTML shortcuts to Alphabet, completed learning/progress, Grammar, Schemes, Words and original materials.
- `tests/native-academy-integrated-ux.test.cjs`
  - Adds source-contract tests for navigation, stale voice fallback, all eight digital schemes, HTML parity, compact grammar selectors and stale-snapshot restore protection.
- `tests/native-backup-behavior.test.cjs`
  - Exercises backup round-trip, preservation of unrelated profile data, checksum tampering, unsupported versions, restore-preview conflicts, no writes and malformed-state rejection.
- `.github/workflows/r7-preview.yml`
  - Adds the feature branch to push triggers, adds pull-request trigger and includes the new source-contract test.

## Source fidelity
The maps are generated from the eight existing records in `data/core.json`. They are a pedagogical visual layer. The seven handwritten NOTES pages remain intact; exact page-to-scheme mapping is still not verified. Habilidades (scheme 8) remains an electronic scheme without a confirmed manuscript facsimile. Original scan bytes and progress records are not intentionally modified.

## Not implemented yet (explicitly)
- Actual native backup import/restore. Current `backup.js` exports and validates; `restore-preview.js` remains read-only. A compatible document picker, pre-restore backup, conflict policy, transactional write/rollback and physical-device test are still required.
- New theme, font-size, contrast and reduced-motion native toggles. Do not represent planned settings as active.
- Full visual redesign of all grammar table internals; this slice reduces selector density while preserving existing tables.
- Full A1–B2 course completion; existing content gaps remain.
- Automatic HTML↔Expo progress synchronization.
- Physical iPhone voice/navigation QA and Safari visual/persistence QA.

## Validation status
- GitHub branch writes completed and draft PR opened.
- Previous verified feature head: `a24103362ca413d9be05bdf7a2fa79487887fb71`; current branch has additional backup behavior tests and documentation corrections after that checkpoint.
- CI run `47680264462` passed both the R7 preview and Expo iOS bundle jobs at the earlier head. A new CI run is triggered for the current changes.
- New `tests/native-backup-behavior.test.cjs` exercises backup round-trip, unrelated profile-data preservation, checksum tampering, unsupported versions, restore-preview conflicts, no writes and invalid-schema rejection.
- CI and Node tests do not prove actual iPhone audio, document-picker behavior, restore/rollback on device, Safari visual quality, local storage persistence or owner acceptance; those remain pending.
- No historical 15-pass ledger item has been closed or deducted.
- No claim of release readiness.

## Safe local review
Before switching branches, the owner should preserve any running Expo session and local untracked audit/dependency artifacts. Review the diff in the draft PR first. Do not clear Expo Go, app storage, browser storage or local audit folders.
