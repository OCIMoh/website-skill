# Awwwards-Level Motion Recipes & Reference Library

Loaded selectively by `web-06-motion` via [`effects.registry.json`](./effects.registry.json). All timing, easing, scale, and cap defaults live in [`motion-tokens.json`](./motion-tokens.json) (`provenance: tested`).

> **GSAP Ecosystem & Licence (`verified 2026-12-02`):** `gsap@3.15.1` + `@gsap/react@2.1.2` (`lenis@1.3.28`, `ogl@1.0.11`). Verified in `node_modules/gsap/README.md` and `https://gsap.com/pricing/` (HTTP 200): GSAP and all plugins (`ScrollTrigger`, `Flip`, `SplitText`, `Draggable`, `InertiaPlugin`, `CustomEase`) are 100% free including commercial use. Active project plugins are gated by `allowed_plugins` in `motion-tokens.json`.

---

## 1. 6-Point Motion Language Template (Fill Before Coding)

1. **Personality in 3 words:** *(e.g., "slow, heavy, warm")*
2. **2–3 easings (`tokens.easings`):** `enter` (`expo.out`), `exit` (`power2.in`), `move` (`power2.inOut`); `scrubbed` (`none`)
3. **3 durations (`tokens.durations`):** `micro` (`0.2–0.35s`) · `elementReveal` (`0.8–1.2s`) · `heroIntro` (`1.0–1.6s`) · `routeTransition` (`0.35–0.5s`)
4. **1 reveal pattern each:** Text · Image · Section
5. **1 signature moment:** *(max 1 Heavy WebGL/3D setpiece + up to 2 Light DOM-only setpieces per site)*
6. **Reduced-motion fallback:** Exact static / opacity degradation (`0px` displacement, zero pins/parallax/shockwaves) when `(prefers-reduced-motion: reduce)` or `data-motion="reduced"` is active.

---

## 2. Production Code Recipes (GSAP + Lenis + Sticky Tracks)

### Recipe 1 — Lenis + GSAP ScrollTrigger in Sync (`read`, GSAP + Lenis Docs)
- **Trigger:** App root mount (`SmoothScroll.tsx`).
- **Fallback:** Native scroll when reduced motion or coarse pointer override prefers instant scroll.
- **Static end state:** Native document scroll positions unchanged.

```ts
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import tokens from "./motion-tokens.json";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: tokens.lenis.lerp });
lenis.on("scroll", ScrollTrigger.update);

const tick = (time: number) => lenis.raf(time * 1000);
gsap.ticker.add(tick);
gsap.ticker.lagSmoothing(0);
```

### Recipe 2 — Masked Text Reveal (`read`, `awwwards-motion-recipes` / `GSAP SplitText`)
- **Trigger:** Hero on mount or section in view (`once: true`).
- **Fallback:** Visible text at `yPercent: 0, opacity: 1` immediately under reduced motion.
- **Static end state:** Clean, unclipped headline at rest (`clearProps: "transform"`).

```html
<h1 class="hero-title">
  <span class="line"><span class="inner">Late-night stories</span></span>
</h1>
```

```css
.line { display: block; overflow: hidden; }
.inner { display: block; }
```

```ts
gsap.from(".hero-title .inner", {
  yPercent: 110,
  duration: tokens.durations.elementReveal,
  ease: tokens.easings.enter,
  stagger: tokens.stagger.lines,
});
```

### Recipe 3 — Mask Transition / Image Reveal (`clip-path: inset()` + `tokens.settle.reveal`) (`read`)
- **Trigger:** In view (`start: "top 80%", once: true`).
- **Fallback:** Full image visible at `scale: 1`, optional short opacity fade (`tokens.durations.micro`).
- **Static end state:** `clipPath: inset(0% 0% 0% 0%)`, inner media `scale: 1`.

```ts
gsap.fromTo(
  ".img-wrap",
  { clipPath: "inset(100% 0% 0% 0%)" },
  {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: tokens.durations.elementReveal,
    ease: tokens.easings.enter,
    scrollTrigger: { trigger: ".img-wrap", start: "top 80%", once: true },
  },
);

gsap.fromTo(
  ".img-wrap img",
  { scale: tokens.settle.reveal },
  {
    scale: 1,
    duration: tokens.durations.heroIntro,
    ease: tokens.easings.enter,
    scrollTrigger: { trigger: ".img-wrap", start: "top 80%", once: true },
  },
);
```

### Recipe 4 — Sticky Scrubbed Scene (Master Timeline — Never `pin: true`) (`read`, `keyboardy` + `doorways.md`)
- **Trigger:** Scroll scrub across a tall CSS `position: sticky` outer track (`25% enter / 50% dwell / 25% exit`).
- **Fallback:** Track collapses to normal flow (`height: auto`), showing settled keyframe state cleanly.
- **Static end state:** End-of-scene state readable with zero pinned overlap.

```css
.scene-track { position: relative; height: 260vh; }
.scene-sticky { position: sticky; top: 0; height: 100svh; overflow: hidden; }
```

```ts
gsap
  .timeline({
    defaults: { ease: tokens.easings.scrubbed },
    scrollTrigger: {
      trigger: ".scene-track",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
    },
  })
  .fromTo(".scene .bg", { scale: tokens.settle.hero }, { scale: 1, duration: 0.25 }, 0)
  .to(".scene .title", { opacity: 1, y: 0, duration: 0.25 }, 0.05)
  // Dwell plateau from 0.25 -> 0.75 before exit
  .to(".scene-sticky", { scale: tokens.settle.recede, opacity: 0.45, duration: 0.25 }, 0.75);
```

### Recipe 5 — Reduced-Motion Safe Setup (`read`, `GSAP matchMedia` + `lib/motion/doorways.ts`)
- Respect both `prefers-reduced-motion: reduce` and explicit `document.documentElement.dataset.motion === "reduced"`.

```ts
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  if (document.documentElement.dataset.motion === "reduced") return;
  // Full motion: reveals, parallax, sticky scrubs
});

mm.add("(prefers-reduced-motion: reduce)", () => {
  // Opacity-only transitions; zero displacement, zero sticky pin travel, zero keydown shockwaves
});
```

### Recipe 6 — Seamless Carousel & Draggable Loop (`horizontalLoop`) (`tested`, `https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/`)
- Vendored at [`lib/motion/horizontalLoop.ts`](../../../../lib/motion/horizontalLoop.ts). Keep outer `.cardSlot` elements unscaled; apply 3D rotation/scale only to inner child wrappers.
- **WCAG 2.2.2 Rule:** Auto-moving loops exceeding `5s` MUST expose a visible `Pause / Play` button.

```ts
import { horizontalLoop } from "@/lib/motion/horizontalLoop";

const loop = horizontalLoop(slots, { speed: 0.65, paused: false, repeat: -1, paddingRight: 24 });
nextBtn.addEventListener("click", () => loop.next({ duration: tokens.durations.routeTransition, ease: tokens.easings.move }));
prevBtn.addEventListener("click", () => loop.previous({ duration: tokens.durations.routeTransition, ease: tokens.easings.move }));
```

### Recipe 7 — Scroll-Linked Parallax (`read`, `GSAP ScrollTrigger`)
- **Trigger:** Scroll scrub (`start: "top bottom"`, `end: "bottom top"`).
- **Fallback:** `yPercent: 0` static alignment on mobile/reduced motion.
- **Static end state:** Natural document position inside its parent frame.

```ts
gsap.fromTo(
  ".parallax-layer",
  { yPercent: -10 },
  {
    yPercent: 10,
    ease: tokens.easings.scrubbed,
    scrollTrigger: { trigger: ".parallax-section", start: "top bottom", end: "bottom top", scrub: true },
  },
);
```

### Recipe 8 — Kinetic Typography Scroll-Scrubbed Ink Fill (`read`, `keyboardy/Manifesto`)
- **Trigger:** Scroll scrub across reading block (`scrub: true`, `ease: tokens.easings.scrubbed`).
- **Fallback:** All words at `opacity: 1` full ink under `prefers-reduced-motion`.
- **Static end state:** Complete paragraph crisp at full contrast (`opacity: 1`).

```ts
gsap.fromTo(
  ".scrub-word",
  { opacity: 0.22 },
  {
    opacity: 1,
    stagger: 0.04,
    ease: tokens.easings.scrubbed,
    scrollTrigger: { trigger: ".scrub-copy", start: "top 75%", end: "bottom 45%", scrub: true },
  },
);
```

### Recipe 9 — Mask Transition (`clip-path: inset()` Section / Media Aperture) (`read`)
- Alias/clarification: use Recipe 3 (`inset(100% 0% 0% 0%) → inset(0%)`) for crisp rectangular masks, reserving `archReveal` (`lib/motion/doorways.ts`) for **Shape transition**.

### Recipe 10 — Flip Layout Transition (`gsap/Flip`) (`read`, `node_modules/gsap/Flip.js` verified in `allowed_plugins`)
- **Trigger:** Filter, layout toggle, or card-to-detail state transition on click.
- **Fallback:** Apply DOM state change directly with zero positional tween under reduced motion.
- **Static end state:** Final DOM/CSS grid or expanded state with inline styles cleared (`absolute: true` cleaned up by Flip).

```ts
import Flip from "gsap/Flip";
gsap.registerPlugin(Flip);

const state = Flip.getState(".flip-item");
toggleLayoutState();
Flip.from(state, {
  duration: tokens.durations.routeTransition,
  ease: tokens.easings.move,
  absolute: true,
  stagger: tokens.stagger.words,
});
```

### Recipe 11 — Liquid Transition (A → B Shader Displacement) (`read`, `animaxxing-webgl/references/recipes/uniform-effects.md`)
- **Trigger:** Route/chapter swap or slide transition via WebGL uniform `uProgress`.
- **Classification:** Counts toward Heavy WebGL/3D cap when paired with full-scene displacement shader.
- **Fallback:** Instant image crossfade (`tokens.durations.routeTransition` or `0s` reduced motion).
- **Static end state:** Target texture/image at full opacity (`uProgress = 1`), no stale canvas blocking pointer events.

```glsl
// Fragment transition excerpt (OGL / Three)
float disp = texture2D(tNoise, vUv).r * uStrength * sin(uProgress * 3.14159);
vec4 fromCol = texture2D(tFrom, vUv + disp);
vec4 toCol = texture2D(tTo, vUv - disp);
gl_FragColor = mix(fromCol, toCol, smoothstep(0.0, 1.0, uProgress));
```

### Recipe 12 — Liquid Motion (Continuous Organic Drift / Fluid FBO) (`read` repo `PavelDoGreat/WebGL-Fluid-Simulation` + `keyboardy/oglPlane.ts`)
- **Trigger:** Pointer hover / continuous idle shader attached to `gsap.ticker` and paused via `IntersectionObserver` + `document.hidden`.
- **Classification:** Heavy WebGL/3D (`<= 1` per site); `dpr <= tokens.caps.dprMax`.
- **Fallback:** Static base render (`webgl = false`) on reduced motion or mobile save-data.
- **Static end state:** Clean legible static `<img>` underneath canvas (`opacity: 1`).

### Recipe 13 — Overshoot & Tactile Pop-In (`tokens.popIn`) (`tested` `motion-tokens.json`)
- **Trigger:** UI entrance / badge / popover in-view or click open.
- **Spec (`motion-tokens.json`):** `fromScale: 0.92`, `toScale: 1.0`, `duration: 0.32s`, `ease: "back.out(1.5)"`.
- **Fallback:** `opacity: 0 → 1` over `tokens.durations.micro` with `scale: 1` fixed.
- **Static end state:** `transform: scale(1)`, `opacity: 1`.

```ts
gsap.fromTo(
  ".pop-target",
  { scale: tokens.popIn.fromScale, opacity: 0 },
  {
    scale: tokens.popIn.toScale,
    opacity: 1,
    duration: tokens.popIn.duration,
    ease: tokens.popIn.ease,
    stagger: tokens.stagger.words,
  },
);
```

### Recipe 14 — Route & Modal Transition (`curtain-wipe` / View Transitions) (`read`, `motion-tokens.json` + `OrderDrawer`)
- **Trigger:** Next.js App Router navigation or drawer/modal open & close.
- **Spec (`motion-tokens.json`):** Enter `tokens.durations.routeTransition` (`0.42s`, `tokens.easings.enter` `expo.out`), Exit `routeTransition * exitRatio` (`~0.27s`, `tokens.easings.exit` `power2.in`).
- **Fallback:** Instant route cut / instant dialog show & hide (`0s`) under `prefers-reduced-motion: reduce` or `data-motion="reduced"`.
- **Static end state:** Curtain cleared (`opacity: 0`), `clipPath: inset(0% 0% 0% 0%)`, Lenis scroll resumed.

```ts
const tl = gsap.timeline();
tl.fromTo(
  ".route-curtain",
  { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.95 },
  { clipPath: "inset(0% 0% 0% 0%)", opacity: 0.95, duration: tokens.durations.micro, ease: tokens.easings.enter },
).to(
  ".route-curtain",
  { opacity: 0, duration: tokens.durations.routeTransition, ease: "power2.out" },
);
```

---

## 3. Study Routine (Dissecting Reference Sites)

1. Screen-record and watch at `0.25x`—note easing feel, duration, and what moves first.
2. Inspect DevTools → **Performance / Animations** to check timings, CLS, and animated properties.
3. Check **Network / source** for libraries (`gsap`, `lenis`, `ogl`, `three`).
4. Write the site's motion language using the **6-point** template (§1).
5. Rebuild one effect from scratch, verify against static end state, then adapt to your concept.

---

## 4. Curated Motion Resources

- [Great Animations (Emil Kowalski)](https://emilkowal.ski/ui/great-animations) · [easings.net](https://easings.net/) · [GSAP Pricing / Standard License (`HTTP 200`)](https://gsap.com/pricing/) · [GSAP seamlessLoop (`HTTP 200`)](https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/)
- [Codrops](https://tympanus.net/codrops/) · [GitHub: WebGL-Fluid-Simulation (`HTTP 200`)](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) · [GitHub: codrops/3DCarousel (`HTTP 200`)](https://github.com/codrops/3DCarousel)
- [web.dev: prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion) · [web.dev Learn: Animation and Motion](https://web.dev/learn/accessibility/motion)
