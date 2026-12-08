---
name: web-00-conductor
description: "Orchestrator for the whole website workflow. Runs the phase gates once, then a per-scene design-build-verify loop, and keeps docs/build-state.json up to date. Use at the start of every website task and after every scene."
---

# Conductor — the program loop

You are the program counter. The other skills are functions you CALL. The state file is memory: if it is not in `docs/build-state.json`, it did not happen.

## 0. Boot (once)
1. If `docs/build-state.json` does not exist, copy `docs/templates/build-state.template.json` to it and set `project`.
2. Read it. Whatever `phase` / scene status says is where you resume. Never restart a finished phase.

## 1. Phase gates (run once, in order, update state after each)
| phase | call | must write before moving on |
|---|---|---|
| strategy | `web-01-strategy` (+ `web-01a`) | 3 physical metaphors + signature interactions (with failure reasons); **user picks 1** -> `concept.one_line`, `concept.physical_metaphor`, `concept.signature_interaction` |
| research | `web-02-research` | open 2–3 live Awwwards/Godly/editorial URLs in a browser, screenshot at `1280x720`, extract type scale, spacing, lighting, and scroll-stage mechanics |
| prototype | `web-06-motion` + 1 isolated file | build & browser-verify **only** the signature interaction alone first (using real media/canvas/WebGL, never inline SVG product art) |
| assets | `web-03-assets` | real photography, frame-sequenced video, or WebGL/shader assets + self-hosted font files (no inline SVG product art; no system font fallback) |
| design | `web-04-design` | palette, display-to-body type ratio (`>= 4:1`), grid, 3-word motion feel |
| scenes | `web-04a-site-blueprint` | scene list ONLY: id, job-of-the-scene, intensity, tone. Must include at least 1 continuous sticky/scroll-scrubbed stage (`pin_travel_vh >= 150`). |

Show the user the 3 concept options in `strategy` and wait for their pick. After `scenes`, show the scene list and continue unless they object.

## 2. Scene loop (repeat per scene, in order)
```
for scene in scenes:
  A. LOAD     read state: treatments_used, previous scene's carry_forward, concept
  B. DESIGN   if intensity >= 4: call web-06-motion (Motion Director) for THIS scene
              -> status = "designing"; fill options_considered (>=3), killed_because, treatment, signature_move
              if intensity <= 3 (calm): keep it intentionally simple (set calm: true or a light treatment + timeline)
              -> write the scene's treatment / signature_move / timeline[] / custom_effects into docs/site-blueprint.json
  C. CHECK    node scripts/lint-blueprint.mjs   (fix every error; read every warning)
  D. BUILD    node scripts/gen-timelines.mjs ; then web-05-components for this scene only
              -> status = "building"; components import TIMELINES, call probe() on every beat
              -> NO inline SVG product/scene illustrations; NO disconnected opacity+y fade-in blocks
  E. VERIFY   desktop (`1280x720`) + mobile (`390x844`); save screenshots to `artifacts/verify/<scene>-{desktop,mobile}.png` at beat start/end; node scripts/verify-timing.mjs <url>
              -> set verified.{lint,frames_checked,timing_checked}=true and write evidence (saved screenshot paths, measured numbers)
  F. UPDATE   status = "verified"; append treatment to treatments_used; write carry_forward
              (what the next scene must know: colors left on, light level, scroll position, tone)
              -> node scripts/check-state.mjs must print "state OK"
  G. NEXT     only now start the next scene
```
Never batch scenes. Never design all scenes' motion in one pass (that is how every scene ends up the same).

## 3. Closing pass + Vision Critic Review
Whole-page: scroll top to bottom at normal speed, check joins between scenes, reduced-motion, mobile (`390px`), `web-07-engineering`. Re-run lint, check-state, verify-timing.
Then spawn a **fresh-context Vision Critic subagent** that sees ONLY `concept` + the saved `artifacts/verify/*.png` screenshots (not the code or chat history) and must REJECT the build if any of these are true:
1. Any viewport clips, overflows, or breaks on desktop (`1280x720`) or mobile (`390x844`).
2. The hero looks like a boxed widget or inline SVG diagram instead of a full-bleed cinema frame.
3. Sections are just stacked boxes with `opacity`/`y` fades instead of 1 continuous visual stage transforming across scroll.
4. Fonts fell back to system defaults or display-to-body contrast is weak.
Fix any flagged issues and re-verify before finishing. Final message: scene list with treatment names, what was killed and why, Vision Critic findings, and anything unverified.

## Rules
- Resume from state, never from memory.
- A scene that cannot be verified is `building`, not `verified`. Say so.
- If the concept changes, update `concept` first, then list which verified scenes it invalidates and set them back to `todo`.
