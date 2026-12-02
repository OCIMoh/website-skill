---
name: web-05-components
description: "Step 05 of the 7-part website workflow (Components): build the application shell, reusable UI primitives, custom section modules, and interactive UX details by triggering substep skills."
---

# Step 05 — Components

Corresponds to **05 — Components** in `docs/website-systems-inventory.md` (§1E–F, §2, §5.05) and **Stages 09–10** in `docs/development-sequence.md`.

> Build custom story/section modules rather than forcing every section into generic cards (`docs/website-systems-inventory.md` §2). Read `docs/site-blueprint.md` (created by `web-04a-site-blueprint`) first and build the exact content slots and component treatments specified there.

## Substeps & Triggered Skills

Execute these substeps in order, reading and applying each triggered skill's `SKILL.md`:

1. **Substep 5.1 — Application Shell, UI Primitives & Component Contracts**
   - **Trigger:** [`component-contracts.md`](./references/component-contracts.md) (DOM shape, ARIA, keyboard/touch fallbacks, WCAG 2.2.2 Pause controls, React 19 `useGSAP` / Lenis modal lifecycle) + `frontend-design` (`.agent/skills/frontend-design/SKILL.md`) + `antislop-ui` (`.agent/skills/antislop-ui/SKILL.md`) + `antislop-code` (`.agent/skills/antislop-code/SKILL.md`)
   - **Goal:** Implement the application shell (header, nav, footer, overlays), reusable UI primitives, and custom section modules cleanly in React/Next.js.
2. **Substep 5.2 — Interactive Micro-Details, Interactive Type & Affordances**
   - **Trigger:** `design-spells` (`.agent/skills/design-spells/SKILL.md`) + `antislop-human` (`.agent/skills/antislop-human/SKILL.md`)
   - **Goal:** Add purposeful micro-interactions and UX details while ensuring clear affordances, keyboard operability, focus states, and touch alternatives. When treating typography as an interactive component, consider:
     - **Dual-layer hover roll:** Stack a duplicate label inside an `overflow: hidden` box so the top label slides out and the bottom rolls in on hover/focus.
     - **Variable-font axis hover/proximity:** Interpolate `font-variation-settings` (`wght`, `wdth`, `slnt`) on hover or pointer proximity ([Google Fonts Knowledge](https://fonts.google.com/knowledge)).
     - **Magnetic / proximity glyph displacement:** Shift individual characters/words toward or away from the cursor using damped `gsap.quickTo` ([Design Spells](https://www.designspells.com/)).
     - **Scramble / cipher decode:** Cycle characters briefly before locking into the final label on hover/enter for technical or blueprint-style interfaces.
     - *Accessibility rule:* Keep real readable text in the DOM (`aria-label` or visually intact base text) so screen readers and keyboard focus never break.

## Exit Criteria (Checklist)

- [ ] Application shell and navigation built
- [ ] Reusable UI components implemented
- [ ] Custom section modules built
- [ ] Experience and interaction modules wired with accessible affordances

**Next Step:** Proceed to `web-06-motion`.
