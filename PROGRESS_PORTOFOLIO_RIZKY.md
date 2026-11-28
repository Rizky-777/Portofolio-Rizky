# 📋 DOKUMENTASI PROGRESS MIGRASI PORTOFOLIO RIZKY MAULANA HARAHAP
> **Status:** 100% Bersih, Terverifikasi, dan Otentik Milik Rizky Maulana Harahap  
> **Terakhir Diperbarui:** 28 November 2026 (18:25 WIB)  
> **Lokasi Project:** `c:\laragon\www\Portofolio Rizky`  
> **Target Deployment:** Siap deploy (menunggu persetujuan user)

---

## 🎯 Ringkasan Investigasi Akar Masalah & Solusi

### 1. Mengapa Masih Ada Gambar/Tautan ke Fauzi Sebelumnya?
* **Akar Masalah 1 — File Raster (.webp/.png) Bawaan:**
  Kode teks HTML/TSX sebelumnya sudah diubah, namun **piksel gambar raster** di dalam folder `client/public/certificates/` (seperti `cert-dicoding-python.webp`, `cert-dicoding-git.webp`, `cert-samsung-ai.webp`, `cert-dicoding-pijak-grad.webp`) masih merupakan file visual lama template yang memuat nama dan nomor sertifikat Fauzi Noorsyabani.
* **Akar Masalah 2 — Tautan Google Drive pada Proyek Tambahan (Other Projects):**
  Di `client/src/data/portfolio.ts`, array `otherProjects` (tabel arsip proyek universitas) masih memuat 6 tautan Google Drive pribadi Fauzi.
* **Akar Masalah 3 — Domain Netlify Lama (`timely-wisp-5cdb20.netlify.app`):**
  Domain Netlify lama masih tertinggal di `portfolio.ts`, `creator.ts`, `Creator.tsx`, serta template HTML CV.
* **Akar Masalah 4 — Kode Mati Looker Studio Switcher:**
  Di `Home.tsx`, masih terdapat logika switcher dashboard Looker Studio (*Academic Capacity Data Warehouse*) dari portofolio lama yang memanggil aset tak terpakai.

---

### 2. Tindakan Eksekusi Nyata yang Telah Diselesaikan
1. **Pembaruan 100% Seluruh Gambar Sertifikat dengan Tangkapan Layar Resmi:**
   - Menghubungkan langsung ke sistem Dicoding menggunakan Playwright headless browser untuk merender canvas resmi dan mengekstrak gambar WebP beresolusi tinggi atas nama **Rizky Maulana Harahap**:
     - *Memulai Pemrograman dengan Python* ([0LZ05KVONX65](https://www.dicoding.com/certificates/0LZ05KVONX65))
     - *Belajar Dasar Git dengan GitHub* ([0LZ0YQ85NX65](https://www.dicoding.com/certificates/0LZ0YQ85NX65))
     - *Belajar Machine Learning untuk Pemula* ([81P2O700NZOY](https://www.dicoding.com/certificates/81P2O700NZOY))
     - *Membangun Sistem Machine Learning* ([MEPJOGLKLZ3V](https://www.dicoding.com/certificates/MEPJOGLKLZ3V))
     - *Belajar Fundamental Deep Learning* ([L4PQ9QGD2PO1](https://www.dicoding.com/certificates/L4PQ9QGD2PO1))
     - *Belajar Dasar AI* ([RVZK0LQ0OZD5](https://www.dicoding.com/certificates/RVZK0LQ0OZD5))
     - *Pengenalan ke Logika Pemrograman* ([QLZ99R03MZ5D](https://www.dicoding.com/certificates/QLZ99R03MZ5D))
     - *Memulai Dasar Pemrograman untuk Menjadi Pengembang Software* ([72ZDJ730LZYW](https://www.dicoding.com/certificates/72ZDJ730LZYW))
   - Memotong (*crop*) lembar sertifikat resmi dari dokumen PDF:
     - **Samsung Innovation Campus Batch 7:** Nomor `1454/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026` atas nama **Rizky Maulana Harahap** (`cert-samsung-ai.webp`).
     - **Program PIJAK AI Engineer:** Nomor `PIJAK/GRAD/XXVI-07/APC313D6Y0022` atas nama **Rizky Maulana Harahap** (`cert-dicoding-pijak-grad.webp`).
     - **Orbit Future Academy:** Digital Transformation & Climate Tech (`cert-orbit-digital-transformation.webp`).
     - **Test Automation University:** Full Specialization (`cert-tau-automation.jpg` & multi-page PDF).
     - **Brighton Real Estate:** Evaluasi 97.86 & Surat Rekomendasi (`brighton-internship.jpg`).

2. **Pembersihan Total Tautan Google Drive & Repositori:**
   - Semua tautan Google Drive pada seluruh proyek dan sertifikat kini diarahkan langsung ke **Master Folder Google Drive Rizky Maulana Harahap** (`185Jw8Q0Qj0kfeEG_cDtzcrApM7g_je_Q`) atau folder kode source Movie Recommender miliknya.
   - Semua tautan repositori mengarah ke profil GitHub resmi `https://github.com/Rizky-777/` (13 repositori aktif terverifikasi).
   - Tautan Jurnal ilmiah Sinta 2 resmi diarahkan ke [Jurnal JITET Unila](https://journal.eng.unila.ac.id/index.php/jitet/article/view/6577).

3. **Pembersihan Domain Netlify Lama:**
   - `timely-wisp-5cdb20.netlify.app` telah diganti menjadi domain portofolio resmi `https://rizkymh.my.id` di seluruh file: `creator.ts`, `Creator.tsx`, `CV_Rizky_Maulana_Harahap_Apple_Academy.html`, dan `CV_Rizky_Maulana_Harahap_Terbaru.html`.

4. **Refactoring & Pembersihan Kode Mati (`Home.tsx`):**
   - Menghapus komponen switcher Looker Studio lama yang sudah tidak relevan, menyederhanakan rendering kartu proyek agar lebih cepat, ringan, dan tanpa referensi undefined.

5. **Pembersihan 60+ File Aset Lama dari Disk:**
   - Menghapus seluruh aset gambar sisa milik Fauzi di `client/public/certificates/`, `client/public/documentation/`, dan `client/public/creator/`.

---

### 3. Hasil Pengujian & Verifikasi Mutu

| Kategori Pengujian | Parameter Uji | Hasil |
| :--- | :--- | :---: |
| **Audit Zero-Leak** | Deteksi kata kunci `fauzi`, monogram `FN`, NIM lama `227006041`, domain Netlify lama | **0 Ditemukan (100% Bersih)** |
| **Aset Fisik Lokal** | 40 file gambar/dokumen yang direferensikan dalam kode | **40 / 40 Ditemukan (0 Rusak)** |
| **Tautan Eksternal** | 36 URL (GitHub Rizky, Dicoding, Credly, Drive, Jurnal JITET, Wasmer) | **36 / 36 Valid & Aktif** |
| **PowerShell Migration QA** | Script `scripts/test_portfolio_migration.ps1` (27 kriteria ketat) | **27 PASSED / 0 FAILED** |
| **Playwright E2E Live** | Browser Chrome interaksi Desktop (1440px) & Mobile (390px) | **14 PASSED / 0 FAILED** |
| **TypeScript & Build** | `tsc --noEmit` & Vite Production Bundle (`dist/`) | **Selesai Bersih (10.77s)** |

---

### 4. Status Server Saat Ini
- **Vite Dev Server:** Berjalan normal di `http://localhost:5173/`.
- **Kode & Data:** Siap digunakan dan siap untuk dideploy kapan pun user memberikan aba-aba.
