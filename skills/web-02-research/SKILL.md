---
name: web-02-research
description: "Step 02 of the 7-part website workflow (Research): gather visual, interaction, typography, and technical feasibility references by triggering substep skills."
---

# Step 02 — Research

Corresponds to **02 — Research** in `docs/website-systems-inventory.md` (§3, §5.02) and **Stage 01 & Stage 08** in `docs/development-sequence.md`.

## Substeps & Triggered Skills

Execute these substeps in order, reading and applying each triggered skill's `SKILL.md`:

1. **Substep 2.1 — Visual, Interaction & Typography Reference Audit**
   - **Trigger:** `web-02a-reference-audit` (`.agent/skills/web-02a-reference-audit/SKILL.md`)
   - **Goal:** Deconstruct 3–5 curated references across layout, typography, photography, and interaction without copying.
2. **Substep 2.2 — Technical Feasibility Prototyping**
   - **Trigger:** `antislop` + `frontend-design` (`.agent/skills/frontend-design/SKILL.md`) for DOM/CSS/scroll experiments; add `threejs-shaders` (`.agent/skills/threejs-shaders/SKILL.md`) or `shader-programming-glsl` (`.agent/skills/shader-programming-glsl/SKILL.md`) if WebGL/GPU rendering is required.
   - **Goal:** Validate the riskiest interaction or visual effect with a minimal working prototype using the simplest suitable technology (`docs/development-sequence.md` §4).

## Exit Criteria (Checklist)

- [ ] Visual reference collection audited
- [ ] Website interaction references documented
- [ ] Typography and photography references selected
- [ ] Technical feasibility verified via small prototype (when needed)

**Next Step:** Proceed to `web-03-assets`.
