# MAX MOMENTS — Shared Product-Ecosystem Standard

**Status:** Approved concept / product-design standard  
**Scope:** Mi Español, TEMPORIQ, FORGE, B.E.S.T. Academy and future MAX ecosystem products  
**Canonical principle:** One shared philosophy, distinct product-native experiences.

## 1. Purpose

MAX MOMENTS is a family of small, meaningful content moments that add humanity, encouragement, reflection and cultural depth to our products without distracting from their primary jobs.

This is not a generic quote widget copied into every app. Each product owns its own voice, content themes, visual treatment and learning or reflection format.

## 2. Product identities

| Product | Native feature name | Content focus |
|---|---|---|
| Mi Español | **Palabras con alma** | Language, culture, friendship, life, multilingual expression |
| TEMPORIQ | **Thought of the Day** | Time, focus, responsibility, trust, teamwork, thoughtful execution |
| FORGE | **Mindset** | Discipline, habits, consistency, resilience, personal growth |
| B.E.S.T. Academy | **Spirit of the Mountain** | Courage, learning, respect for nature, safety, teamwork, mountain spirit |

Other products may adopt the philosophy only through an explicit product-specific decision. Do not force a feature into products where it does not serve the user.

## 3. Experience rules

1. **Optional, never obstructive.** The primary workflow always remains central.
2. **No notification pressure.** No mandatory daily prompts, streaks, guilt mechanics or unsolicited push notifications.
3. **User-controlled.** Where supported, users may save, revisit, dismiss or disable these moments.
4. **Brief and purposeful.** A moment should be easy to absorb and should not become a feed that competes with the product.
5. **Contextual.** Place it at natural moments: lesson completion, an optional home card, a quiet reflection area or a relevant milestone.
6. **Accessible.** Readable typography, sufficient contrast, screen-reader-friendly text and no meaning conveyed by color alone.
7. **Offline-friendly where practical.** A small curated collection should remain available without a network connection.

## 4. Content integrity and rights

- Prefer original writing created for the product.
- For quotations by known authors, preserve accurate wording, author attribution and a verifiable source.
- If attribution or origin is uncertain, label it as unattributed/folk wording only when that description is supportable; otherwise do not publish it as a quotation.
- Do not copy large collections, translations, commentary or curated databases from copyrighted books, websites or competing products.
- Translations must be natural in the target language, not mechanically literal. Preserve meaning and identify original versus translated wording where relevant.
- Do not invent an author, source, historical origin or copyright status.
- Maintain a content register with text, language, author/source, rights note, translation status, product tags and review status.

## 5. Product-specific expression

### Mi Español — Palabras con alma
Use short multilingual expressions (Spanish as the learning focus; Russian and English where useful). Each selected item may include natural translation, vocabulary, grammar insight, pronunciation/audio and a small comprehension or usage exercise. The feature must reinforce learning, not interrupt lessons. Keep language levels appropriate and verify Spanish naturalness.

### TEMPORIQ — Thought of the Day
Use concise reflections on time, priorities, focus, trust, responsibility and teamwork. Keep the interface restrained and professional. Never let a thought interrupt planning, task entry, timers or project work.

### FORGE — Mindset
Use practical, non-preachy prompts about habits, discipline, consistency, resilience and self-development. Avoid shame, unrealistic promises and simplistic claims that motivation alone solves problems.

### B.E.S.T. Academy — Spirit of the Mountain
Use age-appropriate and safety-conscious reflections about learning, courage, patience, teamwork, respect for the mountain and nature. Never romanticize unsafe risk-taking or replace instructor guidance and safety rules.

## 6. Editorial quality gate

Before publication, verify:
- relevance to the product and intended audience;
- spelling, grammar and natural phrasing in every language;
- attribution and rights/source status;
- translation accuracy;
- accessibility and readability;
- no harmful, shaming, discriminatory or unsafe message;
- no repetition or low-value filler.

## 7. Rollout and acceptance

This document approves the shared concept and product-specific direction. It does **not** by itself claim that the feature is implemented, released or accepted in any application.

Implement only as a scoped product change with:
- a small curated initial set;
- explicit UI entry point and dismissal behavior;
- content metadata and source tracking;
- tests for display, persistence and disable/dismiss behavior where applicable;
- separate Expo/native and standalone HTML parity checks for Mi Español;
- owner review before release.

## 8. Example seed phrase

Russian: «Друзья — как звёзды. Порой их не видно, но ты знаешь, что они есть».

Spanish (natural adaptation): «Los amigos son como las estrellas. A veces no los ves, pero sabes que están ahí».

English: “Friends are like stars. Sometimes you can't see them, but you know they're there.”

Treat this as a user-supplied example, not as a verified quotation by a known author. The Spanish and English versions are adaptations; do not attach an author or source without verification.

## 9. Governance

The canonical cross-product standard lives in **MAX-Project-Hub / patterns/MAX_MOMENTS.md**. Product repositories carry a local copy/reference so the direction survives independently with each project. Any change to the shared philosophy should be reflected in the hub and relevant product records.

---
**Decision:** Adopt MAX MOMENTS as a shared product-design concept, with distinct implementations per product.

## Repository note
For this repository, prioritize the Mi Español section above. Implementation must preserve the existing A1–B2 scope, original learning materials, learner progress, and both Expo and standalone HTML experiences. Do not treat this concept approval as a new completed implementation pass.
