import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const docRoot = path.resolve("client/public/documentation");
const assetsRoot = path.resolve("doc Rizky/assets");

function docImg(relFile) {
  return "file:///" + path.join(docRoot, relFile).replace(/\\/g, "/");
}
function assetImg(relFile) {
  return "file:///" + path.join(assetsRoot, relFile).replace(/\\/g, "/");
}

const slides = [
  {
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="3"/><path d="M12 8v-2M12 16v-2"/></svg>`,
    title: "Fleet Monitoring System & Geofencing Real-Time — PT Humala Giat Mandiri (Skripsi S1)",
    year: "Mei 2026 – Nov 2026",
    role: "Lead System Developer & QA Tester",
    techStack: "Laravel 12, Filament v3, MySQL, Algoritma Haversine, Leaflet Maps, RAD, UAT, Black-Box Testing",
    links: [
      { label: "Live Demo App", url: "https://skripsi-rizkym.wasmer.app/hgm-masuk/login", type: "web" },
      { label: "Skripsi Documentation (Drive)", url: "https://drive.google.com/file/d/1xh6lvRUE5A8XFyUaWlQAAglf2ZJ2HPd7/view?usp=sharing", type: "drive" },
      { label: "GitHub Repository", url: "https://github.com/Rizky-777/HGM-Logistic/tree/sidang-akhir-final", type: "github" },
    ],
    story:
      "Membangun platform pemantauan armada logistik terintegrasi (Laravel 12, Filament v3, MySQL) menggunakan metodologi RAD; menerapkan formula Algoritma Haversine untuk geofencing radius 500m yang memperbarui status perjalanan armada secara otomatis dan memangkas keterlambatan pelaporan supir dari 65% ke 0%. Dilengkapi pembersihan data operasional, dashboard kinerja KPI, template laporan berkala, serta pengujian sistem lengkap (UAT, Black-Box Testing, EP & BVA).",
    visualHtml: `
      <div class="hero-card hero-bg-1" style="background-image: url('${assetImg("slide-1-fleet.jpg")}'); background-size: cover; background-position: center right;">
        <div class="hero-overlay-left">
          <div class="hc-kicker hc-cyan">FLEET TELEMETRY &amp; GEOFENCING</div>
          <div class="hc-title">FLEET MONITORING<br/>&amp; 500M GEOFENCING</div>
          <div class="hc-desc">Real-time industrial fleet tracking powered by Laravel 12, Filament v3, MySQL &amp; Haversine spherical geofencing — slashing driver reporting delays from 65% to 0%.</div>
          <div class="hc-badges">
            <span class="hc-badge">LARAVEL 12</span>
            <span class="hc-badge">HAVERSINE 500M</span>
            <span class="hc-badge">LEAFLET &amp; QA</span>
          </div>
          <a class="hc-cta hc-cta-cyan" href="https://skripsi-rizkym.wasmer.app/hgm-masuk/login" target="_blank">VIEW LIVE SYSTEM &raquo;</a>
        </div>
      </div>
    `,
  },
  {
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4"/><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    title: "Full-Stack QA, API/Load & OWASP Security Suite — HGM Fleet Monitoring",
    year: "2026",
    role: "QA Testing & Security Automation Engineer",
    techStack: "Playwright E2E, axe-core (WCAG 2.1), Lighthouse 97 A11y, Postman/Newman CLI, 10-VU Load, Nuclei v3.11.1, IEEE 829",
    links: [
      { label: "Live QA Report", url: "https://portofolio-rizky-psi.vercel.app/qa-report/", type: "web" },
      { label: "GitHub Repository", url: "https://github.com/Rizky-777/HGM-Fleet-QA-Suite", type: "github" },
    ],
    story:
      "Mengeksekusi 3-pillar QA pada sistem produksi HGM Fleet Monitoring: 11/11 Playwright E2E pass multi-role (Admin, Staf, Supir pada 1440px & 390px), audit aksesibilitas axe-core WCAG 2.1 & Lighthouse 97 A11y, 7/7 Postman/Newman API contract pass dengan benchmark beban 10-VU (13.6–17.2 RPS, 0% error), serta pemindaian kerentanan OWASP menggunakan Nuclei v3.11.1 dengan dokumentasi standar IEEE 829.",
    visualHtml: `
      <div class="hero-card hero-bg-teal">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-teal"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-emerald">3-PILLAR QA &amp; SECURITY</div>
            <div class="hc-title">HGM FLEET<br/>FULL-STACK QA SUITE</div>
            <div class="hc-desc">Playwright E2E (11/11 PASS), Lighthouse 97 A11y, Postman/Newman API (7/7), 10-VU Load Benchmark, and Nuclei v3.11.1 OWASP Audit (IEEE 829).</div>
            <div class="hc-badges">
              <span class="hc-badge">11/11 E2E PASS</span>
              <span class="hc-badge">97 A11Y</span>
              <span class="hc-badge">OWASP / NUCLEI</span>
            </div>
            <a class="hc-cta hc-cta-teal" href="https://portofolio-rizky-psi.vercel.app/qa-report/" target="_blank">VIEW LIVE QA REPORT &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen">
                <img src="${docImg("evidence-hgm-e2e-qa.png")}" alt="HGM QA Suite" />
                <div class="floating-metric fm-top"><span>PLAYWRIGHT &amp; API</span><strong>11/11 &amp; 7/7</strong></div>
                <div class="floating-metric fm-bot"><span>LOAD BENCHMARK</span><strong>17.2 RPS</strong></div>
              </div>
              <div class="laptop-base"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  {
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    title: "Full-Stack QA, API/Load & OWASP Security Suite — ZiuLabs Digital Catalog",
    year: "2026",
    role: "QA Testing & Security Automation Engineer",
    techStack: "Playwright E2E, Chromium CDP, axe-core WCAG 2.1, Postman/Newman CLI, Load Benchmark, Nuclei OWASP, IEEE 829",
    links: [
      { label: "Live QA Report", url: "https://portofolio-rizky-psi.vercel.app/qa-report-ziulabs/", type: "web" },
      { label: "GitHub Repository", url: "https://github.com/Rizky-777/ZiuLabs-Catalog-QA-Suite", type: "github" },
    ],
    story:
      "Melakukan audit QA menyeluruh terhadap platform ZiuLabs Digital Catalog mencakup skenario Playwright E2E desktop & mobile (1440px/390px), pengukuran Core Web Vitals via Chromium CDP, pengujian API & load concurrency menggunakan Postman/Newman CLI, serta audit keamanan OWASP/Nuclei lengkap dengan artefak laporan resmi berstandar IEEE 829 (.md & .docx).",
    visualHtml: `
      <div class="hero-card hero-bg-purple">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-purple"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-violet">CATALOG QA &amp; OWASP AUDIT</div>
            <div class="hc-title">ZIULABS DIGITAL<br/>CATALOG QA SUITE</div>
            <div class="hc-desc">Automated multi-device Playwright E2E testing, Chromium CDP Core Web Vitals profiling, Postman/Newman API contract checks &amp; OWASP security scanning.</div>
            <div class="hc-badges">
              <span class="hc-badge">MULTI-DEVICE E2E</span>
              <span class="hc-badge">NEWMAN API</span>
              <span class="hc-badge">IEEE 829 REPORT</span>
            </div>
            <a class="hc-cta hc-cta-violet" href="https://portofolio-rizky-psi.vercel.app/qa-report-ziulabs/" target="_blank">VIEW LIVE QA REPORT &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen">
                <img src="${docImg("evidence-ziulabs-e2e-qa.png")}" alt="ZiuLabs QA Suite" />
                <div class="floating-metric fm-top"><span>VIEWPORT</span><strong>1440px &amp; 390px</strong></div>
                <div class="floating-metric fm-bot"><span>SECURITY</span><strong>Nuclei + IEEE 829</strong></div>
              </div>
              <div class="laptop-base"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  {
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/></svg>`,
    title: "12-Month Fleet Operations, Dwell-Time & Telematics BI (7-Menu Apps Script)",
    year: "Mar 2025 – Feb 2026",
    role: "Operational Data & Google Apps Script Developer",
    techStack: "Google Apps Script, Google Sheets, Drive API v3, Tailwind CSS, Chart.js, SheetJS (.xlsx), Looker Studio",
    links: [
      { label: "Live Apps Script Web App", url: "https://script.google.com/macros/s/AKfycby6tgN2FqZqog2POmUEGpzVsRBRIYjV3_s0MiJwE5lV6z7JxjX9RyfbAhr_jfuJByMsvw/exec", type: "web" },
      { label: "GitHub Repository", url: "https://github.com/Rizky-777/Fleet-Ops-Telematics-BI", type: "github" },
    ],
    story:
      "Membangun Web App BI 7-Menu Google Apps Script modular (00_Config.gs – 06_Drive_Console_Trigger.gs) yang mengonversi 12 workbook Excel bulanan (132 sheet) langsung dari Google Drive ke Google Sheets. Mengolah 2.618.431,7 km jarak tempuh, 11.941 trip, 79.572 jam dwell-time, dan 682 anomali untuk 50 unit & 43 pramudi teranonimisasi (UNIT-01..50, DRV-01..43), lengkap dengan simulator pemborosan BBM idle & ekspor SheetJS.",
    visualHtml: `
      <div class="hero-card hero-bg-blue">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-blue"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-sky">GOOGLE APPS SCRIPT &bull; 7 MENU BI</div>
            <div class="hc-title">12-MONTH FLEET<br/>TELEMATICS BI</div>
            <div class="hc-desc">Live Drive ETL ingesting 12 .xlsx workbooks (132 sheets, 2.61M+ km, 11,941 trips, 79,572h dwell) with deterministic PII masking, unit 12M drill-down &amp; SheetJS export.</div>
            <div class="hc-badges">
              <span class="hc-badge">2.61M+ KM</span>
              <span class="hc-badge">DRIVE API V3</span>
              <span class="hc-badge">7-MENU WEB APP</span>
            </div>
            <a class="hc-cta hc-cta-blue" href="https://script.google.com/macros/s/AKfycby6tgN2FqZqog2POmUEGpzVsRBRIYjV3_s0MiJwE5lV6z7JxjX9RyfbAhr_jfuJByMsvw/exec" target="_blank">OPEN LIVE APPS SCRIPT &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen light-ui">
                <img src="${docImg("evidence-fleet-analytics-kpi.png")}" alt="Fleet BI Dashboard" />
                <div class="floating-metric fm-top"><span>12M TELEMETRY</span><strong>2.61M+ KM</strong></div>
                <div class="floating-metric fm-bot"><span>PIPELINE SCOPE</span><strong>132 SHEETS</strong></div>
              </div>
              <div class="laptop-base"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  {
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    title: "Fleet Data Governance, RBAC & Workspace Automation Suite (Apps Script)",
    year: "Mar 2025 – Feb 2026",
    role: "Data Governance & Apps Script Engineer",
    techStack: "Google Apps Script, RBAC Auth (CacheService), CalendarApp, DocumentApp, MailApp, Chart.js, SheetJS",
    links: [
      { label: "Live RBAC Portal (Web App)", url: "https://script.google.com/macros/s/AKfycbzWn6tHsHVt23OS1bw7IT6S2Z2e42UM92c2b5CJIuH3WkbSfs8aRMuGBWq_bYbzBuPjEQ/exec", type: "web" },
      { label: "GitHub Repository", url: "https://github.com/Rizky-777/Fleet-Data-Governance-AppsScript", type: "github" },
    ],
    story:
      "Portal Tata Kelola Data 7-Menu dengan autentikasi RBAC 4-peran di server (admin/admin123, analis/analis123, maint/maint123, exec/exec123) yang membatasi akses & mencatat Gov_Access_Log. Mengaudit 50 unit (666 temuan, rata-rata DQ 67.1%), menjadwalkan kalibrasi sensor ke Google Calendar (CalendarApp), membuat Berita Acara resmi di Google Docs (DocumentApp), mengirim digest MailApp, serta melacak UAT.",
    visualHtml: `
      <div class="hero-card hero-bg-amber">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-amber"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-gold">GOVERNANCE &bull; RBAC &bull; WORKSPACE</div>
            <div class="hc-title">DATA GOVERNANCE<br/>&amp; RBAC SUITE</div>
            <div class="hc-desc">Server-side 4-role RBAC portal (admin/admin123, analis/analis123, maint/maint123, exec/exec123) automating DQ scorecards, CalendarApp, DocumentApp &amp; UAT tracking.</div>
            <div class="hc-badges">
              <span class="hc-badge">4-ROLE RBAC</span>
              <span class="hc-badge">CALENDAR + DOCS</span>
              <span class="hc-badge">50 UNITS AUDIT</span>
            </div>
            <a class="hc-cta hc-cta-amber" href="https://script.google.com/macros/s/AKfycbzWn6tHsHVt23OS1bw7IT6S2Z2e42UM92c2b5CJIuH3WkbSfs8aRMuGBWq_bYbzBuPjEQ/exec" target="_blank">OPEN RBAC PORTAL &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen light-ui">
                <img src="${docImg("evidence-fleet-governance-kpi.png")}" alt="Fleet Data Governance Suite" />
                <div class="floating-metric fm-top"><span>DQ AUDIT</span><strong>666 FLAGS</strong></div>
                <div class="floating-metric fm-bot"><span>WORKSPACE</span><strong>Calendar + Docs</strong></div>
              </div>
              <div class="laptop-base"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
];

function linkIcon(type) {
  if (type === "drive") {
    return `<svg width="26" height="26" viewBox="0 0 24 24" style="flex-shrink:0"><path d="M8.5 3L3 12.5l3.5 6L12 9 8.5 3z" fill="#0F9D58"/><path d="M15.5 3H8.5l6.5 11.2 3.5-6L15.5 3z" fill="#F4B400"/><path d="M6.5 18.5h11l3.5-6H10L6.5 18.5z" fill="#4285F4"/></svg>`;
  }
  if (type === "github") {
    return `<svg width="26" height="26" viewBox="0 0 24 24" fill="#111" style="flex-shrink:0"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A10 10 0 0 0 22 12c0-5.5-4.5-10-10-10z"/></svg>`;
  }
  return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
}

const slidesHtml = slides
  .map(
    (s, idx) => `
  <section class="slide ${idx < slides.length - 1 ? "page-break" : ""}">
    <div class="slide-body">
      <aside class="sidebar">
        <div class="project-icon">${s.icon}</div>
        <h1 class="project-title">${s.title}</h1>
        <div class="meta-block">
          <div class="meta-label">Year</div>
          <div class="meta-value">${s.year}</div>
        </div>
        <div class="meta-block">
          <div class="meta-label">Role</div>
          <div class="meta-value">${s.role}</div>
        </div>
        <div class="meta-block">
          <div class="meta-label">Tech Stack</div>
          <div class="meta-value">${s.techStack}</div>
        </div>
        <div class="meta-block">
          <div class="meta-label">Publication Link</div>
          <div class="pub-links">
            ${s.links
              .map(
                (l) => `
              <a class="pub-link" href="${l.url}" target="_blank">
                ${linkIcon(l.type)}
                <span>${l.label}</span>
              </a>`
              )
              .join("")}
          </div>
        </div>
      </aside>
      <main class="content">
        <h2 class="story-heading">Project Description and Story</h2>
        <p class="story-text">${s.story}</p>
        ${s.visualHtml}
      </main>
    </div>

    <footer class="footer">
      <div class="footer-col">
        <div class="footer-title">Rizky Maulana Harahap</div>
        <div class="footer-sub">${s.year}</div>
      </div>
      <div class="footer-col">
        <div class="footer-title">Universitas Siliwangi</div>
        <div class="footer-sub">Information Systems (GPA 3.75 / 4.00)</div>
      </div>
      <div class="footer-col footer-contacts">
        <a class="contact-item" href="mailto:riskimaulanu2002@gmail.com">
          <svg width="26" height="26" viewBox="0 0 24 24" style="flex-shrink:0"><path fill="#EA4335" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          <span>riskimaulanu2002@gmail.com</span>
        </a>
        <a class="contact-item" href="https://wa.me/6289519851142">
          <svg width="26" height="26" viewBox="0 0 24 24" style="flex-shrink:0"><circle cx="12" cy="12" r="10" fill="#25D366"/><path d="M16.5 14.5c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" fill="#fff"/></svg>
          <span>+62-895-1985-1142</span>
        </a>
        <a class="contact-item" href="https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/">
          <svg width="26" height="26" viewBox="0 0 24 24" style="flex-shrink:0"><rect x="2" y="2" width="20" height="20" rx="3" fill="#0A66C2"/><path d="M7 10v7M7 7v.5M11 10v7M11 13a3 3 0 0 1 6 0v4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
          <span>RIZKY MAULANA HARAHAP</span>
        </a>
      </div>
      <div class="footer-col footer-right">
        <div class="footer-sub-sm">Portfolio Documentation for</div>
        <div class="footer-title-lg">MagangHub</div>
      </div>
    </footer>
  </section>
`
  )
  .join("\n");

const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Portofolio — Rizky Maulana Harahap</title>
<style>
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: 'Inter', 'Segoe UI', 'Arial', sans-serif;
    background: #ffffff;
    color: #111111;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .slide {
    width: 1920px;
    height: 1080px;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 36px 56px 26px 56px;
    overflow: hidden;
  }
  .page-break {
    page-break-after: always;
    break-after: page;
  }
  .slide-body {
    display: flex;
    gap: 46px;
    flex: 1;
    min-height: 0;
    margin-bottom: 18px;
  }
  .sidebar {
    width: 510px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding-top: 2px;
  }
  .project-icon {
    margin-bottom: 14px;
  }
  .project-icon svg {
    width: 64px;
    height: 64px;
  }
  .project-title {
    font-size: 34px;
    font-weight: 700;
    line-height: 1.2;
    color: #0d0d0d;
    margin-bottom: 18px;
  }
  .meta-block {
    margin-bottom: 15px;
  }
  .meta-label {
    font-size: 24px;
    font-weight: 700;
    color: #111111;
    margin-bottom: 4px;
  }
  .meta-value {
    font-size: 22px;
    line-height: 1.4;
    color: #3f3f46;
  }
  .pub-links {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 6px;
  }
  .pub-link {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-size: 22px;
    font-weight: 500;
    color: #18181b;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .story-heading {
    font-size: 33px;
    font-weight: 700;
    color: #0d0d0d;
    margin-bottom: 10px;
  }
  .story-text {
    font-size: 23.5px;
    line-height: 1.45;
    color: #27272a;
    text-align: justify;
    margin-bottom: 18px;
  }

  /* 3D Hero Cards */
  .hero-card {
    flex: 1;
    min-height: 0;
    width: 100%;
    border-radius: 16px;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    padding: 32px 44px;
    box-shadow: 0 18px 40px rgba(7, 11, 26, 0.24);
    border: 1px solid rgba(255, 255, 255, 0.12);
  }
  .hero-bg-purple {
    background: linear-gradient(135deg, #070b1a 0%, #160d30 55%, #0c1736 100%);
  }
  .hero-bg-teal {
    background: linear-gradient(135deg, #06131c 0%, #092229 55%, #0a1428 100%);
  }
  .hero-bg-blue {
    background: linear-gradient(135deg, #070d22 0%, #0c1f4a 55%, #081229 100%);
  }
  .hero-bg-amber {
    background: linear-gradient(135deg, #090c18 0%, #1d150a 55%, #0c1526 100%);
  }
  .hero-grid-bg {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
    background-size: 38px 38px;
    pointer-events: none;
  }
  .hero-glow-purple {
    position: absolute;
    right: 120px;
    top: -60px;
    width: 520px;
    height: 520px;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.35), transparent 70%);
    pointer-events: none;
  }
  .hero-glow-teal {
    position: absolute;
    right: 120px;
    top: -60px;
    width: 520px;
    height: 520px;
    background: radial-gradient(circle, rgba(20, 184, 166, 0.32), transparent 70%);
    pointer-events: none;
  }
  .hero-glow-blue {
    position: absolute;
    right: 120px;
    top: -60px;
    width: 520px;
    height: 520px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.35), transparent 70%);
    pointer-events: none;
  }
  .hero-glow-amber {
    position: absolute;
    right: 120px;
    top: -60px;
    width: 520px;
    height: 520px;
    background: radial-gradient(circle, rgba(245, 158, 11, 0.3), transparent 70%);
    pointer-events: none;
  }

  .hero-overlay-left {
    position: relative;
    z-index: 2;
    max-width: 540px;
    background: rgba(7, 11, 26, 0.72);
    backdrop-filter: blur(12px);
    padding: 32px 36px;
    border-radius: 16px;
    border: 1px solid rgba(56, 189, 248, 0.25);
  }
  .hero-content-split {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 36px;
  }
  .hc-left {
    width: 490px;
    flex-shrink: 0;
  }
  .hc-kicker {
    font-size: 14.5px;
    font-weight: 800;
    letter-spacing: 0.16em;
    margin-bottom: 10px;
  }
  .hc-cyan { color: #38bdf8; }
  .hc-violet { color: #a78bfa; }
  .hc-emerald { color: #2dd4bf; }
  .hc-sky { color: #60a5fa; }
  .hc-gold { color: #fbbf24; }

  .hc-title {
    font-size: 38px;
    font-weight: 800;
    line-height: 1.12;
    color: #ffffff;
    letter-spacing: -0.02em;
    margin-bottom: 14px;
  }
  .hc-desc {
    font-size: 17.5px;
    line-height: 1.5;
    color: #cbd5e1;
    margin-bottom: 20px;
  }
  .hc-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 22px;
  }
  .hc-badge {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #f8fafc;
    background: rgba(255, 255, 255, 0.09);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 7px 14px;
    border-radius: 8px;
  }
  .hc-cta {
    display: inline-block;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-decoration: none;
    color: #ffffff;
    padding: 12px 24px;
    border-radius: 999px;
    border: 1.5px solid rgba(255, 255, 255, 0.35);
    background: rgba(255, 255, 255, 0.1);
  }
  .hc-cta-cyan { border-color: #38bdf8; background: rgba(56, 189, 248, 0.18); }
  .hc-cta-violet { border-color: #a78bfa; background: rgba(167, 139, 250, 0.18); }
  .hc-cta-teal { border-color: #2dd4bf; background: rgba(45, 212, 191, 0.18); }
  .hc-cta-blue { border-color: #60a5fa; background: rgba(96, 165, 250, 0.18); }
  .hc-cta-amber { border-color: #fbbf24; background: rgba(251, 191, 36, 0.18); }

  /* 3D Isometric Laptop Mockup */
  .hc-right-3d {
    flex: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    perspective: 1400px;
  }
  .laptop-3d {
    width: 580px;
    transform: rotateY(-12deg) rotateX(6deg);
    transform-style: preserve-3d;
    position: relative;
  }
  .laptop-screen {
    width: 100%;
    height: 350px;
    background: #0f172a;
    border: 10px solid #1e293b;
    border-bottom-width: 16px;
    border-radius: 16px 16px 6px 6px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(56, 189, 248, 0.18);
  }
  .laptop-screen.light-ui {
    background: #f8fafc;
  }
  .laptop-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
  .laptop-base {
    width: 108%;
    height: 18px;
    margin-left: -4%;
    background: linear-gradient(180deg, #475569 0%, #1e293b 100%);
    border-radius: 0 0 14px 14px;
    box-shadow: 0 18px 30px rgba(0, 0, 0, 0.55);
  }
  .floating-metric {
    position: absolute;
    background: rgba(15, 23, 42, 0.88);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 10px;
    padding: 10px 16px;
    color: #fff;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .floating-metric span {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #94a3b8;
    font-weight: 700;
  }
  .floating-metric strong {
    font-size: 18px;
    color: #38bdf8;
    font-weight: 800;
  }
  .fm-top {
    top: 18px;
    right: 18px;
  }
  .fm-bot {
    bottom: 18px;
    left: 18px;
  }

  /* Footer */
  .footer {
    border-top: 1.8px solid #3f3f46;
    padding-top: 14px;
    display: grid;
    grid-template-columns: 1.15fr 1.35fr 1.65fr 1.05fr;
    gap: 24px;
    align-items: start;
  }
  .footer-title {
    font-size: 28px;
    font-weight: 700;
    color: #0d0d0d;
    margin-bottom: 4px;
  }
  .footer-sub {
    font-size: 23px;
    color: #3f3f46;
    line-height: 1.32;
  }
  .footer-contacts {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .contact-item {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-size: 22px;
    color: #27272a;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .footer-right {
    text-align: left;
  }
  .footer-sub-sm {
    font-size: 22px;
    color: #3f3f46;
    margin-bottom: 4px;
  }
  .footer-title-lg {
    font-size: 31px;
    font-weight: 700;
    color: #0d0d0d;
    line-height: 1.2;
  }
</style>
</head>
<body>
${slidesHtml}
</body>
</html>`;

const htmlOut = path.resolve("doc Rizky/Portofolio_Rizky_Maulana_Harahap_Data_QA_Baru.html");
const pdfOut = path.resolve("doc Rizky/Portofolio_Rizky_Maulana_Harahap_Data_QA_Baru.pdf");

fs.writeFileSync(htmlOut, htmlContent, "utf8");
console.log("Generated HTML:", htmlOut);

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto("file:///" + htmlOut.replace(/\\/g, "/"), { waitUntil: "networkidle" });
  await page.pdf({
    path: pdfOut,
    width: "20in",
    height: "11.25in",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  const stat = fs.statSync(pdfOut);
  console.log("Generated PDF:", pdfOut, "bytes:", stat.size);
} finally {
  await browser.close();
}
