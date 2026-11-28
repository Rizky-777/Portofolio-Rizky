import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

async function generateBranding() {
  console.log("Generating RMH branding assets via Playwright...");
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage();

  // 1. Generate RMH Monogram SVG
  const rmhSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" fill="none">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B1735" />
      <stop offset="100%" stop-color="#050B1A" />
    </linearGradient>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" />
      <stop offset="100%" stop-color="#246BFD" />
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCD34D" />
      <stop offset="100%" stop-color="#F59E0B" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#246BFD" flood-opacity="0.35" />
    </filter>
  </defs>

  <!-- Background Card -->
  <rect x="8" y="8" width="144" height="144" rx="32" fill="url(#bgGrad)" stroke="#1E293B" stroke-width="2.5" />
  <rect x="14" y="14" width="132" height="132" rx="26" fill="none" stroke="#246BFD" stroke-opacity="0.15" stroke-width="1.5" stroke-dasharray="4 3" />

  <!-- Monogram RMH Typography -->
  <g transform="translate(24, 32)">
    <!-- R -->
    <path d="M 12 12 L 12 80 M 12 12 L 36 12 C 48 12 56 20 56 32 C 56 44 48 50 36 50 L 12 50 M 34 50 L 56 80" 
          stroke="url(#blueGrad)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)" />
    
    <!-- M -->
    <path d="M 46 80 L 46 26 L 62 54 L 78 26 L 78 80" 
          stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />

    <!-- H -->
    <path d="M 88 12 L 88 80 M 88 46 L 108 46 M 108 12 L 108 80" 
          stroke="url(#blueGrad)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)" />

    <!-- Core Neural Node Accent -->
    <circle cx="62" cy="54" r="4.5" fill="url(#goldGrad)" stroke="#0B1735" stroke-width="2" />
  </g>

  <!-- Subtitle Tag -->
  <text x="80" y="132" text-anchor="middle" font-family="'Space Grotesk', -apple-system, sans-serif" font-size="10" font-weight="700" letter-spacing="3" fill="#94A3B8">RIZKY MAULANA</text>
</svg>`;

  fs.writeFileSync(path.resolve("client/public/rmh-logo.svg"), rmhSvg);
  console.log("Written client/public/rmh-logo.svg");

  // Render logo to WebP
  await page.setContent(`<!DOCTYPE html><html><body style="margin:0;padding:0;background:transparent;display:flex;align-items:center;justify-content:center;height:160px;width:160px;">${rmhSvg}</body></html>`);
  await page.setViewportSize({ width: 160, height: 160 });
  await page.screenshot({ path: path.resolve("client/public/logo-thumb.webp"), type: "png" });
  await page.screenshot({ path: path.resolve("client/public/logo.webp"), type: "png" });
  console.log("Rendered logo-thumb.webp and logo.webp");

  // 2. Generate Hero Portrait Card for Rizky Maulana Harahap
  // Professional Technical Card with Avatar Silhouette, Badges & Accents
  const heroHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600;700&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 650px;
      height: 800px;
      background: linear-gradient(145deg, #070F26 0%, #0B1735 45%, #050B1A 100%);
      font-family: 'Space Grotesk', sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 44px 36px 36px 36px;
      position: relative;
      overflow: hidden;
      color: #fff;
    }
    .grid-lines {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(rgba(36, 107, 253, 0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgba(36, 107, 253, 0.08) 1px, transparent 1px);
      background-size: 28px 28px;
      pointer-events: none;
    }
    .glow-aura {
      position: absolute;
      width: 420px;
      height: 420px;
      border-radius: 999px;
      background: radial-gradient(circle, rgba(36, 107, 253, 0.28) 0%, rgba(56, 189, 248, 0.12) 45%, transparent 70%);
      top: 15%;
      left: 50%;
      transform: translateX(-50%);
      pointer-events: none;
      filter: blur(28px);
    }
    .top-badge {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      z-index: 10;
    }
    .status-pill {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(56, 189, 248, 0.35);
      padding: 7px 14px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #38BDF8;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      background: #10B981;
      border-radius: 999px;
      box-shadow: 0 0 10px #10B981;
    }
    .inst-pill {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      font-weight: 600;
      color: #94A3B8;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 6px 14px;
      border-radius: 8px;
    }
    .center-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      z-index: 10;
      position: relative;
      margin-top: -10px;
    }
    .avatar-wrapper {
      position: relative;
      width: 250px;
      height: 250px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(36, 107, 253, 0.25) 0%, rgba(15, 23, 42, 0.9) 100%);
      border: 3px solid rgba(56, 189, 248, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.6), 0 0 40px rgba(36, 107, 253, 0.3);
      margin-bottom: 24px;
    }
    .avatar-svg {
      width: 175px;
      height: 175px;
    }
    .hero-name {
      font-size: 38px;
      font-weight: 800;
      letter-spacing: -0.04em;
      text-align: center;
      line-height: 1.1;
      background: linear-gradient(180deg, #FFFFFF 20%, #CBD5E1 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .hero-title {
      font-size: 18px;
      font-weight: 600;
      color: #38BDF8;
      margin-top: 10px;
      letter-spacing: -0.01em;
      text-align: center;
    }
    .bottom-panel {
      width: 100%;
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 16px 20px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      z-index: 10;
      backdrop-filter: blur(10px);
    }
    .metric-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .metric-val {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 19px;
      font-weight: 700;
      color: #F8FAFC;
    }
    .metric-lbl {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10.5px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #94A3B8;
      margin-top: 3px;
    }
  </style>
</head>
<body>
  <div class="grid-lines"></div>
  <div class="glow-aura"></div>

  <div class="top-badge">
    <div class="status-pill">
      <div class="pulse-dot"></div>
      VERIFIED ENGINEER
    </div>
    <div class="inst-pill">
      UNSIL · S1 SISTEM INFORMASI
    </div>
  </div>

  <div class="center-stage">
    <div class="avatar-wrapper">
      <svg class="avatar-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#0B1735" stroke="#246BFD" stroke-width="2" />
        <!-- Sleek Developer Silhouette with Gradient Accents -->
        <circle cx="50" cy="36" r="17" fill="url(#avatarHead)" stroke="#38BDF8" stroke-width="1.5" />
        <path d="M 22 84 C 22 66 34 57 50 57 C 66 57 78 66 78 84 Z" fill="url(#avatarBody)" stroke="#38BDF8" stroke-width="1.5" />
        <path d="M 38 68 L 50 82 L 62 68" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <defs>
          <linearGradient id="avatarHead" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38BDF8" />
            <stop offset="100%" stop-color="#1E3A8A" />
          </linearGradient>
          <linearGradient id="avatarBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#246BFD" />
            <stop offset="100%" stop-color="#0F172A" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <h1 class="hero-name">Rizky Maulana Harahap</h1>
    <p class="hero-title">AI & Machine Learning Developer · Full-Stack Engineer</p>
  </div>

  <div class="bottom-panel">
    <div class="metric-col">
      <span class="metric-val">3.75</span>
      <span class="metric-lbl">IPK / 4.00</span>
    </div>
    <div class="metric-col" style="border-left: 1px solid rgba(255,255,255,0.1); border-right: 1px solid rgba(255,255,255,0.1);">
      <span class="metric-val">93.78%</span>
      <span class="metric-lbl">NLP Accuracy</span>
    </div>
    <div class="metric-col">
      <span class="metric-val">BNSP</span>
      <span class="metric-lbl">Certified</span>
    </div>
  </div>
</body>
</html>`;

  await page.setContent(heroHtml);
  await page.setViewportSize({ width: 650, height: 800 });
  await page.screenshot({ path: path.resolve("client/public/rizky-hero.webp"), type: "png" });
  await page.screenshot({ path: path.resolve("client/public/rizky-about.webp"), type: "png" });
  await page.screenshot({ path: path.resolve("client/public/rizky-portrait.webp"), type: "png" });
  console.log("Rendered rizky-hero.webp, rizky-about.webp, and rizky-portrait.webp successfully!");

  await browser.close();
}

generateBranding().catch(err => {
  console.error("Error generating branding:", err);
  process.exit(1);
});
