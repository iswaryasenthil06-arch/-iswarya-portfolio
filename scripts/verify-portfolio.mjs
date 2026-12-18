import { chromium } from "playwright";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT || 3100);
const URL = process.env.PORTFOLIO_URL || `http://127.0.0.1:${PORT}`;
const OUT_DIR =
  process.env.SCREENSHOT_DIR ||
  "C:\\Users\\admin\\.gemini\\antigravity\\brain\\a50cd428-fdd1-4305-868a-53a6496043bb\\scratch";

fs.mkdirSync(OUT_DIR, { recursive: true });

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for server at ${url}`);
}

async function run() {
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
  });

  server.stdout.on("data", (d) => process.stdout.write(`[next] ${d}`));
  server.stderr.on("data", (d) => process.stderr.write(`[next] ${d}`));

  let browser;
  try {
    await waitForServer(URL);
    console.log("Server ready at", URL);

    browser = await chromium.launch({ headless: true });
    const errors = [];

    // 1. Desktop 1440x900
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await desktopCtx.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
    });
    page.on("pageerror", (err) => {
      errors.push(`pageerror: ${err.message}`);
    });

    await page.goto(URL, { waitUntil: "load" });
    await page.waitForTimeout(900);

    const desktopOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    await page.screenshot({
      path: path.join(OUT_DIR, "desktop-hero.png"),
      fullPage: false,
    });

    // Verify sound toggle button & video state
    const soundBtn = page.locator(
      'button[aria-label*="introduction voice audio"]'
    );
    const initialPlaybackRate = await page.evaluate(
      () => document.querySelector("#hero video")?.playbackRate
    );
    const initialMuted = await page.evaluate(
      () => document.querySelector("#hero video")?.muted
    );
    await soundBtn.click();
    const afterToggleMuted = await page.evaluate(
      () => document.querySelector("#hero video")?.muted
    );

    // Scroll to About and check hero video pause
    await page.evaluate(() => {
      document.getElementById("about")?.scrollIntoView({ behavior: "instant" });
    });
    await page.waitForTimeout(550);
    const pausedInAbout = await page.evaluate(
      () => document.querySelector("#hero video")?.paused
    );
    await page.screenshot({
      path: path.join(OUT_DIR, "desktop-about.png"),
      fullPage: false,
    });

    // Flip ID card via keyboard Enter
    const idCard = page.locator('[aria-label*="Developer ID card"]');
    await idCard.focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(500);
    const idFlipped = await idCard.getAttribute("aria-pressed");
    await page.screenshot({
      path: path.join(OUT_DIR, "desktop-about-flipped.png"),
      fullPage: false,
    });

    // Scroll back to hero and check resume
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(550);
    const resumedInHero = await page.evaluate(
      () => document.querySelector("#hero video")?.paused
    );
    const resumedPlaybackRate = await page.evaluate(
      () => document.querySelector("#hero video")?.playbackRate
    );

    // Visit Skills, Work, Certifications, Experience, Contact
    for (const sec of ["skills", "work", "certifications", "experience", "contact"]) {
      await page.evaluate((id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }, sec);
      await page.waitForTimeout(600);
      await page.screenshot({
        path: path.join(OUT_DIR, `desktop-${sec}.png`),
        fullPage: false,
      });
    }

    const resumeResponse = await desktopCtx.request.get(`${URL}/Iswaryasenthil.pdf`);
    const achievementsCount = await page.locator("#achievements").count();
    const edubloomGithubHref = await page
      .locator('a[href="https://github.com/iswaryasenthil06-arch/EduBloom-AI"]')
      .first()
      .getAttribute("href");

    // 2. Mobile 390x844
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const mPage = await mobileCtx.newPage();
    mPage.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`mobile console.error: ${msg.text()}`);
    });
    mPage.on("pageerror", (err) => {
      errors.push(`mobile pageerror: ${err.message}`);
    });

    await mPage.goto(URL, { waitUntil: "load" });
    await mPage.waitForTimeout(800);
    const mobileOverflow = await mPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    await mPage.screenshot({
      path: path.join(OUT_DIR, "mobile-hero.png"),
      fullPage: false,
    });

    // Open mobile menu
    await mPage.locator('button:has-text("Menu")').click();
    await mPage.waitForTimeout(450);
    await mPage.screenshot({
      path: path.join(OUT_DIR, "mobile-menu.png"),
      fullPage: false,
    });

    const contactLinkedInCount = await page
      .locator('#contact a[href="https://linkedin.com/in/iswarya-s-467933363"][target="_blank"][rel="noopener noreferrer"]')
      .count();

    const report = {
      desktopOverflow,
      mobileOverflow,
      video: {
        initialMuted,
        afterToggleMuted,
        initialPlaybackRate,
        pausedInAbout,
        resumedInHero,
        resumedPlaybackRate,
      },
      idFlipped,
      achievementsCount,
      edubloomGithubHref,
      contactLinkedInCount,
      resumeStatus: resumeResponse.status(),
      errors,
    };

    console.log(JSON.stringify(report, null, 2));
    if (
      errors.length > 0 ||
      desktopOverflow.scrollWidth !== desktopOverflow.innerWidth ||
      mobileOverflow.scrollWidth !== mobileOverflow.innerWidth ||
      resumeResponse.status() !== 200 ||
      achievementsCount !== 0
    ) {
      process.exitCode = 1;
    }
  } finally {
    await browser?.close().catch(() => {});
    server.kill("SIGKILL");
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
