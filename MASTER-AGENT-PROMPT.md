# Master Prompt (paste to the agent)

```
Build the site described below using the workflow in this repo. This is a loop, not a checklist.

Start by reading ONLY: AGENTS.md, .agent/skills/web-00-conductor/SKILL.md, docs/build-state.json (create it from docs/templates/build-state.template.json if missing). Follow the conductor. Do not read other skills until the conductor sends you to them.

Rules that matter most:
- Each scene gets its own invented choreography (treatment + signature_move + timeline of beats). Compare at least 3 options per scene, write down why you killed the others, pick one.
- No treatment repeats in adjacent scenes; no treatment more than the budget allows. The linter enforces it.
- Timing is decided in the blueprint (per beat: start, dur, ease, and a "why") and imported into code. Never type a number in a component that is not from the generated timelines.
- After each scene: lint, build, verify frames AND beat timings, update docs/build-state.json, run scripts/check-state.mjs, then and only then start the next scene.
- Show me the concept and the scene list before building. Then build without waiting for approval at every scene, and tell me at the end what you killed and why.

Site brief:
<paste brief here>
```
