# MI ESPAÑOL MAX — TABLE-RECALL-01 | 2026-11-30
Owner intent: continue at cruise speed, minimum big work passes and maximum usable learning; do not misrepresent generic source tables as a completed authored A1–B2 curriculum.

## Baseline and delivered code
- Product branch `r7-adaptive-learning`. Prior newer product candidate `3ae2bd003c40dbf39f50db6893dc3e1ee8be7a38` provided 38 authored A1 task-to-digital-rule links. Earlier owner accepted alphabet tap; Spanish speech diagnostic 3/3 audible PASS. Current device SHA for the newest code not supplied.
- `11a4109`: new `mobile/table-recall.js` derives **364 exact self-recall cards** from **73 existing authored digital tables in 16 grammar sections**. First column becomes prompt; the other cells are displayed under their original headers only when learner taps reveal. Original Spanish accents and source cell strings are preserved; no fabricated exercises, no AI assessment.
- `befb29d`: Expo `mobile/App.js` includes **«Тренировать формы · скрыть ответы»**, row-by-row reveal, next card, and back to complete table. This aligns the source-based recall principle with existing HTML `studyHide`. Retains table search/previous-next, original archive access and authored A1 linked lessons.
- `d093be2`: reset self-recall row/reveal when navigating to another grammar table, to avoid exposing an answer from previously selected source.
- `d0e35bb`: `tests/native-table-recall.test.cjs` verifies that every source cell is preserved in the model, there are 364 real cards and no fake grading; `f23d695` local Mac verifier, `9c25491` GitHub workflow include the regression test.
- **Latest product code/tests SHA before documentation-only checkpoints: `9c254919abff00f1f445f38873952ee1bcba0306`.** Verify actual branch SHA/diff at a new chat.

## QA evidence truth
- Evaluated actual GitHub-fetched `mobile/table-recall.js` in isolated JS runtime with actual `mobile/content/course.json`. Verified 364 total cards, 73 tables, 16 sections, 0 source row mismatches. Source module compiled.
- Validated **65/65 JSX source regex contracts** from current table-recall and existing premium-visual test against real `mobile/App.js`. No contract failures.
- **NOT EXECUTED**: full `node --test` suite via Mac workspace, R7 HTML build after this code, Expo iOS JS bundle, native iPhone and owner visual QA, Safari runtime. Do not present 65 source contracts as device PASS or code completeness.
- No course-schema migrations, no changes to R6 learning progress, stored native `KEY`, locally selected Spanish voice preferences, 25 original WebP scans, words or authored task IDs.
- The 364 prompts are **ungraded recall of existing table cells**, not 364 independently authored A1–B2 lessons or scored assessments. Some source rows are explanatory, not Spanish conjugation; model uses original first column prompt. External source fidelity of 16 photo originals is still OPEN.
- The approved prior logo asset remains UNRECOVERED, temporary M is not final. Full A1–B2 content and seven handwritten notes/two vocabulary photos remain source-completeness blockers.

## Next QA and work
1. On owner Mac safe `git status --short`, `git pull --ff-only origin r7-adaptive-learning`, `bash tools/verify_r7_local.sh --expo`; save logs & exact SHA, preserve local Expo SDK stash/caches and user progress.
2. On iPhone: Grammar → Rules → «Ударение», «Тренировать формы», 1st cell prompt/hidden answers, reveal, next, return to full table; cross-section nav resets self-recall answer; previously accepted letter-tap sound & saved lesson step should remain.
3. On HTML browser: source self-practice hidden cells remains independently functional; any sound remains separately assessed.
4. Next substantial work must prioritize content completeness A1–B2, exact original-to-digital grammar 16 sheets + 7 notes + 2 vocab, and approved logo recovery, not more decorative widgets.
5. Update live pointer/append-only history/feature matrix/MAX Project Hub on each real pass and re-fetch.

## Approved 15 pass ledger
2026-11-03 handover historically marked 10 done, #11 open / 5 nominally remaining; original Stage10/11 executables missing and modern accepted remaining technically unresolved. **Do not deduct a historic major pass for this untested candidate.**
