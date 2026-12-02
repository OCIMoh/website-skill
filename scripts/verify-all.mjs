import { spawnSync } from "node:child_process";

const STEPS = [
  { name: "Blueprint & Pacing Linter", cmd: "node scripts/lint-blueprint.mjs" },
  { name: "Static Pointer & Ledger Checker", cmd: "node scripts/verify-static.mjs" },
  { name: "Motion Code Hygiene Linter", cmd: "node scripts/lint-motion-code.mjs" },
  { name: "Negative Linter Test Fixtures", cmd: "node scripts/test-linter-negative.mjs" },
  { name: "Spring ODE Numerical Unit Test", cmd: "npm run test:spring" },
  { name: "TypeScript Typecheck", cmd: "npm run typecheck" },
  { name: "Playwright Harness (Frames, Video, Perf, A11y)", cmd: "node scripts/verify-playwright.mjs" },
  { name: "Generate Retro-Fit Intent Cards", cmd: "node scripts/generate-intent-cards.mjs" },
  { name: "Build HTML Review Page", cmd: "node scripts/build-review-page.mjs" },
];

for (const step of STEPS) {
  console.log(`\n>>> Running: ${step.name}`);
  const res = spawnSync(step.cmd, { stdio: "inherit", shell: true });
  if (res.status !== 0) {
    console.error(`FAILED at "${step.name}" (exit code ${res.status})`);
    process.exit(res.status ?? 1);
  }
}

console.log("\nALL VERIFICATION & REVIEW GATES PASSED.");
