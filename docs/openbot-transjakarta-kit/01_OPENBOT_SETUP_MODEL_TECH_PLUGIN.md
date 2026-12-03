# 01 · Panduan Persiapan OpenBot (`opencode` + `gemini` CLI)
**Target Role:** Manajemen Data (Sistem Informasi Operasional) — PT Transportasi Jakarta (TransJakarta)  
**Basis Data:** Ekspor Telematika Armada (`2026-Jan.xlsx` / 11 sheet: `Posisi Aktual`, `Trip Monitoring`, `Parkir 1–5+ Jam`, `Counter sensors`, `jarak tempuh`, `Unit latest data`)

---

## 1. Apa Saja yang Harus Dipersiapkan di OpenBot?
Karena baru menginstal OpenBot dengan 2 CLI (`opencode` dan `gemini`), siapkan 5 komponen berikut sebelum mulai bekerja:

1. **Workspace Khusus Proyek Data (Terpisah dari Repo Web Utama)**
   - Buat folder kerja khusus, misalnya `C:\laragon\www\TransJakarta-Ops-BI\` dengan struktur:
     - `raw/` → tempat file Excel mentah (JANGAN pernah di-commit ke GitHub publik!).
     - `cleaned/` → hasil CSV/JSON yang sudah dibersihkan & dianonimisasi (`UNIT-XX`, `DRV-XX`).
     - `scripts/` → skrip Python ETL & validasi anomali.
     - `dashboard/` → kode dashboard (Chart.js / Streamlit / Power BI `.pbix`).
     - `reports/` → template laporan operasional Excel/PDF & dokumen kajian kebutuhan sistem.
     - `.openbot/` atau `AGENTS.md` → file persona & aturan proyek.
2. **File Persona & Rules (`02_PERSONA_SYSTEM_PROMPT.md/.txt` & `04_ATURAN_GUARDRAILS_DAN_CHECKLIST.txt`)**
   - Tempelkan ke konfigurasi system prompt / `AGENTS.md` / `GEMINI.md` di root folder kerja agar `opencode` maupun `gemini` CLI otomatis memahami konteks TransJakarta, format data telematika, dan aturan privasi PII.
3. **File Skills (`03_SKILLS_TRANJ_6_BULAN.md`)**
   - Pecah menjadi skill modular agar CLI tidak kehabisan context window saat memproses file Excel besar.
4. **Environment Python Ringan (Lokal)**
   - Pastikan paket berikut terpasang sekali saja (tanpa server berat agar laptop tidak panas):
     ```powershell
     pip install openpyxl pandas duckdb
     ```
5. **Template Prompt Siap Pakai (`05_PROMPT_STARTER_SIAP_PAKAI.txt`)**
   - Gunakan prompt terstruktur per tugas (ETL → Audit Anomali → Dashboard → Template Laporan → Kajian Aplikasi).

---

## 2. Pemilihan Model (`gemini` CLI vs `opencode` CLI)
Agar hemat kuota, cepat, dan laptop tetap dingin:

| Jenis Tugas | CLI & Model yang Disarankan | Alasan |
| :--- | :--- | :--- |
| **Desain Arsitektur ETL, Kajian Kebutuhan Sistem, Analisis KPI Kompleks** | `gemini` CLI (`gemini-2.5-pro`) atau `opencode` (model reasoning seperti Claude Sonnet / GPT-4.1 / Gemini 2.5 Pro) | Konteks besar untuk membaca struktur 11 sheet Excel sekaligus merancang skema KPI & BRD. |
| **Pembersihan Data Rutin, Konversi CSV/JSON, Perbaikan Bug Skrip Python** | `gemini` CLI (`gemini-2.5-flash`) atau `opencode` (model fast/mini) | Cepat, hemat token/kuota, cukup untuk tugas eksekusi skrip & formatting. |
| **Pembuatan UI Dashboard HTML/Chart.js atau Streamlit** | `opencode` (dengan model coding utama) | Unggul dalam multi-file editing UI, responsif 1440px & 390px, dan debugging cepat. |

---

## 3. Tech Stack yang Direkomendasikan (Ringan & Relevan TransJakarta)
1. **Data Cleaning & ETL:** Python 3 (`openpyxl`, `pandas`) + **DuckDB / SQLite** (untuk query SQL analitik tanpa perlu install server database berat).
2. **Dashboard Operasional:**
   - **Opsi 1 (Paling Ringan & Live Demo Portofolio):** HTML + CSS + **Chart.js** (statis, langsung deploy ke Vercel tanpa backend, laptop tidak panas).
   - **Opsi 2 (Standar Korporat TransJakarta - Bulan ke-3):** **Microsoft Power BI Desktop** (`.pbix`) + ekspor PDF/PNG untuk dokumentasi, atau **Excel Dashboard** (Pivot Table + Slicer).
   - **Opsi 3 (Python Data App):** **Streamlit + Plotly** (cocok jika ingin demo Python interaktif).
3. **Pelaporan & Tata Kelola:** Microsoft Excel (`.xlsx` via `openpyxl` dengan styling otomatis), Markdown (`.md`), dan `.docx` (`python-docx`).

---

## 4. Plugin, MCP & Koneksi yang Berguna
Jika ingin menghubungkan OpenBot lebih jauh (opsional, aktifkan seperlunya saja agar ringan):
- **Filesystem & Terminal Tool (Bawaan `opencode` / `gemini` CLI):** Wajib aktif untuk menjalankan skrip Python ETL dan membaca output JSON/CSV ringkas (jangan suruh AI membaca 1.000+ baris Excel mentah langsung ke prompt—suruh AI menjalankan skrip Python untuk merangkum statistiknya!).
- **GitHub MCP / `gh` CLI:** Untuk push kode ETL, dashboard, dan laporan bersih (tanpa file `raw/*.xlsx`) ke repositori portofolio.
- **Playwright (Hanya saat verifikasi akhir):** Dipakai sekali di akhir untuk screenshot dashboard atau cek tampilan desktop/mobile, lalu langsung tutup browser agar laptop tidak panas.
- **Database / DuckDB CLI:** Untuk menguji query KPI armada (misal agregasi *dwell-time* per koridor) langsung dari file CSV/Parquet bersih.

---

## 5. Aturan Anti-Panas Laptop saat Pakai OpenBot
- **Jangan pernah** meminta CLI membaca seluruh file `.xlsx` mentah sebagai teks. Selalu minta CLI membuat skrip Python untuk membaca header + 5 baris sampel + ringkasan agregat (`df.info()`, `isnull().sum()`).
- **Matikan** dev server, watcher, atau browser headless segera setelah selesai verifikasi.
- Gunakan **Opsi 1 (Static HTML + Chart.js)** untuk iterasi cepat; buka Power BI hanya saat finalisasi file `.pbix`.
