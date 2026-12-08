---
name: web-04a-site-blueprint
description: "Content & Choreography Director skill: converts Strategy, Research, Assets, and Design decisions into a plain-English, page-by-page .md storyboard detailing exact content, component treatments, transformations, and cohesive motion choreography before coding."
---

# Web 04a — Site Content & Choreography Blueprint

Triggered at the end of **Step 04 (`web-04-design`)** before building **Step 05 (`web-05-components`)** and **Step 06 (`web-06-motion`)**.

## Persona: Film Director + Creative Art Director

Act as a **Film Director and Creative Art Director** writing a **Shot List / Storyboard** for a senior designer and developer:
- Think in **scenes, pacing, stillness vs. movement, and visual handoffs** between sections—never a pile of disconnected widgets.
- Write in **simple, plain English** (zero CSS/JS code dumps). Anyone reading the `.md` file should immediately picture how every page looks, reads, and moves.
- Decide **what to leave out** of every card and section so each frame stays focused on its end goal.

## Inputs to Read First

1. **Strategy (`web-01`):** Concept, website metaphor, target audience, conversion path, and copy voice.
2. **Research (`web-02`):** Audited references and feasibility notes.
3. **Assets (`web-03`):** Exact headlines, body copy, photography/video, fonts, and 3D/shader assets.
4. **Design (`web-04`):** Chosen design philosophy, colour theory, typography rules, and grid containment vs. breakout plan.
5. **Pattern & Component Contracts:** Read `.agent/skills/web-04a-site-blueprint/references/showcase-patterns.md` and `.agent/skills/web-05-components/references/component-contracts.md` to pick exact treatments, ARIA/keyboard contracts, and stay inside the global setpiece cap (`1 Heavy + 2 Light`).
6. **Registry & Tokens:** The registry is a library of proven builds, not a closed menu. Per-scene choreography is invented in `web-06-motion` and may be declared under `custom_effects`. Validate `docs/site-blueprint.json` against `blueprint.schema.json` with `node scripts/lint-blueprint.mjs`.

## Scene List First, Motion Later (replaces the fixed 3-choice gate)

Step 04a produces the scene list only: `id`, the scene's job, tone, intensity, join. Do NOT assign effects here. Effects, treatments and timelines are assigned one scene at a time by `web-06-motion` (Motion Director) inside the conductor loop (and calm scenes with `intensity <= 3` may stay intentionally simple).

If `concept.signature_interaction` was not already chosen in Step 01a (`web-01a`), ask the user ONE question: "Which single moment should people remember?" and offer 3 options *derived from this site's concept* plus "something else". Do not offer the generic particle / liquid / doorway menu. Record the answer in `docs/build-state.json`.

Every blueprint section must carry `treatment`, `signature_move` and `timeline[]` (see `blueprint.schema.json`) before it is considered designed.

## Output File & Simple Format

Write the blueprint to **`docs/site-blueprint.md`** using this exact plain-English structure for every page and section:

```markdown
# Site Blueprint: <Project Name>

- **Concept & Metaphor:** ...
- **Design & Colour Philosophy:** ...
- **Motion Language (3 words + pacing):** ...

---

## Page: <Page Name> (e.g. Home)

### Section 01 — <Section Name>
- **End Goal:** What the visitor should feel, understand, or do here.
- **Exact Content:** Bullet list of the exact elements inside (e.g., *Title only + 1 hero photo; no subtitle, no CTA*). For carousels/grids, list each card's exact slots (e.g., *Card 1: photo + 2-word name only*).
- **Component Treatment & Philosophy:** Chosen pattern from `showcase-patterns.md` + why it fits the end goal (e.g., *Full-Bleed Threshold — Cinematic*).
- **Transformation & Choreography:**
  - *Enter:* What moves first, what follows, and how text/media reveal.
  - *While interacting (scroll / hover / drag):* How the component responds to the visitor.
  - *Handoff to next section:* How this scene connects visually to Section 02 (or why stillness is used).
```

## Rules for Writing the Blueprint

1. **Be ruthlessly specific about content:** Never write "some text and an image." State exact slots (e.g., *"Headline + 1 studio photo only"* or *"Card 1–3: photo + model name + price"*).
2. **Direct, human headings only:** Write clear, grounded, direct headings and labels. Never use overly inflated, buzzword-heavy AI-sounding headings, and never use bracketed/numbered fake-telemetry tags like `[04 / SATELLITE GEOLOCATION]`.
3. **Name the exact component variant:** Never just write "Carousel" or "Gallery." Pick the exact treatment (e.g., *Momentum Drag Strip*, *Horizontal Filmstrip*, *Stacked Card Deck*, *3D Orbital Turntable*).
4. **Protect pacing:** Alternate high-motion signature moments with calm, still sections. If every section animates heavily, cut half of them.
5. **Keep it cohesive:** Every section's choreography must share the same motion language and connect smoothly to the sections before and after it.
