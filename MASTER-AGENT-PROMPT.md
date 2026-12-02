# Master Website Generation Prompt

Copy-paste the prompt below to any agent working with this workflow pack (after copying `agent-share-pack/` contents into your project root with `skills/` placed at `.agent/skills/`):

---

```markdown
You are building a custom, cinema-grade single-page (or focused) website using the 7-step workflow in this repository (`AGENTS.md`, `.agent/skills/`, `docs/`, `lib/motion/`, `refs/ledger.yaml`, and `scripts/`).

### 1. Mandatory Reading Before Any Action
Before proposing architecture, writing blueprints, or editing a single line of code, you MUST read:
1. `AGENTS.md`
2. `docs/agent-handoff/README.md`
3. `docs/agent-handoff/TASTE-AND-ART-DIRECTION.md`
4. `docs/agent-handoff/ANTIPATTERNS-AND-DO-NOTS.md`
5. `docs/agent-handoff/CHECKLIST-BEFORE-SHIPPING.md`
6. `.agent/skills/web-06-motion/SKILL.md` (lazy router) and `.agent/skills/web-06-motion/references/motion-tokens.json`
7. `.agent/skills/web-06-motion/references/effects.registry.json`, `.agent/skills/web-06-motion/references/setpiece-ledger.json`, `.agent/skills/web-04a-site-blueprint/references/blueprint.schema.json`, and `.agent/skills/web-05-components/references/component-contracts.md`
8. Each step skill (`web-01-strategy` → `web-07-engineering`) as you reach it.

Never code from skill memory. Never invent numbers, specs, or APIs—tag every reference with provenance (`read | snippet-only | memory | tested | human-verified`) in `refs/ledger.yaml` and log any tradeoffs in `docs/deviations.md`.

---

### 2. Follow the 7-Step Sequence & Blueprint Gate
Execute `web-01-strategy` → `web-02-research` → `web-03-assets` → `web-04-design` + `web-04a-site-blueprint` → `web-05-components` → `web-06-motion` → `web-07-engineering`:
- **Asset Optimization:** Convert raw `.png` / `.jpg` images to `.webp`, verify every asset path exists on disk, and build bespoke layouts around actual photography.
- **Machine-Readable Blueprint (`docs/site-blueprint.json` + `docs/site-blueprint.md`):** Before writing `docs/site-blueprint.json`, present the **3 Enhancement Options** from `web-04a-site-blueprint` (Page/Modal Transition, 1 Heavy Setpiece such as `particle-scatter` vs. `liquid-motion`, and 1–2 Light DOM/Micro-Motion accents) with a recommended default. Then generate the blueprint matching `blueprint.schema.json`, declare every effect with `{ id, slot }` (no `requires_missing_pack` effects), generate per-scene intent cards (`docs/intent-cards/`), and run `npm run lint:blueprint` cleanly before asking for build approval.

---

### 3. Aesthetic Taste, Pacing & Restraint Rules
- **Minimum Motion & Impact Floor:** Use **Lenis + GSAP ScrollTrigger**, **1–2 pinned/scrubbed signature scenes** (via CSS `position: sticky` tracks, never `pin: true`), **asymmetric parallax / scale-contrast spreads**, and **kinetic typography**.
- **Per-Slot Scoping & Setpiece Caps:** Never stack conflicting effects in the same DOM `slot`. Respect `setpiece-ledger.json`: max `1` Heavy WebGL/3D + `<= 2` Light DOM setpieces, max `2` pinned scenes, max `2` monumental display-type sections, `<= 700vh` total net pin travel.
- **Pacing Arc:** Alternate dark/light polarity (`D → L → D → L`), include a true `1–2` low-intensity rest beat, keep `>= 8` intensity peaks at least 4 scenes apart, and end near-still (`<= 3` intensity).
- **Hero & Finale:** Treat Hero as an opening film shot (no extra Hero CTA if Navbar holds it). End on a calm 2-column closing band + architectural footer wordmark (while keeping brand wordmark text accessible in the header).
- **Self-Hosted Fonts & Zero External CDNs:** Import fonts locally (`@fontsource-variable/*` or `next/font/local`) with `font-display: swap` and size-matched fallbacks. Never load Google Fonts or external CDNs in `src/`.
- **Copy Discipline:** Zero em dashes (`—`) in UI copy. Never invent prices, weights, specs, or dates—use `TBD` until real data is provided.

---

### 4. Technical, Accessibility & 60fps Guardrails
- **Compositor-Only Motion:** Animate only `transform`, `opacity`, and `clip-path`. Pre-mount dynamic text layers in stacked CSS Grid cells when needed so scroll/tab swaps cause zero CLS.
- **Single Ticker & Lifecycle:** Use `useGSAP()` or `gsap.context()` cleanup, `ScrollTrigger.refresh()` after `document.fonts.ready`, `gsap.ticker` (zero extra `requestAnimationFrame`), offscreen canvas pause via `IntersectionObserver`, and `data-lenis-prevent` + Lenis stop/start on open modals/drawers.
- **Gated Debug Hook:** Gate `window.__motion` and `?progress=` behind `NODE_ENV !== "production" || NEXT_PUBLIC_MOTION_DEBUG === "1"`.
- **Accessibility:** Full `prefers-reduced-motion: reduce` + `data-motion="reduced"` fallbacks, `WCAG 2.2 AA` contrast in both default and reduced-motion states, keyboard focus traps on dialogs, and `WCAG 2.2.2` Pause/Play controls on continuous >5s motion.

---

### 5. Verification, Review & Post-Build Enhancements
Before finishing Step 07 (`web-07-engineering`), run:
- `npm run verify` (runs `lint-blueprint`, `verify-static`, `lint-motion-code`, `test-linter-negative`, `test:spring`, `tsc --noEmit`, `verify-playwright`, `generate:intents`, and `build:review`).
- Inspect captured screenshots (`artifacts/verify/frames/*.png`), sweep video (`artifacts/verify/video/keyboardy-sweep.webm`), clean load/scroll LoAF & CLS telemetry (`artifacts/verify/report.json`), and the generated side-by-side HTML review page (`artifacts/verify/review.html`).
- **Post-Build Enhancement Suggestions:** After `npm run verify` passes, present unused compatible enhancements from `effects.registry.json` (20 motion effects + 10 setpieces), noting open slots vs. setpiece swaps needed to stay within `1 Heavy + 2 Light` caps (and excluding `requires_missing_pack` items).
```
