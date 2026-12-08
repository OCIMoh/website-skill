// Measures real beat durations (from probe events) and compares them to the blueprint timelines.
// Usage: node scripts/verify-timing.mjs <url> [blueprint.json]
// Scene root elements need data-scene="<slug of section name>". "load" beats are measured after reload,
// "enter" beats after scrolling the scene into view, "hover" beats after hovering the scene root.
import fs from "node:fs";
import { chromium } from "playwright";
const url = process.argv[2];
const bp = JSON.parse(fs.readFileSync(process.argv[3] || "docs/site-blueprint.json", "utf8"));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const tol = (d) => Math.max(0.08, d * 0.15);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const problems = [];
const rows = [];
const measure = async (scene, beat) => {
  const ev = await page.evaluate(([s, b]) => (window.__MOTION__?.events ?? []).filter((e) => e.scene === s && e.beat === b), [scene, beat]);
  const a = ev.find((e) => e.edge === "start"), z = ev.find((e) => e.edge === "end");
  return a && z ? (z.t - a.t) / 1000 : null;
};
for (const sec of bp.sections) {
  const id = slug(sec.section);
  const beats = (sec.timeline ?? []).filter((b) => b.trigger !== "scrub");
  if (!beats.length) continue;
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(300);
  const sel = `[data-scene="${id}"]`;
  const hasRoot = await page.locator(sel).count();
  if (!hasRoot && beats.some((b) => b.trigger !== "load")) problems.push(`NO-ROOT: ${sel} not found`);
  if (hasRoot) { await page.locator(sel).first().scrollIntoViewIfNeeded(); }
  if (hasRoot && beats.some((b) => b.trigger === "hover")) await page.locator(sel).first().hover();
  await page.waitForTimeout(Math.ceil(1000 * Math.max(...beats.map((b) => b.start + b.dur))) + 400);
  for (const b of beats) {
    const m = await measure(id, b.id);
    const ok = m != null && Math.abs(m - b.dur) <= tol(b.dur);
    rows.push({ scene: id, beat: b.id, planned: b.dur, measured: m == null ? "NOT FIRED" : +m.toFixed(3), ok });
    if (!ok) problems.push(`TIMING: ${id}/${b.id} planned ${b.dur}s, measured ${m == null ? "never fired" : m.toFixed(3) + "s"}`);
  }
}
await browser.close();
console.table(rows);
console.log(problems.length ? problems.join("\n") : "timing OK");
process.exit(problems.length ? 1 : 0);
