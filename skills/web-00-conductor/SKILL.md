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
| prototype | `web-06-motion` + 1 isolated file | build & browser-verify **only** the signature interaction alone first; do not build `Navbar`/sections until it feels right |
| research | `web-02-research` | mechanic-only lookup for the chosen concept/prototype (steal 1 mechanic per ref, not the look) |
| assets | `web-03-assets` | asset list + what is real vs placeholder |
| design | `web-04-design` | palette, type, grid, 3-word motion feel |
| scenes | `web-04a-site-blueprint` | scene list ONLY: id, job-of-the-scene, intensity, tone. No effects yet. |

Show the user the 3 concept options in `strategy` and wait for their pick. After `scenes`, show the scene list and continue unless they object.

## 2. Scene loop (repeat per scene, in order)
```
for scene in scenes:
  A. LOAD     read state: treatments_used, previous scene's carry_forward, concept
  B. DESIGN   if intensity >= 4: call web-06-motion (Motion Director) for THIS scene
              -> status = "designing"; fill options_considered (>=3), killed_because, treatment, signature_move
              if intensity <= 3 (calm): keep it simple on purpose (set calm: true or a light treatment + timeline)
              -> write the scene's treatment / signature_move / timeline[] / custom_effects into docs/site-blueprint.json
  C. CHECK    node scripts/lint-blueprint.mjs   (fix every error; read every warning)
  D. BUILD    node scripts/gen-timelines.mjs ; then web-05-components for this scene only
              -> status = "building"; components import TIMELINES, call probe() on every beat
  E. VERIFY   desktop + 390px mobile; frames at each beat start/end; node scripts/verify-timing.mjs <url>
              -> set verified.{lint,frames_checked,timing_checked}=true and write evidence (paths, measured numbers)
  F. UPDATE   status = "verified"; append treatment to treatments_used; write carry_forward
              (what the next scene must know: colors left on, light level, scroll position, tone)
              -> node scripts/check-state.mjs must print "state OK"
  G. NEXT     only now start the next scene
```
Never batch scenes. Never design all scenes' motion in one pass (that is how every scene ends up the same).

## 3. Closing pass + Fresh-Context Review
Whole-page: scroll top to bottom at normal speed, check joins between scenes, reduced-motion, mobile (`390px`), `web-07-engineering`. Re-run lint, check-state, verify-timing.
Then spawn a **fresh-context reviewer subagent** that sees ONLY `concept` + captured desktop/mobile screenshots/frames (not the code or chat history) and asks:
1. Does anything clip, overlap, or break on desktop or `390px` mobile?
2. Could any scene sit on a generic SaaS/template site unchanged?
Fix any flagged issues and re-verify before finishing. Final message: scene list with treatment names, what was killed and why, reviewer findings, and anything unverified.

## Rules
- Resume from state, never from memory.
- A scene that cannot be verified is `building`, not `verified`. Say so.
- If the concept changes, update `concept` first, then list which verified scenes it invalidates and set them back to `todo`.
