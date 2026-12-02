---
name: web-07-engineering
description: "Step 07 of the 7-part website workflow (Engineering): finalize architecture, responsive behavior, asset optimization, accessibility, SEO, and browser QA by triggering substep skills."
---

# Step 07 — Engineering

Corresponds to **07 — Engineering** in `docs/website-systems-inventory.md` (§4, §5.07) and **Stages 10–12** in `docs/development-sequence.md`.

## Substeps & Triggered Skills

Execute these substeps in order, reading and applying each triggered skill's `SKILL.md`:

1. **Substep 7.1 — Accessibility, Responsive, Performance & Code Hygiene Audit**
   - **Trigger:** `antislop-human` (`.agent/skills/antislop-human/SKILL.md`, including `contrast-check.py` / `contrast-mcp.py`) + `antislop-layoutmobile` (`.agent/skills/antislop-layoutmobile/SKILL.md`) + `antislop-code` (`.agent/skills/antislop-code/SKILL.md`)
   - **Goal:** Verify colour contrast, keyboard/focus navigation, mobile reflow/tap targets, loading/failure states, semantic HTML/SEO, and clean code comments.
2. **Substep 7.2 — Runnable Verification Harness (Automated Gates)**
   - **Trigger:** Run `npm run verify` (`scripts/verify-all.mjs` -> `lint-blueprint`, `verify-static`, `lint-motion-code`, `test-linter-negative`, `test-spring-ode`, `tsc --noEmit`, `verify-playwright`).
   - **Goal:** Capture desktop scroll progress frames (`0/.25/.5/.75/1`), video sweep, ScrollTrigger assertions, reduced-motion + `axe-core` audit, mobile 4x CPU throttle checks, and verify zero console/CLS failures.

## Runnable Exit Criteria (No Manual Checkboxes)
- Run `npm run verify` → exit `0`.
- Attach captured frames, video path, and real-device check notes from `artifacts/verify/report.json`.
- **Post-Build Enhancement Suggestions:** After `npm run verify` passes, inspect `docs/site-blueprint.json` against `effects.registry.json` and `setpiece-ledger.json` and present a concise menu of **unused, compatible enhancements** (from the 20 standard/transition/micro-motion effects and 10 signature setpieces), clearly noting:
  - Open slots / micro-interactions that can be added directly (e.g., `line-draw`, `flip-layout`, `route-transition`, `overshoot` / `tokens.popIn`, `light-sweep`, `burst` on milestone CTAs),
  - Which Heavy/Light setpieces (`particle-scatter`, `blueprint-reveal`, `gravity-page`, `exploded-view`, `jelly-scroll`, `page-road`, `flavor-spin`, `photo-tunnel`, `spiral-gallery`, `letter-portal`) would **swap** with an active setpiece to stay within `1 Heavy + 2 Light` caps,
  - Excluding or flagging `requires_missing_pack` entries (`liquid-transition`, `count-up`).
