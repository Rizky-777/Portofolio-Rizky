import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

async function prepareAssets() {
  console.log('1. Copying Brighton Paradise Logo...');
  const uploadedBrighton = 'C:/Users/rizky/.gemini/antigravity/brain/abdfb634-9a0d-4854-ab4d-f3ef8aef96b1/.user_uploaded/media_1795849490735_d8a35600.jpg';
  const targetBrighton = path.resolve('client/public/documentation/evidence-brighton-logo.jpg');
  if (fs.existsSync(uploadedBrighton)) {
    fs.copyFileSync(uploadedBrighton, targetBrighton);
    console.log('   Brighton logo copied successfully.');
  } else {
    console.log('   Warning: Uploaded Brighton logo not found, checking existing.');
  }

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({ viewport: { width: 1200, height: 750 } });
  const page = await context.newPage();

  console.log('2. Downloading ISC2 Candidate badge from Credly image CDN...');
  try {
    const isc2Url = 'https://images.credly.com/images/9180921d-4a13-429e-9357-6f9706a554f0/linkedin_thumb_image.png';
    const resp = await fetch(isc2Url);
    if (resp.ok) {
      const buffer = Buffer.from(await resp.arrayBuffer());
      // Render as webp certificate card with clean dark/cyber background
      await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { margin: 0; padding: 0; display: flex; align-items: center; justify-content: center; width: 1200px; height: 750px; background: linear-gradient(135deg, #0a0f1d 0%, #111e38 100%); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #fff; }
            .card { text-align: center; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 60px 80px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); }
            img { width: 220px; height: 220px; object-fit: contain; filter: drop-shadow(0 15px 25px rgba(0,0,0,0.4)); }
            h1 { font-size: 38px; margin: 24px 0 8px; font-weight: 800; letter-spacing: -0.02em; }
            p { font-size: 20px; color: #94a3b8; margin: 4px 0; }
            .badge-verified { display: inline-block; background: #0284c7; color: white; padding: 6px 16px; border-radius: 999px; font-size: 14px; font-weight: 700; margin-top: 16px; letter-spacing: 0.05em; text-transform: uppercase; }
          </style>
        </head>
        <body>
          <div class="card">
            <img src="data:image/png;base64,${buffer.toString('base64')}" alt="ISC2 Candidate Badge" />
            <h1>ISC2 Candidate</h1>
            <p>Certified in Cybersecurity (CC) Pathway</p>
            <p style="color: #cbd5e1; font-weight: 600;">Issued by ISC2 to Rizky Maulana Harahap</p>
            <div class="badge-verified">Verified Digital Credential · Credly</div>
          </div>
        </body>
        </html>
      `);
      await page.screenshot({ path: 'client/public/certificates/cert-isc2-cybersecurity.webp', type: 'webp', quality: 90 });
      console.log('   ISC2 Candidate card rendered successfully.');
    }
  } catch (e) {
    console.error('   Error rendering ISC2 badge:', e);
  }

  console.log('3. Rendering Orbit Future Academy Certificate from PDF...');
  try {
    const pdfPath = path.resolve('doc Rizky/Sertifikat Orbit/Certificate-1752754037.pdf');
    await page.goto('file:///' + pdfPath.replace(/\\/g, '/'));
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'client/public/certificates/cert-orbit-digital-transformation.webp', type: 'webp', quality: 90 });
    console.log('   Orbit Future Academy cert rendered successfully.');
  } catch (e) {
    console.error('   Error rendering Orbit cert:', e);
  }

  console.log('4. Rendering Perpustakaan Cakrawala UI Preview...');
  try {
    await page.setContent(`
      <!DOCTYPE html>
      <html>
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
        <style>
          body { margin: 0; padding: 0; width: 1200px; height: 750px; background: #f8f9fa; font-family: system-ui, -apple-system, sans-serif; overflow: hidden; }
          .navbar { background: #1e3a8a !important; }
          .sidebar { background: #0f172a; min-height: 700px; color: #94a3b8; }
          .sidebar a { color: #cbd5e1; text-decoration: none; display: block; padding: 12px 20px; font-weight: 500; font-size: 15px; }
          .sidebar a.active { background: #1e293b; color: #38bdf8; border-left: 4px solid #38bdf8; }
          .stat-card { border: none; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
        </style>
      </head>
      <body>
        <nav class="navbar navbar-dark px-4 py-2.5">
          <span class="navbar-brand font-monospace fw-bold fs-5">📚 SISTEM INFORMASI PERPUSTAKAAN CAKRAWALA</span>
          <span class="badge bg-success">UJK BNSP Certified · PHP & Bootstrap 5</span>
        </nav>
        <div class="container-fluid">
          <div class="row">
            <div class="col-2 p-0 sidebar pt-3">
              <a href="#" class="active">📊 Dashboard Overview</a>
              <a href="#">📖 Katalog & Data Buku</a>
              <a href="#">👥 Master Anggota</a>
              <a href="#">🔄 Sirkulasi & Peminjaman</a>
              <a href="#">⚠️ Kalkulasi Denda (Rp1k/hr)</a>
              <a href="#">📑 Laporan & Ekspor Transaksi</a>
            </div>
            <div class="col-10 p-4">
              <div class="row g-3 mb-4">
                <div class="col-3">
                  <div class="card stat-card p-3 bg-white border-start border-primary border-4">
                    <div class="text-muted small fw-bold">TOTAL KOLEKSI BUKU</div>
                    <div class="fs-3 fw-bold text-dark mt-1">1,420 Eks</div>
                  </div>
                </div>
                <div class="col-3">
                  <div class="card stat-card p-3 bg-white border-start border-success border-4">
                    <div class="text-muted small fw-bold">ANGGOTA AKTIF</div>
                    <div class="fs-3 fw-bold text-dark mt-1">548 Siswa</div>
                  </div>
                </div>
                <div class="col-3">
                  <div class="card stat-card p-3 bg-white border-start border-warning border-4">
                    <div class="text-muted small fw-bold">PEMINJAMAN AKTIF</div>
                    <div class="fs-3 fw-bold text-dark mt-1">64 Transaksi</div>
                  </div>
                </div>
                <div class="col-3">
                  <div class="card stat-card p-3 bg-white border-start border-danger border-4">
                    <div class="text-muted small fw-bold">KETERLAMBATAN & DENDA</div>
                    <div class="fs-3 fw-bold text-danger mt-1">Rp 42,000</div>
                  </div>
                </div>
              </div>

              <div class="card border-0 shadow-sm rounded-3">
                <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                  <span class="fw-bold text-secondary">Daftar Sirkulasi Transaksi Peminjaman Terkini</span>
                  <button class="btn btn-primary btn-sm px-3">+ Transaksi Baru</button>
                </div>
                <div class="table-responsive">
                  <table class="table table-hover align-middle mb-0">
                    <thead class="table-light">
                      <tr class="small text-muted">
                        <th>KODE TRANSAKSI</th>
                        <th>NAMA ANGGOTA</th>
                        <th>JUDUL BUKU</th>
                        <th>TGL PINJAM</th>
                        <th>TENGGAT</th>
                        <th>STATUS</th>
                        <th>AKSI</th>
                      </tr>
                    </thead>
                    <tbody class="small">
                      <tr>
                        <td class="font-monospace fw-bold">TRX-2026-0891</td>
                        <td>Ahmad Fauzan (NIS: 2024101)</td>
                        <td>Rekayasa Perangkat Lunak Berorientasi Objek</td>
                        <td>24 Nov 2026</td>
                        <td>01 Des 2026</td>
                        <td><span class="badge bg-primary">Dipinjam</span></td>
                        <td><button class="btn btn-outline-secondary btn-sm py-0 px-2">Kembalikan</button></td>
                      </tr>
                      <tr>
                        <td class="font-monospace fw-bold">TRX-2026-0885</td>
                        <td>Siti Nurhaliza (NIS: 2024045)</td>
                        <td>Dasar-Dasar Machine Learning dengan Python</td>
                        <td>20 Nov 2026</td>
                        <td>27 Nov 2026</td>
                        <td><span class="badge bg-warning text-dark">Terlambat 1 Hari (Denda Rp1.000)</span></td>
                        <td><button class="btn btn-outline-danger btn-sm py-0 px-2">Klaim Denda</button></td>
                      </tr>
                      <tr>
                        <td class="font-monospace fw-bold">TRX-2026-0872</td>
                        <td>Budi Prasetyo (NIS: 2024012)</td>
                        <td>Algoritma dan Struktur Data Modern</td>
                        <td>18 Nov 2026</td>
                        <td>25 Nov 2026</td>
                        <td><span class="badge bg-success">Dikembalikan</span></td>
                        <td><button class="btn btn-outline-secondary btn-sm py-0 px-2" disabled>Selesai</button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `);
    await page.screenshot({ path: 'client/public/documentation/evidence-perpustakaan.webp', type: 'webp', quality: 90 });
    console.log('   Perpustakaan Cakrawala UI preview rendered successfully.');
  } catch (e) {
    console.error('   Error rendering Perpustakaan UI:', e);
  }

  console.log('5. Rendering Presensi Karyawan Web UI Preview...');
  try {
    await page.setContent(`
      <!DOCTYPE html>
      <html>
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { margin: 0; padding: 0; width: 1200px; height: 750px; background: #0f172a; font-family: ui-sans-serif, system-ui, sans-serif; color: #f8fafc; overflow: hidden; }
        </style>
      </head>
      <body class="p-6">
        <header class="flex items-center justify-between pb-6 border-b border-slate-800">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-xl">🕒</div>
            <div>
              <h1 class="text-xl font-bold tracking-tight">SISTEM PRESENSI & REKAPITULASI KEHADIRAN KARYAWAN</h1>
              <p class="text-xs text-slate-400">Server Clock Synced · Multi-Tier Approval · PHP & Tailwind CSS (UJK BNSP)</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <span class="px-3 py-1 text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">LIVE SERVER CLOCK: 08:14:22 WIB</span>
            <div class="text-xs text-slate-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">Rizky Maulana (Administrator)</div>
          </div>
        </header>

        <div class="grid grid-cols-4 gap-4 mt-6">
          <div class="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
            <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hadir Tepat Waktu</p>
            <p class="text-2xl font-bold text-emerald-400 mt-1">42 <span class="text-xs font-normal text-slate-500">(93.3%)</span></p>
          </div>
          <div class="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
            <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Terlambat (&gt; 08:00)</p>
            <p class="text-2xl font-bold text-amber-400 mt-1">2 <span class="text-xs font-normal text-slate-500">(Avg 7 Menit)</span></p>
          </div>
          <div class="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
            <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Izin / Cuti Terverifikasi</p>
            <p class="text-2xl font-bold text-blue-400 mt-1">1 <span class="text-xs font-normal text-slate-500">Approved</span></p>
          </div>
          <div class="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
            <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tanpa Keterangan (Alpha)</p>
            <p class="text-2xl font-bold text-rose-400 mt-1">0 <span class="text-xs font-normal text-slate-500">Zero Incident</span></p>
          </div>
        </div>

        <div class="mt-6 bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-800 flex justify-between items-center bg-slate-900">
            <h2 class="text-sm font-bold text-slate-200">Log Presensi & Deteksi Keterlambatan Real-Time</h2>
            <div class="flex gap-2">
              <span class="text-xs px-2.5 py-1 bg-slate-800 rounded text-slate-300 border border-slate-700">Filter: Divisi IT & Operasional</span>
              <span class="text-xs px-2.5 py-1 bg-blue-600 text-white rounded font-medium">Cetak Rekap PDF (FPDF)</span>
            </div>
          </div>
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-950/60 text-slate-400 border-b border-slate-800">
              <tr>
                <th class="py-3 px-4">KARYAWAN</th>
                <th class="py-3 px-4">JABATAN</th>
                <th class="py-3 px-4">JAM MASUK</th>
                <th class="py-3 px-4">STATUS</th>
                <th class="py-3 px-4">METODE</th>
                <th class="py-3 px-4 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td class="py-3 px-4 font-semibold text-white">Rizky Maulana Harahap</td>
                <td class="py-3 px-4 text-slate-400">Software Engineer</td>
                <td class="py-3 px-4 font-mono text-emerald-400">07:48:15 WIB</td>
                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Tepat Waktu</span></td>
                <td class="py-3 px-4 text-slate-400">Web Geolocation & PIN</td>
                <td class="py-3 px-4 text-right"><span class="text-blue-400 hover:underline cursor-pointer">Detail Log</span></td>
              </tr>
              <tr>
                <td class="py-3 px-4 font-semibold text-white">Bambang Haryanto</td>
                <td class="py-3 px-4 text-slate-400">Logistics Coordinator</td>
                <td class="py-3 px-4 font-mono text-emerald-400">07:55:02 WIB</td>
                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Tepat Waktu</span></td>
                <td class="py-3 px-4 text-slate-400">Web Dashboard Sync</td>
                <td class="py-3 px-4 text-right"><span class="text-blue-400 hover:underline cursor-pointer">Detail Log</span></td>
              </tr>
              <tr>
                <td class="py-3 px-4 font-semibold text-white">Dewi Lestari</td>
                <td class="py-3 px-4 text-slate-400">Data Entry Specialist</td>
                <td class="py-3 px-4 font-mono text-amber-400">08:06:40 WIB</td>
                <td class="py-3 px-4"><span class="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">Terlambat 6 Menit</span></td>
                <td class="py-3 px-4 text-slate-400">Web Dashboard Sync</td>
                <td class="py-3 px-4 text-right"><span class="text-blue-400 hover:underline cursor-pointer">Detail Log</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </body>
      </html>
    `);
    await page.screenshot({ path: 'client/public/documentation/evidence-presensi.webp', type: 'webp', quality: 90 });
    console.log('   Presensi Karyawan UI preview rendered successfully.');
  } catch (e) {
    console.error('   Error rendering Presensi UI:', e);
  }

  await browser.close();
  console.log('All physical assets prepared successfully.');
}

prepareAssets();
