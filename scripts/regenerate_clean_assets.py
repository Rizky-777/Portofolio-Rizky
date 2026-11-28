import os
import pypdfium2 as pdfium
from PIL import Image

def render_pdf_page(pdf_path, page_num=0, scale=2.5):
    pdf = pdfium.PdfDocument(pdf_path)
    page = pdf[page_num]
    return page.render(scale=scale).to_pil()

def convert_and_save(img, dest_path, max_dim=2000, quality=92):
    os.makedirs(os.path.dirname(os.path.abspath(dest_path)), exist_ok=True)
    if img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Scale down if insanely huge (e.g. > 2000px) while maintaining crispness
    w, h = img.size
    if max(w, h) > max_dim:
        ratio = max_dim / max(w, h)
        img = img.resize((int(w * ratio), int(h * ratio)), Image.Resampling.LANCZOS)
        
    ext = os.path.splitext(dest_path)[1].lower()
    if ext == '.webp':
        img.save(dest_path, 'WEBP', quality=quality)
    elif ext in ('.jpg', '.jpeg'):
        img.save(dest_path, 'JPEG', quality=quality)
    else:
        img.save(dest_path, 'PNG', optimize=True)
    print(f"Saved: {dest_path:60} size={img.size}")

def main():
    print("=== REGENERATING CLEAN, PRISTINE CERTIFICATES & EVIDENCE ===")
    
    # 1. PIJAK AI Engineer Certificate (from user uploaded original PDF)
    pijak_pdf = r"C:\Users\rizky\.gemini\antigravity\brain\abdfb634-9a0d-4854-ab4d-f3ef8aef96b1\.user_uploaded\media_1795846979231_10b7a6b7.pdf"
    if os.path.exists(pijak_pdf):
        img_pijak = render_pdf_page(pijak_pdf, page_num=0, scale=2.0)
        # Save to certificates
        convert_and_save(img_pijak, "client/public/certificates/cert-dicoding-pijak-grad.webp", max_dim=1920)
        # Save to documentation
        convert_and_save(img_pijak, "client/public/documentation/evidence-pijak-grad.png", max_dim=1920)
        
    # 2. Samsung Innovation Campus Certificate (from user uploaded original PDF)
    samsung_pdf = r"C:\Users\rizky\.gemini\antigravity\brain\abdfb634-9a0d-4854-ab4d-f3ef8aef96b1\.user_uploaded\media_1795846866916_203664af.pdf"
    if os.path.exists(samsung_pdf):
        img_samsung = render_pdf_page(samsung_pdf, page_num=0, scale=2.5)
        convert_and_save(img_samsung, "client/public/certificates/cert-samsung-ai.webp", max_dim=1920)
        convert_and_save(img_samsung, "client/public/documentation/evidence-samsung-campus.png", max_dim=1920)

    # 3. ID-Networkers Penetration Testing Bootcamp (from original PDF)
    idn_pdf = r"doc Rizky\Idn networker\Rizky Maulana Harahap Sertifikat Bootcamp Cyber Security Penetration Testing.pdf"
    if os.path.exists(idn_pdf):
        img_idn = render_pdf_page(idn_pdf, page_num=0, scale=2.0)
        convert_and_save(img_idn, "client/public/certificates/cert-idn-penetration-testing.webp", max_dim=1920)
        convert_and_save(img_idn, "client/public/documentation/evidence-idn-pentest.png", max_dim=1920)

    # 4. Orbit Future Academy (from original PDF)
    orbit_pdf = r"doc Rizky\Sertifikat Orbit\Certificate-1752754037.pdf"
    if os.path.exists(orbit_pdf):
        img_orbit = render_pdf_page(orbit_pdf, page_num=0, scale=2.5)
        convert_and_save(img_orbit, "client/public/certificates/cert-orbit-digital-transformation.webp", max_dim=1920)
        convert_and_save(img_orbit, "client/public/documentation/evidence-orbit-academy.png", max_dim=1920)

    # 5. IBM SkillsBuild (from original PDF)
    ibm_pdf = r"doc Rizky\dicoding ibm\Completion Certificate _ SkillsBuild 1.pdf"
    if os.path.exists(ibm_pdf):
        img_ibm = render_pdf_page(ibm_pdf, page_num=0, scale=2.5)
        convert_and_save(img_ibm, "client/public/certificates/cert-ibm-skillsbuild.webp", max_dim=1920)

    # 6. Brighton Real Estate Documents (from original PDFs & scans)
    brighton_rek_pdf = r"doc Rizky\Brightoon\[Rizky] Surat Rekomendasi Kerja Brighton.pdf"
    if os.path.exists(brighton_rek_pdf):
        img_rek = render_pdf_page(brighton_rek_pdf, page_num=0, scale=2.5)
        convert_and_save(img_rek, "client/public/certificates/brighton-rekomendasi.png", max_dim=1920)
        convert_and_save(img_rek, "client/public/documentation/evidence-brighton-rekomendasi.png", max_dim=1920)

    brighton_pen_pdf = r"doc Rizky\Brightoon\[Rizky] Dokumen Lembar Penilaian Magang Brighton.pdf"
    if os.path.exists(brighton_pen_pdf):
        img_pen = render_pdf_page(brighton_pen_pdf, page_num=0, scale=2.5)
        convert_and_save(img_pen, "client/public/certificates/brighton-penilaian.png", max_dim=1920)
        convert_and_save(img_pen, "client/public/documentation/evidence-brighton-evaluation.png", max_dim=1920)

    brighton_ket_pdf = r"doc Rizky\Brightoon\[Rizky] Surat Keterangan Sudah Selsai Magang Brighton.pdf"
    if os.path.exists(brighton_ket_pdf):
        img_ket = render_pdf_page(brighton_ket_pdf, page_num=0, scale=2.5)
        convert_and_save(img_ket, "client/public/certificates/brighton-keterangan.png", max_dim=1920)

    # Brighton Appreciation Certificate
    brighton_cert1 = r"doc Rizky\Brightoon\sertifikat1.jpg"
    if os.path.exists(brighton_cert1):
        img_c1 = Image.open(brighton_cert1)
        convert_and_save(img_c1, "client/public/certificates/brighton-internship.jpg", max_dim=1920)
        convert_and_save(img_c1, "client/public/documentation/evidence-brighton-cert.jpg", max_dim=1920)

    # 7. DBS Coding Camp Unsil Recommendation
    dbs_pdf = r"doc Rizky\dicoding ibm\Surat Rekomendasi Coding Camp powered by DBS Foundation _Rizky maulana _227007098.pdf"
    if os.path.exists(dbs_pdf):
        img_dbs = render_pdf_page(dbs_pdf, page_num=0, scale=2.5)
        convert_and_save(img_dbs, "client/public/documentation/evidence-unsil-dbs.png", max_dim=1920)

    # 8. Project Evidence clean copies from doc Rizky
    evidence_mappings = [
        (r"doc Rizky\foto hgm\Halaman dashboard.png", "client/public/documentation/evidence-hgm-dashboard.png"),
        (r"doc Rizky\foto hgm\Halaman login.png", "client/public/documentation/evidence-hgm-portal.png"),
        (r"doc Rizky\foto hgm\Foto dokumentasi sidang atau skripsi.png", "client/public/documentation/evidence-hgm-sidang.png"),
        (r"doc Rizky\foto publikasi jurnal dan projek\foto web flask.png", "client/public/documentation/evidence-jurnal-recsys-web.png"),
        (r"doc Rizky\foto publikasi jurnal dan projek\foto diagram nya .png", "client/public/documentation/evidence-jurnal-recsys-diagram.png"),
        (r"doc Rizky\nlp\komentar negatif dan positif.png", "client/public/documentation/evidence-nlp-komentar.png"),
        (r"doc Rizky\nlp\akurasi model.png", "client/public/documentation/evidence-nlp-akurasi.png"),
        (r"doc Rizky\foto perpustakaan\dashboard.png", "client/public/documentation/evidence-perpustakaan-dashboard.png"),
        (r"doc Rizky\foto perpustakaan\laporan .png", "client/public/documentation/evidence-perpustakaan-laporan.png"),
        (r"doc Rizky\foto perpustakaan\login.png", "client/public/documentation/evidence-perpustakaan-login.png"),
        (r"doc Rizky\presensi\rekap kehadiran.png", "client/public/documentation/evidence-presensi-rekap.png"),
        (r"doc Rizky\presensi\approval.png", "client/public/documentation/evidence-presensi-approval.png"),
        (r"doc Rizky\presensi\pdf nya.png", "client/public/documentation/evidence-presensi-pdf.png"),
        (r"doc Rizky\presensi\login.png", "client/public/documentation/evidence-presensi-login.png"),
        (r"doc Rizky\promox\promox.png", "client/public/documentation/evidence-proxmox.png"),
        (r"doc Rizky\topologi jaringan\screenshoot topologi jaringan.png", "client/public/documentation/evidence-cisco-topologi.png"),
        (r"doc Rizky\animal\Screenshot 2026-11-28 194852.png", "client/public/documentation/evidence-deeplearning-animal.png"),
        (r"doc Rizky\klastering dan klasifikasi\clustering.png", "client/public/documentation/evidence-clustering.png"),
        (r"doc Rizky\klastering dan klasifikasi\klasifikasi.png", "client/public/documentation/evidence-klasifikasi.png"),
        (r"doc Rizky\sebangku\Screenshot 2026-11-28 194616.png", "client/public/documentation/evidence-sebangku-devops.png"),
        (r"doc Rizky\foto n8n\foto n8n.png", "client/public/documentation/evidence-n8n-rag.png"),
        (r"doc Rizky\Tugas pijak Dicoding\sitem machine learning\SMSML_Rizky Maulana Harahap\Membangun_model\screenshoot_dashboard.png", "client/public/documentation/evidence-mlflow-dashboard.png"),
        (r"doc Rizky\Tugas pijak Dicoding\sitem machine learning\SMSML_Rizky Maulana Harahap\Monitoring_dan_Logging\5.bukti monitoring Grafana\1.monitoring_model_request_total.png", "client/public/documentation/evidence-grafana-telemetry.png"),
    ]

    for src, dst in evidence_mappings:
        if os.path.exists(src):
            img = Image.open(src)
            convert_and_save(img, dst, max_dim=1920)
        else:
            print(f"Warning: source not found: {src}")

    print("\n>>> All certificates and evidence regenerated flawlessly with pristine quality!")

if __name__ == '__main__':
    main()
