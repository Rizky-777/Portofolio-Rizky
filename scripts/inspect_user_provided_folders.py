import os

folders = [
    r"doc Rizky\foto Rizky",
    r"doc Rizky\foto hgm",
    r"doc Rizky\foto publikasi jurnal dan projek\Sistem rekomendasi film",
    r"doc Rizky\foto publikasi jurnal dan projek",
    r"doc Rizky\nlp",
    r"doc Rizky\Tugas pijak Dicoding\sitem machine learning\SMSML_Rizky Maulana Harahap",
    r"doc Rizky\foto perpustakaan",
    r"doc Rizky\presensi",
    r"doc Rizky\supermarket-20261128T130909Z-1-001\supermarket",
    r"doc Rizky\promox",
    r"doc Rizky\topologi jaringan",
    r"doc Rizky\Idn networker\foto",
    r"doc Rizky\Idn networker\foto sertifikat",
    r"doc Rizky\Idn networker",
    r"doc Rizky\foto n8n",
    r"doc Rizky\animal",
    r"doc Rizky\klastering dan klasifikasi",
    r"doc Rizky\sebangku",
    r"doc Rizky\Brightoon",
    r"doc Rizky\samsung",
    r"doc Rizky\Tugas pijak Dicoding\foto",
    r"doc Rizky\Sertifikat Orbit",
    r"doc Rizky\dicoding ibm"
]

print("=== AUDIT FOLDER DOKUMEN RIZKY ===")
for folder in folders:
    if os.path.exists(folder):
        files = [f for f in os.listdir(folder) if os.path.isfile(os.path.join(folder, f))]
        subdirs = [d for d in os.listdir(folder) if os.path.isdir(os.path.join(folder, d))]
        print(f"\n[ADA] {folder}: {len(files)} files, {len(subdirs)} subdirs")
        for f in files[:8]: # print up to 8 files
            size_kb = os.path.getsize(os.path.join(folder, f)) / 1024
            print(f"  - {f} ({size_kb:.1f} KB)")
        if len(files) > 8:
            print(f"  ... dan {len(files) - 8} file lainnya")
    else:
        print(f"\n[TIDAK DITEMUKAN] {folder}")
