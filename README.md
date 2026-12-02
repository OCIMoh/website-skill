# Website Generation Workflow — Portable Share Pack (`agent-share-pack/`)

Copy this folder into any Next.js / React project to run the verified 7-step website workflow (`web-01-strategy` → `web-07-engineering`) with blueprint linting, provenance tracking, Playwright verification, and side-by-side HTML review generation.

## 1. What Is Inside

- `AGENTS.md` — Workspace rule enforcing skill reading before code edits.
- `MASTER-AGENT-PROMPT.md` — Copy-paste trigger prompt for any coding agent.
- `skills/` — Canonical `web-01-strategy` through `web-07-engineering` skills, schemas (`blueprint.schema.json`), motion tokens (`motion-tokens.json`), effect registry (`effects.registry.json`), setpiece caps (`setpiece-ledger.json`), and component contracts (`component-contracts.md`).
- `scripts/` — Runnable linters, negative-test fixtures, spring ODE test, Playwright perf/a11y/frame harness, intent-card generator, and HTML review generator.
- `lib/motion/` — Vendored `horizontalLoop.ts`, `doorways.ts`, `spring.ts`, and `motion-tokens.json`.
- `refs/ledger.yaml` — Reference & provenance ledger (`read | snippet-only | memory | tested | human-verified`).
- `docs/` — Workflow guides (`agent-handoff/*`, `art-direction.md`, `design-relationships.md`, `development-sequence.md`, `hero.md`, `website-systems-inventory.md`) plus example `site-blueprint.json` / `intent-cards/` / `deviations.md` from the reference build.

## 2. How to Copy & Set Up in a New Project

1. **Copy into your project root:**
   - Copy `AGENTS.md`, `docs/`, `lib/`, `refs/`, `scripts/` into your project root.
   - Copy `skills/` into `.agent/skills/` in your project root (so `AGENTS.md` and scripts find `.agent/skills/`).
   - For a brand-new site, replace `docs/site-blueprint.json`, `docs/site-blueprint.md`, and `docs/intent-cards/` during Step 04 (`web-04a-site-blueprint`), and start `docs/deviations.md` fresh.

2. **Install runtime & verification dependencies:**
   ```bash
   npm install --save-exact gsap@3.15.1 @gsap/react@2.1.2 lenis@1.3.28 ogl@1.0.11
   npm install --save-dev --save-exact playwright axe-core
   ```
   *(Self-host fonts via `@fontsource-variable/*` / `next/font/local` — `verify-static.mjs` blocks external CDN/Google Fonts URLs in `src/`.)*

3. **Add scripts to `package.json`:**
   ```json
   "scripts": {
     "typecheck": "tsc --noEmit",
     "lint:blueprint": "node scripts/lint-blueprint.mjs",
     "verify": "node scripts/verify-all.mjs",
     "test:spring": "node --experimental-strip-types scripts/test-spring-ode.mjs",
     "generate:intents": "node scripts/generate-intent-cards.mjs",
     "build:review": "node scripts/build-review-page.mjs"
   }
   ```

## 3. How to Trigger the Workflow

1. Open your project in the agent chat.
2. Copy the prompt from [`MASTER-AGENT-PROMPT.md`](./MASTER-AGENT-PROMPT.md) and paste it, adding your brand/product brief at the bottom (e.g., *"Build a website for \<Your Brand / Product\>. Start at Step 01 (`web-01-strategy`) and stop after Step 04 (`web-04a-site-blueprint`) for my approval before building components."*).
3. After implementation, run `npm run verify` and open `artifacts/verify/review.html` to inspect intent cards vs. captured frames, sweep video, intensity curve, CLS/LoAF/axe telemetry, and ledger provenance.
