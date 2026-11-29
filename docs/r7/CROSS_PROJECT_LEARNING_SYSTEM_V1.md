# MI ESPAÑOL MAX — CROSS-PROJECT LEARNING SYSTEM v1.0

**Decision:** APPROVED by owner 2026-11-30. **Type:** product scope and engineering blueprint, NOT implementation or acceptance of listed features. `MASTER SPECIFICATION v3.0` and previous approved requirements remain mandatory; this document is additive, not a replacement.

## Product goal
Build a genuinely effective, premium Spanish-learning system covering **A1–B2**, with an extensible model for C1–C2 later, and two first-class experiences: standalone HTML and React Native/Expo. Teach comprehension, recall and practical use rather than reward guessing. Progress, audio evidence and actual study time must be represented honestly.

## Source-project transfer register

| Source | Adopted principle | Mi Español implementation | Gate / caution |
| --- | --- | --- | --- |
| FORGE | Polished mobile UI, onboarding, meaningful goals and real plan/actual metrics | Premium Academy design tokens, Today actions, per-level routes, optional goal/time, accessible responsive components | Do not copy habit-specific workflows or introduce unnecessary packages; owner must review real iPhone screen |
| B.E.S.T. Academy | Separate understanding, practice and demonstrated performance; structured progressive teaching and clear explanations | Explain → guided examples → independent task → contextual dialogue → feedback → spaced review; skill-level evidence, source coverage and pedagogical QA | Self-rated speaking is practice only; no automatic CEFR certification; specialist ELE check remains open |
| TEMPORIQ | Timer, state persistence, Smart Start/Guide, calendar, auditability and safe backups | Pause/resume lesson timer with explicit attribution, session journal and plan/actual, brief contextual Guide, schema/version/checksum merge-preview and rollback | No timer credit for paused intervals, no double-counting; cross-platform sync and restore require own acceptance |
| NUMERIA | Adaptive challenge, low-pressure playful reinforcement, variety and accessibility | Optional microgames: sentence assembly, error spotting, match words in context, dialogue ordering; adjusting difficulty from actual answers | Optional and instructional; no large 3D world or daily streak coercion; original assets/rights checked |
| MAX Project Hub | Checkpoint/QA integrity across projects | GitHub branch + commit SHA + provenance + readback + CI + browser/iPhone screenshot review + explicit owner acceptance | CODE != TEST != VISUAL != DEVICE != OWNER |
| Terra Incognita business workflow | Careful individualized intake and staged service | Optional goals-based placement conversation and explanatory learning milestones | Conceptual inspiration only; no customer-sensitive data/code imported |
| DCB and other unverified sources | No transfer authorized yet | Discovery only if verified repository and compatible requirement appear | UNKNOWN, don't invent completed functionality |

### Source status
FORGE and TEMPORIQ capabilities/ideas are sourced from their project documents. Some are designs or unaccepted candidates, not production-proven features. B.E.S.T. methodology and NUMERIA gameplay are direction/requirements and must not be presented as ready-to-copy modules. No cross-repository code or binary asset is to be copied without licensing, provenance and independent review.

## Teaching contracts (must hold for both Web and Expo)
1. Every lesson has objective, explanation, worked example, guided rehearsal, independent scored check, useful feedback and review destination. Preserve original Spanish accents and acceptable variants.
2. A completed lesson, a checked answer, self-assessed conversation, listening exposure, and time spent are **distinct** events. Never inflate proficiency with duration or self-ratings.
3. Personal plan adapts to time, errors, due vocabulary, level and preferred pace. It remains optional; a skipped day cannot erase achievement or punish the learner.
4. Smart Guide must explain *why* an activity is suggested and offer direct actionable navigation. No inert guidance, fake conversation or contentless placeholders.
5. Timer stores time intervals tied to actual lesson/practice, pause stops accrual, background handling protects recorded intervals; manual logs are separately labeled; duplicate import cannot double-count intervals.
6. Microgames reuse canonical vocabulary and lesson IDs; they enrich practice rather than silently changing scores or replacing required curriculum.
7. Each content item keeps canonical source reference. Preserve 16 original grammar sheets as independent originals, 73 digital tables, existing 483 words, 6 A1 lessons, 120 tasks and all future A1–B2 requirements. Do not claim completeness of A1–B2 based on current A1 implementation.
8. HTML + Expo parity is established per feature with separate proofs, not inferred from a shared code module. Five bottom Expo navigation tabs remain **text only** as approved.
9. Progress is versioned and local-first. Before any import: validate format, integrity, schema and provenance, show diff/conflicts, require user consent, backup existing state, make operation idempotent and provide tested rollback. Never delete Expo Go / SQLite / R6 StateStore.
10. Accessibility: dynamic type, touch targets, contrast, pronunciation controls and clear feedback; light/dark variants may be phased with explicit QA.
11. Keep user backups/history private: repository `VvikB/Mi-Espa-ol` is PUBLIC. No personal study data, private original uploads or secrets in commits.

## Unified roadmap: six overlapping Premium Academy packages

| Package | Main outcome | Origin | Acceptance evidence |
| --- | --- | --- | --- |
| VISUAL-01 | Tokens + Today in HTML/Expo | FORGE | Existing code saved; full CI, real browser/iPhone review **OPEN** |
| LEARN-02 | Lesson journey A1–B2 framework, explanation/practice/check/feedback and course navigation | B.E.S.T. + FORGE | At least one complete A1 real-content flow both platforms, regression, readability, no loss of existing assessments |
| LIBRARY-03 | Grammar/word library, audio diagnostics and optional adaptive microgames | NUMERIA + B.E.S.T. | Native original-page zoom, 16 exact files, contextual game evidence, sound on real iPhone, no false listening grade |
| INTELLIGENCE-04 | Smart Guide, pauseable actual-time timer, transparent plan/actual and six-skill evidence | TEMPORIQ + FORGE | Restart/resume, pause/background tests, time source attribution, action explanation, cross-platform evidence |
| TRUST-05 | Onboarding, privacy-first backup/import/rollback and accessibility | TEMPORIQ + MAX | Explicit merge-preview and rollback, corruption/conflict tests, two private backups saved, accessibility review |
| RELEASE-06 | Both-platform comprehensive QA and method acceptance | MAX + B.E.S.T. | CI logs, browser capture, iPhone acceptance, independent ELE content review and requirements traceability |

These packages are a **delivery organization**, not a guarantee that all A1–B2 content or a store-ready release fits six passes. The existing broad forecast remains **12–14 major passes** until the historical 15-pass ledger and all content gaps are reconciled. Transfer work should overlap existing scope where possible; if complexity expands, report the revised estimate, never silently remove features.

## Next authorized engineering work
1. Verify `r7-adaptive-learning` branch head, check HTML build, Node test workflow, Expo bundle and actual iPhone; preserve pre-VISUAL-01 rollback SHA. No automatic use of latest unaccepted visual candidate as baseline.
2. Begin scoped `LEARN-02` work **after stability gate**: design a data-driven course journey UI with existing canonical A1 materials and placeholder-free level discovery indicating real availability. Do not imply B1–B2 lessons exist yet.
3. Implement source-linked explanation/practice/score feedback with immutable existing IDs and separate quick-review outcomes. Write deterministic tests for existing progress persistence.
4. Review iPhone + HTML screenshots, record CODE/TEST/BROWSER/DEVICE/VISUAL/OWNER separately, checkpoint in GitHub and read back.
5. Stage timer/Smart Guide contracts with tests before implementation. Do not import TEMPORIQ database or server.

## Codex handoff
Working repo `VvikB/Mi-Espa-ol`; branch `r7-adaptive-learning`. Read in order: `PROJECT_CONTINUITY.md`, `AGENTS.md`, this file, `docs/r7/PREMIUM_VISUAL_01.md`, `docs/r7/STATUS.md`, `docs/NEXT_ACTIONS.md`; inspect target files and Git HEAD. Do not edit other project repositories. Open an isolated branch/PR for substantial code. Explain test gate and rollback before changes, then commit code/tests/docs and reread GitHub. Do not claim tests successful without actual logs.
