---
name: web-03-assets
description: "Step 03 of the 7-part website workflow (Assets): inventory and art-direct photography, video, typography, icons, textures, and 3D/shader assets by triggering substep skills."
---

# Step 03 — Assets

Corresponds to **03 — Assets** in `docs/website-systems-inventory.md` (§1B, §5.03) and **Stage 03** in `docs/development-sequence.md`.

## Substeps & Triggered Skills

Execute these substeps in order, reading and applying each triggered skill's `SKILL.md`:

1. **Substep 3.1 — Art Direction & Asset Inventory**
   - **Trigger:** `web-03a-art-direction-assets` (`.agent/skills/web-03a-art-direction-assets/SKILL.md`)
   - **Goal:** Lock photography/video direction, font pairings, icon/logo family, textures, licensing, and performance budgets (asking before creating assets per `antislop` R-23).
2. **Substep 3.2 — Custom Shaders, Procedural Textures & 3D Materials** *(conditional: only when concept requires GPU visuals)*
   - **Trigger:** `shader-programming-glsl` (`.agent/skills/shader-programming-glsl/SKILL.md`) and `threejs-shaders` (`.agent/skills/threejs-shaders/SKILL.md`)
   - **Goal:** Author or configure custom GLSL vertex/fragment shaders, `ShaderMaterial`, and procedural textures that serve the art direction.

## Exit Criteria (Checklist)

- [ ] Photography and video inventory ready
- [ ] Fonts and typography selected and licensed
- [ ] Logos, icons and illustrations unified
- [ ] Textures, audio and 3D/shader assets budgeted

**Next Step:** Proceed to `web-04-design`.
