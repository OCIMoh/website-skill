# Signature Setpiece Recipes (Classification, Caps & Fallbacks)

Companion reference to [`motion-tokens.json`](./motion-tokens.json), [`awwwards-motion-recipes.md`](./awwwards-motion-recipes.md), and [`motion-effects-catalog.md`](./motion-effects-catalog.md).

## Global Setpiece Guardrails (`motion-tokens.json`)
1. **Strict Global Cap (`caps.setpiece`):** Maximum **1 Heavy (WebGL/3D)** setpiece + up to **2 Light (DOM-only)** setpieces across the entire site. Never combine two Heavy setpieces.
2. **Heavy vs. Light Classification:**
   - **Heavy (WebGL/3D, max 1):** `#1 Particle Scatter`, `#2 Blueprint Reveal (WebGL FBO)`, `#4 Exploded View (.glb)`, `#5 Jelly Scroll (WebGL vertex mesh)`, `#6 Page Road`, `#7 Flavor Spin (.glb)`, `#8 Photo Tunnel`, `#9 Spiral Gallery (WebGL)`.
   - **Light (DOM/CSS/2D, max 2):** `#3 Gravity Page (opt-in matter.js easter egg)`, `#4 Exploded View (CSS layered PNG/WebP)`, `#5 Jelly Scroll (clamped CSS skewY <= ±4deg)`, `#10 Letter Portal (inline SVG sticky track)`.
3. **Single RAF Loop:** Attach WebGL/physics renders to `gsap.ticker.add(...)`, never a second `requestAnimationFrame` alongside Lenis + GSAP, and pause offscreen canvases via `IntersectionObserver` + `document.hidden`.
4. **Sticky Over Pin:** Use CSS `position: sticky` outer tracks (`.scene-track` + `.scene-sticky`) with `ScrollTrigger` `scrub` instead of GSAP `pin: true`.
5. **Scrubbed Easing Exception Policy:** Default scrubbed tweens use `easings.scrubbed = "none"`. Shaped scrubs (e.g., §10 Letter Portal's `power1.inOut` zoom curve) are documented exceptions here and in `docs/site-blueprint.md`.
6. **Asset Gate (`web-03-assets`):** Never fake missing `.glb` sub-meshes, aligned transparent layers, or paired blueprint/render images with CSS boxes—flag missing assets before coding.

---

## 1. Particle Scatter `[Heavy WebGL — max 1]`
- **Sources:** [GitHub: `brunoimbrizi/interactive-particles` (`HTTP 200`, `read`)](https://github.com/brunoimbrizi/interactive-particles) · [Codrops article (`snippet-only`; CF 403)](https://tympanus.net/codrops/2019/01/17/interactive-particles-with-three-js/)
- **Packages:** `three` *(requires blueprint approval before installing)*
- **Assets (`web-03-assets`):** Clean high-contrast subject `.webp` on transparent or solid dark background.
- **Pattern:** Sample image RGBA to `BufferGeometry`; paint pointer into offscreen `TouchTexture` (`uTouch`); displace vertices on GPU in vertex shader and spring back to `basePos`.
- **Fallback:** `<= 90,000` desktop / `<= 18,000` mobile; static `.webp` hero on `prefers-reduced-motion` / low-power mobile; touch drag supported.

## 2. Blueprint Reveal `[Heavy WebGL FBO — or Light CSS Canvas2D]`
- **Sources:** [GitHub: `PavelDoGreat/WebGL-Fluid-Simulation` (`HTTP 200`, `read`)](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) · `uniform-effects.md`
- **Packages:** `ogl` (installed) or `three` (if approved)
- **Assets (`web-03-assets`):** Two pixel-aligned `.webp` images at identical crop (`blueprint` + `final`).
- **Pattern:** Write cursor trail/splats into offscreen FBO mask (`uMask`); fragment shader mixes `mix(texBlueprint, texFinal, smoothstep(0.1, 0.6, maskAlpha))`.
- **Fallback:** Touch drag or scroll-scrubbed `clip-path` wipe; toggle button / clean final image under `prefers-reduced-motion`.

## 3. Gravity Page `[Light DOM — opt-in easter egg]`
- **Sources:** `matter-js` `Engine` + `MouseConstraint` DOM-rect sync
- **Packages:** `matter-js` *(only install if blueprint specifies)*
- **Pattern:** Explicit opt-in trigger + `Reset` button (never auto-fire on load). Snapshot `getBoundingClientRect()` (`w`, `h`, `left`, `top`) before switching to `position: fixed; left: 0; top: 0`; remove Matter wheel listeners so page scroll still works; sync via `gsap.ticker` using `translate3d(body.position.x - w/2, body.position.y - h/2, 0) rotate(body.angle rad)`.
- **Fallback:** Hidden/disabled under `prefers-reduced-motion`; `Reset` restores layout cleanly.

## 4. Exploded View `[Heavy 3D (.glb) or Light DOM (aligned layers)]`
- **Sources:** Three.js `GLTFLoader` + GSAP `ScrollTrigger` (`scrub`, `easings.scrubbed: "none"`)
- **Packages:** `gsap` (+ `three` only for `.glb` variant)
- **Assets (`web-03-assets`):** Draco `.glb` with named sub-meshes OR pixel-aligned transparent `.webp` layers.
- **Pattern:** CSS `sticky` track driving `25% split / 50% dwell (SVG Line Draw callouts visible) / 25% rejoin` (`lerpVectors` or compositor `translate3d`).
- **Fallback:** Clean static layered diagram with visible callout list under `prefers-reduced-motion`.

## 5. Jelly Scroll `[Heavy WebGL vertex wave or Light DOM clamped skewY]`
- **Sources:** `keyboardy/src/lib/oglPlane.ts` (`read`) · Three.js / OGL subdivided `PlaneGeometry(w, h, 16, 32)`
- **Packages:** `lenis`, `ogl` (or CSS `skewY` for Light DOM)
- **Pattern:** Read smoothed `lenis.velocity` into `uVelocity`; bend subdivided plane vertices `pos.z += sin(uv.y * PI) * uVelocity` (or clamp Light DOM `skewY` to `<= ±4deg`). Never distort interactive forms.
- **Fallback:** Zero bend/skew under `prefers-reduced-motion`.

## 6. Page Road `[Heavy 3D — max 1]`
- **Sources:** [bruno-simon.com (`snippet-only`)](https://bruno-simon.com/)
- **Packages:** `three`, physics engine, Blender `.glb`
- **Pattern:** Playful/experimental portfolios only. Provide keyboard + on-screen touch controls + prominent `Skip to Index` link.
- **Fallback:** 2D accessible project index grid under `prefers-reduced-motion` or low-memory mobile.

## 7. Flavor Spin `[Heavy 3D — max 1]`
- **Sources:** Three.js `CylinderGeometry` / `.glb` + `TextureLoader` + GSAP `ScrollTrigger`
- **Packages:** `three`, `gsap`
- **Assets (`web-03-assets`):** `.glb` mesh + preloaded variant textures + matching CSS palette tokens (`data-variant`).
- **Pattern:** Preload every texture upfront; CSS sticky track scrubs `rotation.y` (`easings.scrubbed: "none"`) and updates `material.map` + `material.needsUpdate = true` + `document.documentElement.dataset.variant` at dwell checkpoints.
- **Fallback:** Accessible swatch tabs swapping static `.webp` + palette tokens cleanly.

## 8. Photo Tunnel `[Heavy WebGL — max 1]`
- **Sources:** [Codrops: Infinite Tubes with Three.js (`snippet-only`; CF 403)](https://tympanus.net/codrops/2017/05/09/infinite-tubes-with-three-js/)
- **Packages:** `three`
- **Assets (`web-03-assets`):** `8–16` aspect-consistent `.webp` images (`<= 1024px` max edge).
- **Pattern:** `CatmullRomCurve3` + Z-planes/`TubeGeometry(..., BackSide)`; damped scroll delta advances spline camera; single `ShaderPass` applies velocity-proportional zoom blur (never stack CSS `filter: blur()` on 20+ DOM nodes).
- **Fallback:** Clean 2D scroll/snap strip under `prefers-reduced-motion` or mobile GPU throttle.

## 9. Spiral Gallery `[Heavy WebGL — max 1]`
- **Sources:** [GitHub: `codrops/ScrollSpiral` (`HTTP 200`, `read`)](https://github.com/codrops/ScrollSpiral) · [Codrops article (`snippet-only`)](https://tympanus.net/codrops/2017/04/17/webgl-scroll-spiral/) · [OGL Gallery (`snippet-only`)](https://tympanus.net/codrops/2021/01/19/creating-an-infinite-auto-scrolling-gallery-using-webgl/)
- **Packages:** `ogl` or `three`
- **Pattern:** Place items on 3D helix (`cos(a)*r`, `sin(a)*r`, vertical step), lerping pointer drag + wheel delta in `gsap.ticker`; click threshold `lenis.dragClickThresholdPx` (`6px`).
- **Fallback:** Keyboard `ArrowLeft`/`ArrowRight` controls + clean 2D grid under `prefers-reduced-motion`.

## 10. Letter Portal `[Light DOM/SVG — documented shaped-scrub exception]`
- **Sources:** `keyboardy/src/components/HeroThreshold.tsx` (`read`) + Studio Freight / Lenis SVG zoom portal pattern
- **Packages:** `gsap`
- **Assets (`web-03-assets`):** Inline SVG `<path>` glyph (`O`, `D`, `A`, `P` with enclosed negative space so scaling stays vector-crisp).
- **Pattern:** CSS `position: sticky` track (`z-index: 2`) over Section 02; zoom centered on target glyph center; **documented exception to `easings.scrubbed: "none"`** using `power1.out → power2.in` followed by opaque flood cut (`pointer-events: none`) into Section 02.
- **Fallback:** Clean static headline + direct tonal cut on scroll under `prefers-reduced-motion`.
