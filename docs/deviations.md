# Deviations, Verification & Decision Log (`docs/deviations.md`)

Every structural, licensing, URL, and workflow decision made during skill repair is logged here with explicit provenance (`read | snippet-only | memory | tested | unverified`).

---

## Phase 1 — Repair Log (`2026-12-02`)

### 1. Repository & Tooling Setup
- **Git Initialization:** Confirmed `Test-Path ".git"` was `False` across workspace and parent directories (`d:\`, `d:\projects`). Ran `git init` and added `.gitignore` (`node_modules/`, `.next/`, `.env*`, test reports, build info).
- **Package Versions & GSAP Licensing (`provenance: read + tested`):**
  - Verified directly from `node_modules/gsap/package.json` (`3.15.1`), `node_modules/gsap/README.md`, and `https://gsap.com/pricing/` (HTTP `200` via read-only headless Node Playwright): GSAP and all bonus plugins (`ScrollTrigger`, `Flip`, `SplitText`, `Draggable`, `InertiaPlugin`, `CustomEase`, etc.) are 100% free including commercial use under GSAP's Standard "no charge" license.
  - Upgraded/pinned exact dependency versions in `package.json`: `gsap@3.15.1`, `@gsap/react@2.1.2`, `lenis@1.3.28`, `ogl@1.0.11`, `next@15.5.29`, `react@19.3.1`, `react-dom@19.3.1`. Verified `@gsap/react@2.1.2` `peerDependencies` (`gsap: ^3.12.5`, `react: >=17`) install cleanly against React `19.3.1` (`exit code 0`).
  - **Deferred `three`:** `three` (`0.187.0` target) is intentionally **not** installed per directive—install and log here only when an approved blueprint section requires a 3D setpiece.
- **Canonical Skills Folder & Share-Pack Generation:**
  - Chose `.agent/skills/` as the single canonical skills source.
  - Archived duplicate nested copies (`.agent/skills/skills/` and `agent-share-pack/skills/skills/`) into `_archive/duplicate-skills/` (moved, never deleted).
  - Created `scripts/sync-share-pack.mjs` (`npm run sync:share-pack`) to generate `agent-share-pack/` deterministically from `AGENTS.md`, `.agent/skills/`, `docs/`, and `lib/motion/`.
  - Synced `agent-share-pack/docs/agent-handoff/` into `docs/agent-handoff/` so `MASTER-AGENT-PROMPT.md` pointers resolve locally in root `docs/`.

### 2. Unresolved External Pointers & Pending User Files
- **`animaxxing` / `animaxxing-webgl` / `style-animaxxing` (`provenance: read`):** Inspected `.agent/skills/animaxxing/`, `animaxxing-webgl/`, and `style-animaxxing/`. They contain only partial recipe/token files (`counters-and-marquees.md`, `doorways.md`, `uniform-effects.md`, `tokens.md`) referencing sibling docs (`../effect-restoration.md`, `image-planes.md`, `references/initialization.md`, `media-effects`) that do not exist in this workspace—indicating a partial external third-party skill import. **Decision:** Did not fabricate or delete those missing files; logged them as `[unresolved: external animaxxing pack — awaiting re-import or removal decision]` and decoupled `web-06-motion` from assuming missing files exist.
- **`docs/motion-philosophies.md` & `docs/art-direction-grids-and-metaphors.md`:** Referenced in `docs/hero.md` lines 66 and 212; kept pointers intact and flagged `[awaiting user file drop into docs/]`.

### 3. External URL Verification (`verify-urls.mjs`, read-only headless Playwright)
- **`HTTP 200` Verified (`provenance: read`):**
  - `https://gsap.com/pricing/`
  - `https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/`
  - `https://github.com/codrops/3DCarousel`
  - `https://github.com/codrops/ScrollSpiral`
  - `https://github.com/brunoimbrizi/interactive-particles`
  - `https://github.com/PavelDoGreat/WebGL-Fluid-Simulation`
- **Cloudflare `HTTP 403` Anti-Bot Challenge (`tympanus.net/codrops/*`):**
  - All `tympanus.net` GET requests returned HTTP `403` (*"Just a moment... | Codrops"* challenge). Per policy, anti-bot gates were not bypassed.
  - Replaced generic `/codrops/tag/carousel/` and `/codrops/hub/` references with direct article slugs found via `search_web`, explicitly tagged `snippet-only` until manually opened in a human browser.

### 4. Helper Vendoring & `doorways.ts` Sync
- Vendored `horizontalLoop.ts`, `doorways.ts`, and `spring.ts` under `lib/motion/` with pinned GSAP `3.15.1` attribution and license note (`lib/motion/README.md`).
- Updated `src/lib/horizontalLoop.ts` and `src/lib/doorways.ts` to re-export from `../../lib/motion/*`.
- Synced **`doorwayPassage`**, **`shapeFlight`**, and **`document.documentElement.dataset.motion`** override into `lib/motion/doorways.ts` (`archReveal` is actively used by `ClosingAct.tsx`, while `doorwayPassage` and `shapeFlight` are synced and ready for future chapters—currently unused in `MacroInspector.tsx` custom arch scrub).

### 5. Spring Math Verification (`provenance: tested`)
- Replaced broken inline `c = 1 - 4π*bounce/duration` equation (`ζ = 0.0398`, 88% overshoot at `bounce = 0`) with verified WWDC formulas (`c = 4π*(1-bounce)/d` for `bounce >= 0`, `c = 4π/(d*(1+bounce))` for `-1 < bounce < 0`) in `web-06-motion` Appendix A + `lib/motion/spring.ts`, verified numerically via RK4 simulation (`npm run test:spring`).

---

## Phase 2 — Structure Log (`2026-12-02`)

- **Router Pattern (`web-06-motion/SKILL.md`):** Replaced monolithic skill loading with lazy router instructions (`docs/site-blueprint.json` -> `effects.registry.json` -> exact anchor only) + Next.js/React 19 lifecycle rules (`useGSAP` cleanup, `fonts.ready` + image decode refresh, zero-FOUC class hiding, `ssr: false` WebGL, Lenis drawer lock).
- **Registry & Schema:** Created `effects.registry.json` (26 entries with token refs, conflicts, reduced-motion/mobile fallbacks, `wcagPauseRequired`, and anchors), `setpiece-ledger.json` (`<= 1` Heavy WebGL/3D, `<= 2` Light DOM, `<= 2` pins, `<= 2` giant type, `700vh` recommended pin travel budget), and `blueprint.schema.json`.
- **Component Contracts (`web-05-components/references/component-contracts.md`):** Formalized DOM/ARIA/keyboard/touch/fallback/perf/don't-use-when rules and WCAG 2.2.2 Pause controls (`> 5s` auto-motion).
- **Machine-Readable Blueprint (`docs/site-blueprint.json`) & Linter (`scripts/lint-blueprint.mjs`):**
  - Ran `npm run lint:blueprint` against current `Keyboardy` blueprint.
  - Real findings flagged by linter (kept unmasked in Phase 2 output): `HeroThreshold` places `masked-text-reveal` (`h1`) and `typewriter` (eyebrow `subline`) in the same section (`CONFLICT` error at section granularity), `HeroThreshold -> Manifesto` runs back-to-back `giant_type` (`GIANT-TYPE-BACK2BACK` warning), and total scroll travel across `Hero` + `MacroInspector` + `Carousel3D` is `745vh` vs `700vh` budget (`CAP` warning). These will be addressed cleanly if we revise `keyboardy` after Phase 2 approval.

---

## Phase 3 — Verification Harness & Bug-Fix Log (`2026-12-02`)

### 1. Blueprint & Design Resolutions (Applied per User Decisions)
- **Hero Slot Scoping & Typewriter Removal:** Removed `typewriter` from `HeroThreshold`; kept `liquid-motion` (`heavy_webgl_3d`, slot `hero-plinth-canvas`) + `letter-portal` (`light_dom`, slot `hero-svg-portal`) + `masked-text-reveal` (`hero-headline`). Updated `blueprint.schema.json` and `lint-blueprint.mjs` to require an explicit `slot` field on every blueprint effect and evaluate conflicts per slot.
- **Quiet Manifesto & Pin Trim:** Confirmed `Manifesto.tsx` uses quiet editorial thesis text (`giant_type: false`); trimmed `MacroInspector` track height from `320vh` to `270vh` and `Carousel3D` from `270vh` to `240vh`, bringing total pin travel to `395vh / 700vh` (`0` linter errors).
- **Why `pin_travel_vh` Changed `745vh -> 395vh` and `pinnedCount` Shows `2/2`:**
  - *Travel definition:* Phase 2 summed raw CSS `.track` heights (`155vh` Hero + `320vh` MacroInspector + `270vh` Carousel3D = `745vh`). Phase 3 switched `pin_travel_vh` to **net sticky travel** (`trackHeight - 100vh`, the scroll distance the viewport actually remains pinned) alongside trimming MacroInspector (`320vh -> 270vh`) and Carousel3D (`270vh -> 240vh`), yielding `85vh` (Hero) + `170vh` (Macro) + `140vh` (Carousel3D) = **`395vh`**.
  - *`pinnedCount` `2/2` vs 3 sticky sections:* `HeroThreshold` uses an opening-threshold sticky stage (`is_pinned: false` in `docs/site-blueprint.json`, though its `85vh` travel is included in `totalPinTravelVh`), whereas only the two multi-chapter pinned scenes (`MacroInspector` and `Carousel3D`) carry `is_pinned: true`.
- **Missing Pack Gate (`requires_missing_pack`):** Flagged `liquid-transition` and `count-up` in `effects.registry.json` with `requires_missing_pack: true` until the external `animaxxing` source is resolved; `lint-blueprint.mjs` errors if any blueprint selects them.
- **External Docs:** `docs/motion-philosophies.md` and `docs/art-direction-grids-and-metaphors.md` remain `[awaiting user file drop into docs/]`.

### 2. Verification Harness (`npm run verify`)
- **`scripts/verify-static.mjs`:** Checks internal markdown links (`81`), `tokens.*` registry references (`46`), `refs/ledger.yaml` `REF-*` IDs (`32`), `package.json` script paths (`4`), and disallowed external hosts in `src/` (`32` files) — `0` errors.
- **`scripts/lint-motion-code.mjs`:** Scans `20` motion/UI files for raw rAF loops, `gsap.to`/`ScrollTrigger` without cleanup, `overflow: hidden` breaking sticky, layout-property tweens, missing reduced-motion guards, and unguarded `<Canvas>` SSR — `0` errors.
- **`scripts/test-linter-negative.mjs`:** All `10` negative fixtures (including missing-pack block, per-slot conflicts, `giant_type` cap, back-to-back `giant_type`, dark->dark hard cut, uncleaned `gsap.to`, raw rAF) triggered as expected.
- **`src/components/SmoothScroll.tsx`:** Added deterministic `window.__motion` (`getTriggers`, `scrollToY`, `scrollToProgress`, `scrollToTriggerProgress`, `refresh`) and `?progress=` startup jump; respects `prefers-reduced-motion` and `data-motion="reduced"`.
- **`scripts/verify-playwright.mjs`:** Runs production `next build` + `next start`, verifies `?progress=0.4`, captures `17` frames (`0 / 0.25 / 0.5 / 0.75 / 1` per scrubbed/pinned scene + reduced-motion + mobile `390x844`) and `artifacts/verify/video/keyboardy-sweep.webm`, audits `axe-core` WCAG 2.2 AA under reduced motion, and runs mobile `390x844` under `4x` CPU throttling.

### 3. Harness-Caught Bugs Fixed
- **`FootprintStrip.tsx`:** Moved `64x64` reactive canvas lerp loop from raw `requestAnimationFrame` onto `gsap.ticker`.
- **`MacroInspector.tsx` / `MacroInspector.module.css` (Desktop CLS `0.198 -> 0.0571`):** Pre-mounted all 4 watermark pairs, crosshair tag spans, and chapter captions in stacked CSS Grid (`1 / 1`) layers to eliminate TextNode and `.bottomRow` reflow during scroll-driven chapter changes.
- **`ClosingAct.tsx` / `ClosingAct.module.css` (`axe-core` `3 -> 0` serious/critical violations):**
  - Fixed `<dl>` DOM structure so `<dt>` and `<dd>` are direct children of `.row`.
  - Fixed Warm Bone eyebrow contrast (`.metricItem :global(.eyebrow)` `#4f4d47`), bumped `.keycapSub` (`0.75rem`, `font-weight: 600`, `#090a0b` without `0.82` opacity), and converted decorative footer wordmark to `.footerWordmark::before` (while retaining accessible `KEYBOARDY` brand text in `Navbar.tsx`).
- **Self-Hosted Fonts (`src/app/layout.tsx`, `src/app/globals.css`):** Replaced external Google Fonts `<link>` tags (which failed `net::ERR_NAME_NOT_RESOLVED` offline) with `@fontsource-variable/space-grotesk` (`5.3.0`, `wght` `300..700`) and `@fontsource/ibm-plex-mono` (`5.3.0`, `400` & `500`), plus size-matched `@font-face` fallbacks (`size-adjust` / `ascent-override` / `descent-override`).

### 4. Latest Verified Metrics (`npm run verify`, `provenance: tested`)
- **Desktop (`1440x900`):** `cls: 0.0571` (`< 0.1`), `longTaskCount: 126`, `longTaskMaxMs: 157`, `loafCount: 43`, `relativeSoftwareGlFps: 60.7 fps` (headless software-GL relative only).
- **Mobile (`390x844`, `4x` CPU throttle):** `cls: 0.0099` (`< 0.1`), `longTaskCount: 8`, `longTaskMaxMs: 370`, `loafCount: 8`, `relativeSoftwareGlFps: 61.3 fps` (4x throttled software-GL relative only).
- **Reduced Motion + `axe-core`:** `seriousOrCritical: 0`, `totalViolations: 0`, `0` console errors.
