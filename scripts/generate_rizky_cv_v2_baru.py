"""
Generator CV Word (.docx) Baru Rizky Maulana Harahap - Edisi Eksekutif 2 Halaman
- Output file BARU (tidak menimpa CV lama):
  doc Rizky/CV_Rizky_Maulana_Harahap_Data_QA_Baru.docx
- Email diganti ke riskimaulanu2002@gmail.com (clickable mailto:)
- Link aktif (clickable hyperlink): LinkedIn, GitHub, Credly, WhatsApp, Email, Portfolio
- 5 Project Experience sesuai permintaan:
  1. Website Fleet Monitoring (PT Humala Giat Mandiri)
  2. QA Fleet Monitoring (Full-Stack QA, API/Load & OWASP Security Suite)
  3. QA ZiuLabs (Full-Stack QA, API/Load & OWASP Security Suite)
  4. Data Apps Script 1 (12-Month Fleet Operations, Dwell-Time & Telematics BI)
  5. Data Apps Script 2 (Fleet Data Governance, RBAC & Workspace Automation Suite)
- Work Experience PT Humala Giat Mandiri: posisi tetap sama, ditambah penjelasan QA terbaru.
- Technical Skills: seluruh skill lama dipertahankan + tambahan skill dari 4 project baru.
"""

import docx
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

OUTPUT_DOCX = "doc Rizky/CV_Rizky_Maulana_Harahap_Data_QA_Baru.docx"

doc = docx.Document()

# Margin A4 (identik dengan template acuan)
sec = doc.sections[0]
sec.page_width = Pt(595.0)
sec.page_height = Pt(841.9)
sec.top_margin = Pt(26.0)
sec.bottom_margin = Pt(26.0)
sec.left_margin = Pt(38.0)
sec.right_margin = Pt(38.0)

CONTENT_WIDTH_DXA = 10380

def set_font(run, font_name="Times New Roman", size_pt=8.25, bold=False, italic=False, color_rgb=(0, 0, 0), underline=False):
    run.font.name = font_name
    run.font.size = Pt(size_pt)
    run.bold = bold
    run.italic = italic
    run.underline = underline
    if color_rgb:
        run.font.color.rgb = RGBColor(*color_rgb)
    rPr = run._r.get_or_add_rPr()
    rFonts = rPr.find(qn("w:rFonts"))
    if rFonts is not None:
        rFonts.set(qn("w:cs"), font_name)
        rFonts.set(qn("w:eastAsia"), font_name)
        rFonts.set(qn("w:hAnsi"), font_name)

def add_hyperlink(paragraph, text, url, size_pt=8.2, color_rgb=(17, 85, 204), underline=True):
    part = paragraph.part
    r_id = part.relate_to(url, docx.opc.constants.RELATIONSHIP_TYPE.HYPERLINK, is_external=True)

    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)

    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")

    rFonts = OxmlElement("w:rFonts")
    rFonts.set(qn("w:ascii"), "Times New Roman")
    rFonts.set(qn("w:hAnsi"), "Times New Roman")
    rFonts.set(qn("w:cs"), "Times New Roman")
    rPr.append(rFonts)

    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), str(int(size_pt * 2)))
    rPr.append(sz)
    szCs = OxmlElement("w:szCs")
    szCs.set(qn("w:val"), str(int(size_pt * 2)))
    rPr.append(szCs)

    color = OxmlElement("w:color")
    color.set(qn("w:val"), "%02X%02X%02X" % color_rgb)
    rPr.append(color)

    if underline:
        u = OxmlElement("w:u")
        u.set(qn("w:val"), "single")
        rPr.append(u)

    new_run.append(rPr)
    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)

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
    r1 = p1.add_run("DATA MANAGEMENT SPECIALIST · QA TESTING ENGINEER · WEB & APPS SCRIPT DEVELOPER")
    set_font(r1, size_pt=8.5, bold=True)

    p2 = doc.add_paragraph()
    p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(1.0)
    set_font(p2.add_run("Kabupaten Bekasi, Jawa Barat, Indonesia • "), size_pt=8.2)
    add_hyperlink(p2, "+62 895-1985-1142", "https://wa.me/6289519851142", size_pt=8.2)
    set_font(p2.add_run(" • "), size_pt=8.2)
    add_hyperlink(p2, "riskimaulanu2002@gmail.com", "mailto:riskimaulanu2002@gmail.com", size_pt=8.2)

    p3 = doc.add_paragraph()
    p3.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p3.paragraph_format.space_before = Pt(0)
    p3.paragraph_format.space_after = Pt(2.5)
    add_hyperlink(p3, "LinkedIn", "https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/", size_pt=8.2)
    set_font(p3.add_run(" • "), size_pt=8.2)
    add_hyperlink(p3, "GitHub", "https://github.com/Rizky-777", size_pt=8.2)
    set_font(p3.add_run(" • "), size_pt=8.2)
    add_hyperlink(p3, "Credly", "https://www.credly.com/users/rizky-maulana-harahap", size_pt=8.2)
    set_font(p3.add_run(" • "), size_pt=8.2)
    add_hyperlink(p3, "portofolio-rizky-psi.vercel.app", "https://portofolio-rizky-psi.vercel.app/", size_pt=8.2)

    pBdr = parse_xml(r'<w:pBdr %s><w:bottom w:val="single" w:color="000000" w:sz="6" w:space="2"/></w:pBdr>' % nsdecls("w"))
    p3._p.get_or_add_pPr().append(pBdr)

def add_heading(doc, title):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4.5)
    p.paragraph_format.space_after = Pt(1.8)
    r = p.add_run(title.upper())
    set_font(r, size_pt=9.6, bold=True)
    pBdr = parse_xml(r'<w:pBdr %s><w:bottom w:val="single" w:color="000000" w:sz="6" w:space="2"/></w:pBdr>' % nsdecls("w"))
    p._p.get_or_add_pPr().append(pBdr)

def add_entry(doc, title_bold, date_str, location_str=""):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1.8)
    p.paragraph_format.space_after = Pt(0.4)
    pPr = p._p.get_or_add_pPr()
    pPr.append(parse_xml(r'<w:keepNext %s/>' % nsdecls("w")))
    pPr.append(parse_xml(r'<w:tabs %s><w:tab w:val="right" w:pos="%d"/></w:tabs>' % (nsdecls("w"), CONTENT_WIDTH_DXA)))

    set_font(p.add_run(title_bold), size_pt=8.6, bold=True)
    right_text = f"{date_str} | {location_str}" if location_str else date_str
    set_font(p.add_run(f"\t{right_text}"), size_pt=8.1, bold=False, italic=True)

def add_role_subtitle(doc, role_text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0.8)
    set_font(p.add_run(role_text), size_pt=8.1, bold=True, italic=True)

def add_body(doc, text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(1.8)
    p.paragraph_format.line_spacing = 1.03
    set_font(p.add_run(text), size_pt=8.1, bold=False)

def add_bullet(doc, text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.left_indent = Pt(11.0)
    p.paragraph_format.first_line_indent = Pt(-11.0)
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0.8)
    p.paragraph_format.line_spacing = 1.03
    set_font(p.add_run("• "), size_pt=8.1, bold=False)
    set_font(p.add_run(text), size_pt=8.1, bold=False)

def add_2col_grid(doc, items):
    table = doc.add_table(rows=0, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    col_width = Inches(3.55)
    for i in range(0, len(items), 2):
        row = table.add_row()
        c1 = row.cells[0]
        c1.width = col_width
        p1 = c1.paragraphs[0]
        p1.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(1.2)
        set_font(p1.add_run(f"• {items[i]}"), size_pt=7.95, bold=False)

        c2 = row.cells[1]
        c2.width = col_width
        if i + 1 < len(items):
            p2 = c2.paragraphs[0]
            p2.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p2.paragraph_format.space_before = Pt(0)
            p2.paragraph_format.space_after = Pt(1.2)
            set_font(p2.add_run(f"• {items[i+1]}"), size_pt=7.95, bold=False)

    tblPr = table._tbl.tblPr
    tblPr.append(parse_xml(r'<w:tblBorders %s><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders>' % nsdecls("w")))

# ==================== HALAMAN 1 ====================
add_header(doc)

# 1. RINGKASAN PROFESIONAL
add_heading(doc, "RINGKASAN PROFESIONAL")
add_body(
    doc,
    "Sarjana Sistem Informasi Universitas Siliwangi (IPK 3.74 / 4.00) dengan spesialisasi pada Manajemen Data Operasional, Otomasi Google Apps Script & Dashboard KPI, serta Full-Stack Software QA & Security Testing. Berpengalaman membangun sistem web Fleet Monitoring & Geofencing Haversine 500m (Laravel 12, MySQL, Leaflet Maps) sekaligus mengeksekusi pengujian QA menyeluruh (Playwright E2E 11/11 PASS, axe-core WCAG 2.1, Postman/Newman API, 10-VU Load Benchmark, Nuclei OWASP scan, laporan IEEE 829) di PT Humala Giat Mandiri dan ZiuLabs Digital Catalog. Merancang dua platform Google Apps Script 7-Menu (Drive ETL 12 bulan / 132 sheet, PII masking, RBAC server-side, integrasi Calendar/Docs/MailApp) dengan total 2,61 juta+ km dan 79.572 jam dwell-time teraudit. Meraih evaluasi 97.86 / 100 (A+) & Surat Rekomendasi Kerja Brighton Real Estate, publikasi Jurnal JITET Sinta 5, serta sertifikasi TAU, ISC2, AWS, IBM SkillsBuild, Dicoding MLOps, dan TELP 443."
)

# 2. PENGALAMAN KERJA & REKAYASA INDUSTRI
add_heading(doc, "PENGALAMAN KERJA & REKAYASA INDUSTRI")

add_entry(doc, "PT Humala Giat Mandiri (Angkutan Darat & Logistik Industri)", "Mei 2026 – Nov 2026", "Bekasi, Jawa Barat")
add_role_subtitle(doc, "Software Engineer & Lead System Developer (Skripsi Riset Industri S1)")
add_bullet(doc, "Merancang dan membangun Fleet Monitoring System berbasis web secara end-to-end menggunakan Laravel 12, Filament v3, dan MySQL untuk pemantauan real-time 10–15 unit armada truk harian PT Humala Giat Mandiri.")
add_bullet(doc, "Mengimplementasikan Algoritma Haversine untuk deteksi batas virtual geofencing otomatis (radius 500 meter) pada area tujuan klien, memangkas tingkat keterlambatan pelaporan supir dari 40%–65% menjadi 0% tanpa intervensi manual.")
add_bullet(doc, "Mengintegrasikan pelacakan koordinat GPS via HTML5 Geolocation API, visualisasi rute interaktif dengan Leaflet Maps, serta otomatisasi arsip surat jalan dan bukti muat visual digital berbasis dokumen PDF.")
add_bullet(doc, "Melaksanakan pengujian QA terpadu pada sistem website Fleet Monitoring (Playwright E2E 11/11 PASS pada 1440px/390px, audit aksesibilitas axe-core WCAG 2.1, Lighthouse 97 A11y, API/Load 10-VU Postman/Newman, dan pemindaian keamanan OWASP/Nuclei berstandar IEEE 829) hingga serah terima sistem.")

add_entry(doc, "Samsung Electronics Indonesia (Samsung Innovation Campus Batch 7)", "Agu 2025 – Jan 2026", "Indonesia / Remote")
add_role_subtitle(doc, "Cohort Participant & Mobile Software Developer")
add_bullet(doc, "Terpilih dalam program intensif Samsung Innovation Campus; menuntaskan 300+ jam pelatihan mencakup Coding & Programming, Algoritma, Kecerdasan Buatan (AI), dan metodologi perancangan produk terapan.")
add_bullet(doc, "Memimpin pengembangan aplikasi mobile PlantCare menggunakan React Native (TypeScript) dengan integrasi Google Gemini AI API untuk analisis kesehatan daun dan estimasi jadwal penyiraman otomatis.")
add_bullet(doc, "Membangun arsitektur backend microservices berperforma tinggi menggunakan Encore.ts dengan basis data relasional PostgreSQL yang andal melayani data telemetri secara real-time.")

add_entry(doc, "Pijak × IBM SkillsBuild (Career Preparation Program PJK-GM041)", "Feb 2026 – Jul 2026", "Jakarta Selatan / Remote")
add_role_subtitle(doc, "AI Engineering Cohort & Lead MLOps Engineer")
add_bullet(doc, "Menyelesaikan 900+ jam pelatihan terstruktur bidang Machine Learning, Deep Learning, Computer Vision, Natural Language Processing (NLP), dan otomatisasi pipeline MLOps berstandar industri.")
add_bullet(doc, "Melatih model Deep Learning klasifikasi visual dengan dataset berskala besar (3.000 citra) mencapai akurasi >96%, serta membangun modul NLP analisis sentimen multibahasa (LinearSVC & TF-IDF) dengan akurasi 93.78%.")
add_bullet(doc, "Mengembangkan dan mengotomatisasi arsitektur MLOps siklus penuh (Credit Scoring) menggunakan MLflow Autolog untuk experiment tracking, CI/CD GitHub Actions & GitLab CI, serta pemantauan metrik real-time dengan Prometheus & Grafana.")

add_entry(doc, "Brighton Real Estate (Brighton Paradise Bisnis Unit PD 04)", "Jun 2025 – Sep 2025", "Denpasar / Remote")
add_role_subtitle(doc, "Intern Data Manager & Digital Operations")
add_bullet(doc, "Mencapai Nilai Evaluasi Kinerja 97.86 / 100 (Predikat Sangat Memuaskan / A+) dengan Skor Sempurna 100 pada Penguasaan Materi Pekerjaan, Inisiatif Kerja, serta Kerjasama Tim & Komunikasi.")
add_bullet(doc, "Mendapatkan Surat Rekomendasi Kerja Resmi (No: 001/DM/BRBP-04/9/2025) dari Business Manager atas integritas, dedikasi, kualitas kerja, dan loyalitas tinggi selama bertugas.")
add_bullet(doc, "Mengelola pemrosesan dan konversi data properti mentah ke format siap publikasi pada aplikasi Brighton Apps secara konsisten melampaui target harian.")

add_entry(doc, "PT Epson Indonesia & PT PLN (Persero)", "2019 – 2020", "Bekasi, Jawa Barat")
add_role_subtitle(doc, "Intern Technical Support & Electrical Infrastructure")
add_bullet(doc, "Melakukan pemeliharaan preventif mesin industri presisi di PT Epson Indonesia serta inspeksi keselamatan instalasi distribusi daya listrik tegangan rendah di PT PLN (Persero).")

# ==================== HALAMAN 2 ====================
doc.add_page_break()

# 3. PENGALAMAN PROYEK (5 PROYEK UTAMA SESUAI URUTAN, TANPA PENOMORAN)
add_heading(doc, "PENGALAMAN PROYEK")

add_entry(doc, "Fleet Monitoring System & Geofencing Real-Time — PT Humala Giat Mandiri (Skripsi S1)", "Mei 2026 – Nov 2026")
add_bullet(doc, "Membangun platform pemantauan armada logistik (Laravel 12, Filament v3, MySQL, Leaflet Maps) dengan metodologi RAD; menerapkan Algoritma Haversine radius 500m yang memangkas keterlambatan pelaporan supir dari 65% ke 0%.")

add_entry(doc, "Full-Stack QA, API/Load & OWASP Security Suite — HGM Fleet Monitoring", "2026")
add_bullet(doc, "Mengeksekusi 3-pillar QA pada aplikasi produksi (Playwright E2E 11/11 PASS multi-role 1440px/390px, axe-core WCAG 2.1, Lighthouse 97 A11y, Postman/Newman 7/7 PASS, 10-VU Load 13.6–17.2 RPS, Nuclei v3.11.1 OWASP scan) beserta laporan IEEE 829.")

add_entry(doc, "Full-Stack QA, API/Load & OWASP Security Suite — ZiuLabs Digital Catalog", "2026")
add_bullet(doc, "Mengaudit aplikasi e-catalog modern menggunakan Playwright E2E multi-device, Chromium CDP Core Web Vitals, Postman/Newman contract & concurrent load testing, serta pemindaian kerentanan OWASP/Nuclei terdokumentasi IEEE 829 (.md/.docx).")

add_entry(doc, "12-Month Fleet Operations, Dwell-Time & Telematics BI (7-Menu Google Apps Script)", "Mar 2025 – Feb 2026")
add_bullet(doc, "Membangun Web App Google Apps Script modular (Drive API v3, Google Sheets, Chart.js, SheetJS) yang mengonversi 12 workbook .xlsx (132 sheet, 2.618.431,7 km, 11.941 trip, 79.572 jam dwell) dengan PII masking (UNIT-01..50, DRV-01..43) dan simulator BBM idle.")

add_entry(doc, "Fleet Data Governance, RBAC & Workspace Automation Suite (Google Apps Script)", "Mar 2025 – Feb 2026")
add_bullet(doc, "Merancang portal tata kelola 7-menu dengan RBAC 4-peran server-side (CacheService), DQ Scorecard 50 unit (666 temuan), penjadwalan kalibrasi ke Google Calendar (CalendarApp), generator Berita Acara Google Docs (DocumentApp), MailApp & UAT Tracker.")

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
    "Prestasi Akademik — IPK 3.74 / 4.00 Program Studi S1 Sistem Informasi Universitas Siliwangi"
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

# 8. KEAHLIAN TEKNIS (SEMUA SKILL LAMA + SKILL 4 PROJECT BARU)
add_heading(doc, "KEAHLIAN TEKNIS (TECHNICAL SKILLS)")
add_body(doc, "Manajemen Data Operasional & Analitik: Data Cleaning & Quality Management, Operational Data Management, Power BI, Microsoft Excel (Advanced Formulas & Data Validation), ETL Pipelines & Data Integration, KPI Monitoring & Operational Reporting, Fleet & Logistics Data Analysis, Dashboard Development (Power BI, Metabase, Filament, Chart.js), Desain Template Laporan Operasional, Pemetaan Proses Bisnis (Business Process Mapping), Kajian Kebutuhan Aplikasi, Data Governance & SOP Prosedur, Pendampingan Pengguna Sistem, Google Sheets & Google Apps Script (Drive API v3, CalendarApp, DocumentApp, MailApp, CacheService), SheetJS (.xlsx Export), Looker Studio, Google Analytics API, Odoo, Data Storytelling, SQL, MySQL, PostgreSQL.")
add_body(doc, "Software Testing & Quality Assurance (QA): Software Testing (QA), Playwright (End-to-End Automated Testing), Black-Box Testing, Functional Testing, Performance Testing, User Acceptance Testing (UAT), Equivalence Partitioning (EP), Boundary Value Analysis (BVA), Test Case Design & Execution, Test Scenario Analysis, Bug Identification & Documentation, Regression Testing, Load & Stress Testing (10-VU Benchmark), Automated API Testing, Dashboard QA Reporting, IEEE 829 Test Documentation, axe-core (WCAG 2.1 Accessibility), Lighthouse & Core Web Vitals, PowerShell Scripting (PS1), Rest Assured, Postman & Newman CLI, MobSF (Mobile Security Framework), SQLmap, Nuclei v3.11.1, OWASP Top 10, STLC & SDLC.")
add_body(doc, "Software, Web & Cloud Engineering: Laravel 12, Filament v3, PHP, MySQL, PostgreSQL, React Native, React.js, Next.js, Vue.js, Django, Flask, Encore.ts, TypeScript, JavaScript, HTML5/CSS3, Tailwind CSS, Leaflet Maps, Geolocation API, AWS Cloud, Docker, RESTful APIs, Git, GitHub, Linux/Ubuntu Server, Proxmox VE, Cisco Packet Tracer, Rapid Application Development (RAD).")
add_body(doc, "Keamanan Siber & Otomasi Cerdas: Penetration Testing (Burp Suite, Nmap, Wireshark, SQLmap, Nuclei), Ethical Hacking, Reverse Engineering (JADX, Apktool), Role-Based Access Control (RBAC), PII Anonymization, n8n (Advanced Workflows & Webhooks), LlamaParse, Multi-Agent Swarms, Multi-CLI Orchestration, Model Context Protocol (MCP), Machine Learning (Scikit-Learn, TensorFlow, MLOps, MLflow, Prometheus, Grafana).")

doc.save(OUTPUT_DOCX)
print("Generated NEW CV DOCX:", OUTPUT_DOCX)
