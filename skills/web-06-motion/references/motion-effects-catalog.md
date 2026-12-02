# Motion Effects Catalog & Briefing Spec

Companion reference to [`motion-tokens.json`](./motion-tokens.json), [`awwwards-motion-recipes.md`](./awwwards-motion-recipes.md), and [`setpiece-recipes.md`](./setpiece-recipes.md). Use this catalog when briefing, choosing, disambiguating, or combining motion effects so every animation has an explicit trigger, token-backed spec, fallback, and static end state.

> **GSAP Licensing (`verified 2026-12-02`):** `gsap@3.15.1` (`https://gsap.com/pricing/`, HTTP 200) includes all bonus plugins (`ScrollTrigger`, `Flip`, `SplitText`, `Draggable`, `InertiaPlugin`, `CustomEase`) under GSAP's free commercial Standard License. Use only plugins listed in `motion-tokens.json` → `gsapLicensing.allowed_plugins`. Prefer zero-plugin SVG (`pathLength="1"`) over `DrawSVGPlugin` where simple line draws suffice.

---

## 1. How to Brief an Effect (Template & Rules)

```markdown
Effect: <id from effects.registry.json> (<disambiguation if needed>)
Where: <section / selector>
Trigger: <on load | in view (once) | scroll scrub | hover | click / keypress>
Intent: <what it should make the visitor feel or understand>
Spec: token refs (e.g. durations.elementReveal, easings.enter, settle.reveal) — never ad-hoc numbers
Tech: <CSS | GSAP | GSAP + Flip | SVG | Canvas2D | OGL/Three>, compositor-only props where possible
Reference: <REF-xxx / URL> — copy: <timing | structure | shader approach | easing>, change: <colour | content | scale>
Constraints: prefers-reduced-motion + data-motion="reduced" fallback, touch/mobile behaviour, 60fps budget, CLS = 0
Acceptance: final state matches static design; no jank; works with Lenis + single gsap.ticker; cleans up on unmount
```

### Rules That Make References Work
1. **Say what to copy:** `"Match the easing and duration of the reference, not its visuals"` beats `"make it like this"`.
2. **Disambiguate the name:** Never write `"Flip"` or `"Liquid"` alone—state *Flip (layout)* vs. *Flip (3D)*, or *Liquid transition* vs. *Liquid motion*.
3. **State the trigger & token refs:** Always read numbers from `motion-tokens.json` (`settle.hero: 1.08`, `settle.reveal: 1.16`, `popIn: 0.92 -> 1 / back.out(1.5) / 0.32s`).
4. **Scrubbed easing rule:** All scrubbed tweens use `easings.scrubbed` (`"none"`). Shaped scrubs (such as *Letter Portal*'s `power1.inOut` scale curve) are explicit documented exceptions.
5. **Require fallbacks & static end state:** Layout must read and function cleanly if motion is reduced or JavaScript fails.

---

## 2. Disambiguation Table

| Pair | Difference |
| :--- | :--- |
| **Zoom through vs. Parallax** | **Zoom through** scales layers toward the camera to pass *through* them (`scrub: ease: "none"`). **Parallax** translates layers (`translate3d`) at different scroll speeds for depth (`awwwards-motion-recipes` Recipe 7). |
| **Pop-in vs. Overshoot** | **Pop-in** is an entrance effect (`0.92 → 1.0`, `0.32s`). **Overshoot** (`back.out(1.5)` / `springPresets.bouncy`) is an easing/physics curve applicable to any move (`awwwards-motion-recipes` Recipe 13). |
| **Liquid transition vs. Liquid motion** | **Transition** = A→B state change via shader `uProgress` (Recipe 11). **Motion** = continuous ambient/pointer organic movement (`TouchTexture` / fluid FBO, Recipe 12). |
| **Mask transition vs. Shape transition** | **Mask** = rectangular `inset()` wipe (Recipe 3 / 9). **Shape** = shaped silhouette (`archReveal` / `circle()`) growing as the aperture. |
| **Particles vs. Burst** | **Particles** = persistent ambient or pointer-reactive GPU system (`THREE.Points`). **Burst** = one-shot event-driven radial emission lasting `< 1s`. |
| **Motion trail vs. Kinetic typography** | **Trail** = spatial echoes of pointer movement. **Kinetic typography** = type itself is moving or filling (`SplitText` / scroll ink scrub, Recipes 2 & 8). |
| **Flip (layout) vs. Flip (3D)** | **Flip (layout)** = `gsap/Flip` First-Last-Invert-Play DOM geometry morph (Recipe 10). **Flip (3D)** = CSS `rotateY(180deg)` card turn with `perspective` + `backface-visibility: hidden`. |

---

## 3. Use-Case Chooser

| I want to... | Use... |
| :--- | :--- |
| Reveal hero media with restrained settle | **Mask transition** (Recipe 3 / 9, `settle.hero = 1.08`) |
| Reveal gallery image/frame cleanly | **Mask transition** (`settle.reveal = 1.16`) or **Shape transition** (`archReveal`, `lib/motion/doorways.ts`) |
| Pull visitor "into" a scene on scroll | **Zoom through** (`ease: none`) or **Letter Portal** (`setpiece-recipes.md` §10, shaped-scrub exception) |
| Separate foreground/mid/background depth | **Parallax** (Recipe 7) |
| Make a badge/tooltip/popover feel tactile | **Pop-in** (Recipe 13: `0.92 → 1.0`, `back.out(1.5)`, `0.32s`) |
| Morph smoothly between two DOM layout states | **Flip (layout)** (Recipe 10) |
| Reveal reverse side of a card | **Flip (3D)** (`perspective: 900px`, `rotateY(180deg)`) |
| Trace schematics, borders, or engineering callouts | **Line draw** (SVG `pathLength="1"` + `stroke-dashoffset`) |
| Give metallic/glass CTA a passing glint | **Light sweep** (`::after` `translateX` sheen) |
| Reward a key strike / submit confirmation | **Burst** (`< 0.7s`) + **Impact shake** (`<= 0.3s`, `±3px` decay) |
| Morph cleanly between two liquid/noisy states | **Liquid transition** (Recipe 11) |
| Add organic cursor-reactive fluid surface | **Liquid motion** (Recipe 12, `Heavy WebGL/3D` cap `1/1`) |
| Display live telemetry / real-time stream numbers | **Count-up** (`countUp` in `counters-and-marquees.md`) — *Bento/editorial/spec numbers MUST use staggered masked `tabular-nums` reveals (`TASTE-AND-ART-DIRECTION.md`)* |

---

## 4. Combinations Matrix (Works Well vs. Clashes)

| Works Well Together | Why |
| :--- | :--- |
| **Mask transition + Parallax** | Clip opens cleanly (`settle.reveal: 1.16`) while media drifts smoothly. |
| **Kinetic typography + Light sweep** | Crisp masked line reveal followed by subtle surface sheen. |
| **Burst + Impact shake** | Tactile trigger feedback: radial micro-sparks + damped switch bottom-out. |
| **Line draw + Pop-in** | Schematic leader traces first (`pathLength="1"`), then node pops (`0.92 → 1.0`). |
| **Shape transition + `settle.reveal` (`1.16`)** | Aperture opens cleanly while subject settles toward camera. |

| Clashes (Never Stack on Same Layer) | Why |
| :--- | :--- |
| **Glitch + Light sweep** | Competing metaphors (signal breakup vs. precision polish). |
| **Liquid motion + Particles** | Exceeds Heavy WebGL/3D cap (`1/1`) and degrades mobile GPU budgets. |
| **Parallax + Zoom through (same layer)** | Conflicting spatial transforms induce motion discomfort. |
| **Motion trail + Heavy scroll scrub** | Pointer echoes starve scroll frame budgets and distract reading. |
| **Typewriter + Kinetic typography (same line)** | Character-typing fights line-slide velocity. |

---

## 5. Effect Registry Quick Specs (Supplement to `awwwards-motion-recipes.md` Recipes 1–13)

> **Covered in `awwwards-motion-recipes.md`:** **Lenis Sync** (R1), **Masked Text / Kinetic Type** (R2, R8), **Mask Transition** (R3, R9), **Sticky Scrubbed Scene** (R4), **Reduced-Motion Guard** (R5), **Seamless Loop** (R6), **Parallax** (R7), **Flip Layout** (R10), **Liquid Transition** (R11), **Liquid Motion** (R12), **Overshoot / Pop-In** (R13).

- **Zoom through (`scrub`, `easings.scrubbed = "none"`):** Scale outer layer `1 → 2.4+` + fade `1 → 0`; next layer settles `0.88 → 1.0` + `0 → 1`. Fallback: opacity crossfade.
- **Flip (3D) (`click`/`focus`):** `rotateY(0 → 180deg)`, `durations.routeTransition` (`0.42s`) to `0.6s`, `easings.move`, `perspective: 900px`, `backface-visibility: hidden`. Fallback: instant state swap.
- **Line draw (`in view` / `scrub`):** Pure SVG `pathLength="1"`, `stroke-dasharray: 1`, `stroke-dashoffset: 1 → 0`, `durations.elementReveal`, `easings.enter`. Fallback: `stroke-dashoffset: 0` visible.
- **Light sweep (`hover`/`focus`):** `::after` `translateX(-120% → 120%)`, `durations.move` (`0.65s`), `easings.move` (compositor-only, never `background-position`). Fallback: static highlight border.
- **Shape transition (`in view`/`scrub`):** `archReveal` / `doorwayPassage` (`lib/motion/doorways.ts`) or `circle()`, `durations.elementReveal` (`0.8–1.2s`). Fallback: `opacity` transition or immediate reveal.
- **Shape morph (`click`):** Matched-vertex SVG `<path>` tween (`durations.routeTransition`), `easings.move`. Fallback: swap target path immediately.
- **Particles & Burst:** Persistent GPU `Points` capped per `setpiece-recipes.md` (`Heavy 1/1`); one-shot **Burst** uses `8–16` pooled sprites for `0.45–0.75s`. Fallback: clean border pulse or static frame.
- **Motion trail (`pointerType === "mouse"`):** Spawn every `>= 28px` delta into a fixed `6–10` node pool, `0.4–0.6s` decay; disabled on touch and reduced motion.
- **Typewriter (`in view`):** `18–35ms/char` with invisible ghost sibling reserving exact bounds (`CLS = 0`). Fallback: full string immediately.
- **Glitch (`hover`/state `<= 0.4s`):** 2–3 horizontal `clip-path: inset()` slices, `steps(2)`, capped strictly at `<= caps.glitchFlashesPerSecMax` (`3/sec`). Fallback: crisp static text.
- **Impact shake (`click`/`submit`):** `±3px` damped `translate3d` over `durations.micro` (`<= 0.32s`). Fallback: static accent border flash.
- **Count-up (`live telemetry only`):** `tabular-nums`, `durations.elementReveal`, `easings.enter` (`countUp` in `counters-and-marquees.md`). Never use on Bento specs or static editorial metrics—use staggered masked `tabular-nums` reveals (`TASTE-AND-ART-DIRECTION.md`).
