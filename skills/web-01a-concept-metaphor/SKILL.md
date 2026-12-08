---
name: web-01a-concept-metaphor
description: "Substep skill for Strategy (Step 01): define the central creative concept, website metaphor, mood, and signature moment before any layout or code."
---

# Web 01a — Concept & Website Metaphor

Substep of `web-01-strategy`. Grounded in `docs/art-direction.md` (§1A, §3, §4) and `docs/design-relationships.md` (§1, §3).

## When Triggered

Triggered by `web-01-strategy` during Substep 1.1 to lock in the creative filter before research, design, or coding begins.

## Procedure

1. **Answer the 4 foundation questions:**
   - **Purpose:** Why does this site exist, who is it for, and who is it *deliberately not* for?
   - **Central concept:** What single idea does the visual world express? (e.g. *"an intimate, late-night conversation"*)
   - **Mood & tone (first 3 seconds):** Warm/cold, witty/serious, intimate/loud, quiet/bold?
   - **Signature moment:** What is the one memorable interaction or visual people will screenshot?
2. **Choose one primary website metaphor** (`docs/art-direction.md` §3):
   - Film · Magazine/editorial · Physical space · Stage/theatre · Archive/catalogue · Product to inspect · Map/journey · Poster · Book/zine · Tool/instrument · Game/playground · Conversation · Timeline/ritual · Living organism · Soundscape/rhythm · Letter/diary · Collage/scrapbook · Broadcast/retro media · Landscape/time of day.
2b. **Go below the metaphor (required):** The list above is a starting point; "Film" or "Magazine" alone produces generic sites. With **zero reference websites**, propose **3 distinct physical metaphors** for how the real product/brand behaves (e.g. a candle catches slowly and dies slowly; a lock clicks; a tide returns), **1 signature interaction** derived from each, and **1 honest reason each could fail**. Let the **user pick 1**. Record the chosen `concept.physical_metaphor` and `concept.signature_interaction` in `docs/build-state.json`. If an idea would work unchanged on a different product, it is not specific enough: rewrite.
3. **Define 3 to 5 visual principles** that every downstream choice (grid, type, imagery, motion) must obey, plus **one deliberate rule-break** and why.
4. **Concept filter test:** Every later technique must answer *"does it reinforce the concept, or is it just a technique?"* If it is only a technique, cut it.

## Output

Produce a concise **Creative Brief** (purpose, audience, concept, metaphor, 3–5 principles, signature moment) and hand off to `antislop-copywriting` (Substep 1.2) for headlines, voice, and storytelling outline.
