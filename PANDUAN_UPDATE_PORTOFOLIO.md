# 📘 PANDUAN LENGKAP PENGELOLAAN PORTOFOLIO MANDIRI
### Rizky Maulana Harahap — Signal Ledger Architecture

Panduan ini dibuat agar Anda dapat menambah, mengedit, atau memperbarui portofolio Anda **kapan saja secara mandiri** dengan sangat mudah tanpa khawatir merusak tampilan atau kode.

---

## 🚀 Cara Tercepat: Gunakan Asisten Otomatis (`npm run add`)

Kami telah menyediakan asisten terminal interaktif berbahasa Indonesia. Anda tidak perlu menyentuh kode sama sekali!

1. Buka terminal di folder proyek (`Portofolio Rizky`).
2. Ketik perintah:
   ```bash
   npm run add
   ```
3. Menu interaktif akan langsung muncul:
   ```text
   =================================================================
   🛠️  ASISTEN PORTOFOLIO MANDIRI — RIZKY MAULANA HARAHAP
   =================================================================
   Pilih data yang ingin Anda tambahkan:
     [1] Tambah Sertifikat Baru (Coverflow 3D & Verifikasi Google Drive)
     [2] Tambah Proyek Baru (Card Proyek & Link Demo/Repo)
     [3] Tambah Pengalaman Kerja / Magang / Organisasi
     [4] Tambah Penghargaan (Award) Baru
     [5] Perbarui Link Profil (GitHub, LinkedIn, WhatsApp, CV PDF)
     [0] Keluar
   ```
4. Masukkan angka pilihan Anda (1–5) dan jawab pertanyaan singkat yang muncul di layar. Data Anda akan langsung tersimpan secara rapi dan otomatis tampil di website!

---

## 📝 Cara Manual: Edit File `client/src/data/portfolio.ts`

Jika Anda lebih suka langsung menyalin dan menempel (*copy-paste*) kode, seluruh data website Anda tersimpan di **SATU file pusat**:  
👉 [`client/src/data/portfolio.ts`](file:///c:/laragon/www/Portofolio%20Rizky/client/src/data/portfolio.ts)

Berikut template siap pakai untuk setiap bagian:

---

### 1. Menambah Sertifikat Baru (Coverflow 3D)

Cari bagian `export const certifications = [` di baris 450+, lalu tempelkan template ini di urutan paling atas:

```ts
  {
    name: "Nama Sertifikat Anda",
    issuer: "Lembaga Penerbit (misal: Samsung / IBM / Google / Dicoding)",
    date: "2026",
    tag: "AI / Engineering", // Tag kecil di atas sertifikat
    description: "Deskripsi singkat kompetensi atau materi yang dipelajari.",
    credential: "/certificates/nama-file-gambar.webp", // Simpan gambar sertifikat di folder client/public/certificates/
    verifyUrl: "https://drive.google.com/...", // Link Google Drive atau URL verifikasi resmi
  },
```

> **Tips Gambar Sertifikat:**  
> Simpan file gambar (`.webp`, `.jpg`, atau `.png`) di dalam folder:  
> [`client/public/certificates/`](file:///c:/laragon/www/Portofolio%20Rizky/client/public/certificates/)  
> Lalu tulis path-nya sebagai `/certificates/nama-file.jpg`.

---

### 2. Menambah Proyek Baru

Cari bagian `export const otherProjects: readonly Project[] = [` di baris 285+, lalu tempelkan template ini:

```ts
  {
    title: "Nama Proyek Rekayasa Perangkat Lunak Anda",
    date: "2026",
    shortDescription: "Ringkasan proyek dalam 1–2 kalimat.",
    description: "**Nama Proyek**\\n\\nPenjelasan mendalam tentang arsitektur sistem, tantangan teknis, dan solusi yang diimplementasikan.",
    highlights: [
      "Poin capaian terukur 1 (misal: efisiensi waktu 40%).",
      "Poin capaian terukur 2 (misal: integrasi API atau database).",
      "Poin capaian terukur 3 (misal: pengujian sistem dengan metodologi RAD).",
    ],
    technologies: ["Laravel 12", "React Native", "TypeScript", "Tailwind CSS"], // Tag teknologi
    category: "Full-Stack Web · AI Systems",
    links: {
      demo: "https://link-demo-web-anda.com",       // Kosongkan jika tidak ada
      source: "https://github.com/Rizky-777/nama-repo", // Link repo GitHub Anda
    },
  },
```

---

### 3. Menambah Pengalaman Kerja / Magang / Organisasi

Cari bagian `export const experiences = [` di baris 350+, lalu tempelkan template ini:

```ts
  {
    type: "Work", // Pilihan: "Work" | "Academic" | "Leadership"
    organization: "Nama Perusahaan / Organisasi",
    role: "Posisi Jabatan Anda",
    date: "Jan 2026 – Sekarang",
    location: "Bekasi / Remote",
    details: [
      "Uraian tugas dan pencapaian 1.",
      "Uraian tugas dan pencapaian 2.",
      "Uraian tugas dan pencapaian 3.",
    ],
  },
```

---

### 4. Menambah Penghargaan (Awards)

Cari bagian `export const awards = [` di baris 400+, lalu tempelkan baris ini:

```ts
  [
    "Nama Gelar Juara / Penghargaan",
    "Kategori / Bidang Kompetisi",
    "Penyelenggara (Nama Instansi)",
    "Tahun / Bulan",
    "Deskripsi detail penghargaan dan dampak inovasi yang dinilai juri.",
  ],
```

---

### 5. Memperbarui File PDF Resume (CV)

Jika Anda memiliki CV PDF terbaru:
1. Cukup ganti file yang ada di:  
   [`client/public/CV_Rizky_Maulana_Harahap_Terbaru.pdf`](file:///c:/laragon/www/Portofolio%20Rizky/client/public/CV_Rizky_Maulana_Harahap_Terbaru.pdf)  
   dengan file PDF baru Anda (pastikan namanya tetap sama).
2. Otomatis seluruh tombol **Download Resume / View CV** di web akan mengunduh CV terbaru tersebut!

---

### 6. Memverifikasi Setelah Menambah Data

Setelah menambah data, jalankan perintah ini di terminal untuk memastikan tidak ada kesalahan ketik atau sintaks:

```bash
# Uji tipe TypeScript
npm run check

# Tes audit otomatis
powershell -ExecutionPolicy Bypass -File scripts/test_portfolio_migration.ps1
```

Jika muncul pesan hijau `All checks passed`, portofolio Anda siap di-deploy atau dipublikasikan!
