# Taste, Art Direction & Experience Standards

These are the user's non-negotiable standards for any website generated through this workflow.

## 1. Restraint Over Noise (Restraint ≠ Static)
- **Minimum Motion & Impact Floor:** Restraint means *focused* choreography, **never** a static site with `y + opacity` fades. Every showcase site must include **Lenis + GSAP ScrollTrigger**, **1–2 real pinned/scrubbed signature scenes** (with readable dwell plateaus), **asymmetric parallax / scale-contrast (`68% / 22%`)**, and **purposeful kinetic typography** (masked reveals, ink scrubs, or split/Z-depth type). Never set `Pinned scenes: 0` or `Lenis: Off` on a showcase build.
- **1 signature move per section:** Never stack 4–6 competing animations inside one screen. Fewer, better-tuned effects always hit harder.
- **Stillness is mandatory:** High-motion pinned scenes only feel explosive when preceded and followed by **genuine stillness** (calm editorial copy, silent transition beats, or dwell plateaus inside pins so visitors can read).
- **Tonal & Grid Discipline:**
  - Alternate dark and light tonal bands cleanly (`D → L → D → L → D`) to reset the eye instead of building long monochrome tunnels.
  - Keep 80–90% of the page on a clean structural baseline so the 1–2 deliberate breakouts actually shock.
  - Ration the primary brand accent strictly to live/active states, key interactive triggers, and one focal payoff—never scatter it across decorative badges.

## 2. Typography & Scale Contrast
- **Monumental display type is not wallpaper:** Reserve oversized (`12vw+`) display overlays for **Hero** and at most **1 signature moment**—never slap giant drifting words behind every section.
- **Extreme scale contrast creates drama:** Pair tiny wide-tracked monospace metadata (`tabular-nums`) against monumental tight-tracked display headlines, or massive `68%` anchor frames overlapped by sharp `22%` macro details.
- **Zero em dashes (`—`)** in UI copy unless explicitly requested. Use `·`, `:`, or line breaks.

## 3. Hero & Finale Standards
- **Hero (`Opening Film Shot`):**
  - Must have a clear `load → reveal → idle/interaction → scroll cut` sequence.
  - **Do not clutter the Hero with redundant CTA buttons** if the Navbar already holds the primary action—buttons at the bottom of a hero make it look like a generic landing template.
  - Must have one unmistakable focal point and a real cinematic handoff into Section 02.
- **Finale & Footer:**
  - **Never end on a weak thin bar** with 1 line of text, a small button, and wasted empty space.
  - Close calmly with monumental typographic weight, balanced 2-column composition, and an architectural footer wordmark.

## 4. Tactile Physicality & Optional Sensory Payoffs
- Interactive controls should feel physical (e.g., depressing keycaps/switches, velocity-tilted cursor portals, drag-to-scrub strips with `> 6px` click thresholds).
- When the product has physical sound/feel, opt-in Web Audio synthesis (`Sound: Off` by default, subtle pitch variation, zero audio files) can elevate emotion without hurting load time.

## 5. Honest Data Integrity
- **Never invent** prices, specs, measurements, testimonials, or metrics. Use honest `TBD` placeholders until real data is provided.
- **Never dump unused assets into a section uncreatively** (e.g., turning unrelated photos into a hard-cut "turntable"). Give multi-angle photography a section built for multi-angle curation.
