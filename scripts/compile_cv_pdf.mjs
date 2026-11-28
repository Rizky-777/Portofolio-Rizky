import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

async function compileCv() {
  const htmlPath = path.resolve("client/public/CV_Rizky_Maulana_Harahap_Terbaru.html");
  const outputPath = path.resolve("client/public/CV_Rizky_Maulana_Harahap_Terbaru.pdf");

  if (!fs.existsSync(htmlPath)) {
    console.error("HTML file not found:", htmlPath);
    process.exit(1);
  }

  console.log("Launching Chrome to compile CV to PDF...");
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch (err) {
    browser = await chromium.launch({ headless: true });
  }
  const page = await browser.newPage();

  const fileUrl = "file:///" + htmlPath.replace(/\\/g, "/");
  await page.goto(fileUrl, { waitUntil: "networkidle" });

  await page.pdf({
    path: outputPath,
    format: "A4",
    printBackground: true,
    margin: {
      top: "8mm",
      bottom: "8mm",
      left: "9mm",
      right: "9mm",
    },
  });

  await browser.close();

  const stats = fs.statSync(outputPath);
  console.log(`Successfully compiled CV PDF to: ${outputPath} (${(stats.size / 1024).toFixed(1)} KB)`);

  // Also copy to dist/public if dist exists
  const distPath = path.resolve("dist/public/CV_Rizky_Maulana_Harahap_Terbaru.pdf");
  if (fs.existsSync(path.resolve("dist/public"))) {
    fs.copyFileSync(outputPath, distPath);
    console.log(`Copied PDF to: ${distPath}`);
  }
}

compileCv().catch((err) => {
  console.error("Failed to compile CV PDF:", err);
  process.exit(1);
});
