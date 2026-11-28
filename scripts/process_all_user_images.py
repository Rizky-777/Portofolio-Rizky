import os
import shutil
from PIL import Image

def convert_to_webp(src_path, dst_path, quality=90):
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    with Image.open(src_path) as im:
        if im.mode in ('RGBA', 'LA') and dst_path.endswith('.jpg'):
            im = im.convert('RGB')
        im.save(dst_path, 'WEBP', quality=quality)
    print(f"[CONVERTED] {src_path} -> {dst_path}")

def copy_or_convert(src_path, dst_path):
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    if dst_path.endswith('.webp'):
        convert_to_webp(src_path, dst_path)
    else:
        shutil.copy2(src_path, dst_path)
        print(f"[COPIED] {src_path} -> {dst_path}")

def main():
    mappings = [
        # 1. Profile photos
        (r"doc Rizky\foto Rizky\foto hero section.jpeg", r"client\public\rizky-hero.webp"),
        (r"doc Rizky\foto Rizky\foto about me.jpeg", r"client\public\rizky-about.webp"),
        (r"doc Rizky\foto Rizky\foto about me.jpeg", r"client\public\rizky-portrait.webp"),

        # 2. Featured projects
        (r"doc Rizky\foto hgm\Halaman dashboard.png", r"client\public\documentation\evidence-hgm-dashboard.png"),
        (r"doc Rizky\foto hgm\Halaman login.png", r"client\public\documentation\evidence-hgm-portal.png"),
        (r"doc Rizky\foto hgm\Foto dokumentasi sidang atau skripsi.png", r"client\public\documentation\evidence-hgm-sidang.png"),
        (r"doc Rizky\foto publikasi jurnal dan projek\foto web flask.png", r"client\public\documentation\evidence-jurnal-recsys-web.png"),
        (r"doc Rizky\foto publikasi jurnal dan projek\foto diagram nya .png", r"client\public\documentation\evidence-jurnal-recsys-diagram.png"),
        (r"doc Rizky\nlp\komentar negatif dan positif.png", r"client\public\documentation\evidence-nlp-komentar.png"),
        (r"doc Rizky\nlp\akurasi model.png", r"client\public\documentation\evidence-nlp-akurasi.png"),
        (r"doc Rizky\foto perpustakaan\dashboard.png", r"client\public\documentation\evidence-perpustakaan-dashboard.png"),
        (r"doc Rizky\foto perpustakaan\laporan .png", r"client\public\documentation\evidence-perpustakaan-laporan.png"),
        (r"doc Rizky\foto perpustakaan\login.png", r"client\public\documentation\evidence-perpustakaan-login.png"),
        (r"doc Rizky\presensi\rekap kehadiran.png", r"client\public\documentation\evidence-presensi-rekap.png"),
        (r"doc Rizky\presensi\approval.png", r"client\public\documentation\evidence-presensi-approval.png"),
        (r"doc Rizky\presensi\pdf nya.png", r"client\public\documentation\evidence-presensi-pdf.png"),
        (r"doc Rizky\presensi\login.png", r"client\public\documentation\evidence-presensi-login.png"),

        # 3. Other projects
        (r"doc Rizky\promox\promox.png", r"client\public\documentation\evidence-proxmox.png"),
        (r"doc Rizky\topologi jaringan\screenshoot topologi jaringan.png", r"client\public\documentation\evidence-cisco-topologi.png"),
        (r"doc Rizky\Idn networker\foto\Screenshot 2026-11-28 200219.png", r"client\public\documentation\evidence-idn-pentest.png"),
        (r"doc Rizky\foto n8n\foto n8n.png", r"client\public\documentation\evidence-n8n-rag.png"),
        (r"doc Rizky\foto n8n\foto n8n2.png", r"client\public\documentation\evidence-n8n-sheets.png"),
        (r"doc Rizky\animal\Screenshot 2026-11-28 194852.png", r"client\public\documentation\evidence-deeplearning-animal.png"),
        (r"doc Rizky\klastering dan klasifikasi\clustering.png", r"client\public\documentation\evidence-clustering.png"),
        (r"doc Rizky\klastering dan klasifikasi\klasifikasi.png", r"client\public\documentation\evidence-klasifikasi.png"),
        (r"doc Rizky\sebangku\Screenshot 2026-11-28 194616.png", r"client\public\documentation\evidence-sebangku-devops.png"),

        # 4. Certificates
        (r"doc Rizky\Brightoon\rekomendasi kerja.png", r"client\public\certificates\brighton-rekomendasi.png"),
        (r"doc Rizky\Brightoon\penilaian.png", r"client\public\certificates\brighton-penilaian.png"),
        (r"doc Rizky\Brightoon\keterangan magang.png", r"client\public\certificates\brighton-keterangan.png"),
        (r"doc Rizky\samsung\Screenshot 2026-11-28 202412.png", r"client\public\certificates\cert-samsung-ai.webp"),
        (r"doc Rizky\Tugas pijak Dicoding\foto\foto kelulusan penuh dicoding.png", r"client\public\certificates\cert-dicoding-pijak-grad.webp"),
        (r"doc Rizky\Idn networker\foto sertifikat\foto sertifikat pentrasion testing.png", r"client\public\certificates\cert-idn-penetration-testing.webp"),
    ]

    for src, dst in mappings:
        if os.path.exists(src):
            copy_or_convert(src, dst)
        else:
            print(f"[WARNING: NOT FOUND] {src}")

if __name__ == '__main__':
    main()
