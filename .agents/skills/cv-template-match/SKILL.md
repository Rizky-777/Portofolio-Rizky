---
name: cv-template-match
description: Meniru template CV referensi secara presisi dan membuat CV baru dengan format identik. Gunakan saat user meminta menyamakan format/template CV, membuat CV baru berdasarkan acuan, atau validasi format CV.
---

# CV Template Matching & Generation Protocol

Protokol wajib saat diminta meniru template CV referensi (`.docx` atau `.pdf`) dan membuat CV baru untuk pengguna. Selalu jalankan 4 tahapan ini secara berurutan tanpa melewati tahapan mana pun.

## Alur 4 Tahap (Wajib Dijalankan)

```
[Tahap 1: Ekstraksi Format (Python)] 
       ↓ 
[Tahap 2: Validasi Pemahaman Template (PowerShell .ps1)]
       ↓ 
[Tahap 3: Pembuatan CV Baru (Python + Word COM)]
       ↓ 
[Tahap 4: Pengujian Kesesuaian Format & Data (PowerShell .ps1)]
```

---

### Tahap 1: Ekstraksi Format Penuh (Python)
1. Analisis dokumen referensi secara mendalam:
   - **Geometri Kertas & Margin**: A4/Letter, margin atas, bawah, kiri, kanan dalam pt/dxa.
   - **Tipografi**: Nama font (misal: *Times New Roman*), ukuran font setiap level (Nama: 16-22pt, Subtitle: 11-12.5pt, Heading: 10-11.5pt, Body/Bullet: 8.5-10.5pt), bobot (Bold/Regular/Italic), dan warna hex.
   - **Garis Pembatas (Borders / Rules)**: Atribut XML `<w:pBdr>` atau elemen grafis pemisah section (ketebalan `sz`, warna, spasi).
   - **Tab Stop & Alignment**: Tab stop rata kanan (`w:val="right" w:pos="9962"`) untuk penanggalan.
   - **Bullet Points**: Format list (`w:numPr` atau simbol), indentasi kiri, spasi sebelum/sesudah.
   - **Target Jumlah Halaman**: Jika referensi 2 halaman (seperti edisi eksekutif), CV baru **harus pas 2 halaman** (tidak boleh terpotong atau tumpah ke halaman 3).
2. Simpan hasil ekstraksi format ke dalam file JSON spesifikasi format (misal: `scripts/cv_format_spec.json`).

---

### Tahap 2: Buat Skrip Uji PowerShell & Verifikasi Template Acuan
1. Buat skrip verifikasi mandiri PowerShell (`test_cv_format.ps1`) menggunakan pembacaan OpenXML `System.IO.Compression.FileSystem`.
2. Buat fungsi assertion `Assert-Test` dengan output status `[PASS]` / `[FAIL]`.
3. Jalankan pengujian pada mode `VerifyTemplate` terhadap file referensi untuk membuktikan bahwa pemahaman aturan layout, margin, border, dan hierarki sudah **100% akurat (Semua PASS)** sebelum membuat CV baru.

---

### Tahap 3: Injeksi Data & Pembuatan CV Baru
1. Ekstrak data diri pengguna secara lengkap:
   - Perhatikan koreksi nilai (misal: IPK universitas, nilai akhir SMK).
   - Perhatikan preferensi konten:
     * Hapus kata kunci yang tidak diinginkan (misal: IoT, Apple jika CV umum).
     * Tonjolkan Skripsi riset industri: Fleet Monitoring System PT Humala Giat Mandiri (Haversine & Geofencing, RAD).
     * Tonjolkan keahlian unggulan mutakhir: **AI Business Automation**, **Multi-CLI Agent Orchestration** (Claude Code CLI, Aider, OpenHands, Goose), **Model Context Protocol (MCP)**, **Autonomous Browser Automation** (Browser-Use, Stagehand), **OpenClaw**, **n8n**, **Hermes Agent**, **Obsidian PKM**, **Ponytail**, serta **Reverse Engineering & Keamanan Siber** (JADX, Apktool, Burp Suite, Wireshark).
     * Nilai akademik & penghargaan: IPK Universitas 3.74, Nilai SMK 83.21, Predikat Sangat Memuaskan Brighton Real Estate (97.86/100 & Surat Rekomendasi Kerja).
   - Masukkan proyek unggulan, riwayat pengalaman, pendidikan, sertifikasi, keahlian teknis, dan pencapaian.
2. Buat dokumen menggunakan Python (`python-docx`), menerapkan styling dan XML persis dari hasil Tahap 1.
3. Konversi ke PDF berkualitas tinggi menggunakan Microsoft Word COM Automation (`Word.Application` via PowerShell) agar hasil render teks, spasi, tab stop, dan border identik dengan aslinya.

---

### Tahap 4: Pengujian Validasi Akhir dengan PowerShell
1. Jalankan kembali `test_cv_format.ps1` pada mode pengujian data pengguna (`VerifyTargetCV`).
2. Uji seluruh aspek:
   - Kesesuaian margin dan geometri kertas.
   - Kesesuaian font, ukuran judul, dan garis batas section.
   - Keberadaan tab stop penanggalan rata kanan.
   - Kelengkapan seluruh entitas data pengguna (nama, kontak, pendidikan dengan nilai terbaru, proyek unggulan, keahlian teknis, sertifikasi).
3. Hanya selesaikan tugas jika semua test berstatus **`[PASS]`**.
