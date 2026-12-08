// Creative-quality checks for docs/site-blueprint.json.
// Complements lint-blueprint.mjs (which checks caps/pacing/registry) by checking
// the things that make a site feel designed: varied treatments, per-scene timelines,
// timing inside intensity bands, and no one-easing monoculture.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

export function loadBands() {
  return JSON.parse(
    fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/timing-bands.json"), "utf8"),
  );
}

const norm = (s) => String(s ?? "").trim().toLowerCase().replace(/\s+/g, "-");
const bandFor = (bands, intensity) =>
  bands.bands.find((b) => intensity >= b.intensity[0] && intensity <= b.intensity[1]) ?? bands.bands[0];

export function validateCustomEffect(id, spec, bands) {
  const errs = [];
  for (const k of bands.customEffectRequired) {
    if (spec?.[k] == null || (Array.isArray(spec[k]) && spec[k].length === 0) || spec[k] === "") {
      errs.push(`CUSTOM-EFFECT: "${id}" is missing "${k}"`);
    }
  }
  if (Array.isArray(spec?.beats) && spec.beats.length < 2) {
    errs.push(`CUSTOM-EFFECT: "${id}" needs at least 2 beats`);
  }
  return errs;
}

export function lintCreative(blueprint, bands = loadBands()) {
  const errors = [];
  const warnings = [];
  const sections = blueprint.sections ?? [];
  const n = sections.length;

  // ---- treatment diversity ----
  const treatmentCount = new Map();
  const signatureSeen = new Map();
  const allEases = [];
  const shapeSeen = new Map();

  sections.forEach((sec, idx) => {
    const label = sec.section || `Section ${idx}`;
    const intensity = Number(sec.intensity || 1);
    const needsCreative = intensity >= 3;
    const band = bandFor(bands, intensity);

    if (needsCreative) {
      if (!sec.treatment || String(sec.treatment).trim().length < 3) {
        errors.push(`TREATMENT-MISSING: "${label}" (intensity ${intensity}) has no "treatment" (the named way this scene moves)`);
      }
      if (!sec.signature_move || String(sec.signature_move).trim().length < 25) {
        errors.push(`SIGNATURE-MISSING: "${label}" needs a "signature_move" sentence (>=25 chars) saying what the visitor SEES that is unique to this scene`);
      }
    }

    const t = norm(sec.treatment);
    if (t) treatmentCount.set(t, (treatmentCount.get(t) ?? 0) + 1);

    if (idx > 0) {
      const pt = norm(sections[idx - 1].treatment);
      if (t && pt && t === pt) {
        errors.push(`TREATMENT-ADJACENT: "${sections[idx - 1].section}" and "${label}" both use treatment "${t}"`);
      }
    }

    const sig = norm(sec.signature_move);
    if (sig) {
      if (signatureSeen.has(sig)) {
        warnings.push(`SIGNATURE-DUPLICATE: "${label}" repeats the signature_move of "${signatureSeen.get(sig)}"`);
      } else signatureSeen.set(sig, label);
    }

    // ---- timeline ----
    const tl = Array.isArray(sec.timeline) ? sec.timeline : [];
    if (needsCreative && tl.length < band.minBeats) {
      errors.push(`TIMELINE-MISSING: "${label}" (intensity ${intensity}) needs >=${band.minBeats} beats in "timeline", has ${tl.length}`);
    }

    const durs = [];
    tl.forEach((b, bi) => {
      const where = `"${label}" beat ${bi + 1}${b?.id ? ` (${b.id})` : ""}`;
      for (const k of ["id", "what", "trigger", "ease"]) {
        if (!b?.[k]) errors.push(`BEAT-FIELDS: ${where} missing "${k}"`);
      }
      const scrub = b?.trigger === "scrub";
      if (scrub) {
        if (!(Number(b.span_vh) > 0)) errors.push(`BEAT-FIELDS: ${where} is a scrub beat and needs span_vh > 0`);
        return;
      }
      const d = Number(b?.dur);
      if (!(d > 0)) {
        errors.push(`BEAT-FIELDS: ${where} needs dur > 0 (seconds)`);
        return;
      }
      if (b?.start == null || Number(b.start) < 0) errors.push(`BEAT-FIELDS: ${where} needs start >= 0 (seconds from its trigger)`);
      durs.push(d);
      if (b?.ease) allEases.push(b.ease);
      if (d < band.beatDur[0] || d > band.beatDur[1]) {
        errors.push(`BEAT-BAND: ${where} dur ${d}s is outside the ${band.beatDur[0]}-${band.beatDur[1]}s band for intensity ${intensity}`);
      }
      if (!b.why || String(b.why).trim().length < 8) {
        warnings.push(`BEAT-WHY: ${where} has no "why" (what the timing is doing: weight, distance, emphasis)`);
      }
    });

    if (band.needsAccentBeat && durs.length && !durs.some((d) => d <= bands.accentBeatMaxDur)) {
      warnings.push(`BEAT-NO-ACCENT: "${label}" (intensity ${intensity}) has no fast accent beat (<=${bands.accentBeatMaxDur}s); high-intensity scenes need a snap`);
    }
    if (intensity >= 4 && durs.length >= 3) {
      const ratio = Math.max(...durs) / Math.min(...durs);
      if (ratio < bands.contrastRatioMin) {
        warnings.push(`BEAT-FLAT: "${label}" longest/shortest beat is ${ratio.toFixed(2)}x (<${bands.contrastRatioMin}x): everything has the same length, so it will feel mechanical`);
      }
    }
    if (durs.length >= 3) {
      const shape = durs.map((d) => d.toFixed(1)).join("|") + "::" + tl.filter((b) => b.trigger !== "scrub").map((b) => b.ease).join("|");
      if (shapeSeen.has(shape)) {
        warnings.push(`TIMELINE-CLONE: "${label}" has the identical beat durations and easings as "${shapeSeen.get(shape)}"`);
      } else shapeSeen.set(shape, label);
    }

    // ---- custom effects must exist if referenced ----
    for (const fx of sec.effects ?? []) {
      if (fx?.id && blueprint.custom_effects?.[fx.id]) {
        errors.push(...validateCustomEffect(fx.id, blueprint.custom_effects[fx.id], bands));
      }
    }
  });

  // ---- site-wide ----
  const maxUses = Math.max(2, Math.ceil(n / 5));
  for (const [t, c] of treatmentCount) {
    if (c > maxUses) errors.push(`TREATMENT-BUDGET: treatment "${t}" used ${c}x (max ${maxUses} for ${n} sections)`);
  }
  const distinct = treatmentCount.size;
  if (n >= 5 && distinct < Math.ceil(n * bands.treatmentBudget.distinctMinFraction)) {
    warnings.push(`TREATMENT-VARIETY: only ${distinct} distinct treatments across ${n} sections (want >= ${Math.ceil(n * bands.treatmentBudget.distinctMinFraction)})`);
  }
  if (allEases.length >= 6) {
    const share = new Map();
    for (const e of allEases) share.set(e, (share.get(e) ?? 0) + 1);
    for (const [e, c] of share) {
      if (c / allEases.length > bands.easeMonocultureMaxShare) {
        warnings.push(`EASE-MONOCULTURE: "${e}" is ${(100 * c / allEases.length).toFixed(0)}% of all timed beats; mix easings by role (snap, glide, settle, hold)`);
      }
    }
  }

  return { errors, warnings };
}
