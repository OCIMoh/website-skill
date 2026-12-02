# Component Treatments, Transformations & Internet Philosophies

Loaded by `web-04a-site-blueprint` when choosing each section's component treatment and choreography. Numerals and caps reference `web-06-motion/references/motion-tokens.json`.

> **Global Setpiece Cap (`motion-tokens.json`):** Across the **entire site** (all sections §§1–8 combined), allow **at most 1 Heavy WebGL/3D setpiece** (`particle-scatter`, `blueprint-reveal-webgl`, `page-road`, `flavor-spin`, `photo-tunnel`, `scroll-spiral`, `liquid-motion`) **and up to 2 Light DOM-only setpieces** (`letter-portal`, `jelly-scroll-dom`, `exploded-view-dom`, `gravity-page`). Pinned scenes are capped at **`caps.pinnedScenesMax = 2`** and monumental (`12vw+`) display sections at **`caps.monumentalTypeMax = 2`**.

---

## 1. Hero / Opening Threshold

| Treatment | Class | What it looks & feels like | Transformations | Philosophy fit | Best end goal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Full-Bleed Threshold** | Standard | Edge-to-edge media + 1 bold title only. | Masked line reveal; hero settles from `settle.hero` (`1.08 → 1.0`); recedes (`0.94`) into Section 02. | Cinematic, Editorial | Set mood & emotional weight in 3 seconds |
| **Poster Statement** | Standard | Giant display typography dominates; minimal hero media. | Masked line reveal (`yPercent: 110 → 0`); compositor horizontal drift on scroll. | Swiss, Brutalist | Instant, unmistakable positioning |
| **Split Diptych** | Standard | 50/50 or 65/35 screen split: copy + visual. | Text settles while right frame wipes (`clip-path: inset()`, `settle.reveal: 1.16`). | Swiss, Functional Minimalism | Clarity + immediate value proposition |
| **Interactive Instrument** | Standard | Hero *is* a live tactile object you can hover, click, or play. | Pointer/touch tilts, ripples (`oglPlane`), or triggers opt-in audio. | Avant-Garde, Apple Fluid | Product-led discovery & delight |
| **Particle Scatter Hero** | **Heavy WebGL** (`max 1`) | Hero image samples into up to 90k GPU dots that scatter on pointer and spring back. | `TouchTexture` displaces `THREE.Points` in vertex shader (`setpiece-recipes.md` §1). | Experimental, Avant-Garde | High-craft tactile first impression |
| **Blueprint Reveal Hero** | **Heavy WebGL** (`max 1`) | Cursor paints a fluid trail uncovering the finished render over a blueprint/sketch base. | Fluid/trail FBO drives `alphaMap` mix (`setpiece-recipes.md` §2). | Engineering, Craft, Editorial | Show engineering beneath polish |
| **Letter Portal Entry** | **Light DOM** (`<= 2`) | Giant inline SVG headline glyph acts as a zoom-through window into Scene 02. | CSS `sticky` track scales SVG glyph center (`setpiece-recipes.md` §10). | Cinematic, Editorial | Unforgettable chapter-one transition |
| **3D Spatial World** | **Heavy WebGL/3D** (`max 1`) | Camera-driven 3D room, terrain, or floating stage. | Camera glides along Z-depth waypoints; HUD fades in cleanly. | Full 3D Spatial Worldbuilding | Immersive brand universes, exhibitions |

---

## 2. Carousels, Sliders & Tunnels

> **Rule:** Never invent carousel geometry or inertia math from memory. Use vendored helpers in `lib/motion/` (`horizontalLoop`) and verified source links below (`[snippet-only]` flags URLs blocked by Cloudflare on automated fetch and backed by verified repos/specs).

| Treatment | Class | What it looks & feels like | Transformations | Philosophy fit | Reference / Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Horizontal Filmstrip (Scroll-Pinned)** | Standard | Vertical scroll drives a CSS `sticky` track horizontally like a film reel. | Vertical scroll → horizontal travel; center frame highlights while neighbours dim. | Cinematic, Editorial | [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Sticky Grid Scroll (`snippet-only`)](https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/) |
| **Momentum Drag Strip** | Standard | Free-scrolling row you grab and fling with smooth snap. | 1:1 pointer drag → inertial coasting + smooth snap; `dragClickThresholdPx = 6`. | Apple Fluid, Swiss | [GSAP `horizontalLoop` (`HTTP 200`)](https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/) · `lib/motion/horizontalLoop.ts` |
| **3D Infinite Carousel + Reactive Mood** | Standard | Infinitely looping 3D track whose `64×64` canvas background bleeds from the active card. | CSS 3D `rotateY` + `translateZ` ring + converged ambient canvas tint. | Cinematic, Editorial | [Codrops: 3D Infinite Carousel with Reactive Gradients (`snippet-only`)](https://tympanus.net/codrops/2025/11/11/building-a-3d-infinite-carousel-with-reactive-background-gradients/) |
| **On-Scroll 3D Perspective Carousel** | Standard | Cards orbit through 3D Z-depth around Z-split typography on scroll. | Scrubbed `rotateY(...) translateZ(...) scale(...)` + dwell plateaus (`Caps: 2 pins max`). | Avant-Garde, Cinematic | [Codrops: On-Scroll 3D Carousel (`snippet-only`)](https://tympanus.net/codrops/2025/05/07/on-scroll-3d-carousel/) · [GitHub: `codrops/3DCarousel` (`HTTP 200`)](https://github.com/codrops/3DCarousel) |
| **Stacked Card Deck (Peel / Shuffle)** | Standard | Layered physical card stack peeling/cycling cleanly on tap/scroll. | Outgoing card translates/rotates away; next card scales cleanly. | Tactile / Print, Playful | [Codrops: Experimental CSS-Only Carousels (`snippet-only`)](https://tympanus.net/codrops/2024/01/24/experimental-css-only-carousels-with-scroll-driven-animations/) |
| **3D Orbital / Radial Turntable** | **Heavy WebGL** (`max 1`) | Curved 3D arc rotating active items front-and-center in WebGL. | Arc angle + depth shift; side items angle away. | Avant-Garde, Product Showcase | [Codrops: WebGL Carousel R3F + GSAP (`snippet-only`)](https://tympanus.net/codrops/2023/04/27/building-a-webgl-carousel-with-react-three-fiber-and-gsap/) |
| **Full-Bleed Crossfade Stage** | Standard | One viewport frame at a time; cinema-cut transitions between works. | Masked wipe (`settle.reveal: 1.16`) or crossfade; clean caption swap. | Cinematic, Luxury | `awwwards-motion-recipes.md` Recipe 3 / 9 |
| **Split-Screen Index Carousel** | Standard | Numbered title column (`01`, `02`, `03`); hover/focus swaps visual preview. | Sibling dimming (`opacity: 0.24`), detent index roll, portal preview (`quickTo`). | Swiss, Editorial | `keyboardy/ClosingAct.tsx` (`read` reference) |
| **Totem / Rotating Cube Slider** | Standard | Modular vertical blocks or 3D faces rotating 90°/180° per item. | Orthogonal axis rotation + clean lighting/surface contrast. | Brutalist, Experimental | [Codrops: Paffi Totem Slider (`snippet-only`)](https://tympanus.net/codrops/2024/10/15/a-visual-deconstruction-of-the-paffi-totem-slider/) |
| **Scroll Spiral / Draggable 3D Helix** | **Heavy WebGL** (`max 1`) | Items wind along a 3D helix driven by scroll or drag inertia. | Helical trig placement (`cos`/`sin` + Y step) + lerped drag delta (`setpiece-recipes.md` §9). | Avant-Garde, Living Organism | [Codrops: WebGL Scroll Spiral (`snippet-only`)](https://tympanus.net/codrops/2017/04/17/webgl-scroll-spiral/) · [GitHub: `codrops/ScrollSpiral` (`HTTP 200`)](https://github.com/codrops/ScrollSpiral) |
| **Photo Tunnel (Speed Blur)** | **Heavy WebGL** (`max 1`) | Camera flies down a 3D photo spline with speed-linked post-process blur. | `CatmullRomCurve3` / Z-travel + single `ShaderPass` blur (`setpiece-recipes.md` §8). | Cinematic, Avant-Garde | [Codrops: Infinite Tubes Three.js (`snippet-only`)](https://tympanus.net/codrops/2017/05/09/infinite-tubes-with-three-js/) · `setpiece-recipes.md` §8 |
| **Expand-to-Detail Zoom Carousel** | Standard | Clicking any card zooms that exact frame into the detail hero. | Shared-element `Flip` / `shapeFlight` morph (`lib/motion/doorways.ts`). | Apple Fluid, Editorial | [Codrops: Grid-to-Fullscreen (`snippet-only`)](https://tympanus.net/codrops/2019/05/22/creating-grid-to-fullscreen-animations-with-three-js/) · Recipe 10 |
| **Kinetic Marquee Ribbon** | Standard | Continuous loop slowing on hover and tilting with scroll velocity. | Seamless loop (`horizontalLoop`) + clamped `skewX` + **WCAG 2.2.2 Pause button**. | Brutalist, Editorial | `lib/motion/horizontalLoop.ts` + `counters-and-marquees.md` |
| **Dual-Track Counter-Scroll** | Standard | Two parallel opposing tracks canted subtly across viewport. | Opposing horizontal loops + solid vs. outline typographic contrast. | Maximalist, Editorial | `keyboardy/KineticMarquee.tsx` |

---

## 3. Product Inspection & Detail

| Treatment | Class | What it looks & feels like | Transformations | Philosophy fit | Best end goal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Exploded / Layer Breakdown** | **Light DOM** *(layered PNG/WebP)* or **Heavy 3D** *(.glb)* | Product separates into labeled internal layers on scroll, dwells, then rejoins. | 25% split / 50% dwell / 25% rejoin (`setpiece-recipes.md` §4). | Tech / Hardware, Apple Fluid | Prove engineering craft & build quality |
| **Flavor / Variant Spin** | **Heavy 3D** (`max 1`) | Scroll spins the product and swaps its label texture and page palette in sync. | Scrubbed `rotation.y` + preloaded `material.map` + `data-variant` (`setpiece-recipes.md` §7). | Product-Driven, Maximalist | Multi-SKU flagship packaging launches |
| **Hotspot / Loupe Inspector** | Standard | Studio shot with SVG `Line Draw` leader traces + coordinate crosshair. | Crosshair glides cleanly (`expo.out`); SVG `pathLength="1"` draws callouts. | Functional Minimalism, Swiss | Explain hardware internals cleanly |
| **Sticky Narrative + Arch Doorway** | Standard | Pinned chapters reveal macro stills through `archReveal` / `doorwayPassage` masks. | Sticky scroll scrubs SVG `path()` arch doorway (`lib/motion/doorways.ts`). | Cinematic, Hardware Craft | Deep multi-chapter mechanical storytelling |

---

## 4. Galleries, Portfolios & Spec Sections

| Treatment | What it looks & feels like | Transformations | Philosophy fit | Best end goal |
| :--- | :--- | :--- | :--- | :--- |
| **Asymmetric Editorial Spread** | Uneven `68% / 22%` columns with generous breathing room. | `clip-path: inset()` wipe + inner `settle.reveal` (`1.16 → 1.0`). | Editorial, Luxury | High-value curated visual hierarchy |
| **Masonry / Counter-Parallax Wall** | Asymmetric multi-column plates drifting at opposing vertical speeds. | Counter-scrolling column `yPercent` parallax (`Recipe 7`). | Tactile / Collage, Visual Archive | Celebrate photography without carousel hiding |
| **Threshold / Arch Portal** | Card thumbnail morphs from rectangle into rounded arch doorway. | `shapeFlight` polygon-vertex tween (`lib/motion/doorways.ts`). | Cinematic, Avant-Garde | Story-driven detail view entry |
| **Bento Mosaic** | 1px-bordered mixed-span compartments; one metric/visual per tile. | Border accent focus; **staggered masked `tabular-nums` reveal** (no `countUp` spinner clichés). | Bento / Modular | Scannable architectural specs |
| **Exposed Hairline Spec Table** | Ruled `01`–`08` rows with mono labels, contrast dimming, and cursor portal. | Active row shifts `+14px`, Vermilion rule `scaleX(0→1)`, siblings dim (`0.24`). | Swiss, Brutalist | Technical authority & instant scanning |

---

## 5. Navigation, Transformations & Philosophy Glossary

### Navigation Patterns
- **Minimal Top Bar:** Brand mark left, 3–4 links right (`44×44px` min tap target), backdrop condense past hero threshold.
- **Full-Screen Curtain Menu:** Single `Menu` button with `aria-expanded`, `Escape` close, and focus restoration to trigger.

### Transformations Dictionary (Token-Backed)
- **Mask Reveal:** `overflow: hidden` / `clip-path: inset(100% 0 0 0)` gliding to full visibility.
- **Scale-Settle:** `settle.hero` (`1.08 → 1.0`) for hero media; `settle.reveal` (`1.16 → 1.0`) for gallery/section frames.
- **Shared-Element Morph (`Flip`):** `gsap/Flip` layout transition (`Recipe 10`).
- **Scroll Scrub:** Scroll playhead (`0 → 1`) using `easings.scrubbed` (`"none"`).
- **Contrast Dimming:** Hover/focus dims sibling rows (`opacity: 0.24`) cleanly.

### Short Glossary of Named Philosophies
- **Swiss / International:** Mathematical grid, tight grotesque scale contrast, flush alignment, zero decorative ornament.
- **Editorial:** Print-inspired spreads, generous whitespace, deliberate crop tension, expressive typography.
- **Cinematic:** Dark/light tonal film cuts, letterboxed framing, slow settle, dwell plateaus.
- **Brutalist:** Exposed `1px` structure, high-contrast ink/paper polarity, raw unsmoothed cuts.
- **Apple Fluid:** Physical momentum, critically damped (`bounce: 0`) interruption continuity, direct manipulation.
- **Avant-Garde:** Spatial Z-depth, WebGL shaders, or unconventional interactive thresholds that preserve usability.

---

## 6. Playful Physics & Velocity Setpieces (Subject to Global Cap)

| Treatment | Class | Description | Guardrail / Recipe |
| :--- | :--- | :--- | :--- |
| **Jelly Scroll** | **Light DOM** *(clamped skewY)* or **Heavy WebGL** *(vertex wave)* | Media bends/bows smoothly with `lenis.velocity`. | `setpiece-recipes.md` §5; clamp CSS skew to `±4deg` so text stays legible. |
| **Gravity Page (`matter.js`)** | **Light DOM** (`<= 2`) | Explicit opt-in trigger drops footer/stage elements under 2D physics + `Reset`. | `setpiece-recipes.md` §3; never auto-fire on load; disabled in reduced motion. |
| **Page Road (3D Drive)** | **Heavy 3D** (`max 1`) | Page drops into a drivable Blender `.glb` 3D playground + `Skip to Index`. | `setpiece-recipes.md` §6; playful portfolios only. |
