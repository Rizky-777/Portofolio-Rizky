"""
Generator CV Word (.docx) Rizky Maulana Harahap - Edisi Eksekutif 2 Halaman
Sesuai 100% dengan tampilan Fauzi_Noorsyabani_CV.pdf:
- ZERO Apple mentions (CV Profesional Umum Multi-Tujuan)
- PT Humala Giat Mandiri: Mei 2026 – Nov 2026 (tanpa tanggal 23)
- Brighton Real Estate: Nilai Evaluasi 97.86 / 100 & Surat Rekomendasi Kerja No: 001/DM/BRBP-04/9/2025
- IDN Networkers Cybersecurity & Sysadmin (Burp Suite, Nmap, Wireshark, SQLmap, JADX, Proxmox VE, Cisco)
- Seluruh skill baru dari 29 CV: Vue.js, Django, Flask, n8n, LlamaParse, GitLab CI, Rest Assured, Power BI
- RAD Methodology (Rapid Application Development)
- IPK Univ: 3.74, Nilai SMK: 83.21
- Tanpa IoT
- Header CENTERED, Justified text, 2-kolom grid
"""

import docx
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

OUTPUT_DOCX = "client/public/CV_Rizky_Maulana_Harahap_Terbaru.docx"

doc = docx.Document()

# Margin A4
sec = doc.sections[0]
sec.page_width = Pt(595.0)
sec.page_height = Pt(841.9)
sec.top_margin = Pt(28.0)
sec.bottom_margin = Pt(28.0)
sec.left_margin = Pt(38.0)
sec.right_margin = Pt(38.0)

CONTENT_WIDTH_DXA = 10380

def set_font(run, font_name="Times New Roman", size_pt=8.35, bold=False, italic=False, color_rgb=(0,0,0)):
    run.font.name = font_name
    run.font.size = Pt(size_pt)
    run.bold = bold
    run.italic = italic
    if color_rgb:
        run.font.color.rgb = RGBColor(*color_rgb)
    rPr = run._r.get_or_add_rPr()
    rFonts = rPr.find(qn('w:rFonts'))
    if rFonts is not None:
        rFonts.set(qn('w:cs'), font_name)
        rFonts.set(qn('w:eastAsia'), font_name)
        rFonts.set(qn('w:hAnsi'), font_name)

def add_header(doc):
    p0 = doc.add_paragraph()
    p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p0.paragraph_format.space_before = Pt(0)
    p0.paragraph_format.space_after = Pt(1.0)
    r0 = p0.add_run("RIZKY MAULANA HARAHAP")
    set_font(r0, size_pt=16.0, bold=True)

    p1 = doc.add_paragraph()
    p1.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p1.paragraph_format.space_before = Pt(0)
    p1.paragraph_format.space_after = Pt(1.5)
    r1 = p1.add_run("DATA MANAGEMENT SPECIALIST · QA TESTING ENGINEER")
    set_font(r1, size_pt=8.8, bold=True)

    p2 = doc.add_paragraph()
    p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(1.0)
    r2 = p2.add_run("Kabupaten Bekasi, Jawa Barat, Indonesia • +62 895-1985-1142 • 227007098@student.unsil.ac.id")
    set_font(r2, size_pt=8.3, bold=False)

    p3 = doc.add_paragraph()
    p3.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p3.paragraph_format.space_before = Pt(0)
    p3.paragraph_format.space_after = Pt(3.0)
    r3 = p3.add_run("linkedin.com/in/rizky-maulana-harahap-6198342a0 • github.com/Rizky-777 • portofolio-rizky-psi.vercel.app")
    set_font(r3, size_pt=8.3, bold=False)

    pBdr = parse_xml(r'<w:pBdr %s><w:bottom w:val="single" w:color="000000" w:sz="6" w:space="2"/></w:pBdr>' % nsdecls('w'))
    p3._p.get_or_add_pPr().append(pBdr)

def add_heading(doc, title):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(5.0)
    p.paragraph_format.space_after = Pt(2.0)
    r = p.add_run(title.upper())
    set_font(r, size_pt=9.8, bold=True)

    pBdr = parse_xml(r'<w:pBdr %s><w:bottom w:val="single" w:color="000000" w:sz="6" w:space="2"/></w:pBdr>' % nsdecls('w'))
    p._p.get_or_add_pPr().append(pBdr)

def add_entry(doc, title_bold, date_str, location_str=""):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2.0)
    p.paragraph_format.space_after = Pt(0.5)

    pPr = p._p.get_or_add_pPr()
    keepNext = parse_xml(r'<w:keepNext %s/>' % nsdecls('w'))
    tabs = parse_xml(r'<w:tabs %s><w:tab w:val="right" w:pos="%d"/></w:tabs>' % (nsdecls('w'), CONTENT_WIDTH_DXA))
    pPr.append(keepNext)
    pPr.append(tabs)

    r_title = p.add_run(title_bold)
    set_font(r_title, size_pt=8.8, bold=True)

    right_text = date_str
    if location_str:
        right_text = f"{date_str} | {location_str}"

    r_tab = p.add_run(f"\t{right_text}")
    set_font(r_tab, size_pt=8.3, bold=False, italic=True)

def add_role_subtitle(doc, role_text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(1.0)
    r = p.add_run(role_text)
    set_font(r, size_pt=8.3, bold=True, italic=True)

def add_body(doc, text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2.0)
    p.paragraph_format.line_spacing = 1.05
    r = p.add_run(text)
    set_font(r, size_pt=8.3, bold=False)

def add_bullet(doc, text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.left_indent = Pt(12.0)
    p.paragraph_format.first_line_indent = Pt(-12.0)
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(1.0)
    p.paragraph_format.line_spacing = 1.05

    r_b = p.add_run("• ")
    set_font(r_b, size_pt=8.3, bold=False)

    r_t = p.add_run(text)
    set_font(r_t, size_pt=8.3, bold=False)

def add_2col_grid(doc, items):
    table = doc.add_table(rows=0, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False

    col_width = Inches(3.55)

    for i in range(0, len(items), 2):
        row = table.add_row()
        cell1 = row.cells[0]
        cell1.width = col_width
        p1 = cell1.paragraphs[0]
        p1.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(1.5)
        r1 = p1.add_run(f"• {items[i]}")
        set_font(r1, size_pt=8.1, bold=False)

        cell2 = row.cells[1]
        cell2.width = col_width
        if i + 1 < len(items):
            p2 = cell2.paragraphs[0]
            p2.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p2.paragraph_format.space_before = Pt(0)
            p2.paragraph_format.space_after = Pt(1.5)
            r2 = p2.add_run(f"• {items[i+1]}")
            set_font(r2, size_pt=8.1, bold=False)

    tblPr = table._tbl.tblPr
    tblBorders = parse_xml(r'<w:tblBorders %s><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders>' % nsdecls('w'))
    tblPr.append(tblBorders)

# ==================== HALAMAN 1 ====================
add_header(doc)

# 1. RINGKASAN PROFESIONAL
add_heading(doc, "RINGKASAN PROFESIONAL")
add_body(
    doc,
    "Sarjana Sistem Informasi dari Universitas Siliwangi (IPK 3.75 / 4.00) dengan keahlian mendalam pada Manajemen Data Operasional, Dashboard Kinerja KPI, dan Rekayasa Pengujian Perangkat Lunak (Software QA Testing), didukung penguasaan sistem web dan kecerdasan buatan terapan. Berpengalaman memimpin perancangan Fleet Monitoring System (Laravel 12, MySQL, Leaflet Maps, Geofencing Haversine 500m) untuk 10+ armada truk distribusi harian di PT Humala Giat Mandiri menggunakan metodologi RAD—mencakup pembersihan data operasional, perancangan dashboard kinerja, pembuatan template laporan berkala, kajian kebutuhan aplikasi, serta pelaksanaan siklus pengujian penuh (UAT, Black-Box Testing, Equivalence Partitioning, Boundary Value Analysis, Playwright E2E automation) dan dokumentasi bug terstruktur dengan PowerShell (PS1). Meraih nilai evaluasi kinerja istimewa 97.86 / 100 (Predikat A+) beserta Surat Rekomendasi Kerja resmi dari Brighton Real Estate atas integritas dan akurasi tinggi dalam manajemen database properti. Penulis riset ilmiah terpublikasi di Jurnal JITET Sinta 5 Universitas Lampung. Tersertifikasi internasional: Test Automation University (100), ISC2 Cybersecurity (100), AWS Generative AI (100), IBM SkillsBuild (100), Dicoding Production MLOps (100), Orbit Future Academy, serta Test of English Language Proficiency (TELP Band Score 443)."
)

# 2. PENGALAMAN KERJA & REKAYASA INDUSTRI
add_heading(doc, "PENGALAMAN KERJA & REKAYASA INDUSTRI")

# Exp 1: HGM Logistic
add_entry(doc, "PT Humala Giat Mandiri (Angkutan Darat & Logistik Industri)", "Mei 2026 – Nov 2026", "Bekasi, Jawa Barat")
add_role_subtitle(doc, "Software Engineer & Lead System Developer (Skripsi Riset Industri S1)")
add_bullet(doc, "Merancang dan membangun Fleet Monitoring System berbasis web secara end-to-end menggunakan Laravel 12, Filament v3, dan MySQL untuk pemantauan real-time 10–15 unit armada truk harian PT Humala Giat Mandiri.")
add_bullet(doc, "Mengimplementasikan Algoritma Haversine untuk deteksi batas virtual geofencing otomatis (radius 500 meter) pada area tujuan klien, memangkas tingkat keterlambatan pelaporan supir dari 40%–65% menjadi 0% tanpa intervensi manual.")
add_bullet(doc, "Mengintegrasikan pelacakan koordinat GPS via HTML5 Geolocation API, visualisasi rute interaktif dengan Leaflet Maps, serta otomatisasi arsip surat jalan dan bukti muat visual digital berbasis dokumen PDF.")
add_bullet(doc, "Menyelesaikan perancangan dan pengujian sistem pada cakupan 50 unit armada dengan metodologi Rapid Application Development (RAD) hingga serah terima sistem kepada manajemen operasional perusahaan.")

# Exp 2: Samsung Innovation Campus
add_entry(doc, "Samsung Electronics Indonesia (Samsung Innovation Campus Batch 7)", "Agu 2025 – Jan 2026", "Indonesia / Remote")
add_role_subtitle(doc, "Cohort Participant & Mobile Software Developer")
add_bullet(doc, "Terpilih dalam program intensif Samsung Innovation Campus; menuntaskan 300+ jam pelatihan mencakup Coding & Programming, Algoritma, Kecerdasan Buatan (AI), dan metodologi perancangan produk terapan.")
add_bullet(doc, "Memimpin pengembangan aplikasi mobile PlantCare menggunakan React Native (TypeScript) dengan integrasi Google Gemini AI API untuk analisis kesehatan daun dan estimasi jadwal penyiraman otomatis.")
add_bullet(doc, "Membangun arsitektur backend microservices berperforma tinggi menggunakan Encore.ts dengan basis data relasional PostgreSQL yang andal melayani data telemetri secara real-time.")

# Exp 3: Pijak x IBM SkillsBuild
add_entry(doc, "Pijak × IBM SkillsBuild (Career Preparation Program PJK-GM041)", "Feb 2026 – Jul 2026", "Jakarta Selatan / Remote")
add_role_subtitle(doc, "AI Engineering Cohort & Lead MLOps Engineer")
add_bullet(doc, "Menyelesaikan 900+ jam pelatihan terstruktur bidang Machine Learning, Deep Learning, Computer Vision, Natural Language Processing (NLP), dan otomatisasi pipeline MLOps berstandar industri.")
add_bullet(doc, "Melatih model Deep Learning klasifikasi visual dengan dataset berskala besar (3.000 citra) mencapai akurasi >96%, serta membangun modul NLP analisis sentimen multibahasa (LinearSVC & TF-IDF) dengan akurasi 93.78%.")
add_bullet(doc, "Mengembangkan dan mengotomatisasi arsitektur MLOps siklus penuh (Credit Scoring) menggunakan MLflow Autolog untuk experiment tracking, CI/CD GitHub Actions & GitLab CI, serta pemantauan metrik real-time dengan Prometheus & Grafana.")

# Exp 4: Brighton Real Estate
add_entry(doc, "Brighton Real Estate (Brighton Paradise Bisnis Unit PD 04)", "Jun 2025 – Sep 2025", "Denpasar / Remote")
add_role_subtitle(doc, "Intern Data Manager & Digital Operations")
add_bullet(doc, "Mencapai Nilai Evaluasi Kinerja 97.86 / 100 (Predikat Sangat Memuaskan / A+) dengan Skor Sempurna 100 pada Penguasaan Materi Pekerjaan, Inisiatif Kerja, serta Kerjasama Tim & Komunikasi.")
add_bullet(doc, "Mendapatkan Surat Rekomendasi Kerja Resmi (No: 001/DM/BRBP-04/9/2025) dari Business Manager atas integritas, dedikasi, kualitas kerja, dan loyalitas tinggi selama bertugas.")
add_bullet(doc, "Mengelola pemrosesan dan konversi data properti mentah ke format siap publikasi pada aplikasi Brighton Apps secara konsisten melampaui target harian.")

# Exp 5: PT Epson Indonesia & PT PLN
add_entry(doc, "PT Epson Indonesia & PT PLN (Persero)", "2019 – 2020", "Bekasi, Jawa Barat")
add_role_subtitle(doc, "Intern Technical Support & Electrical Infrastructure")
add_bullet(doc, "Melakukan pemeliharaan preventif mesin industri presisi di PT Epson Indonesia serta inspeksi keselamatan instalasi distribusi daya listrik tegangan rendah di PT PLN (Persero).")

# ==================== HALAMAN 2 ====================
doc.add_page_break()

# 3. PROYEK PILIHAN
add_heading(doc, "PROYEK REKAYASA PERANGKAT LUNAK & SISTEM AI PILIHAN")

add_entry(doc, "Fleet Monitoring System & Geofencing Real-Time — PT Humala Giat Mandiri (Skripsi S1)", "Mei 2026 – Nov 2026")
add_bullet(doc, "Membangun platform pemantauan armada logistik terintegrasi (Laravel 12, Filament v3, MySQL) menggunakan metodologi RAD; menerapkan formula Algoritma Haversine untuk geofencing radius 500m yang memperbarui status perjalanan armada secara otomatis dan memangkas keterlambatan pelaporan supir dari 65% ke 0%.")

add_entry(doc, "Autonomous Multi-Agent Deep Research & RAG Analytics Platform — Open Source", "2025 – 2026")
add_bullet(doc, "Merancang arsitektur agen otonom end-to-end menggunakan n8n, OpenClaw, Qdrant & Pinecone Vector DB, Brave Search API, dan OpenAI; mengimplementasikan alur Deep Research mandiri, ekstraksi dokumen finansial, perankingan ulang semantik, serta analisis data anomali berbasis KNN secara otomatis.")

add_entry(doc, "Enterprise AI Office & Business Workflow Automation Platform — Open Source", "2025 – 2026")
add_bullet(doc, "Mengembangkan sistem otomasi kantor & bisnis cerdas (n8n, Google Drive & Sheets API, LlamaParse, BambooHR, OpenClaw, Baserow, Notion); mengotomatisasi multimodal parsing CV resume, ekstraksi data faktur/rekening koran, redaksi PII data rahasia, serta helpdesk chatbot HR interaktif.")

add_entry(doc, "PlantCare — AI-Powered Smart Plant Monitoring & Care Mobile Platform", "2025 – 2026")
add_bullet(doc, "Membangun aplikasi mobile lintas platform menggunakan React Native (TypeScript) terintegrasi microservices Encore.ts dan Google Gemini AI untuk deteksi kesehatan daun secara visual serta estimasi kebutuhan perawatan tanaman secara cerdas.")

add_entry(doc, "Machine Learning Movie Recommender System — Publikasi Jurnal Ilmiah JITER Unila", "2024 – 2025")
add_bullet(doc, "Meneliti dan merancang sistem rekomendasi film berbasis Collaborative Filtering yang sukses dipublikasikan pada Jurnal Ilmiah JITER (Jurnal Ilmiah Teknik Elektro Komputer dan Informatika) Universitas Lampung.")

# 4. PENDIDIKAN FORMAL
add_heading(doc, "PENDIDIKAN FORMAL")
add_entry(doc, "Universitas Siliwangi — Sarjana Sistem Informasi (S.Kom)", "Agu 2022 – Sekarang", "Tasikmalaya, Jawa Barat")
add_body(doc, "IPK: 3.74 / 4.00 • Fokus Keilmuan: Rekayasa Perangkat Lunak, Pemrograman Web & Mobile, Basis Data, Cloud Computing, Machine Learning, Keamanan Sistem Informasi, Metodologi RAD, Desain UI/UX.")

add_entry(doc, "SMK Karya Guna Bhakti 1 Bekasi — Teknik Elektronika Industri", "Agu 2019 – Jun 2021", "Bekasi, Jawa Barat")
add_body(doc, "Nilai Akhir Ijazah: 83.21 / 100 • Fokus Keilmuan: Sistem Kendali Otomatis, Pemrograman Mikroprosesor, Instrumentasi Elektronika, Rancang Bangun Rangkaian Digital & Perangkat Keras.")

# 5. PELATIHAN & PENGEMBANGAN TALENTA TERSTRUKTUR
add_heading(doc, "PELATIHAN & PENGEMBANGAN TALENTA TERSTRUKTUR")
add_bullet(doc, "Samsung Innovation Campus Batch 7 (Samsung Electronics Indonesia, 2025–2026): Pelatihan intensif Coding, Mobile App Development, Kecerdasan Buatan (AI), dan Capstone Project.")
add_bullet(doc, "Pijak × IBM SkillsBuild — AI Engineer (Dicoding Indonesia, 2026): 900+ jam pelatihan terstruktur Machine Learning, Deep Learning, Computer Vision, NLP, dan MLOps Production Pipeline.")
add_bullet(doc, "Orbit Future Academy (Jul 2025): Pelatihan Digital Transformation for ASEAN People & Digital Technology for Climate Change oleh Dr.-Ing. Ilham Habibie, M.B.A.")
add_bullet(doc, "AWS re/Start Graduate (Amazon Web Services, 2025): Program komputasi awan global berfokus pada infrastruktur AWS Cloud, arsitektur Linux/Ubuntu, jaringan, dan keamanan.")
add_bullet(doc, "ID-Networkers Cyber Security Bootcamp (2026): Pengujian penetrasi aplikasi web (OWASP Top 10), Android Penetration Testing (JADX & Apktool), dan pengerasan keamanan server.")
add_bullet(doc, "Complete Python Bootcamp from Zero to Hero (Udemy, 2025): Pemrograman berorientasi objek (OOP), algoritma struktur data, dan automasi sistem.")

# 6. PRESTASI & PENGHARGAAN KOMPETITIF (2-KOLOM)
add_heading(doc, "PRESTASI & PENGHARGAAN KOMPETITIF")
prestasi_items = [
    "Digitalisasi Logistik Industri — Sukses mengimplementasikan Haversine Geofencing di PT Humala Giat Mandiri (Mei – Nov 2026)",
    "Surat Rekomendasi Kerja & Evaluasi 97.86/100 — Predikat Sangat Memuaskan (Nilai 100 Inisiatif & Teknis) Brighton Paradise (2025)",
    "Publikasi Karya Ilmiah — Sistem Rekomendasi ML di Jurnal Ilmiah JITET (Sinta 5) Universitas Lampung (2025)",
    "Top Cohort Samsung Innovation Campus — Platform Mobile PlantCare (Samsung Electronics Indonesia, 2025–2026)",
    "High-Accuracy Deep Learning Modeling — Akurasi >96% Klasifikasi Computer Vision (Pijak × IBM SkillsBuild, 2026)",
    "Prestasi Akademik — IPK 3.75 / 4.00 Program Studi S1 Sistem Informasi Universitas Siliwangi"
]
add_2col_grid(doc, prestasi_items)

# 7. SERTIFIKASI RESMI (2-KOLOM)
add_heading(doc, "SERTIFIKASI RESMI")
sertifikasi_items = [
    "Test of English Language Proficiency (TELP) — Band Score 443 (2026)",
    "Test Automation & QA Engineering Specialization — TAU (2024)",
    "IBM SkillsBuild — Career Management Essentials, Nilai 100 (2025)",
    "Orbit Future Academy — Digital Transformation & Climate Tech (Jul 2025)",
    "Samsung Innovation Campus Batch 7 — Nilai 97.00 (2025–2026)",
    "AI Engineer Program (900+ Jam) — Capstone 96, IBM × Dicoding (2026)",
    "AWS re/Start Graduate — Amazon Web Services (2025)",
    "Cyber Security Penetration Testing — ID-Networkers (2026)",
    "ISC2 Candidate — Certified in Cybersecurity (2024)",
    "Membangun Sistem Machine Learning — Nilai 100, Dicoding (2026)"
]
add_2col_grid(doc, sertifikasi_items)

# 8. KEAHLIAN TEKNIS (TECHNICAL SKILLS)
add_heading(doc, "KEAHLIAN TEKNIS (TECHNICAL SKILLS)")
add_body(doc, "Manajemen Data Operasional & Analitik: Data Cleaning & Quality Management, Operational Data Management, Power BI, Microsoft Excel (Advanced Formulas & Data Validation), ETL Pipelines & Data Integration, KPI Monitoring & Operational Reporting, Fleet & Logistics Data Analysis, Dashboard Development (Power BI, Metabase, Filament), Desain Template Laporan Operasional, Pemetaan Proses Bisnis (Business Process Mapping), Kajian Kebutuhan Aplikasi, Data Governance & SOP Prosedur, Pendampingan Pengguna Sistem, Google Sheets & Apps Script, Google Analytics API, Odoo, Data Storytelling, SQL, MySQL, PostgreSQL.")
add_body(doc, "Software Testing & Quality Assurance (QA): Software Testing (QA), Playwright (End-to-End Automated Testing), Black-Box Testing, Functional Testing, Performance Testing, User Acceptance Testing (UAT), Equivalence Partitioning (EP), Boundary Value Analysis (BVA), Test Case Design & Execution, Test Scenario Analysis, Bug Identification & Documentation, Regression Testing, Load & Stress Testing, Automated API Testing, Dashboard QA Reporting, PowerShell Scripting (PS1), Rest Assured, Postman, MobSF (Mobile Security Framework), SQLmap, OWASP Top 10, STLC & SDLC.")
add_body(doc, "Software, Web & Cloud Engineering: Laravel 12, Filament v3, PHP, MySQL, PostgreSQL, React Native, React.js, Next.js, Vue.js, Django, Flask, Encore.ts, TypeScript, JavaScript, HTML5/CSS3, Tailwind CSS, Leaflet Maps, Geolocation API, AWS Cloud, Docker, RESTful APIs, Git, GitHub, Linux/Ubuntu Server, Proxmox VE, Cisco Packet Tracer, Rapid Application Development (RAD).")
add_body(doc, "Keamanan Siber & Otomasi Cerdas: Penetration Testing (Burp Suite, Nmap, Wireshark, SQLmap), Ethical Hacking, Reverse Engineering (JADX, Apktool), n8n (Advanced Workflows & Webhooks), LlamaParse, Multi-Agent Swarms, Multi-CLI Orchestration, Model Context Protocol (MCP), Machine Learning (Scikit-Learn, TensorFlow, MLOps, MLflow, Prometheus, Grafana).")

doc.save(OUTPUT_DOCX)
# Simpan juga ke copy CV_Rizky_Maulana_Harahap_Apple_Academy.docx
doc.save("client/public/CV_Rizky_Maulana_Harahap_Apple_Academy.docx")
print("DOCX files generated successfully!")
