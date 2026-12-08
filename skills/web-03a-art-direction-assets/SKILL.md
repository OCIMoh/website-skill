---
name: web-03a-art-direction-assets
description: "Substep skill for Assets (Step 03): define photography, typography, texture, and graphic direction, audit licensing, and enforce asset weight budgets."
---

# Web 03a — Art Direction & Asset Curation

Substep of `web-03-assets`. Grounded in `docs/art-direction.md` (§1B–G) and `docs/website-systems-inventory.md` (§1B, §3, §5.03).

## When Triggered

Triggered by `web-03-assets` during Substep 3.1 to curate and validate all visual material before building layouts.

## Procedure

1. **Respect `antislop` R-23 & No Inline SVG Product Art:** Never generate or invent visual assets silently—ask or confirm with the user before creating new assets. **Never draw products, hardware, or scenes as inline SVG illustrations.** Use generated studio photography, scroll-driven JPEG frame sequences on `<canvas>`, or real WebGL/shaders.
2. **Lock art direction per asset layer:**
   - **Photography & video:** Subject matter, framing/cropping, lighting, colour grade, lens feel, consistency across all shots.
   - **Typography:** Expressive display face + quiet body face (or mono), variable/static weights, licensing. **Actually load fonts locally** (`next/font/local` or `@fontsource`)—never reference font names in CSS without bundling the font files (zero system fallbacks, zero external CDNs).
     - *Sourcing references:* [Fontshare](https://www.fontshare.com/) (commercial-free curated families), [Google Fonts](https://fonts.google.com/) (open variable families), and indie foundries like Pangram Pangram (for distinctive editorial/display type). Verify real-world pairings via [Fonts In Use](https://www.fontsinuse.com/) and [Typewolf](https://typewolf.com/).
   - **Icons, logos & graphics:** Single consistent icon family (e.g., Lucide, Phosphor) and stroke/geometry language.
   - **Textures, surfaces & 3D:** Grain, paper, overlays, HDRIs, 3D models (e.g., Poly Haven CC0).
3. **Check licensing:** Verify commercial/personal license terms for every font, photo, video, and 3D model.
4. **Enforce performance budgets:** Set target dimensions, formats (AVIF/WebP, subsetted WOFF2, compressed MP4/WebM, Draco/GLB), and lazy-loading rules.

## Output

Produce an **Asset Inventory Table** (asset, source/license, art-direction spec, target format/weight). If custom shaders or procedural WebGL textures are needed, trigger `shader-programming-glsl` / `threejs-shaders` (Substep 3.2).
