# 03 · Paket Skill OpenBot — Selaras Kurikulum 6 Bulan TransJakarta

Simpan masing-masing blok di bawah ini sebagai `SKILL.md` di folder `.agents/skills/<nama-skill>/SKILL.md` (atau folder skill OpenBot Anda) agar bisa dipanggil sesuai kebutuhan.

---

## Skill 1: `fleet-data-cleaning-etl` (Bulan 1–2: Pengelolaan, Validasi & Pembersihan Data)
```markdown
---
name: fleet-data-cleaning-etl
description: Membersihkan, memvalidasi, dan menganonimisasi data operasional armada & pramudi dari file Excel telematika multi-sheet menggunakan Python (openpyxl/pandas).
---
# Prosedur Eksekusi
1. Baca workbook Excel dengan `openpyxl(..., data_only=True)` tanpa mencetak isi penuh ke stdout.
2. Identifikasi semua sheet (`Posisi Aktual`, `Trip Monitoring`, `Parkir 1-5+ Jam`, `Counter sensors`, `jarak tempuh`, `Unit latest data`).
3. Deteksi & tandai anomali wajib:
   - `Driver == "-----"` atau kosong → tandai `UNASSIGNED`.
   - `Odometer == 0.0` → tandai `ZERO_ODOMETER_ANOMALY`.
   - `Last coordinates time` lebih lama >30 hari dari periode laporan (mis. tahun 2025 pada data Jan 2026) → tandai `STALE_GPS`.
   - Bersihkan `\n`, `\r`, dan spasi ganda pada kolom lokasi (`re.sub(r"\s+", " ", val.strip())`).
4. Normalisasi durasi format `"X days, HH:MM:SS"` dan `"HH:MM:SS"` ke satuan jam desimal (`float`).
5. Anonimisasi PII secara konsisten di seluruh sheet:
   - Plat nomor → `UNIT-01`, `UNIT-02`, dst.
   - Nama pramudi → `DRV-01`, `DRV-02`, dst.
6. Ekspor hasil bersih ke `cleaned/fleet_kpi_data.json` dan `cleaned/units_cleaned.csv`, serta tampilkan ringkasan metrik terverifikasi.
```

---

## Skill 2: `operational-kpi-dashboard` (Bulan 3: Pengembangan Dashboard Operasional)
```markdown
---
name: operational-kpi-dashboard
description: Membangun dashboard KPI kinerja operasional armada (Chart.js / Streamlit / spesifikasi Power BI) dengan filter koridor, analisis dwell-time, dan kesehatan telematika.
---
# Standar Visualisasi & KPI
1. **KPI Eksekutif Utama:**
   - Total Unit Aktif vs Parkir/Idle.
   - Total Jarak Tempuh Bulanan (`km`).
   - Rasio Waktu Berkendara Aktif vs Waktu Parkir/Dwell-Time (`jam` dan `%`).
   - Total Anomali Telematika (Missing Driver, Zero Odometer, Stale GPS).
2. **Grafik Wajib:**
   - Distribusi *Dwell-Time* (`1–2 Jam`, `2–3 Jam`, `3–4 Jam`, `4–5 Jam`, `>5 Jam`) — jumlah kejadian + total jam idle.
   - Top 10 Unit berdasarkan Jarak Tempuh (`km`).
   - Alokasi Armada per Koridor/Wilayah.
   - Frekuensi Rute Terpadat (`Trip Dari → Trip Tujuan`).
3. **Interaktivitas & Aksesibilitas:**
   - Filter koridor, status gerak, dan status anomali; pencarian instan; tombol **Export CSV**.
   - Kontras warna ramah disabilitas (WCAG AA), label jelas, dan responsif Desktop (`1440px`) + Mobile (`390px`).
```

---

## Skill 3: `report-template-brd` (Bulan 4: Template Laporan Berkala & Kajian Aplikasi)
```markdown
---
name: report-template-brd
description: Membuat template laporan operasional Excel/PDF otomatis serta dokumen kajian kebutuhan aplikasi (akuntansi operasional & pemeliharaan armada) dan pemetaan proses bisnis.
---
# Output yang Dihasilkan
1. **Template Laporan Operasional Berkala (`reports/template_laporan_operasional.xlsx`):**
   - Sheet `Executive_Summary`: KPI armada, utilisasi jarak tempuh, dan total jam *dwell-time*.
   - Sheet `Data_Quality_Log`: Daftar unit dengan anomali (`UNASSIGNED`, `Zero Odometer`, `Stale GPS`) untuk tindak lanjut tim lapangan/teknisi GPS.
   - Sheet `Corridor_Performance`: Rekap per koridor dengan format tabel rapi, header beku (*freeze panes*), dan formula `SUM`/`AVERAGE`.
2. **Kajian Kebutuhan Aplikasi (BRD Ringkas):**
   - Pemetaan proses bisnis *As-Is* vs *To-Be* (alur pelaporan trip → validasi data → biaya BBM/tol/akuntansi → jadwal servis/maintenance berbasis odometer).
   - Daftar kebutuhan fungsional & non-fungsional untuk modul **Akuntansi Operasional** dan **Pemeliharaan Armada (Preventive Maintenance)**.
```

---

## Skill 4: `data-governance-uat` (Bulan 5–6: Tata Kelola Data, RBAC, UAT & Evaluasi)
```markdown
---
name: data-governance-uat
description: Menyusun SOP tata kelola data, matriks hak akses (RBAC), skenario User Acceptance Testing (UAT), dan laporan evaluasi kualitas data untuk implementasi dashboard.
---
# Komponen Tata Kelola & Pengujian
1. **Matriks Hak Akses (RBAC):**
   - `Admin / Data Governance`: akses penuh ETL, audit anomali, dan manajemen pengguna.
   - `Staf Operasional / Dispatcher`: lihat dashboard koridor, ekspor laporan mingguan, tidak bisa mengubah log histori mentah.
   - `Tim Maintenance / Akuntansi`: akses modul kilometer unit, jadwal servis, dan rekap biaya perjalanan.
   - `Pramudi / Viewer`: hanya melihat ringkasan jadwal/trip miliknya (data sensitif & unit lain tersembunyi).
2. **Checklist UAT & Evaluasi Kualitas Data:**
   - Uji akurasi angka dashboard vs output script ETL (toleransi selisih 0%).
   - Uji filter koridor, ekspor CSV, dan responsivitas layar.
   - Dokumentasikan temuan cacat data (*data defect log*) dan rekomendasi perbaikan SOP input data di lapangan.
```
