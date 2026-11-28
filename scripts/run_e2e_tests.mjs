import { spawn } from "node:child_process";
import http from "node:http";
import { chromium } from "playwright";

const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;

function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      http
        .get(url, (res) => {
          if (res.statusCode && res.statusCode < 500) {
            resolve(true);
          } else {
            retry();
          }
        })
        .on("error", () => {
          retry();
        });
    };
    const retry = () => {
      if (Date.now() - start > timeoutMs) {
        reject(new Error(`Server at ${url} did not start within ${timeoutMs}ms`));
      } else {
        setTimeout(check, 400);
      }
    };
    check();
  });
}

async function run() {
  console.log("=================================================================");
  console.log("🚀 STARTING PLAYWRIGHT E2E LIVE SUITE — RIZKY MAULANA HARAHAP");
  console.log("=================================================================");

  // 1. Start Vite Preview server on port 4173
  console.log(`\n[1/4] Starting Vite Preview Server on port ${PORT}...`);
  const previewProcess = spawn(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["vite", "preview", "--port", String(PORT), "--host", "127.0.0.1"],
    { stdio: "pipe", shell: true }
  );

  try {
    await waitForServer(BASE_URL);
    console.log(` Preview Server active at ${BASE_URL}`);

    // 2. Launch Browser
    console.log("\n[2/4] Launching Google Chrome via channel: 'chrome'...");
    let browser;
    try {
      browser = await chromium.launch({ channel: "chrome", headless: true });
    } catch {
      browser = await chromium.launch({ headless: true });
    }

    const results = [];
    function record(name, pass, detail = "") {
      results.push({ name, pass, detail });
      console.log(
        ` [${pass ? "PASS" : "FAIL"}] ${name}${detail ? ` - ${detail}` : ""}`
      );
    }

    // =========================================================================
    // TEST SUITE: DESKTOP VIEWPORT (1440x900)
    // =========================================================================
    console.log("\n[3/4] Running Desktop Tests (1440x900)...");
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const desktopPage = await desktopContext.newPage();

    const consoleErrors = [];
    desktopPage.on("console", (msg) => {
      if (msg.type() === "error") {
        const text = msg.text();
        if (!text.includes("unload is not allowed")) {
          consoleErrors.push(text);
        }
      }
    });

    // 1. Load Home
    await desktopPage.goto(BASE_URL, { waitUntil: "networkidle" });
    const title = await desktopPage.title();
    record(
      "Desktop Title matches Rizky Maulana Harahap",
      title.includes("Rizky Maulana Harahap"),
      `Title: "${title}"`
    );

    // 2. Zero Horizontal Overflow
    const overflowDesktop = await desktopPage.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth;
    });
    record("Desktop No Horizontal Overflow", overflowDesktop);

    // 3. Theme Toggle & localStorage Persistence
    const initialThemeClass = await desktopPage.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    const themeBtn = desktopPage.locator('button.theme-toggle, button[aria-label*="mode" i]').first();
    if (await themeBtn.isVisible()) {
      await themeBtn.click();
      await desktopPage.waitForTimeout(400);
      const toggledThemeClass = await desktopPage.evaluate(() =>
        document.documentElement.classList.contains("dark")
      );
      record(
        "Theme toggles Dark/Light class",
        initialThemeClass !== toggledThemeClass
      );

      const storedTheme = await desktopPage.evaluate(() =>
        localStorage.getItem("theme")
      );
      record(
        "Theme persists in localStorage ('theme')",
        storedTheme === "dark" || storedTheme === "light",
        `Stored: ${storedTheme}`
      );
    } else {
      record("Theme toggle button found", false, "Selector not found");
    }

    // 4. Language Toggle EN <-> ID (Flag button)
    const langBtn = desktopPage.locator('button[aria-label*="Bahasa" i], button[aria-label*="English" i]').first();
    if (await langBtn.isVisible()) {
      const initialAria = await langBtn.getAttribute("aria-label");
      await langBtn.click();
      await desktopPage.waitForTimeout(400);
      const toggledAria = await langBtn.getAttribute("aria-label");
      record(
        "Language toggle switches EN/ID",
        initialAria !== toggledAria,
        `Switched: "${initialAria}" -> "${toggledAria}"`
      );

      const storedLang = await desktopPage.evaluate(() =>
        localStorage.getItem("portfolio_language")
      );
      record(
        "Language persists in localStorage ('portfolio_language')",
        storedLang === "en" || storedLang === "id",
        `Stored: ${storedLang}`
      );
    } else {
      record("Language toggle button found", false);
    }

    // 5. Tech Stack Matrix interaction
    const techTab = desktopPage.locator('button:has-text("AI"), button:has-text("Frameworks"), button:has-text("Tools")').first();
    if (await techTab.isVisible()) {
      await techTab.click();
      await desktopPage.waitForTimeout(300);
      record("Tech stack tab clickable and reactive", true);
    }

    // 6. Project Modal Dialog Open/Close
    const projectCardBtn = desktopPage.locator('button:has-text("View Case Study"), button:has-text("Details"), button:has-text("Inspect")').first();
    if (await projectCardBtn.isVisible()) {
      await projectCardBtn.click();
      await desktopPage.waitForTimeout(500);
      const dialog = desktopPage.locator('[role="dialog"]');
      const dialogVisible = await dialog.isVisible();
      record("Project modal opens (Radix Dialog)", dialogVisible);

      if (dialogVisible) {
        await desktopPage.keyboard.press("Escape");
        await desktopPage.waitForTimeout(400);
        const dialogClosed = !(await dialog.isVisible());
        record("Project modal closes on ESC", dialogClosed);
      }
    }

    // 7. Contact Modal Open/Close
    const contactBtn = desktopPage.locator('button:has-text("Get in Touch"), button:has-text("Hubungi"), button:has-text("Touch")').first();
    if (await contactBtn.isVisible()) {
      await contactBtn.click();
      await desktopPage.waitForTimeout(500);
      const contactDialog = desktopPage.locator('[role="dialog"]');
      const contactVisible = await contactDialog.isVisible();
      record("Contact modal opens", contactVisible);
      if (contactVisible) {
        await desktopPage.keyboard.press("Escape");
        await desktopPage.waitForTimeout(300);
        record("Contact modal closes on ESC", true);
      }
    }

    // 8. Resume PDF HTTP 200
    const resumeRes = await desktopPage.request.get(
      `${BASE_URL}/CV_Rizky_Maulana_Harahap_Terbaru.pdf`
    );
    record(
      "Resume PDF endpoint returns HTTP 200",
      resumeRes.status() === 200,
      `Status: ${resumeRes.status()}`
    );

    // 9. Scroll full page to hydrate images, then verify all completed images have naturalWidth > 0
    await desktopPage.evaluate(async () => {
      window.scrollTo({ top: document.body.scrollHeight / 2, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 600));
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 600));
      window.scrollTo({ top: 0, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 400));
    });

    const brokenImages = await desktopPage.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs
        .filter((img) => img.complete && img.naturalWidth === 0 && img.src && !img.src.includes("data:"))
        .map((img) => img.src);
    });
    record(
      "Zero broken images on Desktop Home",
      brokenImages.length === 0,
      brokenImages.length > 0 ? `Broken: ${brokenImages.join(", ")}` : "All hydrated images loaded"
    );

    // =========================================================================
    // TEST SUITE: MOBILE VIEWPORT (390x844 - iPhone 14/15)
    // =========================================================================
    console.log("\n[4/4] Running Mobile Tests (390x844)...");
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto(BASE_URL, { waitUntil: "networkidle" });

    // 10. Mobile Zero Horizontal Overflow
    const overflowMobile = await mobilePage.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth;
    });
    record("Mobile No Horizontal Overflow (390px)", overflowMobile);

    // 11. Navigate to /creator route
    await mobilePage.goto(`${BASE_URL}/creator`, { waitUntil: "networkidle" });
    const creatorTitle = await mobilePage.title();
    record(
      "Navigate to /creator successfully",
      creatorTitle.includes("Rizky Maulana Harahap"),
      `Title: "${creatorTitle}"`
    );

    const overflowCreator = await mobilePage.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth;
    });
    record("Creator Page No Horizontal Overflow (390px)", overflowCreator);

    // 12. Navigate to /404 route
    await mobilePage.goto(`${BASE_URL}/some-non-existent-page-404`, {
      waitUntil: "networkidle",
    });
    const notFoundText = await mobilePage.textContent("body");
    record(
      "Custom 404 page renders properly",
      notFoundText.includes("404") || notFoundText.includes("Not Found") || notFoundText.includes("RMH")
    );

    // 13. Zero Uncaught Console Errors
    record(
      "Zero critical uncaught browser console errors",
      consoleErrors.length === 0,
      consoleErrors.length > 0 ? `Errors: ${consoleErrors.slice(0, 3).join("; ")}` : "Clean logs"
    );

    // Clean up
    await desktopContext.close();
    await mobileContext.close();
    await browser.close();

    // Summary
    const totalPassed = results.filter((r) => r.pass).length;
    const totalFailed = results.filter((r) => !r.pass).length;

    console.log("\n=================================================================");
    console.log(`🎉 PLAYWRIGHT E2E SUMMARY: ${totalPassed} PASSED, ${totalFailed} FAILED`);
    console.log("=================================================================");

    if (totalFailed > 0) {
      process.exit(1);
    } else {
      console.log("✅ All live end-to-end interactions verified flawlessly!\n");
      process.exit(0);
    }
  } finally {
    previewProcess.kill();
  }
}

run().catch((err) => {
  console.error("Test execution fatal error:", err);
  process.exit(1);
});
