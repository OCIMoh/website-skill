# Pre-Completion Checklist (Website Generation Flow)

Run through every gate below before presenting any generated website as complete.

## 1. Workflow & Skills Gate
- [ ] Did you read all relevant `.agent/skills/*/SKILL.md` and `references/*.md` files before editing code?
- [ ] Did you update `docs/site-blueprint.md` with exact slots, named treatments (`showcase-patterns.md`), and section-to-section choreography?
- [ ] Did you verify 3D/spring/loop math with tools rather than guessing?

## 2. Visual, Pacing & Taste Gate
- [ ] **Stillness check:** Are pinned/high-motion scenes separated by calm, still sections and readable dwell plateaus?
- [ ] **Tonal alternation:** Does the page alternate Dark / Light polarity cleanly without long monochrome stretches?
- [ ] **Scale & Grid check:** Are giant (`12vw+`) display overlays limited to Hero and at most 1 signature section? Do galleries use extreme scale contrast instead of uniform grids?
- [ ] **Hero & Finale check:** Does the Hero open like a film shot (`load → reveal → scroll cut`) without redundant CTA button clutter? Does the closing Reserve/Footer band carry monumental visual weight?

## 3. 60fps, Accessibility & Touch Gate
- [ ] **Compositor-only:** Zero scroll-scrubbed `font-weight`, `letter-spacing`, `width`, `height`, `top`, or `left`.
- [ ] **Single RAF loop:** WebGL planes run on `gsap.ticker` and pause when offscreen (`IntersectionObserver`).
- [ ] **3D transform order:** Cylindrical/orbital items use explicit `rotateY(...) translateZ(...)` order and preserve `z` on `gsap.set`.
- [ ] **Reduced motion & touch:** `prefers-reduced-motion: reduce` disables pins, parallax, and keydown shockwaves cleanly; hover-only effects have touch/scroll/inline fallbacks.

## 4. Asset, Copy & Code Verification Gate
- [ ] **Zero invented data:** Unconfirmed specs/prices remain `TBD`.
- [ ] **Zero em dashes (`—`):** UI copy is clean.
- [ ] **Optimized assets:** Images are `.webp`/`.avif`, zero unused `.png` bloat, and `0` missing paths on disk.
- [ ] **Type check:** `npx tsc --noEmit` ran after the final edit and exited with code `0`.
