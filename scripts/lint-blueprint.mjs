import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { lintCreative, loadBands } from "./lint-creative.mjs";

const ROOT = process.cwd();
const VALID_PROVENANCE = new Set(["read", "snippet-only", "memory", "tested", "human-verified", "unverified"]);

export function loadMotionConfigs() {
  const tokens = JSON.parse(
    fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/motion-tokens.json"), "utf8"),
  );
  const registry = JSON.parse(
    fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/effects.registry.json"), "utf8"),
  );
  const setpieceLedger = JSON.parse(
    fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/setpiece-ledger.json"), "utf8"),
  );
  return { tokens, registry, setpieceLedger };
}

export function lintBlueprint(blueprint, configs = loadMotionConfigs()) {
  const { tokens, registry, setpieceLedger } = configs;
  const errors = [];
  const warnings = [];
  const allowedPlugins = new Set(tokens.gsapLicensing.allowed_plugins);

  if (!VALID_PROVENANCE.has(blueprint.provenance)) {
    errors.push(`PROVENANCE: Invalid or missing blueprint provenance "${blueprint.provenance}"`);
  }

  for (const key of ["personality", "easings", "durations", "reveals", "signatureMoment", "reducedMotionFallback"]) {
    if (!blueprint.motionLanguage?.[key]) {
      errors.push(`MOTION-LANGUAGE: Missing 6-point motionLanguage.${key}`);
    }
  }

  let giantTypeCount = 0;
  let pinnedCount = 0;
  let totalPinTravel = 0;
  let heavySetpieces = 0;
  let lightSetpieces = 0;
  const usedSetpieces = [];
  const joinTable = [];
  const intensityCurve = [];

  const sections = blueprint.sections ?? [];
  sections.forEach((sec, idx) => {
    const prev = idx > 0 ? sections[idx - 1] : null;
    const label = sec.section || `Section ${idx}`;

    intensityCurve.push({
      section: label,
      tone: sec.tone,
      intensity: sec.intensity,
      bar: "#".repeat(Math.max(1, Math.min(10, Number(sec.intensity) || 1))).padEnd(10, "."),
    });

    if (sec.giant_type) giantTypeCount += 1;
    if (sec.is_pinned) pinnedCount += 1;
    totalPinTravel += Number(sec.pin_travel_vh || 0);

    if (prev) {
      const pair = `${prev.tone}->${sec.tone}`;
      const isDarkTunnel = prev.tone === "dark" && sec.tone === "dark";
      const hasBridgeOrSilent = sec.join_type === "bridge" || prev.intensity <= 3 || sec.intensity <= 3;
      const status = isDarkTunnel && !hasBridgeOrSilent ? "WARN" : "OK";
      joinTable.push({
        from: prev.section,
        to: label,
        tones: pair,
        join_type: sec.join_type,
        intensities: `${prev.intensity}->${sec.intensity}`,
        status,
      });

      if (prev.intensity >= 7 && sec.intensity >= 7) {
        errors.push(`PACING: Consecutive high-intensity sections (>=7): "${prev.section}" (${prev.intensity}) -> "${label}" (${sec.intensity})`);
      }

      if (isDarkTunnel && !hasBridgeOrSilent) {
        warnings.push(`DARK-JOIN: "${prev.section}" -> "${label}" is dark->dark (${prev.intensity}->${sec.intensity}) without bridge join or <=3 silent beat`);
      }

      if (prev.giant_type && sec.giant_type) {
        warnings.push(`GIANT-TYPE-BACK2BACK: "${prev.section}" and "${label}" both use giant display type`);
      }
    }

    // Per-slot effects validation
    const rawEffects = sec.effects ?? [];
    const bySlot = new Map();
    const seenPairs = new Set();

    for (const fx of rawEffects) {
      if (!fx || typeof fx !== "object" || !fx.id || !fx.slot) {
        errors.push(`SLOT: Every effect entry in "${label}" must be an object with { id, slot }`);
        continue;
      }
      const entry = registry.effects[fx.id];
      if (!entry) {
        if (blueprint.custom_effects?.[fx.id]) {
          warnings.push(`CUSTOM-EFFECT: "${fx.id}" in "${label}" is not in the registry; it must be verified at runtime (beats checked by verify step)`);
          continue;
        }
        errors.push(`REGISTRY: Unknown effect "${fx.id}" in "${label}" (declare it under blueprint.custom_effects with a full spec, or use a registry id)`);
        continue;
      }
      if (entry.requires_missing_pack) {
        errors.push(`MISSING-PACK: Effect "${fx.id}" in "${label}" depends on unresolved missing pack (${entry.missing_pack_reason ?? "unspecified"})`);
      }
      for (const plugin of entry.requires?.plugins ?? []) {
        if (!allowedPlugins.has(plugin)) {
          errors.push(`PLUGIN: Effect "${fx.id}" requires disallowed plugin "${plugin}"`);
        }
      }

      if (!bySlot.has(fx.slot)) bySlot.set(fx.slot, []);
      bySlot.get(fx.slot).push(fx.id);

      const sp = setpieceLedger.setpieces.find((s) => s.id === fx.id);
      if (sp) {
        usedSetpieces.push({ section: label, slot: fx.slot, ...sp });
        if (sp.class === "heavy_webgl_3d") heavySetpieces += sp.costToCap;
        if (sp.class === "light_dom") lightSetpieces += sp.costToCap;
      }
    }

    // Per-slot conflict check (conflicts apply within the same DOM slot only)
    for (const [slotName, slotEffectIds] of bySlot.entries()) {
      for (const fxId of slotEffectIds) {
        const entry = registry.effects[fxId];
        if (!entry) continue;
        for (const conflict of entry.conflicts ?? []) {
          if (slotEffectIds.includes(conflict)) {
            const pairKey = `${slotName}:${[fxId, conflict].sort().join("+")}`;
            if (!seenPairs.has(pairKey)) {
              seenPairs.add(pairKey);
              errors.push(`CONFLICT: "${label}" slot "${slotName}" stacks conflicting "${fxId}" + "${conflict}"`);
            }
          }
        }
      }
    }

    // Adjacent repeated non-infrastructure signature effect check
    if (prev) {
      const prevIds = (prev.effects ?? []).map((e) => (typeof e === "string" ? e : e.id));
      const curIds = rawEffects.map((e) => (typeof e === "string" ? e : e.id));
      const overlap = curIds.filter(
        (id) => id !== "lenis-sync" && id !== "sticky-scrub-scene" && prevIds.includes(id),
      );
      if (overlap.length > 0) {
        warnings.push(`REPEAT-EFFECT: "${prev.section}" -> "${label}" repeats [${overlap.join(", ")}]`);
      }
    }
  });

  if (giantTypeCount > tokens.caps.monumentalTypeMax) {
    errors.push(`CAP: giant_type count ${giantTypeCount} exceeds monumentalTypeMax (${tokens.caps.monumentalTypeMax})`);
  }
  if (pinnedCount > tokens.caps.pinnedScenesMax) {
    errors.push(`CAP: pinned scene count ${pinnedCount} exceeds pinnedScenesMax (${tokens.caps.pinnedScenesMax})`);
  }
  if (totalPinTravel > setpieceLedger.globalCaps.pinTravelVhMax) {
    warnings.push(`CAP: total pin_travel_vh (${totalPinTravel}vh) exceeds budget (${setpieceLedger.globalCaps.pinTravelVhMax}vh)`);
  }
  if (heavySetpieces > tokens.caps.setpiece.heavyWebGL3DMax) {
    errors.push(`SETPIECE-CAP: Heavy WebGL/3D count ${heavySetpieces} exceeds max (${tokens.caps.setpiece.heavyWebGL3DMax})`);
  }
  if (lightSetpieces > tokens.caps.setpiece.lightDOMMax) {
    errors.push(`SETPIECE-CAP: Light DOM setpiece count ${lightSetpieces} exceeds max (${tokens.caps.setpiece.lightDOMMax})`);
  }

  // Pacing arc checks (a) peak proximity >= 8 within 3 scenes, (b) missing 1-2 silent beat in content scenes, (c) final scene > 3
  const peakIndices = sections
    .map((s, idx) => ({ idx, section: s.section, intensity: Number(s.intensity || 0) }))
    .filter((s) => s.intensity >= 8);
  for (let i = 1; i < peakIndices.length; i += 1) {
    const a = peakIndices[i - 1];
    const b = peakIndices[i];
    if (b.idx - a.idx <= 3) {
      warnings.push(
        `PACING-PEAK-PROXIMITY: High-intensity peaks (>=8) "${a.section}" (${a.intensity}) and "${b.section}" (${b.intensity}) are only ${b.idx - a.idx} scenes apart (<=3)`,
      );
    }
  }

  const contentSections = sections.filter((s) => s.component !== "Navbar.tsx");
  if (contentSections.length > 0 && !contentSections.some((s) => Number(s.intensity || 0) <= 2)) {
    warnings.push(
      `PACING-NO-SILENT-BEAT: Content sequence has no low-intensity (1-2) rest beat`,
    );
  }

  const finalSec = sections[sections.length - 1];
  if (finalSec && Number(finalSec.intensity || 0) > 3) {
    warnings.push(
      `PACING-FINAL-TOO-HOT: Final scene "${finalSec.section}" has intensity ${finalSec.intensity} (>3; prefer <=3 near-still finish)`,
    );
  }

  const creative = lintCreative(blueprint, loadBands());
  errors.push(...creative.errors);
  warnings.push(...creative.warnings);

  return {
    summary: {
      project: blueprint.project,
      provenance: blueprint.provenance,
      sections: sections.length,
      pinnedCount: `${pinnedCount}/${tokens.caps.pinnedScenesMax}`,
      giantTypeCount: `${giantTypeCount}/${tokens.caps.monumentalTypeMax}`,
      totalPinTravelVh: `${totalPinTravel}/${setpieceLedger.globalCaps.pinTravelVhMax}vh`,
      setpieces: {
        heavy: `${heavySetpieces}/${tokens.caps.setpiece.heavyWebGL3DMax}`,
        light: `${lightSetpieces}/${tokens.caps.setpiece.lightDOMMax}`,
        active: usedSetpieces.map((s) => `${s.id} [${s.class}] @ ${s.section} (${s.slot})`),
      },
    },
    intensityCurve,
    joinTable,
    errors,
    warnings,
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const target = process.argv[2] || path.join(ROOT, "docs/site-blueprint.json");
  const bp = JSON.parse(fs.readFileSync(target, "utf8"));
  const result = lintBlueprint(bp);

  console.log("=== Intensity Curve ===");
  for (const row of result.intensityCurve) {
    console.log(`${row.bar} (${String(row.intensity).padStart(2, " ")}/10) [${row.tone.padEnd(5, " ")}] ${row.section}`);
  }

  console.log("\n=== Tone Join Table ===");
  console.log("From -> To | Tones | Join | Intensities | Status");
  for (const j of result.joinTable) {
    console.log(`${j.from} -> ${j.to} | ${j.tones} | ${j.join_type} | ${j.intensities} | ${j.status}`);
  }

  console.log("\n=== Blueprint Linter Summary ===");
  console.log(JSON.stringify({ ...result.summary, errors: result.errors, warnings: result.warnings }, null, 2));

  if (result.errors.length > 0) process.exit(1);
}
