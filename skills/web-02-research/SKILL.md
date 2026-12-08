---
name: web-02-research
description: "Step 02 of the 7-part website workflow (Research): gather visual, interaction, typography, and technical feasibility references by triggering substep skills."
---

# Step 02 — Research

Live browser visual & interaction research before prototyping or designing. Do NOT rely on text-only web search summaries—text search cannot show layout, typography scale, lighting, or scroll pacing.

## Substeps & Triggered Skills

Execute these substeps in order, reading and applying each triggered skill's `SKILL.md`:

1. **Substep 2.1 — Live Browser Reference Audit**
   - **Action:** Open **2–3 live award/editorial websites** (e.g. from Awwwards, Godly, Lapa Ninja, or SiteInspire) in a real browser / Playwright, scroll through them, and capture `1280x720` screenshots.
   - **Trigger:** `web-02a-reference-audit` (`.agent/skills/web-02a-reference-audit/SKILL.md`)
   - **Goal:** Extract concrete visual grammar (display-to-body type ratio, negative space, lighting, camera/scroll stage mechanics) without copying brand identity.
2. **Substep 2.2 — Technical Feasibility Prototyping**
   - **Trigger:** `antislop` + `frontend-design` (`.agent/skills/frontend-design/SKILL.md`) for DOM/CSS/scroll experiments; add `threejs-shaders` (`.agent/skills/threejs-shaders/SKILL.md`) or `shader-programming-glsl` (`.agent/skills/shader-programming-glsl/SKILL.md`) if WebGL/GPU rendering is required.
   - **Goal:** Validate the riskiest interaction or visual effect with a minimal working prototype using the simplest suitable technology (never inline SVG product art).

## Exit Criteria (Checklist)

- [ ] 2–3 live reference URLs opened in browser and screenshotted
- [ ] Visual grammar (type scale, margins, lighting) and scroll-stage mechanics extracted
- [ ] Typography and photography/video/WebGL direction selected
- [ ] Technical feasibility verified via isolated `/prototype`
