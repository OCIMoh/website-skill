import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];
let checkedLinks = 0;
let checkedTokens = 0;
let checkedRefs = 0;
let checkedScripts = 0;

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_~()[\].:,/=+>↔—]/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function getHeadings(mdPath) {
  const lines = fs.readFileSync(mdPath, "utf8").split(/\r?\n/);
  const slugs = new Set();
  for (const line of lines) {
    const m = line.match(/^#{1,6}\s+(.+)$/);
    if (m) slugs.add(slugifyHeading(m[1]));
  }
  return slugs;
}

const IGNORED_UNRESOLVED = new Set([
  "effect-restoration.md",
  "image-planes.md",
  "initialization.md",
  "motion-philosophies.md",
  "art-direction-grids-and-metaphors.md",
]);

function walkMarkdownFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "_archive") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdownFiles(full, out);
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

// 1. Check markdown links across .agent/skills and docs/
const mdFiles = [
  ...walkMarkdownFiles(path.join(ROOT, ".agent/skills")),
  ...walkMarkdownFiles(path.join(ROOT, "docs")),
  path.join(ROOT, "AGENTS.md"),
];

const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
for (const file of mdFiles) {
  const relFile = path.relative(ROOT, file);
  const content = fs.readFileSync(file, "utf8");
  for (const match of content.matchAll(linkRegex)) {
    const target = match[1].trim();
    if (/^(https?:|mailto:|#)/i.test(target)) continue;
    const cleanTarget = target.split("#")[0];
    if (!cleanTarget) continue;
    const baseName = path.basename(cleanTarget);
    if (IGNORED_UNRESOLVED.has(baseName)) continue;
    checkedLinks += 1;
    const resolved = cleanTarget.startsWith("/")
      ? path.join(ROOT, cleanTarget)
      : path.resolve(path.dirname(file), cleanTarget);
    if (!fs.existsSync(resolved)) {
      errors.push(`BROKEN-LINK in ${relFile}: "${target}" -> missing ${path.relative(ROOT, resolved)}`);
    }
  }

  // Check backticked .agent/skills/* and references/* paths in SKILL.md files
  if (file.endsWith("SKILL.md")) {
    const backtickPaths = content.matchAll(/`(\.agent\/skills\/[^`]+\.(?:md|json|py))`/g);
    for (const bpMatch of backtickPaths) {
      const p = bpMatch[1];
      checkedLinks += 1;
      if (!fs.existsSync(path.join(ROOT, p))) {
        errors.push(`BROKEN-SKILL-PATH in ${relFile}: "${p}" does not exist`);
      }
    }
  }
}

// 2. Check registry anchors, token refs, and REF ledger entries
const tokens = JSON.parse(
  fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/motion-tokens.json"), "utf8"),
);
const registry = JSON.parse(
  fs.readFileSync(path.join(ROOT, ".agent/skills/web-06-motion/references/effects.registry.json"), "utf8"),
);
const ledgerText = fs.readFileSync(path.join(ROOT, "refs/ledger.yaml"), "utf8");
const ledgerIds = new Set([...ledgerText.matchAll(/id:\s*(REF-[A-Z0-9-]+)/g)].map((m) => m[1]));

function resolveToken(dotPath) {
  const parts = dotPath.replace(/^tokens\./, "").split(".");
  let cur = tokens;
  for (const part of parts) {
    if (cur == null || !(part in cur)) return undefined;
    cur = cur[part];
  }
  return cur;
}

const headingCache = new Map();
for (const [fxId, entry] of Object.entries(registry.effects)) {
  // Anchor check
  const [anchorFile, anchorHash] = (entry.anchor || "").split("#");
  const fullAnchorPath = path.join(ROOT, anchorFile);
  checkedLinks += 1;
  if (!anchorFile || !fs.existsSync(fullAnchorPath)) {
    errors.push(`REGISTRY-ANCHOR: Effect "${fxId}" file missing: "${anchorFile}"`);
  } else if (anchorHash) {
    if (!headingCache.has(fullAnchorPath)) {
      headingCache.set(fullAnchorPath, getHeadings(fullAnchorPath));
    }
    if (!headingCache.get(fullAnchorPath).has(anchorHash)) {
      errors.push(`REGISTRY-HEADING: Effect "${fxId}" heading anchor "#${anchorHash}" not found in "${anchorFile}"`);
    }
  }

  // Token param refs check
  for (const [paramKey, paramVal] of Object.entries(entry.params ?? {})) {
    if (typeof paramVal === "string" && paramVal.startsWith("tokens.")) {
      checkedTokens += 1;
      if (resolveToken(paramVal) === undefined) {
        errors.push(`TOKEN-REF: Effect "${fxId}" param "${paramKey}" references missing token "${paramVal}"`);
      }
    }
  }

  // Ledger REF ID check
  for (const refId of entry.ref_ids ?? []) {
    checkedRefs += 1;
    if (!ledgerIds.has(refId)) {
      errors.push(`LEDGER-REF: Effect "${fxId}" references missing ledger ID "${refId}" in refs/ledger.yaml`);
    }
  }
}

// 3. Check script paths in package.json exist on disk
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
for (const [name, cmd] of Object.entries(pkg.scripts ?? {})) {
  for (const m of cmd.matchAll(/scripts\/[A-Za-z0-9_.-]+/g)) {
    checkedScripts += 1;
    if (!fs.existsSync(path.join(ROOT, m[0]))) {
      errors.push(`SCRIPT-PATH: package.json script "${name}" points to missing file "${m[0]}"`);
    }
  }
}

// 4. Fail on external host URLs in src/ (Google Fonts, CDNs, unvendored remote assets)
let checkedSrcFiles = 0;
const srcRoot = path.join(ROOT, "src");
function walkSrc(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkSrc(full));
    else if (/\.(ts|tsx|js|jsx|css|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}
if (fs.existsSync(srcRoot)) {
  for (const filePath of walkSrc(srcRoot)) {
    checkedSrcFiles += 1;
    const text = fs.readFileSync(filePath, "utf8");
    const rel = path.relative(ROOT, filePath);
    for (const m of text.matchAll(/https?:\/\/([A-Za-z0-9.-]+)/g)) {
      const host = m[1].toLowerCase();
      if (host === "www.w3.org") continue;
      errors.push(`EXTERNAL-HOST: Disallowed external host "${host}" in "${rel}" (${m[0]})`);
    }
  }
}

console.log(
  JSON.stringify(
    {
      checkedLinks,
      checkedTokens,
      checkedRefs,
      checkedScripts,
      checkedSrcFiles,
      errorCount: errors.length,
      errors,
    },
    null,
    2,
  ),
);

if (errors.length > 0) process.exit(1);
