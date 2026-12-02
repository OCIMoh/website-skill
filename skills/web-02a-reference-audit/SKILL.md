---
name: web-02a-reference-audit
description: "Substep skill for Research (Step 02): systematically deconstruct visual, interaction, and typography references into actionable patterns without copying."
---

# Web 02a — Reference & Inspiration Audit

Substep of `web-02-research`. Grounded in `docs/art-direction.md` (study routine & §5) and `docs/website-systems-inventory.md` (§3, §5.02).

## When Triggered

Triggered by `web-02-research` during Substep 2.1 to turn inspiration into structured technical and visual insights.

## Procedure

For each reference site or demo (e.g., from Awwwards, Godly, Codrops articles, Fonts In Use, siteinspire, Minimal Gallery):

1. **Name the concept & metaphor:** What visual world or metaphor is the reference using?
2. **Deconstruct the levers:**
   - **Grid & composition:** Primary grid treatment + where it breaks.
   - **Typography & scale:** Display vs. body pairing, scale contrast, treatment.
   - **Motion & interaction:** Scroll model, triggers, transitions, easing/tempo.
   - **DOM & tech:** Standard CSS/DOM, GSAP ScrollTrigger, Lenis, or WebGL/Three.js?
3. **Extract one portable principle:** Write down how to rebuild a small piece of the technique for *our* concept without copying the original aesthetic.
4. **Flag feasibility risks:** Note any heavy GPU, mobile touch, or asset-weight risks to test in Substep 2.2.

## Output

Produce a structured **Reference Audit** (3–5 references max, each with metaphor, levers, portable principle, and feasibility note) and hand off to Substep 2.2 (Technical Feasibility Prototyping).
