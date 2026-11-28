import { chromium } from "playwright";
import http from "node:http";
import path from "node:path";
import fs from "node:fs";

// Simple static server for dist/public
function serveStatic(port) {
  const mimeTypes = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".webp": "image/webp",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".json": "application/json",
    ".pdf": "application/pdf"
  };

  const distDir = path.resolve("dist/public");
  const server = http.createServer((req, res) => {
    let reqPath = req.url.split("?")[0];
    if (reqPath === "/") reqPath = "/index.html";
    const filePath = path.join(distDir, reqPath);
    
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    } else {
      // Fallback for SPA routing
      const indexHtml = path.join(distDir, "index.html");
      res.writeHead(200, { "Content-Type": "text/html" });
      fs.createReadStream(indexHtml).pipe(res);
    }
  });

  return new Promise(resolve => {
    server.listen(port, () => resolve(server));
  });
}

async function run() {
  const port = 5199;
  const server = await serveStatic(port);
  console.log(`Static server running at http://localhost:${port}`);

  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  await page.goto(`http://localhost:${port}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  
  // Hero screenshot
  await page.screenshot({ path: path.resolve("client/public/test-hero-capture.png"), clip: { x: 0, y: 0, width: 1440, height: 850 } });
  console.log("Captured test-hero-capture.png");

  // Carousel section screenshot
  const docSec = await page.locator("#documentation");
  if (await docSec.count() > 0) {
    await docSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const box = await docSec.boundingBox();
    if (box) {
      await page.screenshot({ path: path.resolve("client/public/test-carousel-capture.png"), clip: { x: 0, y: Math.max(0, box.y - 20), width: 1440, height: 600 } });
      console.log("Captured test-carousel-capture.png");
    }
  }

  await browser.close();
  server.close();
}

run().catch(console.error);
