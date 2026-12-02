import fs from "node:fs";
import path from "node:path";
import { lintBlueprint } from "./lint-blueprint.mjs";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "artifacts", "verify");
fs.mkdirSync(OUT_DIR, { recursive: true });

const blueprint = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/site-blueprint.json"), "utf8"));
const registry = JSON.parse(
  fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/effects.registry.json"), "utf8"),
);
const ledgerText = fs.readFileSync(path.join(ROOT, "refs/ledger.yaml"), "utf8");
const deviationsText = fs.readFileSync(path.join(ROOT, "docs/deviations.md"), "utf8");
const reportPath = path.join(OUT_DIR, "report.json");
const report = fs.existsSync(reportPath) ? JSON.parse(fs.readFileSync(reportPath, "utf8")) : null;

const lint = lintBlueprint(blueprint);

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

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
  return entries;
}

const ledgerEntries = parseLedgerEntries(ledgerText);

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

const CAPTURED_FRAMES = {
  "Navbar.tsx": ["frames/hero-scroll_p-0.png"],
  "HeroThreshold.tsx": [
    "frames/hero-scroll_p-0.png",
    "frames/hero-scroll_p-0_25.png",
    "frames/hero-scroll_p-0_5.png",
    "frames/hero-scroll_p-0_75.png",
    "frames/hero-scroll_p-1.png",
  ],
  "Manifesto.tsx": ["frames/manifesto-mid.png"],
  "FootprintStrip.tsx": ["frames/footprints-mid.png"],
  "MacroInspector.tsx": [
    "frames/macro-scroll_p-0.png",
    "frames/macro-scroll_p-0_25.png",
    "frames/macro-scroll_p-0_5.png",
    "frames/macro-scroll_p-0_75.png",
    "frames/macro-scroll_p-1.png",
  ],
  "StudioWall.tsx": ["frames/studiowall-mid.png"],
  "KineticMarquee.tsx": ["frames/contactsheet-mid.png"],
  "Carousel3D.tsx": [
    "frames/ring-scroll_p-0.png",
    "frames/ring-scroll_p-0_25.png",
    "frames/ring-scroll_p-0_5.png",
    "frames/ring-scroll_p-0_75.png",
    "frames/ring-scroll_p-1.png",
  ],
  "ClosingAct.tsx": ["frames/closingact-mid.png"],
};

const sceneCardsHtml = blueprint.sections
  .map((sec) => {
    const slug = SCENE_SLUGS[sec.component] ?? "";
    const intentFile = `docs/intent-cards/${slug}.md`;
    const intentAsset = sec.assets?.[0] ? `../../${sec.assets[0]}` : null;
    const capturedList = (CAPTURED_FRAMES[sec.component] ?? []).filter((rel) =>
      fs.existsSync(path.join(OUT_DIR, rel)),
    );
    const effectsHtml = (sec.effects ?? [])
      .map((fx) => {
        const reg = registry.effects[fx.id];
        const refs = (reg?.ref_ids ?? []).join(", ");
        return `<li><code>${esc(fx.id)}</code> @ <code>${esc(fx.slot)}</code> <span class="muted">(${esc(refs)})</span></li>`;
      })
      .join("");

    return `
      <article class="scene-card">
        <div class="scene-head">
          <div>
            <span class="badge tone-${esc(sec.tone)}">${esc(sec.tone)}</span>
            <span class="badge">${esc(sec.intensity)}/10</span>
            <span class="badge">${esc(sec.join_type)}</span>
            ${sec.is_pinned ? `<span class="badge accent">PINNED ${esc(sec.pin_travel_vh)}vh</span>` : `<span class="badge">travel ${esc(sec.pin_travel_vh)}vh</span>`}
          </div>
          <h2>${esc(sec.section)}</h2>
          <p class="muted"><code>src/components/${esc(sec.component)}</code> · Contract: <code>${esc(sec.component_contract)}</code> · Intent Card: <a href="../../${esc(intentFile)}">${esc(intentFile)}</a></p>
        </div>

        <div class="compare-grid">
          <div class="panel">
            <h3>Intent Spec & Reference (Retro-fit)</h3>
            <ul>${effectsHtml}</ul>
            <p class="small"><strong>Fallback:</strong> ${esc(sec.fallbacks)}</p>
            ${
              intentAsset
                ? `<figure><img src="${esc(intentAsset)}" alt="Intended reference for ${esc(sec.section)}" loading="lazy" /><figcaption>Intended reference: <code>${esc(sec.assets[0])}</code></figcaption></figure>`
                : `<div class="empty-ref">UI Chrome / Typographic Band (no hero photo asset)</div>`
            }
          </div>

          <div class="panel">
            <h3>Captured Verification Frame${capturedList.length > 1 ? "s" : ""}</h3>
            <div class="frames-grid ${capturedList.length > 1 ? "multi" : ""}">
              ${capturedList
                .map(
                  (f) =>
                    `<figure><img src="${esc(f)}" alt="Captured frame ${esc(f)}" loading="lazy" /><figcaption><code>${esc(f)}</code></figcaption></figure>`,
                )
                .join("")}
            </div>
          </div>
        </div>
      </article>
    `;
  })
  .join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Keyboardy — Motion & Blueprint Review (Phase 4)</title>
  <style>
    :root { --bg:#0c0d0f; --panel:#14161a; --ink:#f2f0eb; --muted:#a19f98; --accent:#e2532b; --line:#272a30; }
    * { box-sizing: border-box; }
    body { margin:0; padding:32px; background:var(--bg); color:var(--ink); font-family: system-ui, -apple-system, sans-serif; line-height:1.5; }
    h1,h2,h3 { margin:0 0 10px; line-height:1.2; }
    a { color:#f28b6b; }
    code { background:#1e2128; padding:2px 6px; font-size:0.85em; }
    pre { background:#111317; border:1px solid var(--line); padding:14px; overflow:auto; font-size:0.82rem; white-space:pre-wrap; }
    .grid-kpi { display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px; margin:20px 0 28px; }
    .kpi { background:var(--panel); border:1px solid var(--line); padding:14px; }
    .kpi .label { color:var(--muted); font-size:0.78rem; text-transform:uppercase; letter-spacing:0.06em; }
    .kpi .val { font-size:1.35rem; font-weight:700; margin-top:4px; }
    .section-block { margin:32px 0; background:var(--panel); border:1px solid var(--line); padding:20px; }
    .scene-card { margin:24px 0; background:var(--panel); border:1px solid var(--line); padding:20px; }
    .compare-grid { display:grid; grid-template-columns:1fr 1.25fr; gap:18px; margin-top:14px; }
    @media (max-width: 960px) { .compare-grid { grid-template-columns:1fr; } }
    .panel { background:#0f1114; border:1px solid var(--line); padding:14px; }
    .frames-grid.multi { display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; }
    figure { margin:10px 0 0; }
    img, video { width:100%; height:auto; display:block; border:1px solid var(--line); background:#000; }
    figcaption { color:var(--muted); font-size:0.78rem; margin-top:4px; }
    .badge { display:inline-block; padding:2px 8px; font-size:0.75rem; border:1px solid var(--line); margin-right:6px; text-transform:uppercase; }
    .badge.accent { border-color:var(--accent); color:#ff9f82; }
    .badge.tone-light { background:#f2f0eb; color:#090a0b; }
    table { width:100%; border-collapse:collapse; font-size:0.86rem; margin-top:10px; }
    th, td { border-bottom:1px solid var(--line); padding:8px 10px; text-align:left; vertical-align:top; }
    th { color:var(--muted); font-weight:600; }
    .warn { color:#ffb36b; }
    .ok { color:#7de39c; }
    .muted { color:var(--muted); }
    .small { font-size:0.86rem; }
    .empty-ref { padding:24px; border:1px dashed var(--line); color:var(--muted); text-align:center; margin-top:12px; }
  </style>
</head>
<body>
  <header>
    <h1>Keyboardy — Motion & Blueprint Verification Review</h1>
    <p class="muted">Generated from <code>docs/site-blueprint.json</code>, <code>docs/intent-cards/*.md</code>, <code>refs/ledger.yaml</code>, <code>docs/deviations.md</code>, and <code>artifacts/verify/report.json</code>.</p>
  </header>

  <section class="grid-kpi">
    <div class="kpi"><div class="label">Pin Travel / Budget</div><div class="val">${esc(lint.summary.totalPinTravelVh)}</div></div>
    <div class="kpi"><div class="label">Setpieces (Heavy / Light)</div><div class="val">${esc(lint.summary.setpieces.heavy)} · ${esc(lint.summary.setpieces.light)}</div></div>
    <div class="kpi"><div class="label">Clean Perf CLS (Load + Scroll)</div><div class="val">${report ? esc(report.cleanPerfNoScreenshotsNoVideo.cls) : "N/A"}</div></div>
    <div class="kpi"><div class="label">Clean Long Tasks (Load / Scroll)</div><div class="val">${report ? `${esc(report.cleanPerfNoScreenshotsNoVideo.loadPhase.longTaskMaxMs)}ms / ${esc(report.cleanPerfNoScreenshotsNoVideo.scrollPhase.longTaskMaxMs)}ms` : "N/A"}</div></div>
    <div class="kpi"><div class="label">Axe WCAG 2.2 AA (Default / Reduced)</div><div class="val">${report ? `${esc(report.axeAudits.defaultMotion.seriousOrCritical)} / ${esc(report.axeAudits.reducedMotion.seriousOrCritical)} violations` : "N/A"}</div></div>
  </section>

  <section class="section-block">
    <h2>Intensity Curve & Tone Joins</h2>
    <pre>${esc(lint.intensityCurve.map((r) => `${r.bar} (${String(r.intensity).padStart(2, " ")}/10) [${r.tone.padEnd(5, " ")}] ${r.section}`).join("\n"))}</pre>
    <table>
      <thead><tr><th>Transition</th><th>Tones</th><th>Join</th><th>Intensities</th><th>Status</th></tr></thead>
      <tbody>
        ${lint.joinTable.map((j) => `<tr><td>${esc(j.from)} → ${esc(j.to)}</td><td><code>${esc(j.tones)}</code></td><td><code>${esc(j.join_type)}</code></td><td>${esc(j.intensities)}</td><td class="ok">${esc(j.status)}</td></tr>`).join("")}
      </tbody>
    </table>
    <h3>Pacing Linter Warnings (${lint.warnings.length})</h3>
    <ul>${lint.warnings.map((w) => `<li class="warn">${esc(w)}</li>`).join("")}</ul>
    <p class="small muted"><strong>Proposed Pacing Adjustment (not applied yet):</strong> Insert a silent 1–2 intensity architectural breather before Macro Hardware Story and settle Closing Act to &le;3 intensity so peak 8s stay &ge;4 scenes apart and the closing band lands near-still.</p>
  </section>

  <section class="section-block">
    <h2>Sweep Video & Full-Page Strip</h2>
    <div class="compare-grid">
      <div class="panel">
        <h3>Scroll Sweep Recording</h3>
        ${fs.existsSync(path.join(OUT_DIR, "video/keyboardy-sweep.webm")) ? `<video controls muted playsinline src="video/keyboardy-sweep.webm"></video>` : `<p class="muted">No video found.</p>`}
      </div>
      <div class="panel">
        <h3>Full-Page Strip</h3>
        ${fs.existsSync(path.join(OUT_DIR, "frames/full-page-strip.png")) ? `<a href="frames/full-page-strip.png"><img src="frames/full-page-strip.png" alt="Full page strip" loading="lazy" /></a>` : `<p class="muted">No full-page strip found.</p>`}
      </div>
    </div>
  </section>

  <section>
    <h2>Scene-by-Scene: Retro-fit Intent vs. Captured Frames</h2>
    ${sceneCardsHtml}
  </section>

  <section class="section-block">
    <h2>Reference Ledger (<code>refs/ledger.yaml</code>)</h2>
    <table>
      <thead><tr><th>ID</th><th>Effect(s)</th><th>Source</th><th>Provenance</th><th>License</th></tr></thead>
      <tbody>
        ${ledgerEntries.map((e) => `<tr><td><code>${esc(e.id)}</code></td><td>${esc(e.effect)}</td><td><code>${esc(e.source)}</code></td><td><code>${esc(e.provenance)}</code></td><td>${esc(e.licence_note)}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>

  <section class="section-block">
    <h2>Deviations & Decisions (<code>docs/deviations.md</code>)</h2>
    <pre>${esc(deviationsText)}</pre>
  </section>
</body>
</html>
`;

const reviewPath = path.join(OUT_DIR, "review.html");
fs.writeFileSync(reviewPath, html, "utf8");
console.log(`OK: Generated HTML review page at ${path.relative(ROOT, reviewPath)}`);
