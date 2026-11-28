# Panduan Master Prompt Migrasi Portofolio — Rizky Maulana Harahap

Panduan eksekusi lengkap langkah demi langkah (**Langkah 1 s/d Langkah 10**) untuk memigrasikan total proyek portofolio berbasis arsitektur **Signal Ledger** dari pemilik lama (Fauzi) menjadi portofolio profesional milik **Rizky Maulana Harahap** menggunakan seluruh *slash command*, skill workspace, tim **7 Agen Multi-Agent**, pengujian **PowerShell (`.ps1`)**, **Playwright E2E**, **Live Browser Chrome**, dan deployment **Vercel / Wasmer**.

> **Aturan Pakai:** Jalankan secara berurutan dari Langkah 1 hingga Langkah 10. Cukup salin (*copy-paste*) isi di dalam blok kode tiap langkah ke kolom chat.

---

## Langkah 1: Audit Total Codebase, Cari Skill Marketplace & Wawancara (`/grill-me`)
*Tujuan: Agen membaca tuntas seluruh file kode proyek teman Anda, mengekstrak seluruh data & tautan Anda (CV, Drive, Netlify, JITER, GitHub), mencarikan skill/plugin Marketplace terbaik, lalu mewawancarai Anda sebelum menulis satu baris kode pun.*

```text
/grill-me Aktifkan dan ikuti instruksi skill lokal di `.agents/skills/grill-me/SKILL.md`, `grill-with-docs`, dan `portfolio-migration-qa`. Saya ingin memperbarui total website portofolio di workspace ini dengan tetap **mempertahankan arsitektur, tata letak, dan sistem desain Signal Ledger milik teman saya (Fauzi)**, namun mengganti 100% seluruh identitas, data, aset, monogram, proyek, dan dokumentasi menjadi milik saya (**Rizky Maulana Harahap**).

**LANGKAH WAJIB PERTAMA (EKSPLORASI TOTAL SEBELUM BERTANYA ATAU MENGUBAH KODE):**
1. **Audit seluruh kode proyek teman saya di workspace ini** secara menyeluruh:
   - Entry & Routing: `client/index.html`, `client/src/App.tsx`, `client/src/main.tsx`, `server/index.ts`, `vite.config.ts`, `package.json`, `tsconfig.json`.
   - Halaman & Komponen: `client/src/pages/Home.tsx`, `Creator.tsx`, `CreatorDetail.tsx`, `NotFound.tsx`, serta komponen `AwardsGrid.tsx`, `CertificateCoverflow.tsx`, `TechIcon.tsx`, `Map.tsx`, `ManusDialog.tsx`, `ErrorBoundary.tsx`.
   - State & Data: `client/src/contexts/ThemeContext.tsx`, `LanguageContext.tsx` (beserta file `translations.ts`), `client/src/data/portfolio.ts`, dan `client/src/index.css`.
   - Aset & Dokumentasi: isi folder `client/public/` (termasuk `creator/` dan `documentation/`), `doc-fauzi/`, `todo.md`, `verification.md`, `ideas.md`, dan `README.md`.
2. **Baca mandiri seluruh sumber data saya** (jangan minta saya mengetik ulang):
   - CV utama: `client/public/CV_Rizky_Maulana_Harahap_Terbaru.html` & `/CV_Rizky_Maulana_Harahap_Terbaru.pdf`.
   - Seluruh arsip CV di folder `doc Rizky/`.
   - Semua **tautan eksternal yang ada di dalam CV** (link Google Drive sertifikat & Surat Rekomendasi Brighton No: `001/DM/BRBP-04/9/2025`, link Netlify `timely-wisp-5cdb20.netlify.app`, publikasi Jurnal JITER Unila, dan LinkedIn).
   - Repo GitHub saya (`https://github.com/Rizky-777`), khususnya `Project-N8N-Google-drive-dan-sheet` dan `Project-Ai-researsch-Rag-Dan-Data-Analist`.

**SETELAH SELESAI MEMBACA SEMUANYA:**
1. Cari dan rekomendasikan **plugin, skill, atau MCP tools** dari Agent Marketplace yang paling relevan untuk React 19, Tailwind CSS 4, Playwright E2E, dan Vercel/Wasmer deployment agar saya klik pasang dulu sebelum eksekusi.
2. Lakukan **wawancara ketat (`grill-me`)** kepada saya untuk menyepakati keputusan kritis:
   - Penggantian aset foto profil (hero/about), gambar proyek (`client/public/documentation/`), dan sertifikat untuk `CertificateCoverflow.tsx`.
   - Nasib rute `/creator` & `/content` (`Creator.tsx` & `CreatorDetail.tsx`): apakah diisi showcase AI Automation/artikel saya atau disesuaikan.
   - Penyesuaian monogram `FN` → `RMH` dan giant watermark `FAUZI / NOORSYABANI` → `RIZKY / MAULANA HARAHAP`.
   - Pilihan target deployment utama (**Vercel** atau **Wasmer**) serta hal-hal lain yang masih ambigu.
```

---

## Langkah 2: Susun Spesifikasi Teknis & Peta Tiket (`/plan`)
*Tujuan: Mengubah hasil wawancara dan temuan codebase menjadi spesifikasi teknis lengkap dan checklist resmi di `todo.md`.*

```text
/plan Gunakan skill lokal `to-spec`, `to-tickets`, dan `portfolio-migration-qa` (`.agents/skills/`). Berdasarkan hasil wawancara kita serta audit menyeluruh codebase (`App.tsx`, `Home.tsx`, `Creator.tsx`, `TechIcon.tsx`, `CertificateCoverflow.tsx`, `AwardsGrid.tsx`, `LanguageContext`, `ThemeContext`, `server/index.ts`, `todo.md`, `verification.md`, `ideas.md`), susun rencana migrasi file demi file yang detail dan terukur:

1. **Peta Migrasi Data, i18n & Identitas**:
   - Skema perubahan `client/src/data/portfolio.ts`, file `translations.ts` (`EN` & `ID`), dan `client/index.html` (meta tags, title, OG image, favicon).
   - Integrasi seluruh proyek unggulan: HGM Logistic (Haversine & Geofencing), Autonomous Multi-Agent Deep Research & RAG (`Project-Ai-researsch-Rag-Dan-Data-Analist`), Enterprise AI Office Automation (`Project-N8N-Google-drive-dan-sheet`), PlantCare Mobile App, dan Publikasi Jurnal JITER.
   - Integrasi tautan Google Drive sertifikat/surat rekomendasi Brighton, tombol unduh `/CV_Rizky_Maulana_Harahap_Terbaru.pdf`, dan zero "Apple"/"IoT" leaks.
2. **Peta Refactor UI, SVG Icons & Rute**:
   - Penggantian monogram `FN` → `RMH` di navbar, hero, dossier rails, dan footer; pembaruan giant watermark typography.
   - Penambahan ikon SVG kustom di `TechIcon.tsx` untuk stack mutakhir (Multi-CLI: Claude Code, Aider, OpenHands, Goose; MCP; Browser-Use; Stagehand; OpenClaw; n8n; Hermes Agent; Obsidian; Ponytail; Laravel 12; Filament; Reverse Engineering JADX/Apktool/Burp Suite).
   - Penyelarasan `CertificateCoverflow.tsx`, `AwardsGrid.tsx`, serta rute `/creator` & `/content`.
3. **Peta Sanitasi Aset & Tracking**:
   - Pembersihan gambar milik Fauzi di `client/public/` & `doc-fauzi/` agar tidak ada visual pemilik lama yang bocor.
   - Pembaruan `todo.md` dan `verification.md` sebagai tracker resmi migrasi Rizky.
4. **Peta Quality Gates (`.ps1` + Playwright E2E + Deployment)**:
   - Desain skrip validasi `scripts/test_portfolio_migration.ps1`.
   - Desain test suite **Playwright E2E** terhadap *live server* pada viewport **1440px** dan **390px**.
   - Penyiapan konfigurasi deployment production (**`vercel.json`** dan/atau **`wasmer.toml`**) agar SPA routing (`/creator/*`) dan akses statis `/CV_Rizky_Maulana_Harahap_Terbaru.pdf` berjalan mulus.
```

---

## Langkah 3: Audit Arsitektur & Kontrak Kode (`/boost`)
*Tujuan: Membedah potensi bug, type safety, performa animasi, aksesibilitas, dan celah pengujian sebelum tim agen bekerja.*

```text
/boost Gunakan skill lokal `codebase-design` dan `improve-codebase-architecture` (`.agents/skills/`). Lakukan tinjauan arsitektur mendalam terhadap rencana migrasi di atas:
- Validasi kontrak tipe TypeScript antara `portfolio.ts`, `translations.ts`, `Home.tsx`, `Creator.tsx`, dan `CertificateCoverflow.tsx` agar pergantian bahasa (`EN`/`ID`) dan tema (`light`/`dark`) tidak menyebabkan layout shift atau broken state.
- Pastikan seluruh komponen SVG baru di `TechIcon.tsx` mewarisi aturan warna adaptif tema (`#FAF9F5` / `#0B1735` / `#246BFD`) dan tetap ringan.
- Pastikan aturan aksesibilitas (`prefers-reduced-motion`, focus trap modal Radix Dialog, skip-links) dan konfigurasi `server/index.ts` serta `vite.config.ts` siap untuk production Vercel/Wasmer tanpa error chunk atau path.
- Perketat skenario uji `.ps1` dan Playwright E2E agar tidak ada satu pun regresi yang lolos.
```

---

## Langkah 4: Eksekusi Paralel Tim 7 Agen Spesialis (`/teamwork`)
*Tujuan: Mengerahkan 7 agen otonom secara paralel dengan pembagian file dan tanggung jawab yang sangat spesifik dan menyeluruh.*

```text
/teamwork Kerahkan tim multi-agent berisi **7 Agen Spesialis secara paralel** (terapkan skill lokal `implement-spec`, `tdd`, `cv-template-match`, dan `portfolio-migration-qa`) untuk mengeksekusi rencana migrasi total portofolio ini. Pertahankan keindahan sistem desain *Signal Ledger* teman saya, namun jadikan 100% milik Rizky Maulana Harahap:

- **Agen 1 (Core Data, Credentials & SEO Engineer):**
  - Rombak tuntas `client/src/data/portfolio.ts` dan `client/index.html` menggunakan data CV terbaru (`CV_Rizky_Maulana_Harahap_Terbaru.html`), arsip `doc Rizky/`, GitHub `Rizky-777`, serta seluruh tautan bukti kredensial Google Drive (Brighton 97.86 & Surat Rekomendasi, Samsung, IBM, AWS, ID-Networkers), Netlify, dan Jurnal JITER.
  - Arahkan seluruh aksi unduh resume ke `/CV_Rizky_Maulana_Harahap_Terbaru.pdf`. Pastikan 0 kata "Apple" dan 0 kata "IoT".

- **Agen 2 (Bilingual i18n & Editorial Copywriter):**
  - Perbarui seluruh dictionary `translations.ts` dan `LanguageContext.tsx` (Bahasa Inggris & Bahasa Indonesia) agar setiap label hero, focus areas, fakta diri, narasi proyek, timeline pengalaman, penghargaan, dan modal kontak sinkron 100% dalam 2 bahasa tanpa sisa teks Fauzi.

- **Agen 3 (Signal Ledger UI, Branding & Monogram Refactorer):**
  - Ganti seluruh monogram `FN` menjadi **`RMH`** (navbar, hero evidence field, dossier rails, footer, dan favicon).
  - Ubah giant display watermark menjadi **`RIZKY / MAULANA HARAHAP`** sambil menjaga palet `#FAF9F5` / `#0B1735` / `#246BFD` Cobalt Signal, animasi `SignalStream`, `SignalOrbit`, dan transisi `ThemeContext` tetap mulus.

- **Agen 4 (Tech Stack Matrix & SVG Icon Architect):**
  - Perbarui kategori matrix keahlian dan tambahkan ikon SVG kustom adaptif tema di `TechIcon.tsx` untuk seluruh stack unggulan saya dengan **Hermes Agent** sebagai sorotan utama otomasi masa kini, bersama **Multi-CLI** (Claude Code, Aider, OpenHands, Goose), **MCP**, **Browser-Use**, **Stagehand**, **OpenClaw**, **Obsidian PKM**, **Ponytail**, **n8n** (proyek arsip GitHub), **Laravel 12**, **Filament v3**, **React Native**, **Reverse Engineering** (JADX, Apktool, Burp Suite, Wireshark), **Proxmox VE**, dan **RAD**.

- **Agen 5 (Awards, 3D Coverflow & Creator Route Specialist):**
  - Perbarui `CertificateCoverflow.tsx`, `AwardsGrid.tsx`, serta konten halaman `Creator.tsx` & `CreatorDetail.tsx` (`/creator` & `/content`) agar sesuai dengan portofolio/artikel AI & proyek saya.
  - Ganti atau bersihkan gambar-gambar Fauzi di `client/public/` (`creator/`, `documentation/`, foto profil) agar seluruh visual yang tampil valid dan milik saya.

- **Agen 6 (Documentation, Hygiene & PowerShell `.ps1` QA Engineer):**
  - Perbarui `README.md`, `ideas.md`, `todo.md` (centang seluruh progres), dan `verification.md`.
  - Siapkan konfigurasi deploy **`vercel.json`** dan/atau **`wasmer.toml`** yang mendukung SPA fallback dan file PDF statis.
  - Buat skrip verifikasi otomatis **`scripts/test_portfolio_migration.ps1`** yang mengaudit seluruh folder `client/`, `server/`, dan hasil build: memastikan **0 kemunculan** kata `"Fauzi"`, `"fauzinoorsyabani"`, monogram `"FN"`, email lama, `"Apple"`, atau `"IoT"`, sekaligus memverifikasi seluruh aset gambar & PDF benar-benar ada secara fisik.

- **Agen 7 (Playwright E2E Automation Engineer):**
  - Buat dan konfigurasikan test suite **Playwright E2E** lengkap yang menguji **live server** (bukan file HTML statis) pada viewport **Desktop (`1440x900`)** dan **Mobile (`390x844`)**:
    1. Uji perpindahan tema Light ↔ Dark & persisten localStorage.
    2. Uji perpindahan bahasa EN ↔ ID di seluruh section.
    3. Uji interaksi tab filter Tech Stack & klik semua tombol filter proyek.
    4. Uji buka-tutup Modal Detail Proyek, interaksi 3D Certificate Coverflow, dan Modal Contact.
    5. Uji navigasi ke rute `/creator` dan `/404`.
    6. Validasi tidak ada *horizontal overflow* (`scrollWidth <= innerWidth`), seluruh `<img>` termuat (`naturalWidth > 0`), 0 console/page errors, dan tautan `/CV_Rizky_Maulana_Harahap_Terbaru.pdf` merespons **HTTP 200**.
```

---

## Langkah 5: Quality Gate Total — Build, Code Review, `.ps1` & Playwright E2E (`/goal`)
*Tujuan: Tidak berhenti sampai kompilasi, review kode bersih, tes `.ps1`, dan tes Playwright E2E di live server seluruhnya LULUS 100%.*

```text
/goal Lanjutkan dan tuntaskan seluruh pekerjaan dari 7 agen tadi (gunakan skill lokal `code-review`, `unslop`, dan `diagnosing-bugs` bila ada error). Kamu DILARANG berhenti sebelum seluruh gerbang kualitas berikut **100% LULUS (PASS)** dan terdokumentasi di `todo.md` serta `verification.md`:

1. **Dependencies & Compilation**: Pastikan dependensi terpasang (`npm install` atau `pnpm install` jika `node_modules` belum ada), jalankan `tsc --noEmit`, dan jalankan `npm run build` hingga sukses tanpa error.
2. **Audit Kebersihan Kode (`code-review` & `unslop`)**: Pastikan tidak ada kode mati, sisa placeholder, atau referensi data pemilik lama yang terselip.
3. **Verifikasi PowerShell (`.ps1`)**: Jalankan `powershell -ExecutionPolicy Bypass -File scripts/test_portfolio_migration.ps1` dan pastikan seluruh assertion berstatus **`[PASS]`** (0 FAIL).
4. **Eksekusi Playwright E2E (Live Server)**: Jalankan dev/preview server lokal, eksekusi seluruh skenario **Playwright E2E** pada **Desktop (1440px)** dan **Mobile (390px)**, dan pastikan 100% test scenario LULUS tanpa *broken image*, tanpa *console error*, dan tanpa *horizontal overflow*.
```

---

## Langkah 6: Inspeksi Visual & Interaksi Nyata di Live Browser (`/browser`)
*Tujuan: Mengamati dan menguji langsung pengalaman pengguna di Chrome Live Browser seperti rekruter sungguhan.*

```text
/browser Jalankan server lokal portofolio ini dan buka langsung di **Live Browser Chrome** (bukan sekadar inspeksi HTML/Playwright headless). Uji secara visual dan interaktif pada ukuran **1440px (Desktop)** dan **390px (Mobile)**:
1. Cek animasi Hero, SignalStream, SignalOrbit, monogram `RMH`, dan watermark nama Rizky Maulana Harahap.
2. Klik langsung toggle tema Light/Dark, toggle bahasa EN/ID, tab kategori Tech Stack, Modal Detail Proyek (termasuk link GitHub repo n8n & RAG), 3D Certificate Coverflow, Modal Contact, tombol download `/CV_Rizky_Maulana_Harahap_Terbaru.pdf`, serta halaman `/creator`.
3. Laporkan jika ada cacat visual, teks terpotong, atau kontras warna yang kurang pas dan langsung perbaiki sampai sempurna.
```

---

## Langkah 7: Deployment Production ke Vercel / Wasmer & Live Audit (`/goal` + `wizard`)
*Tujuan: Merilis website portofolio ke internet publik melalui Vercel atau Wasmer dan memverifikasi URL live-nya.*

```text
/goal Gunakan konfigurasi deployment (`vercel.json` atau `wasmer.toml`) yang sudah disiapkan untuk men-deploy portofolio ini ke **Vercel (`vercel --prod`)** atau **Wasmer (`wasmer deploy`)**. Jika membutuhkan autentikasi akun/token CLI yang harus saya lakukan, gunakan skill lokal `wizard` untuk memandu langkah interaktifnya. Setelah deploy sukses, verifikasi langsung URL production *live* tersebut untuk memastikan website utama, routing `/creator`, seluruh gambar, dan unduhan `/CV_Rizky_Maulana_Harahap_Terbaru.pdf` merespons HTTP 200.
```

---

## Langkah 8: Ringkas Jendela Konteks (`/compact`) *(Opsional)*
*Tujuan: Membersihkan memori percakapan jika sesi sudah panjang sebelum menyimpan dokumentasi final.*

```text
/compact
```

---

## Langkah 9: Simpan Standar & Pelajaran ke Memori Permanen (`/learn`)
*Tujuan: Mengabadikan standar desain, pola migrasi, dan gerbang QA ke skill permanen untuk pembaruan di masa depan.*

```text
/learn Gunakan skill lokal `retro` dan `handoff` untuk mengevaluasi seluruh proses migrasi barusan, lalu perbarui skill `portfolio-migration-qa` dan aturan memori permanen agar:
- Arsitektur *Signal Ledger* (`RMH` monogram, watermark, dual-theme, bilingual `EN/ID`) selalu terjaga.
- Sumber kebenaran data selalu merujuk pada `CV_Rizky_Maulana_Harahap_Terbaru.html`, folder `doc Rizky/`, link Drive kredensial, dan GitHub `Rizky-777`.
- Setiap perubahan di masa depan wajib melewati verifikasi `scripts/test_portfolio_migration.ps1`, Playwright E2E (`1440px` & `390px`), dan deployment Vercel/Wasmer.
```

---

## Langkah 10: Otomasi Sinkronisasi Berkala (`/schedule` + Skill `automation`)
*Tujuan: Mengaktifkan agen pengawas otomatis mingguan agar portofolio selalu up-to-date dengan proyek GitHub & CV terbaru.*

```text
/schedule Aktifkan skill `automation` untuk membuat tugas terjadwal otomatis setiap hari Minggu pukul 09:00 WIB:
1. Periksa apakah ada repository publik baru atau pembaruan signifikan di GitHub `https://github.com/Rizky-777`, serta cek apakah ada perubahan pada `client/public/CV_Rizky_Maulana_Harahap_Terbaru.html` atau folder `doc Rizky/`.
2. Jika ditemukan proyek, sertifikat, atau keahlian baru, susunkan draf pembaruan untuk `portfolio.ts` dan `translations.ts` serta beritahu saya untuk persetujuan deploy.
```
