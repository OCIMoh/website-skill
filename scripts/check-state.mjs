// Enforces the scene loop. Usage: node scripts/check-state.mjs [docs/build-state.json]
import fs from "node:fs";
const p = process.argv[2] || "docs/build-state.json";
const st = JSON.parse(fs.readFileSync(p, "utf8"));
const errs = [];
const order = ["todo", "designing", "building", "verified"];
let seenOpen = false;
const used = [];
st.scenes.forEach((s, i) => {
  const rank = order.indexOf(s.status);
  if (rank < 0) errs.push(`STATE: scene "${s.id}" has unknown status "${s.status}"`);
  if (seenOpen && rank > 0) errs.push(`ORDER: "${s.id}" is ${s.status} but an earlier scene is not verified. Finish scenes in order.`);
  if (s.status !== "verified") seenOpen = true;
  const isCalm = s.calm === true || (s.intensity != null && Number(s.intensity) <= 3);
  if (rank >= 1 && !isCalm) {
    if (!s.treatment) errs.push(`STATE: "${s.id}" is ${s.status} with no treatment chosen`);
    if ((s.options_considered ?? []).length < 3) errs.push(`DIVERGE: "${s.id}" lists ${(s.options_considered ?? []).length} options considered (need >=3)`);
    if ((s.killed_because ?? []).length < 1) errs.push(`DIVERGE: "${s.id}" killed no options (a choice with no rejections is not a choice)`);
  } else if (rank >= 1 && isCalm && !s.treatment) {
    errs.push(`STATE: "${s.id}" is ${s.status} with no treatment chosen (use e.g. "calm-static" if intentionally still)`);
  }
  if (s.status === "verified") {
    const v = s.verified ?? {};
    for (const k of ["lint", "frames_checked", "timing_checked"]) if (!v[k]) errs.push(`VERIFY: "${s.id}" is verified but verified.${k} is false`);
    if (!v.evidence || v.evidence.length < 10) errs.push(`VERIFY: "${s.id}" verified with no evidence text (file path of frames / measured beat times)`);
    if (i < st.scenes.length - 1 && !s.carry_forward) errs.push(`CARRY: "${s.id}" verified with empty carry_forward (what must the next scene know?)`);
  }
  if (s.treatment) {
    const prevTreatment = i > 0 ? st.scenes[i - 1].treatment : null;
    if (prevTreatment && prevTreatment === s.treatment) {
      errs.push(`REPEAT-ADJACENT: "${s.id}" reuses adjacent treatment "${s.treatment}"`);
    } else if (used.includes(s.treatment)) {
      const logText = (st.log ?? []).map((entry) => (typeof entry === "string" ? entry : JSON.stringify(entry))).join(" ");
      if (!logText.includes(s.treatment)) {
        errs.push(`REPEAT: "${s.id}" reuses treatment "${s.treatment}" already used in an earlier scene; justify in log or pick another`);
      }
    }
    used.push(s.treatment);
  }
});
const listed = new Set(st.treatments_used ?? []);
for (const t of used) if (!listed.has(t)) errs.push(`LEDGER: treatment "${t}" is used in scenes but missing from treatments_used`);
console.log(errs.length ? errs.join("\n") : "state OK");
process.exit(errs.length ? 1 : 0);
