# Vendored Motion Helpers (`lib/motion/`)

- **GSAP Version:** `3.15.1` (`Standard 'no charge' license: https://gsap.com/standard-license`)
- **React Hook Wrapper:** `@gsap/react@2.1.2` (`useGSAP`)
- **Smooth Scroll:** `lenis@1.3.28`
- **WebGL Plane Runtime:** `ogl@1.0.11`

## Vendored Modules
- `horizontalLoop.ts` — GSAP Seamless Horizontal Loop helper ([gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/](https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/)).
- `doorways.ts` — `archReveal`, `doorwayPassage`, `shapeFlight`, `archPath`, `archAt`, `archPolygon`, and `prefersReducedMotion` (synced with `animaxxing/references/recipes/doorways.md` + `data-motion` override).
- `spring.ts` — Numerically verified Apple WWDC 2018 Session 803 `duration/bounce -> (k, c, zeta)` conversion + RK4 solver (`scripts/test-spring-ode.mjs`).
