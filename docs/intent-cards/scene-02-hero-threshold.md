# Intent Card — Scene 02 — Hero Threshold & Letter Portal

> **Retro-fit Notice:** Generated from `docs/site-blueprint.json` in Phase 4 because `HeroThreshold.tsx` was authored prior to intent-card enforcement.

- **Component:** `src/components/HeroThreshold.tsx`
- **Tone / Join:** `dark` / `active`
- **Intensity:** `8/10`
- **Pin / Travel:** `is_pinned=false` · `pin_travel_vh=85vh` · `triggerId=hero-scroll`
- **Giant Display Type:** `true`
- **Contract:** `CONTRACT-HERO` (see [component-contracts.md](../../.agent/skills/web-05-components/references/component-contracts.md))
- **Setpiece Slot:** `liquid-motion`

## Intended Effects & Ledger Provenance
- `masked-text-reveal` @ slot `hero-h1` — category: `standard`, refs: `REF-GSAP-SPLIT` (read)
- `liquid-motion` @ slot `hero-plinth-canvas` — category: `heavy_setpiece`, refs: `REF-PAVEL-FLUID` (read), `REF-KBD-OGL` (read)
- `letter-portal` @ slot `hero-svg-portal` — category: `light_setpiece`, refs: `REF-KBD-PORTAL` (read)

## Intended Visual Reference Assets
- `public/images/hero-plinth/Mechanical_keyboard_on_stone_plinth_c2399354.webp` (exists: `true`)

## Reduced-Motion & Accessibility Fallback
- Static crisp hero .webp with full eyebrow subline and normal scroll cut.

## Captured Verification Frames
- `artifacts/verify/frames/hero-scroll_p-0.png`
- `artifacts/verify/frames/hero-scroll_p-0_25.png`
- `artifacts/verify/frames/hero-scroll_p-0_5.png`
- `artifacts/verify/frames/hero-scroll_p-0_75.png`
- `artifacts/verify/frames/hero-scroll_p-1.png`
- `artifacts/verify/frames/reduced-motion-hero.png`
