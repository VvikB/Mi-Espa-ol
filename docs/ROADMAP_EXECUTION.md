# MI ESPAÑOL — EXECUTION ROADMAP / ACCEPTANCE CONTRACT
Version: comprehensive reconciliation 2026-11-30. Preserve MASTER SPEC v3.0 and its numeric minimums. This is **work planning** and **relative complexity**, not a calendar delivery promise, not a new 15-pass allocation, and not a substitute for the historical 15-pass ledger.

## Product vision
One professional, calm, personal **offline-first language academy** that restores previously learned Spanish and teaches new material to B2, with honest evidence and useful teacher-like feedback but no invented teacher or automatic voice grading. A simple adult front door, depth on demand, never delete user-provided grammatical exceptions or sources. Cross-platform HTML and Expo are independent usable clients with shared learning datasets and durable record schema.

## User journeys defining release
1. **Return to Spanish:** diagnostic of retained A1–B2 skills → optional 10/20/30-min daily plan → warm-up → correctly graded activity → next actual step, without replaying already known skills.
2. **Learn rule:** Grammar library overview → choose topic → full digital rule/table & exceptions → tap “Why?” → exercise → targeted mistake repeat → original scan if desired.
3. **Use handwriting:** personal 7-page notes → eight digitally usable speech schemes (eighth source may be explicitly absent) → practice ser/estar/tener/ir/time/place/...) → exact source reference → no silent omission.
4. **Words in context:** digital ES/RU vocabulary, search, examples, gender, plural, accent, two-way cards, frequency/theme, proper Spanish sound → original IMG_7529/7530 with page+block provenance.
5. **Communication:** situation-based dialogues, listening-first, reading, writing, speaking self-recording only if device permission; feedback distinguishes personal practice from verified achievement.
6. **Control and recovery:** user-accessible Settings (theme/system, legibility, voice/rate, study pace, Guide/help, privacy and export/restore), optional backup check, no data loss across close, offline/Safari.
7. **Brand experience:** Mi Español mark/home/loading/true standalone splash and app icon, with Expo Go-only opening screen limitation explicitly described.

## Mandatory work gates ordered by risk and architectural dependencies
| Gate | Work package | Relative size (S/M/L/XL) | Proof before acceptance |
|---|---|---|---|
| A | Safety baseline + source ledger: 25 originals, locate older Stage10/11 originals and authored 12 conjugation tables, 84 day questions, 84 free-response prompts, 24 listening situations; stable IDs and snapshots, no destructive operations | L | Per-ID source/recovery ledger and backup verified, missing bytes marked UNKNOWN |
| B | Current candidate QA: native four local grammar views and changed feedback/settings, last tested 293 vs untested ba5312 | M | Mac Node+HTML+Expo pass exact SHA, real iPhone / Safari screenshot+routes |
| C | Teaching interaction: normalize nonsensical input separately from meaningful wrong spelling; guided retry; don't pass nonsense; preserve learner drafts | L | 10+ adversarial response scenarios and iPhone acceptance |
| D | Audio engineering: native voice route/silent mode/media volume, installed es voices, trustworthy transcription fallback and selectable speed | L | Heard on actual iPhone, not callback-only; non-audible never credited |
| E | Full source ingestion: complete 16 grammar scans line-by-line, 73 current digital tables, provenance and exceptions; 7 personal notes/8 schemes; 2 vocab sheets | XL | 25 page-to-digital trace rows; Spanish editorial and source hashes |
| F | The library architecture: Rules / Schemes / Alphabet / Originals and Word view aligned; bookmarks, helpful search and contextual original | L | Underlying content reachable with short navigation paths; no long unbroken scroll |
| G | User settings & Smart Guide: coherent subpages, repeatable onboarding and ? help, themes/fonts/reduced motion and privacy UI | L | Each control actually changes behavior, persists, and reverses; owner-approved UX reference |
| H | Visual identity / fast startup: unique exact approved logo assets, in-app launch, brand headers, icon/splash for installed build | M | iPhone build screenshot and HTML favicon; no false promise for Expo Go splash |
| I | Alphabet and pronunciation: 27 letters and phonemes, spelling, sound contrasts, tilde, repeatable trainer + Web parity | M | Native + Web exercises, real voice audible or meaningful silent fallback |
| J | Adaptive 12-week calendar and entry diagnosis: lesson graph, coherent A1–B2 progression, meaningful schedules | XL | 84 days mapping to substantive tasks and distinct learner diagnostic profiles |
| K | Author course A1/A2: editorial, grammar, dialogue, reading, speech, checks, feedback, reviews | XL | Each lesson matches verified CEFR-informed learning objectives; no fictional B2 claims |
| L | Author course B1/B2: narrative/argumentation, expressive language, culture, irregular forms and original advanced tasks | XL | Real substantive levels and independent editorial review |
| M | Visual scene & self-practice: 6 scenes Web/Expo, dialog practice, optional self-record with privacy | L | Real touch and iPhone Safari checks, accessible alternative |
| N | Local-to-local resilience: end-to-end reversible backup/restore, R6 bridge, conflict and duplicate policies, offline & privacy audit | XL | Corruption/rollback tests and owner-run restore |
| O | Release gate: actual end-to-end owner acceptance of both platforms, no blocking bugs, copy QA proof & release manifest | L | TECH / BROWSER / DEVICE / OWNER separately signed on same release code SHA |

**Historical progress note:** Original 2026-11-03 MASTER PROJECT HANDOVER reports passes #1–10 completed in historical correspondence, #11 open and **5 nominally remaining including #11**. Its exact Stage10/11 HTML binaries were unavailable, so this is not five independently accepted remaining modern packages. Current proof of completed/remaining major passes remains UNRECONCILED.\n\n**Relative effort warning:** 15 labels are *workstreams*, not 15 new or remaining historical passes. Do not silently amend the approved maximum 15 major *product* passes. Several workstreams combine into one approved integration pass; check the original completion ledger first. XL educational authoring and source-by-source review dominate, not the icon. Do not give reliable delivery dates until code+source reconciliation, actual Mac and device capacity and accepted scope are grounded.

## UI contract (borrow methods, not cloned product)
- Keep five lower plain text tabs: Today/Lessons/Words/Grammar/Progress.
- Today: actual learning action, plan vs actual, one obvious continue. No fictional scores.
- Lessons: A1–B2 roadmap, real published lessons, search, resume, step counter and logical feedback.
- Words: compact search, category, two-way review, offline audio and original photos on demand.
- Grammar: default digital full rules, user-selected theme; eight digital schemes; 27-letter learning; scanned reference optional; no 25 scans blocking digital content.
- Progress: actual six skills, due errors, calendar and Settings entry. Settings subdivided into Personalization, Learning, Audio, Data & security, Help & About. No fake toggles.
- Clear UI navigation semantics: active subtab, one back action, restore scroll when appropriate, hit targets ≥44pt, accent marks legible. Dynamic type and color contrast.
- Intro/tutorial: skip/replay, each hint points to a real button, no "Smart Guide" that is just passive text.

## What to borrow — bounded comparisons
- **FORGE (read-only reference)**: calm clean premium spacing, predictable 5-tab navigation, explicit settings journeys, local-first and restore, accessible onboarding and offline approach. Do not copy its domain model, PIN, paid tiers or UX controls blindly; FORGE-FIRST-001 protects FORGE and requires separate Mi Español approved reference.
- **TEMPORIQ**: session-time controls and honest plan/fact, compact step-level help and reversible recovery as design principles; reject cluttered analytics and complicated team structures for a personal learning tool.
- **B.E.S.T.**: rigorous phase/acceptance scoreboard, visual dual QA, named approved vs unverified assets; avoid importing gamified skiing UI.
- **NUMERIA**: light visual calmness, soft transitions, accessibility, gradual reveal and motivation without pressure; not a 3D garden in a language tutor.
- **MAX Hub**: single entrypoint, immutable chronology, verified code/device separation, efficient CI, financial/security controls.
No cross-project reimplementation is automatically approved. Review exact component source and license before choosing technical reuse.

## Test discipline and user feedback
1. Simulate meaningless text (30 random characters, mixed Cyrillic/Spanish, emoji, accent spam), empty/overlength, typo, valid alternative, changed answer, auto-correct, mid-task close. Correct wrong answers only after **meaningful explanation**, don't auto-credit.
2. Audio: silent switch, iOS selected Spanish voice, Apple route/speaker/Bluetooth, offline, voice unavailable, proper fallbacks. Stop/resume and read-back.
3. Digital materials: check 73 current tables, source line/footnote, each of 7 notes, 8 schemes (including honest unsourced eighth), both original dictionary photos, dictionary source link.
4. UX: short visual path to every feature, large type, dark/system color mode, landscape docs if appropriate, browser (not build-only) and physical phone.
5. No new user-facing major claim until Mac local QA, actual screenshot review, device and owner acceptance. Release only after the combined signed packet.
