# Website Generation Flow — Agent Handoff

Read every file in this folder **before** planning, designing, editing, or reviewing any website built with this workflow.

## 1. Core Goal
Produce **cinema-grade, concept-driven websites** that feel custom-built for the product's physical/editorial identity — never generic SaaS templates, copy-paste feature grids, or noisy "AI effect demos."

## 2. Mandatory Workflow (`web-01` → `web-07`)
1. **Never code from memory:** Always read the matching `.agent/skills/*/SKILL.md` and `references/*.md` files before acting, and state which files were read.
2. **Follow the 7-step pipeline in order:**
   - `web-01-strategy` → Concept, metaphor, audience, conversion path.
   - `web-02-research` → Audited live/pattern references and feasibility.
   - `web-03-assets` → Real copy, optimized media (`.webp`/`.avif`, never bloated raw `.png`s), fonts, shaders.
   - `web-04-design` + `web-04a-site-blueprint` → Select **one** primary design philosophy, **one** colour theory, and write a plain-English storyboard (`docs/site-blueprint.md`) mapping exact content slots, component treatments (`showcase-patterns.md`), and section-to-section choreography.
   - `web-05-components` → Build accessible DOM/CSS first, then layer motion/WebGL.
   - `web-06-motion` → Implement scroll/pointer choreography with verified physics and 60fps discipline.
   - `web-07-engineering` → Clean up unused assets/code, type-check, and verify production readiness.

## 3. Handoff Files
- [`TASTE-AND-ART-DIRECTION.md`](./TASTE-AND-ART-DIRECTION.md) — The user's aesthetic standards, pacing philosophy, Hero/Finale expectations, and data honesty rules.
- [`ANTIPATTERNS-AND-DO-NOTS.md`](./ANTIPATTERNS-AND-DO-NOTS.md) — Recurring design and technical mistakes that must never be repeated.
- [`CHECKLIST-BEFORE-SHIPPING.md`](./CHECKLIST-BEFORE-SHIPPING.md) — Hard gates every agent must pass before finishing.

## 4. Math & Tooling Discipline
- **Never guess 3D, spring, or carousel math:** Calculate cylindrical radii, damping ratios, and step angles with a tool (`node` / `python`) or use verified GSAP helpers (`horizontalLoop`, `archReveal`).
- **Verify cleanly:** Run `npx tsc --noEmit` after edits; do not run full production builds or heavy browser suites unless requested.
