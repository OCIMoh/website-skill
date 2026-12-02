import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const blueprint = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/site-blueprint.json"), "utf8"));
const registry = JSON.parse(
  fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/effects.registry.json"), "utf8"),
);
const ledgerText = fs.readFileSync(path.join(ROOT, "refs/ledger.yaml"), "utf8");

function parseLedgerEntries(yamlText) {
  const entries = [];
  let cur = null;
  for (const rawLine of yamlText.split(/\r?\n/)) {
    const line = rawLine.trimEnd();
    if (/^\s*-\s+id:\s+(.+)$/.test(line)) {
      if (cur) entries.push(cur);
      cur = { id: line.match(/id:\s+(.+)$/)[1].trim(), effect: "", source: "", provenance: "", licence_note: "" };
    } else if (cur && /^\s+effect:\s+(.+)$/.test(line)) {
      cur.effect = line.match(/effect:\s+(.+)$/)[1].trim();
    } else if (cur && /^\s+source:\s+(.+)$/.test(line)) {
      cur.source = line.match(/source:\s+(.+)$/)[1].trim();
    } else if (cur && /^\s+provenance:\s+(.+)$/.test(line)) {
      cur.provenance = line.match(/provenance:\s+(.+)$/)[1].trim();
    } else if (cur && /^\s+licence_note:\s+(.+)$/.test(line)) {
      cur.licence_note = line.match(/licence_note:\s+(.+)$/)[1].trim();
    }
  }
  if (cur) entries.push(cur);
  return new Map(entries.map((e) => [e.id, e]));
}

const ledgerMap = parseLedgerEntries(ledgerText);
const INTENT_DIR = path.join(ROOT, "docs", "intent-cards");
fs.mkdirSync(INTENT_DIR, { recursive: true });

const SCENE_SLUGS = {
  "Navbar.tsx": "scene-01-navbar",
  "HeroThreshold.tsx": "scene-02-hero-threshold",
  "Manifesto.tsx": "scene-03-manifesto",
  "FootprintStrip.tsx": "scene-04-footprints",
  "MacroInspector.tsx": "scene-05-macro-inspector",
  "StudioWall.tsx": "scene-05b-studio-wall",
  "KineticMarquee.tsx": "scene-06-contact-sheet",
  "Carousel3D.tsx": "scene-07-carousel-3d",
  "ClosingAct.tsx": "scene-08-closing-act",
};

const CAPTURED_FRAMES_BY_COMPONENT = {
  "Navbar.tsx": ["artifacts/verify/frames/hero-scroll_p-0.png"],
  "HeroThreshold.tsx": [
    "artifacts/verify/frames/hero-scroll_p-0.png",
    "artifacts/verify/frames/hero-scroll_p-0_25.png",
    "artifacts/verify/frames/hero-scroll_p-0_5.png",
    "artifacts/verify/frames/hero-scroll_p-0_75.png",
    "artifacts/verify/frames/hero-scroll_p-1.png",
    "artifacts/verify/frames/reduced-motion-hero.png",
  ],
  "Manifesto.tsx": ["artifacts/verify/frames/manifesto-mid.png"],
  "FootprintStrip.tsx": ["artifacts/verify/frames/footprints-mid.png"],
  "MacroInspector.tsx": [
    "artifacts/verify/frames/macro-scroll_p-0.png",
    "artifacts/verify/frames/macro-scroll_p-0_25.png",
    "artifacts/verify/frames/macro-scroll_p-0_5.png",
    "artifacts/verify/frames/macro-scroll_p-0_75.png",
    "artifacts/verify/frames/macro-scroll_p-1.png",
  ],
  "StudioWall.tsx": ["artifacts/verify/frames/studiowall-mid.png"],
  "KineticMarquee.tsx": ["artifacts/verify/frames/contactsheet-mid.png"],
  "Carousel3D.tsx": [
    "artifacts/verify/frames/ring-scroll_p-0.png",
    "artifacts/verify/frames/ring-scroll_p-0_25.png",
    "artifacts/verify/frames/ring-scroll_p-0_5.png",
    "artifacts/verify/frames/ring-scroll_p-0_75.png",
    "artifacts/verify/frames/ring-scroll_p-1.png",
  ],
  "ClosingAct.tsx": ["artifacts/verify/frames/closingact-mid.png"],
};

for (const sec of blueprint.sections) {
  const slug = SCENE_SLUGS[sec.component] ?? sec.section.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const outPath = path.join(INTENT_DIR, `${slug}.md`);

  const effectLines = (sec.effects ?? []).map((fx) => {
    const reg = registry.effects[fx.id];
    const refs = (reg?.ref_ids ?? []).map((id) => {
      const l = ledgerMap.get(id);
      return l ? `\`${id}\` (${l.provenance})` : `\`${id}\``;
    });
    return `- \`${fx.id}\` @ slot \`${fx.slot}\` — category: \`${reg?.category ?? "unknown"}\`, refs: ${refs.join(", ") || "none"}`;
  });

  const assetLines =
    (sec.assets ?? []).length > 0
      ? sec.assets.map((a) => `- \`${a}\` (exists: \`${fs.existsSync(path.join(ROOT, a))}\`)`)
      : ["- _None (UI chrome / typographic band)_"];

  const frameLines = (CAPTURED_FRAMES_BY_COMPONENT[sec.component] ?? []).map((f) => `- \`${f}\``);

  const md = `# Intent Card — ${sec.section}

> **Retro-fit Notice:** Generated from \`docs/site-blueprint.json\` in Phase 4 because \`${sec.component}\` was authored prior to intent-card enforcement.

- **Component:** \`src/components/${sec.component}\`
- **Tone / Join:** \`${sec.tone}\` / \`${sec.join_type}\`
- **Intensity:** \`${sec.intensity}/10\`
- **Pin / Travel:** \`is_pinned=${sec.is_pinned}\` · \`pin_travel_vh=${sec.pin_travel_vh}vh\` · \`triggerId=${sec.triggerId ?? "none"}\`
- **Giant Display Type:** \`${sec.giant_type}\`
- **Contract:** \`${sec.component_contract}\` (see [component-contracts.md](../../.agent/skills/web-05-components/references/component-contracts.md))
- **Setpiece Slot:** \`${sec.setpiece_id ?? "none"}\`

## Intended Effects & Ledger Provenance
${effectLines.join("\n")}

## Intended Visual Reference Assets
${assetLines.join("\n")}

## Reduced-Motion & Accessibility Fallback
- ${sec.fallbacks}

## Captured Verification Frames
${frameLines.join("\n")}
`;

  fs.writeFileSync(outPath, md, "utf8");
}

console.log(`OK: Generated ${blueprint.sections.length} retro-fit intent cards in docs/intent-cards/.`);
