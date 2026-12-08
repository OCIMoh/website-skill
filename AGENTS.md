# Agent Instructions (short on purpose)

You are building a cinematic site as a PROGRAM LOOP, not a one-shot.

1. Read ONLY these at the start: this file, `.agent/skills/web-00-conductor/SKILL.md`, `docs/build-state.json`.
2. Read a step skill (`web-01`...`web-07`) only when the conductor tells you to enter that step. Read references only when that step names them. Do not pre-read the whole pack.
3. After EVERY scene: update `docs/build-state.json`, run `node scripts/check-state.mjs`. You may not start scene N+1 until scene N is `verified`.
4. Motion is DESIGNED per scene by `web-06-motion` (Motion Director). The effect registry and showcase patterns are inspiration, not a menu. Every scene needs its own `treatment`, `signature_move` and `timeline` in the blueprint.
5. Timing numbers live only in the blueprint. Code imports them from `lib/motion/generated/timelines.ts` (`node scripts/gen-timelines.mjs`). Never hard-code a duration.
6. Never invent facts or APIs. Tag references with provenance in `refs/ledger.yaml`.
