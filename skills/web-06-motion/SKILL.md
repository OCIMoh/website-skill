---
name: web-06-motion
description: "Step 06 Router (Motion): read only the single registry entry and recipe anchor needed for each effect declared in docs/site-blueprint.json."
---

# Step 06 — Motion Router

> **Lazy-Load Rule (Never Load All References at Once):**
> 1. Read [`motion-tokens.json`](./references/motion-tokens.json) (`provenance: tested`) and `docs/site-blueprint.json`.
> 2. For **each** effect ID `X` named in a blueprint section, look up `X` in [`effects.registry.json`](./references/effects.registry.json).
> 3. Open **only** the `anchor` listed on registry entry `X` (in `awwwards-motion-recipes.md`, `motion-effects-catalog.md`, or `setpiece-recipes.md`), plus [`lib/motion/`](../../../lib/motion/README.md) if vendored.

## Mandatory Pre-Code Rules

1. **6-Point Motion Language Gate:** Verify `docs/site-blueprint.json` declares all 6 fields:
   - `personality` (3 words)
   - `easings` (`tokens.easings`: `enter`, `exit`, `move`, `scrubbed: "none"`)
   - `durations` (`micro 0.2–0.35s`, `popIn 0.32s`, `route transition 0.35–0.5s`, `element reveal 0.8–1.2s`, `hero intro 1.0–1.6s`)
   - `reveals` (Text, Image `settle.reveal: 1.16`, Section; Hero `settle.hero: 1.08`)
   - `signatureMoment` (respecting `setpiece-ledger.json`: max `1` Heavy WebGL/3D + `<= 2` Light DOM-only)
   - `reducedMotionFallback` (`(prefers-reduced-motion: reduce)` and `data-motion="reduced"`)
2. **Spring Tokens Only:** Builder code selects `tokens.springPresets` (`smooth`, `snappy`, `bouncy`) or `tokens.popIn` (`0.92 → 1`, `back.out(1.5)`, `0.32s`). GSAP (`3.15.1`) has no native interruptible physics spring ease; use corrected WWDC ODE formulas (`lib/motion/spring.ts`, verified via `npm run test:spring`) only when an approved blueprint explicitly requests gesture springs.
3. **Next.js / React 19 Lifecycle Contract:** Follow [`component-contracts.md`](../web-05-components/references/component-contracts.md):
   - Use `useGSAP()` (`@gsap/react@2.1.2`) or `gsap.context()` cleanup for React 19 Strict Mode.
   - Call `ScrollTrigger.refresh()` after `document.fonts.ready` and image decode.
   - Use CSS `position: sticky` tracks (never GSAP `pin: true`); wrap hidden initial states cleanly; mount WebGL `ssr: false` on a single `gsap.ticker`; use `data-lenis-prevent` / `lenis.stop()` for modals/drawers.
4. **Telemetry vs. Specs:** Reserve `countUp` strictly for live telemetry; Bento and spec tables MUST use masked `tabular-nums` reveals (`TASTE-AND-ART-DIRECTION.md`).

## Runnable Exit Checks (No Manual Checkboxes)
- Run `npm run lint:blueprint` (`scripts/lint-blueprint.mjs`) → exit `0`.
- Run `npm run test:spring` (`scripts/test-spring-ode.mjs`) → exit `0`.
- Run `npm run typecheck` (`tsc --noEmit`) → exit `0`.

**Next Step:** Proceed to `web-07-engineering`.
