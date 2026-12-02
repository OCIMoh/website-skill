# Component Accessibility & Engineering Contracts (`web-05-components`)

Every UI or motion component shipped in this workflow MUST satisfy its contract below (`Read` during `web-05-components` + verified in Phase 3).

---

## Global React / Next.js Motion Lifecycle Rules

1. **`useGSAP` / `gsap.context` Cleanup (React 19 Strict Mode):** Always register timelines inside `useGSAP(() => ..., { scope })` (`@gsap/react@2.1.2`) or `gsap.context()` inside `useEffect` and return `ctx.revert()` + `mm.revert()` so React 19 double-mounts leave zero orphaned triggers.
2. **Refresh After Assets Decode:** Call `ScrollTrigger.refresh()` after `document.fonts.ready` and key hero/media `.decode()` settle.
3. **Zero FOUC Hidden Initial State:** Hide animated reveal targets via CSS class (e.g., `.js-motion-ready`) or wrapper opacity *never* on `<img loading>` elements directly without a CSS fallback—if JS fails or reduced motion runs, content remains 100% readable.
4. **WebGL `ssr: false` & Ticker Guard:** Dynamically mount WebGL/Three/OGL canvases client-side only (`ssr: false` or inside `useEffect`), attach renders to `gsap.ticker` (zero extra `requestAnimationFrame`), and pause offscreen canvases via `IntersectionObserver` + `document.hidden`.
5. **Modal / Drawer Scroll Locking with Lenis:** Put `data-lenis-prevent` on scrollable drawer/modal bodies and call `lenis.stop()` / `lenis.start()` cleanly when overlays open/close.
6. **Route Changes:** Kill active route timelines cleanly before navigation and run `ScrollTrigger.refresh()` on next route settle.

---

## Component Contracts

### `CONTRACT-NAV` — Floating Navigation & Mobile Curtain
- **DOM Shape:** `<header>` containing `<nav aria-label="Primary">`, semantic `<a href>` destinations, primary action `<button>`.
- **ARIA & Keyboard:** `Tab` / `Enter` / `Space` operate every link & trigger; drawer trigger exposes `aria-expanded` & `aria-controls`; `Escape` closes and returns focus to trigger.
- **Touch / Mobile Fallback:** Minimum `44×44px` tap targets; condensed link count or slide-over sheet below tablet width.
- **Perf & Constraints:** Avoid heavy `backdrop-filter` across >2 surfaces (`antislop` R-10).
- **Don't Use When:** Single-focus landing pages with <3 links can stay single-row without a curtain menu.

### `CONTRACT-HERO` — Threshold Hero (`HeroThreshold`)
- **DOM Shape:** `<section>` with outer sticky track (if scrubbed) containing one primary `<h1>` + `<img>` with `fetchPriority="high"` (never `loading="lazy"`) underneath WebGL/SVG overlays (`pointer-events: none; aria-hidden="true"`).
- **Keyboard & Touch:** Keyboard shockwaves rate-limited (`~120ms`), ignore `Meta/Ctrl/Alt` and inputs, never `preventDefault` Space/Arrows/Tab; tap/touch triggers ripple/fallback.
- **Mobile Fallback:** Reduce sticky scroll travel (`<= 150vh`); swap heavy 90k particle canvases for `<= 18k` or crisp `.webp`.
- **Required Assets:** High-resolution aspect-locked hero `.webp`; inline `<svg>` path if using `Letter Portal`.
- **Don't Use When:** Utility tools/dashboards where scrolling straight to task actions matters more than cinema pacing.

### `CONTRACT-CAROUSEL` — 3D / Infinite / Drag Strip (`FootprintStrip`, `Carousel3D`, `KineticMarquee`)
- **DOM Shape:** Outer unscaled `.cardSlot` wrappers measured by `horizontalLoop`; inner transformable `.cardInner`; explicit `Prev` / `Next` `<button>` controls + **`Pause / Play` toggle (`WCAG 2.2.2` mandatory whenever auto-moving motion exceeds 5 seconds!)**.
- **ARIA & Keyboard:** Carousel region uses `aria-roledescription="carousel"`, slides carry meaningful `aria-label`; `ArrowLeft`/`ArrowRight` step focus cleanly; `Pause/Play` announces `aria-pressed`.
- **Touch / Fallback:** Pointer drag click threshold (`6px`); `scroll-snap-type: x mandatory` native fallback on coarse pointers or reduced motion.
- **Perf Cost:** Render ambient mood `<canvas>` at `64×64` CSS-scaled and halt loop on convergence; apply CSS 3D transforms with explicit `rotateY(...) translateZ(...) scale(...)` order.
- **Don't Use When:** Content has `< 3` items or when full simultaneous comparison matters more than browsing sequentially.

### `CONTRACT-INSPECTOR` — Sticky Macro Story / Exploded Teardown (`MacroInspector`)
- **DOM Shape:** `tablist` of chapter `<button role="tab">` pills paired with `role="tabpanel"` copy + CSS `position: sticky` viewport track.
- **ARIA & Keyboard:** Full `role="tab"`, `aria-selected`, `aria-controls`, `Arrow` / `Home` / `End` tablist navigation scrolling smoothly to chapter progress.
- **Mobile Fallback:** Below `960px`, collapse tall sticky track to `height: auto`, show 4:3 interactive stage + tappable tabs cleanly.
- **Required Assets:** High-res macro `.webp` stills (or Draco `.glb` / aligned layer PNGs for Exploded View).
- **Don't Use When:** Features lack distinct visual proof images (`3` unrelated photos stretched into a fake 360° spin).

### `CONTRACT-SPEC-TABLE` — Exposed Hairline Spec Index + Hover Portal (`ClosingAct`)
- **DOM Shape:** `<dl>` rows with semantic `<dt>`/`<dd>`, each row focusable (`tabIndex={0}` or interactive disclosure `<button>`), desktop floating portal (`pointer-events: none`, `aria-hidden="true"`).
- **Keyboard & Touch Fallback:** Focusing or clicking/tapping any row expands an **inline `.mobilePreview` image** cleanly so touch and keyboard users get the full preview without hover.
- **Perf Cost:** `gsap.quickTo` single-portal reuse (`mouse` pointerType only).
- **Don't Use When:** More than ~12 rows or tabular data needing column sorting/filtering.

### `CONTRACT-DRAWER` — Configuration / Reserve Slide-Over (`OrderDrawer`)
- **DOM Shape:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trap, `data-lenis-prevent` on scrollable inner panel.
- **Keyboard & Sound:** `Escape` closes and restores focus to opening CTA; optional Web Audio click (`Sound: Off` by default, zero audio file fetch).
- **Fallbacks:** Instant slide (`0s`) under reduced motion; static confirmation card without burst/shake.
- **Don't Use When:** Simple single-click external checkout where a full drawer adds friction.
