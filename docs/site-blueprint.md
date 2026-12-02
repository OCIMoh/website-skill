# Site Blueprint & Motion Choreography: Keyboardy (v2 — Catalog & Setpiece Pass)

- **Concept & Metaphor:** An engineered mechanical instrument: precision CNC 6063 aluminum, tactile switches, and acoustic weight. The single-page site behaves like a **Cinematic Hardware Film & Kinetic Inspection Stage** with deliberate alternation between **high-craft motion** and **genuine stillness**.
- **Design & Colour Philosophy:** **Editorial Brutalism + Broken-Grid Rebel** (`web-04-design` §2) paired with **Achromatic + Definitive Flagship Vermilion Accent** (`#090A0B` obsidian canvas, `#131416` deep slate, `#F2F0EB` warm bone tonal inversion, `#E2532B` vermilion anchored to `KBD-75` flagship triggers).
- **Typography System (`web-04-design` §4):**
  - **Display:** `Space Grotesk` (`700`), tight `-0.04em` tracking, `0.90` leading. **Monumental (`12vw+`) type budget: 2/2 max** (Scene 02 Hero + Scene 03 Manifesto only).
  - **Editorial / Body:** `17–19px`, `52–65ch`, `1.45` line-height, upright with scroll-scrubbed ink illumination.
  - **Mono Metadata:** `IBM Plex Mono`, `tabular-nums`, wide `+0.08em` tracking, `90°` vertical margin rails and index markers.
- **Motion Language (`web-06-motion` §0):** **Weighted, mechanical, scroll-reactive** — `Lenis` (`lerp: 0.085`) synced 1:1 to `GSAP ScrollTrigger` on a single `gsap.ticker` loop.
  - **Compositor-Only Guardrail:** Animate only `transform`, `opacity`, and `clip-path`. **Zero scroll-scrubbed `font-weight` or `letter-spacing` mutations.**
  - **Pinned Scene Budget:** **2/2 max** (`Scene 05 MacroInspector` + `Scene 07 Carousel3D`), each using CSS `position: sticky` tracks (never GSAP `pin: true`) and **25% enter / 50% dwell / 25% exit** pacing.
  - **Signature Setpiece Budget (1/1 max):** **Letter Portal Entry** (`setpiece-recipes.md` §10) on Scene 02 → 03, complemented by non-clashing typographic moves (**Typewriter** laser-etched rail, **Split-Mask + Line Draw**, **Solid vs. Outline Velocity Skew**, and **Detent Row Roll**).

---

## Motion & Setpiece Briefs (Pre-Flight Check)

| Scope | Chosen Effect (`effects.registry.json`) | Slot | Constraints & Clashes Check | Static / Reduced-Motion Fallback |
| :--- | :--- | :--- | :--- | :--- |
| **Scene 02 Hero** | `liquid-motion` (`1/1` heavy), `letter-portal` (`1/2` light), `masked-text-reveal` | `hero-plinth-canvas`, `hero-svg-portal`, `hero-h1` | Per-slot separation; SVG `O` glyph zoom (`hero-scroll`). `typewriter` removed per Phase 3 review. | Crisp static `.webp` (`c2399354`), static headline & subline. |
| **Scene 03 Manifesto** | `kinetic-ink-fill` (`manifesto-scrub`) | `manifesto-copy` | Quiet Warm Bone editorial thesis (`giant_type: false`); zero back-to-back monumental type after Hero. | Full-contrast Warm Bone statement immediately. |
| **Scene 05 Macro** | `sticky-scrub-scene`, `doorway-arch`, `line-draw` | `macro-stage`, `macro-doorways`, `crosshair-leader` | `270vh` track (`170vh` travel, cut 50vh for tighter dwell); zero-plugin SVG `pathLength="1"`. | Full SVG leader lines visible; static chapter switcher. |
| **Scene 06 Sheet** | `seamless-loop` (`horizontalLoop`) | `contact-tracks` | Solid vs. outline contrast + clamped `skewX` + **WCAG 2.2.2 Pause toggle**. | Static aligned contact-sheet rows. |
| **Scene 07 Ring** | `sticky-scrub-scene` (`ring-scroll`) | `ring-stage` | `240vh` track (`140vh` travel); Z-split monumental `MACHINED / IN METAL` (`2/2` giant-type budget). | Horizontal static ring grid + Prev/Next buttons. |

---

## Page: Home (Single-Page Scrollytelling Film — 8 Scenes)

### Scene 01 — Floating Minimal Navigation (`Navbar.tsx`)
- **End Goal:** Quiet, non-intrusive wayfinding that stays out of the hero's way and condenses as the film begins.
- **Exact Content:** `KEYBOARDY` wordmark left; 3 links (`Lineup`, `Craft`, `Specs`) right; 1 Vermilion `Reserve` trigger (44px min tap target).
- **Component Treatment:** Minimal Top Bar (`showcase-patterns.md` §6).
- **Triggers & Choreography:**
  - *By User:* Dual-layer vertical hover roll (`yPercent: 0 → -100`, `0.25s`) on links; clicking `Reserve` opens `OrderDrawer`.
  - *From Scroll:* Transparent over Hero; past `120px` scroll, condenses to obsidian glass with a `1px` bottom hairline.
  - *Handoff:* Stays pinned unobtrusively above all 8 scenes.

---

### Scene 02 — Particle Scatter Hero Threshold (`HeroThreshold.tsx`)
- **End Goal:** Drop the visitor onto the dark stone plinth within 2 seconds with a tactile GPU particle surface, then part the title cleanly on first scroll.
- **Exact Content:**
  - Split 2-line display headline: `Built for` (top) / `every keystroke.` (bottom) — **no hero CTA button** (Navbar owns `Reserve`).
  - Vertical `90°` mono side-rail: `KBD-75 · ANODIZED CHARCOAL · VERMILION EDITION`
  - Hero visual source: `hero-plinth/Mechanical_keyboard_on_stone_plinth_c2399354.webp`
- **Component Treatment:** **Liquid Motion (`oglPlane`) + Letter Portal Entry** (`showcase-patterns.md` §1, `setpiece-recipes.md` §10) + Compositor Split-Line Shear (`typewriter` removed per Phase 3 review).
- **Triggers & Choreography:**
  - *By Itself (Enter):* Masked headline lines glide up (`yPercent: 110 → 0`, `expo.out`, `0.08s` stagger); plinth media settles from `settle.hero` (`1.08 → 1.0`).
  - *By User:* Pointer movement drives subtle `oglPlane` lens displacement + chromatic aberration (`gsap.ticker` loop, paused offscreen).
  - *From Scroll:* Headline lines shear horizontally via `translate3d` while inline SVG `"O"` glyph (`Letter Portal`) zooms smoothly into an opaque `#F2F0EB` Warm Bone flood (`pointer-events: none`).
  - *Handoff:* Hard tonal portal transition into Scene 03 Warm Bone stillness.

---

### Scene 03 — Quiet Warm Bone Hardware Thesis (`Manifesto.tsx`)
- **End Goal:** Provide genuine **stillness and tonal contrast** (`#F2F0EB` Warm Bone) after Hero without competing giant display typography (`giant_type: false`).
- **Exact Content:**
  - Mono tag: `00 / HARDWARE THESIS`
  - Quiet editorial thesis (`clamp(1.65rem, 3.1vw, 2.85rem)`): `No RGB plastic. Just bead-blasted 6063 aluminum, gasket-isolated switches, and machined mass you feel on every return.`
  - Studio photograph: `studio-product/Mechanical_keyboard_on_studio_su…_ca2c34bf.webp`
- **Component Treatment:** Quiet Editorial Thesis + Scroll-Scrubbed Ink Fill (`kinetic-ink-fill`).
- **Triggers & Choreography:**
  - *From Scroll:* Word-by-word contrast fill (`opacity: 0.2 → 1`, `easings.scrubbed: "none"`) with generous breathing room and zero pinning.
  - *Handoff:* Hard tonal cut back to Obsidian (`#090A0B`) for the Lineup.

---

### Scene 04 — Four Footprints: 3D Infinite Carousel + Reactive Mood (`FootprintStrip.tsx`)
- **End Goal:** Compare all 4 keyboard footprints (`KBD-65`, `KBD-75`, `KBD-Alice`, `KBD-100`) in an infinite loop whose background tint bleeds from the active photo, with inline angle swatches.
- **Exact Content (4 Cards × 3 Angle Swatches = 12 Assets):**
  - **Card 01 — `KBD-65` (Compact 65%):** `studio-product/Custom_mechanical_keyboard_produ…_c0e03b61.webp` + swatches `8d9c3773`, `6a5508cf`.
  - **Card 02 — `KBD-75` (Flagship 75%):** `hero-plinth/Mechanical_keyboard_architectura…_85878e67.webp` + swatches `190bbf6e`, `9532c891`.
  - **Card 03 — `KBD-Alice` (Ergonomic Split):** `ergonomic-alice/Ergonomic_mechanical_keyboard_pr…_36ed02f5.webp` + swatches `e5d2efa4`, `b4e183ce`.
  - **Card 04 — `KBD-100` (Full Workstation):** `workstation/Mechanical_keyboard_on_workstation_40d3dd84.webp` + swatches `c727ea27`, `4347e631`.
  - Each card shows only: `01`–`04` index, model name, layout tag, 3 angle dots, and `Configure`.
- **Component Treatment:** **3D Infinite Carousel + Reactive Canvas Mood** (`showcase-patterns.md` §2) with 8-item `horizontalLoop` buffer.
- **Triggers & Choreography:**
  - *By Itself:* Slow idle drift (pauses on hover/drag) + `64×64` CSS-scaled ambient mood `<canvas>` (stops redrawing once converged).
  - *From Scroll:* Subtle section entry reveal + vertical-to-horizontal nudge.
  - *By User:* Pointer drag (`> 6px` threshold) with `0.998` momentum snap, prev/next buttons, inline angle swatches, or `Configure` → `OrderDrawer`.
  - *Handoff:* Mood canvas fades to `#090A0B` as Pin #1 locks in.

---

### Scene 05 — Pinned Macro Hardware Story + Line-Draw Callouts (`MacroInspector.tsx`) [Pin 1/2]
- **End Goal:** Inspect 4 machined details (`Encoder`, `Switches`, `Bottom Weight`, `Chamfered Bezel`) through `archReveal` doorways with SVG `Line Draw` leader traces.
- **Exact Content (4 Macro Chapters):**
  1. `01` — `Knurled aluminum encoder` · `ENCODER` · `macro-details/Aluminium_keyboard_rotary_control_8b86619c.webp`
  2. `02` — `Hot-swap tactile switches` · `TACTILE` · `macro-details/Keycap_above_mechanical_switch_e581cbc8.webp`
  3. `03` — `6.5° weighted CNC chassis` · `CHASSIS` · `chassis-engineering/Aluminum_keyboard_chassis_bottom…_7ad416d6.webp`
  4. `04` — `Double-shot PBT & 45° chamfer` · `CHAMFER` · `macro-details/Aluminium_keyboard_bezel_and_keycap_46e90d2e.webp`
- **Component Treatment:** **Sticky Narrative + Doorway Passage + Line Draw Callout** (`showcase-patterns.md` §3 & §5, `motion-effects-catalog.md` `Line draw`).
- **Triggers & Choreography:**
  - *From Scroll:* CSS sticky track (`25% enter / 50% dwell / 25% exit` per chapter) scrubs `archReveal` (`clip-path`), SVG `pathLength="1"` leader lines (`stroke-dashoffset: 1 → 0`), and coordinate crosshair (`01 · CNC DIAL` → `04 · 45° BEVEL`).
  - *By User:* Chapter pills (`44px` tap targets) scroll smoothly to exact chapter playhead.
  - *Handoff:* Sticky release into the Studio Wall.

---

### Scene 05b — Staggered Counter-Parallax Studio Wall (`StudioWall.tsx`)
- **End Goal:** Present all 8 chassis & studio composition studies at full clarity in an asymmetric editorial wall.
- **Exact Content:** 3 asymmetric columns splitting the 8 `CHASSIS_TURNTABLE` plates (`COL_1`: 3, `COL_2`: 2 taller `4:5`, `COL_3`: 3) + `90°` mono rail (`6063 BILLET · 6.5° PITCH · BEAD-BLASTED`).
- **Component Treatment:** **Masonry / Staggered Abundance** (`showcase-patterns.md` §4).
- **Triggers & Choreography:**
  - *From Scroll:* Columns 1 & 3 drift upward (`-8%` / `-14%`) while Column 2 counter-scrolls (`+10%`), paired with `clip-path` wipe + `1.16 → 1.0` inner scale settle.
  - *Handoff:* Flows into the `-2deg` canted Dual-Track Contact Sheet.

---

### Scene 06 — Dual-Track Counter-Scroll Contact Sheet (`KineticMarquee.tsx`)
- **End Goal:** Break vertical rhythm with an opposing R&D contact-sheet band driven by scroll velocity.
- **Exact Content:** 2 opposing tracks (10 `macro-details/`, `studio-product/`, `hero-plinth/`, and `workstation/` plates interleaved with `6063-T6`, `CNC MILLED`, `GASKET ISOLATED`, `HOT-SWAP`, `6.5° ANGLE`, `PBT DOUBLE-SHOT`).
- **Component Treatment:** **Dual-Track Counter-Scroll** (`showcase-patterns.md` §2) canted at `-2deg`.
- **Triggers & Choreography:**
  - *By Itself:* Seamless `horizontalLoop` drift in opposite directions.
  - *From Scroll:* Scroll velocity boosts speed and clamps `skewX` (`±5deg`) before settling back to `-2deg`.
  - *By User:* Hover slows hovered track; explicit `Pause / Play` control stops/resumes motion.
  - *Handoff:* Settles into dark stillness before Pin #2.

---

### Scene 07 — Pinned On-Scroll 3D Perspective Ring (`Carousel3D.tsx`) [Pin 2/2]
- **End Goal:** Orbit 6 signature atmospheric plates in true CSS 3D perspective around Z-split typography (`MACHINED` at `z < 0`, `IN METAL` in front).
- **Exact Content (6 Plates):** `b632d2d5`, `69f0c356`, `7b7905b4`, `b333a7e8`, `cc0bcbc2`, `a4449f7b`.
- **Component Treatment:** **On-Scroll 3D Perspective Carousel** (`showcase-patterns.md` §2) using CSS `sticky` track + explicit `rotateY(...) translateZ(...) scale(...)` transform order.
- **Triggers & Choreography:**
  - *From Scroll:* Scrubs `360°` cylindrical orbit with **dwell plateaus** at front-center stops; outer `.cardSlot` stays unscaled while inner frames scale `0.88 → 1.02`.
  - *By User:* Pointer gently tilts camera (`±5°`); `Prev` / `Next` or plate clicks snap cleanly to target angle.
  - *Handoff:* Releases into Scene 08.

---

### Scene 08 — Workstation Spread, Exposed Spec Index & Reserve Close (`ClosingAct.tsx` + `OrderDrawer.tsx`)
- **End Goal:** Ground the film in Swiss technical authority, compare the full lineup, and close with a tactile Reserve interaction.
- **Exact Content:**
  - **21:9 Workstation Spread:** `workstation/Mechanical_keyboard_on_dark_work…_8b9dd571.webp`
  - **Exposed Hairline Spec Table (`SPEC_ROWS` — 8 rows with Contrast Dimming + Cursor Portal):** `01` Chassis (`bdfb33e0`) through `08` Finish (`7f72a6f8`).
  - **21:9 Overhead Lineup Band (`Grid` / `Matrix` switcher):** `42b6013b` + `15138b13`.
  - **Closing Reserve Band & Architectural Footer:** `KBD-75 Flagship · Pricing TBD` + `Reserve Flagship` (`Light Sweep` on hover) opening `OrderDrawer` (`Burst + Impact Shake` on confirm + opt-in `Sound: Off` synthesized keycap strike).
- **Triggers & Choreography:**
  - *By User:* Hovering any spec row dims siblings (`opacity: 0.22`), shifts active row `+14px`, and glides a `4:3` image portal (`gsap.quickTo`, `rotate ±9deg`); mobile/keyboard expands inline preview. Submitting reservation in `OrderDrawer` fires a `<= 0.3s` micro-burst + `±3px` damped settle.

---

## Asset Coverage Summary (All 41 `.webp` Assets Mapped)
- **Hero (`1`):** `c2399354` (Particle Scatter source).
- **Manifesto (`1`):** `ca2c34bf`.
- **Lineup 3D Infinite Carousel + Swatches (`12`):** 4 primary + 8 alternate angles.
- **Macro Story + Studio Wall (`12`):** 4 doorway macro chapters + 8 studio/chassis plates.
- **Dual-Track Contact Sheet (`10`):** 5 `macro-details/` + 5 studio/hero/workstation plates.
- **3D Perspective Ring (`6`):** 6 `STUDIO_REEL` plates.
- **Closing Spread & Spec Index (`11`):** Workstation `21:9` + dual `lineup-grid/` + 8 hover spec thumbnails.
