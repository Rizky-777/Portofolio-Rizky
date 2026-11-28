---
name: portfolio-migration-qa
description: Migrasi total portofolio berbasis template Signal Ledger ke data Rizky Maulana Harahap, lengkap dengan verifikasi PowerShell (.ps1), pengujian Playwright E2E live browser (1440px & 390px), dan deployment ke Vercel/Wasmer.
---

# Portfolio Migration & Verification Protocol

Protokol wajib saat memigrasikan, memperbarui, atau memvalidasi website portofolio berbasis template *Signal Ledger* agar tetap konsisten secara desain namun 100% akurat menggunakan data **Rizky Maulana Harahap**.

## Langkah Wajib Pertama (Eksplorasi Proyek)
Sebelum mengubah kode atau mengajukan pertanyaan desain, **wajib membaca dan memetakan seluruh proyek template asli** (`client/index.html`, `client/src/App.tsx`, `Home.tsx`, `Creator.tsx`, `CreatorDetail.tsx`, `AwardsGrid.tsx`, `CertificateCoverflow.tsx`, `TechIcon.tsx`, `LanguageContext.tsx`, `translations.ts`, `ThemeContext.tsx`, `portfolio.ts`, `server/index.ts`, `vite.config.ts`, `package.json`, `doc-fauzi/`, `todo.md`, `verification.md`, `ideas.md`, `README.md`) untuk memahami alur server, routing (`/`, `/creator`, `/content`), komponen UI, animasi, dan aset (`client/public/creator/`, `client/public/documentation/`).

## Arsitektur Eksekusi Multi-Agent (7 Agen Spesialis)
1. **Core Data, Credentials & SEO Engineer**: `portfolio.ts`, `client/index.html`, link Google Drive sertifikat/Brighton, Netlify, JITER, GitHub `Rizky-777`, PDF `/CV_Rizky_Maulana_Harahap_Terbaru.pdf`.
2. **Bilingual i18n & Editorial Copywriter**: Sinkronisasi 100% kamus `EN` & `ID` di `translations.ts` dan `LanguageContext.tsx`.
3. **Signal Ledger UI, Branding & Monogram Refactorer**: Ubah monogram `FN` → `RMH` dan giant watermark `RIZKY / MAULANA HARAHAP`, jaga tema `#FAF9F5` / `#0B1735` / `#246BFD` serta animasi `SignalStream` & `SignalOrbit`.
4. **Tech Stack Matrix & SVG Icon Architect**: Tambah ikon SVG adaptif tema di `TechIcon.tsx` untuk Multi-CLI, MCP, Browser-Use, Stagehand, OpenClaw, n8n, Hermes Agent, Obsidian, Ponytail, Laravel 12, Filament v3, Reverse Engineering (JADX, Apktool, Burp Suite, Wireshark).
5. **Awards, 3D Coverflow & Creator Route Specialist**: Perbarui `CertificateCoverflow.tsx`, `AwardsGrid.tsx`, `Creator.tsx`, `CreatorDetail.tsx`, dan bersihkan gambar Fauzi di `client/public/`.
6. **Documentation, Hygiene & PowerShell `.ps1` QA Engineer**: Update `README.md`, `ideas.md`, `todo.md`, `verification.md`, konfigurasi `vercel.json`/`wasmer.toml`, dan buat `scripts/test_portfolio_migration.ps1`.
7. **Playwright E2E Automation Engineer**: Buat test E2E *live server* pada viewport `1440x900` dan `390x844` (uji tema, bahasa, filter, modal, routing `/creator`, `naturalWidth > 0`, 0 console error, HTTP 200 PDF CV).

## Sumber Kebenaran Data (Single Source of Truth)
1. **CV Terbaru (HTML/PDF/DOCX)**: `client/public/CV_Rizky_Maulana_Harahap_Terbaru.html` & `/CV_Rizky_Maulana_Harahap_Terbaru.pdf`
2. **Arsip CV & Tautan Kredensial**: Seluruh file & link eksternal (Google Drive sertifikat/surat rekomendasi, Netlify, Jurnal JITER) di `doc Rizky/`.
3. **Repositori GitHub**: `https://github.com/Rizky-777` (khususnya `Project-N8N-Google-drive-dan-sheet` & `Project-Ai-researsch-Rag-Dan-Data-Analist`).
4. **Tracker & Acuan Template**: `todo.md`, `verification.md`, `ideas.md`, `README.md`.

## Aturan Desain & Konten
- **Pertahankan Template**: Gunakan sistem desain *Signal Ledger* (tipografi, palet *midnight/warm paper/cobalt*, *continuous stream*, *orbit motion*, *light/dark theme toggle*, modal *Contact*).
- **Ganti Identitas 100%**: Hapus seluruh sisa data pemilik lama (`Fauzi Noorsyabani`, email/link lama, monogram `FN` → ganti ke `RMH`).
- **Standar Keahlian**: Wajib menonjolkan **Hermes Agent** (fokus utama ekosistem otonom terkini), **OpenClaw**, **Multi-CLI Orchestration** (Claude Code CLI, Aider, OpenHands, Goose), **Model Context Protocol (MCP)**, **Autonomous Browser Automation** (Browser-Use, Stagehand), **AI Business Automation** (arsip proyek n8n, Google Workspace), **Obsidian PKM**, **Ponytail**, serta **Reverse Engineering & Keamanan Siber** (JADX, Apktool, Burp Suite, Wireshark).
- **Larangan Konten**: Pastikan **0 kata "Apple"** dan **0 kata "IoT"** pada CV maupun profil umum.

## Gerbang Verifikasi Wajib (Quality Gates)
Tugas belum selesai sebelum seluruh tahap verifikasi di bawah ini **100% LULUS**:
1. **Build & Type Check**: `npm install` (jika perlu), `tsc --noEmit`, dan `npm run build` bebas error.
2. **PowerShell Validation (`scripts/test_portfolio_migration.ps1`)**:
   - Memverifikasi 0 kemunculan data/identitas pemilik lama.
   - Memverifikasi kelengkapan data Rizky Maulana Harahap, proyek unggulan, dan tautan `/CV_Rizky_Maulana_Harahap_Terbaru.pdf`.
3. **Playwright E2E (Live Dev Server, Bukan HTML Statis)**:
   - Uji pada viewport **Desktop (`1440x900`)** dan **Mobile (`390x844`)**.
   - Verifikasi: tidak ada *horizontal overflow*, 0 *console/page errors*, seluruh gambar termuat (`naturalWidth > 0`), *theme toggle* berfungsi, filter proyek/skill interaktif, modal Contact terbuka normal, dan link PDF CV merespons HTTP `200`.
4. **Deployment Production (Vercel / Wasmer)**:
   - Pastikan konfigurasi `vercel.json` atau `wasmer.toml` valid untuk SPA routing dan akses file statis PDF.
   - Verifikasi URL *live* setelah deploy.
