import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "artifacts", "verify");
const FRAMES_DIR = path.join(OUT_DIR, "frames");
const VIDEO_DIR = path.join(OUT_DIR, "video");
const PORT = 3099;
const BASE_URL = `http://127.0.0.1:${PORT}`;

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(FRAMES_DIR, { recursive: true });
fs.mkdirSync(VIDEO_DIR, { recursive: true });

// Build production bundle with NEXT_PUBLIC_MOTION_DEBUG=1 for harness hooks (gated out of default prod builds)
console.log("Building production Next.js bundle for verification...");
const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
const debugEnv = { ...process.env, NEXT_PUBLIC_MOTION_DEBUG: "1" };
const buildRes = spawnSync(process.execPath, [nextBin, "build"], { cwd: ROOT, stdio: "inherit", env: debugEnv });
if (buildRes.status !== 0) {
  throw new Error(`next build failed with status ${buildRes.status}`);
}

const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
  cwd: ROOT,
  stdio: "ignore",
  env: debugEnv,
});

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function attachObservers(page) {
  await page.addInitScript(() => {
    window.__perfPhase = "load";
    window.__perfMetrics = {
      cls: 0,
      clsEntries: [],
      longTasks: [],
      longTasksLoad: [],
      longTasksScroll: [],
      loafCount: 0,
      loafLoadCount: 0,
      loafScrollCount: 0,
      loafScripts: [],
    };
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            window.__perfMetrics.cls += entry.value;
            window.__perfMetrics.clsEntries.push({
              phase: window.__perfPhase,
              value: Number(entry.value.toFixed(4)),
              time: Math.round(entry.startTime),
              sources: (entry.sources || []).map((s) => ({
                node: s.node ? `${s.node.tagName}.${String(s.node.className || "").slice(0, 45)}` : "null",
                prev: s.previousRect ? [Math.round(s.previousRect.x), Math.round(s.previousRect.y), Math.round(s.previousRect.width), Math.round(s.previousRect.height)] : null,
                curr: s.currentRect ? [Math.round(s.currentRect.x), Math.round(s.currentRect.y), Math.round(s.currentRect.width), Math.round(s.currentRect.height)] : null,
              })),
            });
          }
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const dur = Math.round(entry.duration);
          window.__perfMetrics.longTasks.push(dur);
          if (window.__perfPhase === "scroll") window.__perfMetrics.longTasksScroll.push(dur);
          else window.__perfMetrics.longTasksLoad.push(dur);
        }
      }).observe({ type: "longtask", buffered: true });
    } catch {}
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.__perfMetrics.loafCount += 1;
          if (window.__perfPhase === "scroll") window.__perfMetrics.loafScrollCount += 1;
          else window.__perfMetrics.loafLoadCount += 1;
          for (const s of entry.scripts || []) {
            window.__perfMetrics.loafScripts.push({
              phase: window.__perfPhase,
              duration: Math.round(s.duration),
              invokerType: s.invokerType || "",
              invoker: String(s.invoker || "").slice(0, 80),
              sourceURL: String(s.sourceURL || "").split("/").slice(-2).join("/"),
              sourceFunctionName: s.sourceFunctionName || "(anon)",
            });
          }
        }
      }).observe({ type: "long-animation-frame", buffered: true });
    } catch {}
  });
}

async function measureRelativeFps(page, durationMs = 1200) {
  return page.evaluate(async (ms) => {
    return new Promise((resolve) => {
      let frames = 0;
      const start = performance.now();
      function step(now) {
        frames += 1;
        if (now - start >= ms) {
          resolve(Number(((frames * 1000) / (now - start)).toFixed(1)));
        } else {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    });
  }, durationMs);
}

const blueprint = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/site-blueprint.json"), "utf8"));

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch({ headless: true });

  // 1. Test ?progress=0.4 deterministic startup param
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE_URL}/?progress=0.4`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => Boolean(window.__motion));
    await page.waitForTimeout(450);
    const ratio = await page.evaluate(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return window.scrollY / Math.max(1, max);
    });
    assert.ok(ratio > 0.3 && ratio < 0.5, `Expected ?progress=0.4 near 0.4, got ${ratio}`);
    await ctx.close();
  }

  // 1b. Clean performance pass (NO screenshots, NO video) + default-motion axe-core audit
  const cleanCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const cleanPage = await cleanCtx.newPage();
  const cleanErrors = [];
  await attachObservers(cleanPage);
  cleanPage.on("console", (msg) => {
    if (msg.type() === "error") cleanErrors.push(msg.text());
  });
  cleanPage.on("pageerror", (err) => cleanErrors.push(String(err)));

  await cleanPage.goto(BASE_URL, { waitUntil: "networkidle" });
  await cleanPage.waitForFunction(() => Boolean(window.__motion));
  await cleanPage.waitForTimeout(1600);

  // Switch phase from load to scroll cleanly
  await cleanPage.evaluate(() => {
    window.__perfPhase = "scroll";
  });
  for (let i = 0; i <= 24; i += 1) {
    await cleanPage.evaluate((r) => window.__motion.scrollToProgress(r), i / 24);
    await cleanPage.waitForTimeout(80);
  }
  await cleanPage.evaluate(() => window.__motion.scrollToProgress(0));
  await cleanPage.waitForTimeout(200);

  const cleanPerf = await cleanPage.evaluate(() => window.__perfMetrics);
  const cleanRelativeFps = await measureRelativeFps(cleanPage, 800);

  // Default (non-reduced) motion axe-core audit
  await cleanPage.addScriptTag({ path: path.join(ROOT, "node_modules/axe-core/axe.min.js") });
  const defaultAxe = await cleanPage.evaluate(async () => {
    return window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa"] });
  });
  const defaultAxeSerious = defaultAxe.violations.filter((v) =>
    ["serious", "critical"].includes(v.impact),
  );
  if (defaultAxeSerious.length > 0) {
    console.error(
      "DEFAULT_AXE_VIOLATIONS_DETAIL:",
      JSON.stringify(
        defaultAxeSerious.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.slice(0, 8).map((n) => ({
            target: n.target,
            html: n.html.slice(0, 160),
            summary: n.failureSummary,
          })),
        })),
        null,
        2,
      ),
    );
  }
  assert.equal(
    defaultAxeSerious.length,
    0,
    `Default-motion axe-core found serious/critical violations: ${JSON.stringify(defaultAxeSerious.map((v) => v.id))}`,
  );
  assert.equal(cleanErrors.length, 0, `Clean perf console errors: ${JSON.stringify(cleanErrors)}`);
  assert.ok(cleanPerf.cls < 0.1, `Clean perf CLS ${cleanPerf.cls} exceeded 0.1`);

  const loadLongTaskMax = Math.max(0, ...cleanPerf.longTasksLoad);
  const scrollLongTaskMax = Math.max(0, ...cleanPerf.longTasksScroll);
  assert.ok(loadLongTaskMax <= 500, `Clean load longTaskMaxMs ${loadLongTaskMax} exceeded 500ms`);
  assert.ok(scrollLongTaskMax <= 300, `Clean scroll longTaskMaxMs ${scrollLongTaskMax} exceeded 300ms`);

  const summarizeCulprits = (phase) =>
    [...cleanPerf.loafScripts]
      .filter((s) => s.phase === phase)
      .sort((a, b) => b.duration - a.duration)
      .slice(0, 5);

  await cleanCtx.close();

  // 2. Desktop sweep: ScrollTrigger assertions, progress 0/.25/.5/.75/1 frames, video, CLS/LongTask/FPS
  const consoleErrors = [];
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: VIDEO_DIR, size: { width: 1280, height: 720 } },
  });
  const page = await desktopCtx.newPage();
  await attachObservers(page);
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__motion));
  await page.waitForTimeout(1600); // Allow hero intro settle

  const triggers = await page.evaluate(() => window.__motion.getTriggers());
  const expectedIds = blueprint.sections.map((s) => s.triggerId).filter(Boolean);
  for (const id of expectedIds) {
    const found = triggers.find((t) => t.id === id);
    assert.ok(found, `Missing expected ScrollTrigger id "${id}"`);
    assert.ok(found.end > found.start, `Trigger "${id}" must have end > start`);
    assert.equal(found.pin, false, `Trigger "${id}" must use CSS sticky, never pin:true`);
  }

  // Validate pinned/scrubbed section travel against blueprint within ±35vh layout tolerance
  for (const sec of blueprint.sections.filter((s) => s.pin_travel_vh > 0 && s.triggerId)) {
    const t = triggers.find((tr) => tr.id === sec.triggerId);
    const actualVh = Math.round((t.travelPx / 900) * 100);
    assert.ok(
      Math.abs(actualVh - sec.pin_travel_vh) <= 35,
      `Trigger "${sec.triggerId}" travelPx ${actualVh}vh drifted from blueprint ${sec.pin_travel_vh}vh`,
    );
  }

  // Capture frames at 0, 0.25, 0.5, 0.75, 1.0 for each sticky/scrubbed scene
  const scrubScenes = ["hero-scroll", "macro-scroll", "ring-scroll"];
  const steps = [0, 0.25, 0.5, 0.75, 1.0];
  for (const sceneId of scrubScenes) {
    for (const p of steps) {
      await page.evaluate(
        ([id, prog]) => window.__motion.scrollToTriggerProgress(id, prog),
        [sceneId, p],
      );
      await page.waitForTimeout(220);
      await page.screenshot({
        path: path.join(FRAMES_DIR, `${sceneId}_p-${String(p).replace(".", "_")}.png`),
      });
    }
  }

  // Capture mid-state frames for remaining scenes (Manifesto, Footprints, ContactSheet, StudioWall, ClosingAct)
  const midTargets = [
    { name: "manifesto-mid", selector: "main > section:nth-of-type(2)", ratio: 0.2 },
    { name: "footprints-mid", selector: "#lineup", ratio: 0.2 },
    { name: "contactsheet-mid", selector: '[aria-label="Studio contact sheet"]', ratio: 0.1 },
    { name: "studiowall-mid", selector: "#studies", ratio: 0.35 },
    { name: "closingact-mid", selector: "#specs", ratio: 0.45 },
  ];
  for (const target of midTargets) {
    await page.evaluate(({ selector, ratio }) => {
      const el = document.querySelector(selector);
      if (!el) throw new Error(`Missing mid-state target selector: ${selector}`);
      const rect = el.getBoundingClientRect();
      const targetY = window.scrollY + rect.top + Math.max(0, (rect.height - window.innerHeight) * ratio);
      window.__motion.scrollToY(targetY);
    }, target);
    await page.waitForTimeout(450);
    await page.screenshot({
      path: path.join(FRAMES_DIR, `${target.name}.png`),
    });
  }

  // Full-page strip screenshot (reset to top first)
  await page.evaluate(() => window.__motion.scrollToProgress(0));
  await page.waitForTimeout(300);
  await page.screenshot({
    path: path.join(FRAMES_DIR, "full-page-strip.png"),
    fullPage: true,
  });

  // Verify OrderDrawer modal opens from button click, settles, and closes cleanly on Escape
  await page.getByRole("button", { name: /Order Flagship/i }).click();
  await page.waitForSelector('[role="dialog"]', { state: "visible", timeout: 5000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(FRAMES_DIR, "modal-open.png") });
  await page.keyboard.press("Escape");
  await page.waitForSelector('[role="dialog"]', { state: "detached", timeout: 5000 });

  // Record smooth sweep for review video
  for (let i = 0; i <= 24; i += 1) {
    await page.evaluate((r) => window.__motion.scrollToProgress(r), i / 24);
    await page.waitForTimeout(140);
  }

  const desktopPerf = await page.evaluate(() => window.__perfMetrics);
  const desktopRelativeFps = await measureRelativeFps(page, 800);
  const desktopOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  if (desktopPerf.cls >= 0.1) {
    console.error("CLS_DEBUG_ENTRIES:", JSON.stringify(desktopPerf.clsEntries, null, 2));
  }
  assert.equal(desktopOverflow, false, "Desktop horizontal overflow detected");
  assert.ok(desktopPerf.cls < 0.1, `Desktop CLS ${desktopPerf.cls} exceeded 0.1`);

  const videoHandle = page.video();
  await desktopCtx.close();
  const recordedVideoPath = videoHandle ? await videoHandle.path() : null;

  // Rename recorded video to a stable path
  const finalVideoPath = path.join(VIDEO_DIR, "keyboardy-sweep.webm");
  if (recordedVideoPath && fs.existsSync(recordedVideoPath)) {
    fs.renameSync(recordedVideoPath, finalVideoPath);
  }

  // 3. Reduced-Motion + axe-core audit
  const reducedCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const reducedPage = await reducedCtx.newPage();
  const reducedErrors = [];
  reducedPage.on("console", (msg) => {
    if (msg.type() === "error") reducedErrors.push(msg.text());
  });
  reducedPage.on("pageerror", (err) => {
    reducedErrors.push(`PAGEERROR: ${err.message}`);
  });
  await reducedPage.goto(BASE_URL, { waitUntil: "load" });
  try {
    await reducedPage.waitForFunction(() => Boolean(window.__motion), { timeout: 15000 });
  } catch (err) {
    console.error("REDUCED_ERRORS_AT_TIMEOUT:", JSON.stringify(reducedErrors));
    throw err;
  }
  await reducedPage.waitForTimeout(500);

  const reducedTriggers = await reducedPage.evaluate(() => window.__motion.getTriggers());
  for (const blocked of ["hero-scroll", "macro-scroll", "ring-scroll"]) {
    assert.ok(
      !reducedTriggers.some((t) => t.id === blocked),
      `Trigger "${blocked}" should be disabled under prefers-reduced-motion: reduce`,
    );
  }

  await reducedPage.screenshot({ path: path.join(FRAMES_DIR, "reduced-motion-hero.png") });
  await reducedPage.addScriptTag({
    path: path.join(ROOT, "node_modules/axe-core/axe.min.js"),
  });
  const axeResult = await reducedPage.evaluate(async () => {
    return window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa"] });
  });
  const seriousOrCritical = axeResult.violations.filter((v) =>
    ["serious", "critical"].includes(v.impact),
  );
  if (seriousOrCritical.length > 0) {
    console.error(
      "AXE_VIOLATIONS_DETAIL:",
      JSON.stringify(
        seriousOrCritical.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.slice(0, 6).map((n) => ({
            target: n.target,
            html: n.html.slice(0, 160),
            summary: n.failureSummary,
          })),
        })),
        null,
        2,
      ),
    );
  }
  assert.equal(
    seriousOrCritical.length,
    0,
    `axe-core found serious/critical violations: ${JSON.stringify(seriousOrCritical.map((v) => v.id))}`,
  );
  await reducedCtx.close();

  // 4. Mobile (390x844) + 4x CPU throttling check
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const mobilePage = await mobileCtx.newPage();
  await attachObservers(mobilePage);
  mobilePage.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  const cdp = await mobileCtx.newCDPSession(mobilePage);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

  await mobilePage.goto(BASE_URL, { waitUntil: "networkidle" });
  await mobilePage.waitForFunction(() => Boolean(window.__motion));
  await mobilePage.waitForTimeout(900);
  await mobilePage.evaluate(() => window.__motion.scrollToProgress(0.45));
  await mobilePage.waitForTimeout(450);
  await mobilePage.screenshot({ path: path.join(FRAMES_DIR, "mobile-390x844-mid.png") });

  const mobilePerf = await mobilePage.evaluate(() => window.__perfMetrics);
  const mobileRelativeFps = await measureRelativeFps(mobilePage, 800);
  const mobileOverflow = await mobilePage.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  assert.equal(mobileOverflow, false, "Mobile horizontal overflow detected");
  assert.ok(mobilePerf.cls < 0.1, `Mobile CLS ${mobilePerf.cls} exceeded 0.1`);
  await mobileCtx.close();

  await browser.close();

  assert.equal(consoleErrors.length, 0, `Console errors observed: ${JSON.stringify(consoleErrors)}`);
  assert.equal(reducedErrors.length, 0, `Reduced-motion console errors: ${JSON.stringify(reducedErrors)}`);

  const report = {
    status: "PASS",
    url: BASE_URL,
    scrollTriggersVerified: triggers,
    framesCaptured: fs.readdirSync(FRAMES_DIR).length,
    videoCaptured: fs.existsSync(finalVideoPath) ? path.relative(ROOT, finalVideoPath) : null,
    cleanPerfNoScreenshotsNoVideo: {
      cls: Number(cleanPerf.cls.toFixed(4)),
      clsSources: cleanPerf.clsEntries,
      loadPhase: {
        longTaskCount: cleanPerf.longTasksLoad.length,
        longTaskMaxMs: loadLongTaskMax,
        thresholdMs: 500,
        loafCount: cleanPerf.loafLoadCount,
        topCulprits: summarizeCulprits("load"),
      },
      scrollPhase: {
        longTaskCount: cleanPerf.longTasksScroll.length,
        longTaskMaxMs: scrollLongTaskMax,
        thresholdMs: 300,
        loafCount: cleanPerf.loafScrollCount,
        topCulprits: summarizeCulprits("scroll"),
      },
      relativeSoftwareGlFps: `${cleanRelativeFps} fps (headless software-GL relative only)`,
    },
    desktopCapturePass: {
      cls: Number(desktopPerf.cls.toFixed(4)),
      longTaskCount: desktopPerf.longTasks.length,
      longTaskMaxMs: Math.max(0, ...desktopPerf.longTasks),
      loafCount: desktopPerf.loafCount,
      relativeSoftwareGlFps: `${desktopRelativeFps} fps (during screenshot/video capture)`,
    },
    mobile390x844_4xCPU: {
      cls: Number(mobilePerf.cls.toFixed(4)),
      longTaskCount: mobilePerf.longTasks.length,
      longTaskMaxMs: Math.max(0, ...mobilePerf.longTasks),
      loafCount: mobilePerf.loafCount,
      relativeSoftwareGlFps: `${mobileRelativeFps} fps (4x CPU throttled software-GL relative only)`,
    },
    axeAudits: {
      defaultMotion: {
        seriousOrCritical: defaultAxeSerious.length,
        totalViolations: defaultAxe.violations.length,
      },
      reducedMotion: {
        seriousOrCritical: seriousOrCritical.length,
        totalViolations: axeResult.violations.length,
      },
      needsRealDeviceCheck: [
        "Actual hardware WebGL shader GPU frame times (Mac/iPhone/mid-range Android)",
        "Lenis native wheel/trackpad vs touch momentum feel",
        "Safari/iOS backdrop-filter & SVG portal rendering at 120Hz",
        "Cloudflare-blocked Codrops article prose links tagged snippet-only",
      ],
    },
  };

  fs.writeFileSync(path.join(OUT_DIR, "report.json"), JSON.stringify(report, null, 2));
  console.log("=== Playwright Verification Report ===");
  console.log(JSON.stringify(report, null, 2));
} finally {
  server.kill();
}
