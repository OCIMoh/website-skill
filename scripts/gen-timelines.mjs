// Generates lib/motion/generated/timelines.ts from the blueprint so component code
// imports its timings instead of hard-coding them. Plan and code cannot drift.
// Usage: node scripts/gen-timelines.mjs [blueprint.json] [out.ts]
import fs from "node:fs";
import path from "node:path";
const bpPath = process.argv[2] || "docs/site-blueprint.json";
const out = process.argv[3] || "lib/motion/generated/timelines.ts";
const bp = JSON.parse(fs.readFileSync(bpPath, "utf8"));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const data = {};
for (const sec of bp.sections ?? []) {
  const id = slug(sec.section);
  data[id] = { treatment: sec.treatment ?? null, beats: {} };
  for (const b of sec.timeline ?? []) {
    data[id].beats[b.id] = b.trigger === "scrub"
      ? { trigger: "scrub", spanVh: b.span_vh, ease: b.ease }
      : { trigger: b.trigger, start: b.start, dur: b.dur, ease: b.ease };
  }
}
const src = `// AUTO-GENERATED from ${bpPath}. Do not edit by hand; edit the blueprint and re-run \`npm run gen:timelines\`.
export const TIMELINES = ${JSON.stringify(data, null, 2)} as const;
export type SceneId = keyof typeof TIMELINES;
`;
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, src);
console.log(`wrote ${out} (${Object.keys(data).length} scenes)`);
