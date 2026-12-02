# Antipatterns & Mistakes Never to Repeat

Every item below is a recurring failure mode uncovered during R&D. **Never repeat any of them.**

## 1. Design, Pacing & Content Antipatterns
- **Motion Fatigue:** Animating every section continuously from top to bottom. Always alternate motion with calm, still breathing sections.
- **Wallpaper Giant Type:** Putting `12vw–18vw` background words in more than 1–2 sections.
- **Fake 360° Turntables:** Hard-cutting between mismatched studio compositions inside one pinned box. Only build a frame-scrubbed turntable from true axis-locked frames.
- **Repeating Section Headers:** Opening 4–5 consecutive sections with the exact same `0X / Eyebrow` + `Heading` left-aligned block.
- **Uniform Grids (`repeat(3, 1fr)`):** Use asymmetric scale contrast (`68%` + `22%` fast-parallax overlap) or exposed hairline tables instead of copy-paste card grids.
- **SaaS Clichés:** No `countUp` spinners on editorial/spec/Bento metrics (use staggered masked `tabular-nums` reveals; reserve `countUp` strictly for live telemetry), no fake telemetry brackets (`[04 / SATELLITE]`), no PowerPoint-style wipes between every section (80% of edits should be crisp hard tonal cuts; save wipes/recedes for major Act breaks).
- **Bloated Raw Assets:** Never ship raw multi-megabyte `.png`s in production paths—convert to `.webp`/`.avif` and delete unused originals.

## 2. GSAP, CSS 3D & WebGL Technical Traps
- **NEVER use `gsap.set(card, { rotateY, z })` for a 3D cylindrical ring:**
  - GSAP outputs `translate3d(...)` *before* `rotateY(...)`, which in CSS right-to-left matrix order collapses all cards onto the same center Z-axis spinning in place.
  - **Rule:** Write explicit CSS transform order: `rotateY(${angle}deg) translateZ(${radius}px) scale(${scale})`.
- **NEVER call `gsap.set` on a `translateZ(...)` element without including `z`:**
  - Calling `gsap.set(el, { xPercent })` overwrites `transform` and resets `translateZ` to `0px`. Always pass `z` explicitly or animate an inner wrapper.
- **NEVER place 3D overlay text in front of the active center card (`z > 0` when card is at `z = 0`):**
  - Place depth text *inside* the ring (`z < 0`) so nothing washes contrast across the active foreground photograph.
- **NEVER scroll-scrub `font-weight`, `letter-spacing`, or layout properties:**
  - Animate only compositor properties (`transform`, `opacity`, `clip-path`). For weight transitions, stack pre-rendered layers and wipe with `clip-path`.
- **NEVER run a second `requestAnimationFrame` loop alongside `Lenis` + `GSAP`:**
  - Attach WebGL renders to `gsap.ticker.add(...)` and pause offscreen canvases with `IntersectionObserver` to eliminate scroll lag and wasted GPU work.
- **NEVER burn 60fps redrawing a full-viewport 2D gradient `<canvas>`:**
  - Render mood canvases at `64×64` scaled via CSS, and stop redrawing once color interpolation converges.
- **NEVER leave `keydown` effects unthrottled or break keyboard navigation:**
  - Rate-limit (`~120ms`), ignore `Meta`/`Ctrl`/`Alt` and form inputs, never `preventDefault` Space/Arrows/Tab, and disable under `prefers-reduced-motion: reduce`.
- **NEVER let `horizontalLoop` measure scaled cards:**
  - Apply 3D `rotateY`/`scale` transforms to an inner child (`.cardInner`), keeping outer `.cardSlot` elements unscaled, and duplicate items when needed so wide viewports never show empty seams.
