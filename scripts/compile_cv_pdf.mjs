import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

async function compileOne(htmlRel, pdfRel) {
  const htmlPath = path.resolve(htmlRel);
  const outputPath = path.resolve(pdfRel);

  if (!fs.existsSync(htmlPath)) {
    console.error("HTML file not found:", htmlPath);
    return;
  }

  console.log(`Launching Chrome to compile ${htmlRel} to PDF...`);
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

  const distRel = outputPath.replace("client\\public", "dist\\public").replace("client/public", "dist/public");
  if (fs.existsSync(path.dirname(distRel))) {
    fs.copyFileSync(outputPath, distRel);
    console.log(`Copied PDF to: ${distRel}`);
  }
}

async function compileCv() {
  await compileOne("client/public/CV_Rizky_Maulana_Harahap_Terbaru.html", "client/public/CV_Rizky_Maulana_Harahap_Terbaru.pdf");
  await compileOne("client/public/CV_Rizky_Maulana_Harahap_Apple_Academy.html", "client/public/CV_Rizky_Maulana_Harahap_Apple_Academy.pdf");
}

compileCv().catch((err) => {
  console.error("Failed to compile CV PDF:", err);
  process.exit(1);
});
