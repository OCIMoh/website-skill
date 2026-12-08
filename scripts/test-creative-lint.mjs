// Negative + positive tests for lint-creative. Run: node scripts/test-creative-lint.mjs
import fs from "node:fs";
import { lintBlueprint } from "./lint-blueprint.mjs";
const base = JSON.parse(fs.readFileSync("examples/wick/site-blueprint.json", "utf8"));
const clone = () => JSON.parse(JSON.stringify(base));
const has = (r, code) => r.errors.concat(r.warnings).some((m) => m.startsWith(code));
let fail = 0;
const t = (name, ok) => { console.log(`${ok ? "PASS" : "FAIL"}  ${name}`); if (!ok) fail++; };

let r = lintBlueprint(base);
t("valid creative blueprint: 0 errors", r.errors.length === 0 || (console.log(r.errors), false));

let b = clone(); b.sections[1].treatment = b.sections[0].treatment;
t("adjacent same treatment -> TREATMENT-ADJACENT", has(lintBlueprint(b), "TREATMENT-ADJACENT"));

b = clone(); b.sections.forEach((s, i) => { if (i % 2 === 0) s.treatment = "fade-up"; });
t("same treatment 3x of 6 -> TREATMENT-BUDGET", has(lintBlueprint(b), "TREATMENT-BUDGET"));

b = clone(); delete b.sections[2].timeline;
t("no timeline -> TIMELINE-MISSING", has(lintBlueprint(b), "TIMELINE-MISSING"));

b = clone(); b.sections[1].timeline[0].dur = 0.1;
t("calm scene with 0.1s beat -> BEAT-BAND", has(lintBlueprint(b), "BEAT-BAND"));

b = clone(); b.sections[0].timeline.forEach((x) => (x.dur = 0.8));
r = lintBlueprint(b);
t("hero with no snap beat -> BEAT-NO-ACCENT", has(r, "BEAT-NO-ACCENT"));
t("hero beats all 0.8s -> BEAT-FLAT", has(r, "BEAT-FLAT"));

b = clone(); b.sections[2].signature_move = "short";
t("weak signature -> SIGNATURE-MISSING", has(lintBlueprint(b), "SIGNATURE-MISSING"));

b = clone(); b.sections[2].effects = [{ id: "invented-thing", slot: "x" }];
t("unknown effect not declared -> REGISTRY error", has(lintBlueprint(b), "REGISTRY"));

b = clone(); b.custom_effects["dwell-ignite"].reduced_motion = "";
t("custom effect missing reduced_motion -> CUSTOM-EFFECT error", has(lintBlueprint(b), "CUSTOM-EFFECT"));

b = clone(); b.sections.forEach((s) => (s.timeline || []).forEach((x) => { if (x.trigger !== "scrub") x.ease = "expo.out"; }));
t("one easing everywhere -> EASE-MONOCULTURE", has(lintBlueprint(b), "EASE-MONOCULTURE"));

console.log(fail ? `\n${fail} FAILED` : "\nall passed");
process.exit(fail ? 1 : 0);
