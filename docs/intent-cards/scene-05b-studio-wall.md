# Intent Card — Scene 05b — Studio Wall

> **Retro-fit Notice:** Generated from `docs/site-blueprint.json` in Phase 4 because `StudioWall.tsx` was authored prior to intent-card enforcement.

- **Component:** `src/components/StudioWall.tsx`
- **Tone / Join:** `light` / `hard`
- **Intensity:** `4/10`
- **Pin / Travel:** `is_pinned=false` · `pin_travel_vh=0vh` · `triggerId=none`
- **Giant Display Type:** `false`
- **Contract:** `CONTRACT-SPEC-TABLE` (see [component-contracts.md](../../.agent/skills/web-05-components/references/component-contracts.md))
- **Setpiece Slot:** `none`

## Intended Effects & Ledger Provenance
- `parallax` @ slot `wall-columns` — category: `standard`, refs: `REF-GSAP-ST` (read)
- `mask-transition` @ slot `wall-frames` — category: `standard`, refs: `REF-KBD-MASK` (read)

## Intended Visual Reference Assets
- `public/images/chassis-engineering/Aluminium_keyboard_chassis_on_su…_bdfb33e0.webp` (exists: `true`)

## Reduced-Motion & Accessibility Fallback
- Static multi-column masonry wall.

## Captured Verification Frames
- `artifacts/verify/frames/studiowall-mid.png`
