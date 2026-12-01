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
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
    title: "Deep Learning Vision Classification & NLP MLOps Pipeline — Pijak × IBM SkillsBuild",
    year: "Feb 2026 – Jul 2026",
    role: "AI Engineering Cohort & Lead MLOps Engineer",
    techStack: "Python, TensorFlow, Keras (CNN), Scikit-Learn (LinearSVC), TF-IDF, MLflow Autolog, Prometheus, Grafana",
    links: [
      { label: "PIJAK Graduation & Docs (Drive)", url: "https://drive.google.com/file/d/1-Xo_686e8yIMQ3uIX2_c_sqO7DOLp82m/view?usp=sharing", type: "drive" },
      { label: "Deep Learning CNN (GitHub)", url: "https://github.com/Rizky-777/Projek-Deep-Learning-Klasifikasi-Gambar-", type: "github" },
      { label: "NLP Sentiment (GitHub)", url: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak", type: "github" },
    ],
    story:
      "Merancang model Deep Learning Convolutional Neural Network (CNN) pada 3.000+ citra mencapai akurasi >96%, membangun modul NLP analisis sentimen multibahasa (LinearSVC & TF-IDF) dengan akurasi 93.78%, serta mengotomatisasi siklus MLOps menggunakan MLflow Autolog dan pemantauan metrik via Prometheus & Grafana (Capstone Score 96/100).",
    visualHtml: `
      <div class="hero-card hero-bg-purple">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-purple"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-violet">AI ENGINEERING &amp; MLOPS</div>
            <div class="hc-title">DEEP LEARNING &amp;<br/>NLP SENTIMENT LAB</div>
            <div class="hc-desc">Trained multi-class CNN Computer Vision (&gt;96% val accuracy) and multilingual NLP LinearSVC classifier (93.78% accuracy) with automated MLflow tracking &amp; Grafana telemetry.</div>
            <div class="hc-badges">
              <span class="hc-badge">CNN &gt;96%</span>
              <span class="hc-badge">NLP 93.78%</span>
              <span class="hc-badge">MLFLOW / GRAFANA</span>
            </div>
            <a class="hc-cta hc-cta-violet" href="https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak" target="_blank">EXPLORE REPOSITORY &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen">
                <img src="${docImg("evidence-nlp-komentar.png")}" alt="NLP Data Cleaning" />
                <div class="floating-metric fm-top"><span>Accuracy</span><strong>93.78%</strong></div>
                <div class="floating-metric fm-bot"><span>CNN Vision</span><strong>&gt;96.0%</strong></div>
              </div>
              <div class="laptop-base"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  {
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`,
    title: "Sistem Informasi Presensi & Manajemen Kehadiran Karyawan — Universitas Siliwangi",
    year: "Agu 2026 – Sep 2026",
    role: "Full-Stack Web Developer & QA Tester",
    techStack: "PHP, MySQL, Tailwind CSS, Chart.js, FPDF, JavaScript, Role-Based Access, Black-Box Testing",
    links: [
      { label: "Source Code (GitHub)", url: "https://github.com/Rizky-777/Aplikasi-Presensi-Karyawan-BNSP", type: "github" },
    ],
    story:
      "Merancang sistem presensi karyawan berbasis jam server dengan deteksi status kehadiran dan keterlambatan real-time (PHP, MySQL, Tailwind CSS), modul pengajuan dan approval cuti/sakit bertingkat, visualisasi grafik analitik via Chart.js, serta engine ekspor laporan rekapitulasi kehadiran resmi ke format PDF menggunakan library FPDF.",
    visualHtml: `
      <div class="hero-card hero-bg-teal">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-teal"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-emerald">WORKFORCE ANALYTICS</div>
            <div class="hc-title">ATTENDANCE &amp;<br/>HR APPROVAL SYSTEM</div>
            <div class="hc-desc">Server-synchronized employee check-in/out system with real-time lateness detection, tiered leave approval workflows, Chart.js analytics, and automated FPDF official reports.</div>
            <div class="hc-badges">
              <span class="hc-badge">PHP &amp; MYSQL</span>
              <span class="hc-badge">CHART.JS</span>
              <span class="hc-badge">FPDF EXPORT</span>
            </div>
            <a class="hc-cta hc-cta-teal" href="https://github.com/Rizky-777/Aplikasi-Presensi-Karyawan-BNSP" target="_blank">VIEW SOURCE CODE &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen light-ui">
                <img src="${docImg("evidence-presensi-rekap.png")}" alt="Presensi Dashboard" />
                <div class="floating-metric fm-top"><span>Reporting</span><strong>FPDF PDF</strong></div>
                <div class="floating-metric fm-bot"><span>Analytics</span><strong>Chart.js</strong></div>
              </div>
              <div class="laptop-base"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  {
    icon: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    title: 'Sistem Informasi Perpustakaan "Cakrawala" — Universitas Siliwangi',
    year: "Agu 2026 – Sep 2026",
    role: "Full-Stack Web Developer & QA Tester",
    techStack: "PHP Native, MySQL (PDO), Bootstrap 5, DataTables, SweetAlert2, JavaScript, Functional Testing",
    links: [
      { label: "Source Code (GitHub)", url: "https://github.com/Rizky-777/Perpustakaan-Rizky", type: "github" },
    ],
    story:
      "Membangun aplikasi manajemen sirkulasi perpustakaan berbasis web (PHP, MySQL PDO, Bootstrap 5) dengan arsitektur modular dan standar keamanan session serta enkripsi password_hash(). Mengembangkan modul CRUD master data buku dan anggota dengan validasi stok real-time, logika transaksi peminjaman & pengembalian buku dengan algoritma kalkulasi denda keterlambatan otomatis (Rp1.000/hari), serta laporan transaksi dinamis.",
    visualHtml: `
      <div class="hero-card hero-bg-blue">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-blue"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-sky">DIGITAL CIRCULATION SUITE</div>
            <div class="hc-title">CAKRAWALA<br/>LIBRARY SYSTEM</div>
            <div class="hc-desc">Modular PHP PDO &amp; MySQL library portal featuring real-time inventory validation, automated overdue fine calculation (Rp1.000/day), DataTables, and session security.</div>
            <div class="hc-badges">
              <span class="hc-badge">PHP PDO</span>
              <span class="hc-badge">REAL-TIME STOCK</span>
              <span class="hc-badge">BOOTSTRAP 5</span>
            </div>
            <a class="hc-cta hc-cta-blue" href="https://github.com/Rizky-777/Perpustakaan-Rizky" target="_blank">VIEW SOURCE CODE &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen light-ui">
                <img src="${docImg("evidence-perpustakaan-dashboard.png")}" alt="Perpustakaan Cakrawala Dashboard" />
                <div class="floating-metric fm-top"><span>Security</span><strong>PDO + Hash</strong></div>
                <div class="floating-metric fm-bot"><span>Auto Fine</span><strong>Rp1.000/hari</strong></div>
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
    title: "Credit Scoring System & Production MLOps Pipeline — Membangun Sistem Machine Learning (Dicoding)",
    year: "Mei 2026 – Jun 2026",
    role: "MLOps & QA Automation Engineer",
    techStack: "Python, Random Forest Classifier, Scikit-Learn, MLflow Autolog, GitHub Actions CI/CD, Prometheus, Grafana, Docker",
    links: [
      { label: "CI/CD Workflow (GitHub)", url: "https://github.com/Rizky-777/Workflow-CI", type: "github" },
      { label: "Experiment Repo (GitHub)", url: "https://github.com/Rizky-777/Eksperimen_SML_Rizky-Maulana-Harahap", type: "github" },
      { label: "Dicoding Credential", url: "https://www.dicoding.com/certificates/MEPJOGLKLZ3V", type: "web" },
    ],
    story:
      "Membangun sistem prediksi kelayakan kredit nasabah (Creditworthiness) menggunakan Random Forest Classifier; mengotomatisasi experiment tracking, parameter tuning, dan artefak model via MLflow Autolog. Mengintegrasikan pipeline CI/CD otomatis via GitHub Actions serta merancang custom exporter Prometheus untuk memantau 5 metrik operasional (latensi inferensi, total request, error rate, CPU & RAM). Mengonfigurasi dashboard telemetri dan sistem alerting otomatis pada Grafana untuk deteksi anomali performa model secara real-time.",
    visualHtml: `
      <div class="hero-card hero-bg-amber">
        <div class="hero-grid-bg"></div>
        <div class="hero-glow-amber"></div>
        <div class="hero-content-split">
          <div class="hc-left">
            <div class="hc-kicker hc-gold">PRODUCTION MLOPS &amp; CI/CD</div>
            <div class="hc-title">CREDIT SCORING &amp;<br/>TELEMETRY ENGINE</div>
            <div class="hc-desc">End-to-end Random Forest creditworthiness pipeline with MLflow Autolog, GitHub Actions CI/CD, custom Prometheus exporter (5 live metrics), and Grafana alerting.</div>
            <div class="hc-badges">
              <span class="hc-badge">MLFLOW AUTOLOG</span>
              <span class="hc-badge">PROMETHEUS</span>
              <span class="hc-badge">GRAFANA ALERT</span>
            </div>
            <a class="hc-cta hc-cta-amber" href="https://github.com/Rizky-777/Workflow-CI" target="_blank">INSPECT PIPELINE &raquo;</a>
          </div>
          <div class="hc-right-3d">
            <div class="laptop-3d">
              <div class="laptop-screen">
                <img src="${docImg("evidence-grafana-telemetry.png")}" alt="Grafana Telemetry" />
                <div class="floating-metric fm-top"><span>Latency</span><strong>&lt;300ms</strong></div>
                <div class="floating-metric fm-bot"><span>CI/CD</span><strong>GitHub Actions</strong></div>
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
    return `<svg width="20" height="20" viewBox="0 0 24 24" style="flex-shrink:0"><path d="M8.5 3L3 12.5l3.5 6L12 9 8.5 3z" fill="#0F9D58"/><path d="M15.5 3H8.5l6.5 11.2 3.5-6L15.5 3z" fill="#F4B400"/><path d="M6.5 18.5h11l3.5-6H10L6.5 18.5z" fill="#4285F4"/></svg>`;
  }
  if (type === "github") {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="#111" style="flex-shrink:0"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A10 10 0 0 0 22 12c0-5.5-4.5-10-10-10z"/></svg>`;
  }
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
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
              </a>
            `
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="4" fill="#fff"/><path d="M4 7l8 5 8-5v10H4V7z" fill="#EA4335"/><path d="M4 7l8 5 8-5" stroke="#fff" stroke-width="1.5"/></svg>
          <span>riskimaulanu2002@gmail.com</span>
        </a>
        <a class="contact-item" href="https://wa.me/6289519851142">
          <svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#25D366"/><path d="M16.5 14.5c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" fill="#fff"/></svg>
          <span>+62-895-1985-1142</span>
        </a>
        <a class="contact-item" href="https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/">
          <svg width="20" height="20" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#0A66C2"/><path d="M7 10v7M7 7v.5M11 10v7M11 13a3 3 0 0 1 6 0v4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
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
    padding: 44px 66px 32px 66px;
    overflow: hidden;
  }
  .page-break {
    page-break-after: always;
    break-after: page;
  }
  .slide-body {
    display: flex;
    gap: 52px;
    flex: 1;
    min-height: 0;
    margin-bottom: 22px;
  }
  .sidebar {
    width: 390px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding-top: 2px;
  }
  .project-icon {
    margin-bottom: 16px;
  }
  .project-title {
    font-size: 24px;
    font-weight: 700;
    line-height: 1.26;
    color: #0d0d0d;
    margin-bottom: 22px;
  }
  .meta-block {
    margin-bottom: 18px;
  }
  .meta-label {
    font-size: 19px;
    font-weight: 700;
    color: #111111;
    margin-bottom: 4px;
  }
  .meta-value {
    font-size: 17.5px;
    line-height: 1.42;
    color: #4a4a4a;
  }
  .pub-links {
    display: flex;
    flex-direction: column;
    gap: 9px;
    margin-top: 6px;
  }
  .pub-link {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 16.5px;
    color: #27272a;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .story-heading {
    font-size: 26px;
    font-weight: 700;
    color: #0d0d0d;
    margin-bottom: 10px;
  }
  .story-text {
    font-size: 18px;
    line-height: 1.48;
    color: #444444;
    text-align: justify;
    margin-bottom: 22px;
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
    padding: 42px 52px;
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
    width: 470px;
    flex-shrink: 0;
  }
  .hc-kicker {
    font-size: 13px;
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
    font-size: 36px;
    font-weight: 800;
    line-height: 1.12;
    color: #ffffff;
    letter-spacing: -0.02em;
    margin-bottom: 16px;
  }
  .hc-desc {
    font-size: 16px;
    line-height: 1.55;
    color: #cbd5e1;
    margin-bottom: 22px;
  }
  .hc-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 24px;
  }
  .hc-badge {
    font-size: 12px;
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
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-decoration: none;
    color: #ffffff;
    padding: 12px 22px;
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
    width: 680px;
    transform: rotateY(-12deg) rotateX(6deg);
    transform-style: preserve-3d;
    position: relative;
  }
  .laptop-screen {
    width: 100%;
    height: 410px;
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
    padding-top: 16px;
    display: grid;
    grid-template-columns: 1.15fr 1.25fr 1.6fr 1.1fr;
    gap: 24px;
    align-items: start;
  }
  .footer-title {
    font-size: 21px;
    font-weight: 700;
    color: #0d0d0d;
    margin-bottom: 5px;
  }
  .footer-sub {
    font-size: 17.5px;
    color: #52525b;
    line-height: 1.35;
  }
  .footer-contacts {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .contact-item {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 16.5px;
    color: #3f3f46;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .footer-right {
    text-align: left;
  }
  .footer-sub-sm {
    font-size: 17px;
    color: #52525b;
    margin-bottom: 4px;
  }
  .footer-title-lg {
    font-size: 23px;
    font-weight: 700;
    color: #0d0d0d;
    line-height: 1.22;
  }
</style>
</head>
<body>
${slidesHtml}
</body>
</html>`;

const outHtmlPath = path.resolve("doc Rizky/Portofolio_Rizky_Maulana_Harahap_Terbaru.html");
const outPdfPath = path.resolve("doc Rizky/Portofolio_Rizky_Maulana_Harahap_Terbaru.pdf");

fs.writeFileSync(outHtmlPath, htmlContent, "utf8");

let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
} catch {
  browser = await chromium.launch({ headless: true });
}

const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto("file:///" + outHtmlPath.replace(/\\/g, "/"), { waitUntil: "networkidle" });

await page.pdf({
  path: outPdfPath,
  width: "20in",
  height: "11.25in",
  printBackground: true,
  preferCSSPageSize: false,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

await browser.close();
const stats = fs.statSync(outPdfPath);
console.log(`Compiled Doc Portofolio PDF: ${outPdfPath} (${(stats.size / 1024).toFixed(1)} KB)`);
