import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { lintBlueprint, loadMotionConfigs } from "./lint-blueprint.mjs";
import { lintMotionSource } from "./lint-motion-code.mjs";

const configs = loadMotionConfigs();
const validBp = JSON.parse(fs.readFileSync(path.join(process.cwd(), "docs/site-blueprint.json"), "utf8"));
const clone = (o) => JSON.parse(JSON.stringify(o));

// 1. Consecutive high-intensity sections >= 7
{
  const bp = clone(validBp);
  bp.sections[2].intensity = 8; // Manifesto after Hero (8)
  const res = lintBlueprint(bp, configs);
  assert.ok(res.errors.some((e) => e.startsWith("PACING:")), "Expected PACING error");
}

// 2. Dark -> dark join without bridge or silent beat
{
  const bp = clone(validBp);
  bp.sections[2].tone = "dark";
  bp.sections[2].intensity = 5;
  bp.sections[2].join_type = "hard";
  const res = lintBlueprint(bp, configs);
  assert.ok(res.warnings.some((w) => w.startsWith("DARK-JOIN:")), "Expected DARK-JOIN warning");
}

// 3. Repeated signature effect on adjacent section
{
  const bp = clone(validBp);
  bp.sections[3].effects.push({ id: "kinetic-ink-fill", slot: "subcopy" });
  const res = lintBlueprint(bp, configs);
  assert.ok(res.warnings.some((w) => w.startsWith("REPEAT-EFFECT:")), "Expected REPEAT-EFFECT warning");
}

// 4. Giant type > 2 and back-to-back giant type
{
  const bp = clone(validBp);
  bp.sections[2].giant_type = true;
  const res = lintBlueprint(bp, configs);
  assert.ok(res.errors.some((e) => e.includes("monumentalTypeMax")), "Expected monumentalTypeMax error");
  assert.ok(res.warnings.some((w) => w.startsWith("GIANT-TYPE-BACK2BACK:")), "Expected GIANT-TYPE-BACK2BACK warning");
}

// 5. Total pin travel > 700vh & pinned scenes > 2
{
  const bp = clone(validBp);
  bp.sections[1].is_pinned = true;
  bp.sections[4].pin_travel_vh = 600;
  const res = lintBlueprint(bp, configs);
  assert.ok(res.errors.some((e) => e.includes("pinnedScenesMax")), "Expected pinnedScenesMax error");
  assert.ok(res.warnings.some((w) => w.includes("pin_travel_vh")), "Expected pin_travel_vh warning");
}

// 6. Missing slot field on effect entry
{
  const bp = clone(validBp);
  bp.sections[0].effects = ["lenis-sync"];
  const res = lintBlueprint(bp, configs);
  assert.ok(res.errors.some((e) => e.startsWith("SLOT:")), "Expected SLOT error");
}

// 7. Same-slot conflict error vs different-slot allowed
{
  const bp = clone(validBp);
  bp.sections[1].effects = [
    { id: "masked-text-reveal", slot: "same-headline" },
    { id: "typewriter", slot: "same-headline" },
  ];
  const badRes = lintBlueprint(bp, configs);
  assert.ok(badRes.errors.some((e) => e.startsWith("CONFLICT:")), "Expected CONFLICT on same slot");

  const splitBp = clone(validBp);
  splitBp.sections[1].effects = [
    { id: "masked-text-reveal", slot: "hero-h1" },
    { id: "typewriter", slot: "hero-eyebrow" },
  ];
  const splitRes = lintBlueprint(splitBp, configs);
  assert.equal(splitRes.errors.filter((e) => e.startsWith("CONFLICT:")).length, 0, "Different slots must not conflict");
}

// 8. Unknown effect ID & requires_missing_pack error
{
  const bp = clone(validBp);
  bp.sections[0].effects.push({ id: "made-up-fx", slot: "x" });
  bp.sections[0].effects.push({ id: "count-up", slot: "y" });
  const res = lintBlueprint(bp, configs);
  assert.ok(res.errors.some((e) => e.startsWith("REGISTRY:")), "Expected REGISTRY error");
  assert.ok(res.errors.some((e) => e.startsWith("MISSING-PACK:")), "Expected MISSING-PACK error");
}

// 9. Heavy (>1) & Light (>2) setpiece cap enforcement
{
  const bp = clone(validBp);
  bp.sections[3].effects.push({ id: "spiral-gallery", slot: "carousel" }); // 2nd heavy
  bp.sections[5].effects.push({ id: "jelly-scroll", slot: "wall" }); // 2nd light
  bp.sections[8].effects.push({ id: "gravity-page", slot: "footer" }); // 3rd light
  const res = lintBlueprint(bp, configs);
  assert.ok(res.errors.some((e) => e.includes("Heavy WebGL/3D count")), "Expected heavy setpiece cap error");
  assert.ok(res.errors.some((e) => e.includes("Light DOM setpiece count")), "Expected light setpiece cap error");
}

// 10. Code linter negative fixtures (layout prop, pin:true, extra RAF, missing reduced-motion)
{
  const badCode = `
    import gsap from "gsap";
    gsap.to(".box", { left: 100, width: 200 });
    ScrollTrigger.create({ pin: true });
    requestAnimationFrame(loop);
  `;
  const codeErrors = lintMotionSource("src/components/BadFixture.tsx", badCode);
  assert.ok(codeErrors.some((e) => e.startsWith("LAYOUT-PROP")), "Expected LAYOUT-PROP error");
  assert.ok(codeErrors.some((e) => e.startsWith("PIN-TRUE")), "Expected PIN-TRUE error");
  assert.ok(codeErrors.some((e) => e.startsWith("EXTRA-RAF")), "Expected EXTRA-RAF error");
  assert.ok(codeErrors.some((e) => e.startsWith("REDUCED-MOTION")), "Expected REDUCED-MOTION error");
}

console.log("OK: All 10 negative linter & code-hygiene fixtures triggered as expected.");
