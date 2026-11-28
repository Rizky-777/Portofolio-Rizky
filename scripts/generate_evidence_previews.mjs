import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const outDir = 'client/public/documentation';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Copy already-existing image files from doc Rizky
const copyList = [
  {
    src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\Brightoon\\sertifikat1.jpg',
    dest: 'evidence-brighton-cert.jpg'
  },
  {
    src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\SMSML_Rizky Maulana Harahap\\SMSML_Rizky Maulana Harahap\\Membangun_model\\screenshoot_dashboard.png',
    dest: 'evidence-mlflow-dashboard.png'
  },
  {
    src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\SMSML_Rizky Maulana Harahap\\SMSML_Rizky Maulana Harahap\\Monitoring_dan_Logging\\5.bukti monitoring Grafana\\1.monitoring_model_request_total.png',
    dest: 'evidence-grafana-telemetry.png'
  },
  {
    src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\SMSML_Rizky Maulana Harahap\\SMSML_Rizky Maulana Harahap\\mlruns\\996981952105876901\\ed8895404cf54590831aadaaa51c4636\\artifacts\\training_confusion_matrix.png',
    dest: 'evidence-confusion-matrix.png'
  },
  {
    src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\SMSML_Rizky Maulana Harahap\\SMSML_Rizky Maulana Harahap\\mlruns\\996981952105876901\\ed8895404cf54590831aadaaa51c4636\\artifacts\\training_roc_curve.png',
    dest: 'evidence-roc-curve.png'
  },
  {
    src: 'c:\\laragon\\www\\Portofolio Rizky\\client\\public\\certificates\\automation\\cert-tau-mocha.png',
    dest: 'evidence-tau-mocha.png'
  },
  {
    src: 'c:\\laragon\\www\\Portofolio Rizky\\client\\public\\certificates\\automation\\cert-tau-appium.png',
    dest: 'evidence-tau-appium.png'
  }
];

for (const c of copyList) {
  if (fs.existsSync(c.src)) {
    fs.copyFileSync(c.src, path.join(outDir, c.dest));
    console.log(`Copied ${c.dest}`);
  } else {
    console.warn(`Source not found: ${c.src}`);
  }
}

// 2. Render PDF previews using Chrome
async function renderPdfs() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1000, height: 750 } });

  const pdfRenders = [
    {
      src: 'C:\\Users\\rizky\\.gemini\\antigravity\\brain\\abdfb634-9a0d-4854-ab4d-f3ef8aef96b1\\.user_uploaded\\media_1795846866916_203664af.pdf',
      dest: 'evidence-samsung-campus.png'
    },
    {
      src: 'C:\\Users\\rizky\\.gemini\\antigravity\\brain\\abdfb634-9a0d-4854-ab4d-f3ef8aef96b1\\.user_uploaded\\media_1795846979231_10b7a6b7.pdf',
      dest: 'evidence-pijak-grad.png'
    },
    {
      src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\Brightoon\\[Rizky] Dokumen Lembar Penilaian Magang Brighton.pdf',
      dest: 'evidence-brighton-evaluation.png'
    },
    {
      src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\Brightoon\\[Rizky] Surat Rekomendasi Kerja Brighton.pdf',
      dest: 'evidence-brighton-rekomendasi.png'
    },
    {
      src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\Sertifikat Orbit\\Certificate-1752754037.pdf',
      dest: 'evidence-orbit-academy.png'
    },
    {
      src: 'c:\\laragon\\www\\Portofolio Rizky\\doc Rizky\\dicoding ibm\\Surat Rekomendasi Coding Camp powered by DBS Foundation _Rizky maulana _227007098.pdf',
      dest: 'evidence-unsil-dbs.png'
    }
  ];

  for (const item of pdfRenders) {
    if (fs.existsSync(item.src)) {
      try {
        const fileUrl = 'file:///' + item.src.replace(/\\/g, '/');
        console.log(`Navigating to ${item.dest}...`);
        await page.goto(fileUrl, { waitUntil: 'load', timeout: 15000 });
        await page.waitForTimeout(1500);
        const destPath = path.join(outDir, item.dest);
        await page.screenshot({ path: destPath });
        console.log(`Saved screenshot ${item.dest}`);
      } catch (err) {
        console.error(`Error rendering ${item.dest}:`, err.message);
      }
    }
  }

  await browser.close();
}

renderPdfs().catch(console.error);
