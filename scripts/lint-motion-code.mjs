import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();

export function lintMotionSource(filePath, content) {
  const errors = [];
  const rel = filePath.startsWith(ROOT) ? path.relative(ROOT, filePath) : filePath;

  // Rule 1: Forbidden layout property animations inside GSAP tweens
  const gsapCallRegex = /gsap\.(?:to|from|fromTo|quickTo)\s*\([\s\S]{0,400}?\)/g;
  const layoutProps = ["width", "height", "top", "left", "margin", "padding", "fontWeight", "letterSpacing"];
  for (const match of content.matchAll(gsapCallRegex)) {
    const snippet = match[0];
    for (const prop of layoutProps) {
      const propRegex = new RegExp(`(?:[{,\\s])${prop}\\s*:`);
      if (propRegex.test(snippet)) {
        errors.push(`LAYOUT-PROP (${rel}): GSAP animates layout property "${prop}" — use transform/opacity/clip-path only`);
      }
    }
  }

  // Rule 2: No gsap.pin: true in src/ components (must use CSS position: sticky outer tracks)
  if (/pin\s*:\s*true/.test(content)) {
    errors.push(`PIN-TRUE (${rel}): Disallowed "pin: true" — use CSS position: sticky outer tracks`);
  }

  // Rule 3: No extra requestAnimationFrame loops in motion components (must attach to gsap.ticker)
  if (/requestAnimationFrame\s*\(/.test(content) && !rel.includes("spring.ts")) {
    errors.push(`EXTRA-RAF (${rel}): Raw requestAnimationFrame() found — use single gsap.ticker loop`);
  }

  const normalizedRel = rel.replaceAll("\\", "/");
  // Rule 4: Any animated src/components/* using gsap must declare reduced-motion fallback
  if (
    normalizedRel.includes("components/") &&
    normalizedRel.endsWith(".tsx") &&
    /from\s+["']gsap["']/.test(content) &&
    !/prefers-reduced-motion/.test(content) &&
    !/prefersReducedMotion/.test(content)
  ) {
    errors.push(`REDUCED-MOTION (${rel}): Component uses GSAP without a prefers-reduced-motion check`);
  }

  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dirs = [path.join(ROOT, "src/components"), path.join(ROOT, "src/lib"), path.join(ROOT, "lib/motion")];
  const allErrors = [];
  let filesScanned = 0;

  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir)) {
      if (!entry.endsWith(".ts") && !entry.endsWith(".tsx")) continue;
      const full = path.join(dir, entry);
      filesScanned += 1;
      allErrors.push(...lintMotionSource(full, fs.readFileSync(full, "utf8")));
    }
  }

  console.log(JSON.stringify({ filesScanned, errorCount: allErrors.length, errors: allErrors }, null, 2));
  if (allErrors.length > 0) process.exit(1);
}
