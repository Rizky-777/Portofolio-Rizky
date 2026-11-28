"""
Generator CV Rizky Maulana Harahap (Apple Academy Developer 2027)
menggunakan template dan format persis dari Fauzi Noorsyabani (client/public/Fauzi_Noorsyabani_CV.docx).
"""

import docx
from docx.shared import Pt, Inches, RGBColor
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
import os

TEMPLATE_PATH = "client/public/Fauzi_Noorsyabani_CV.docx"
OUTPUT_PATH = "client/public/CV_Rizky_Maulana_Harahap_Apple_Academy.docx"

doc = docx.Document(TEMPLATE_PATH)

# Bersihkan paragraf lama dari template tapi pertahankan section/margin & styles
for p in list(doc.paragraphs):
    p._p.getparent().remove(p._p)

def set_run_font(run, font_name="Times New Roman", size_pt=10.5, bold=False, italic=False, color_rgb=(0,0,0)):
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

def add_header(doc, name, subtitle, contact_line):
    # P0: Nama
    p_name = doc.add_paragraph()
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(1.0)
    p_name.paragraph_format.line_spacing = 1.0
    r_name = p_name.add_run(name)
    set_run_font(r_name, font_name="Times New Roman", size_pt=22.0, bold=True)

    # P1: Subtitle / Target Roles
    p_sub = doc.add_paragraph()
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(1.5)
    p_sub.paragraph_format.line_spacing = 1.0
    r_sub = p_sub.add_run(subtitle)
    set_run_font(r_sub, font_name="Times New Roman", size_pt=12.5, bold=False)

    # P2: Contact Bar dengan Border Bottom
    p_con = doc.add_paragraph()
    p_con.paragraph_format.space_before = Pt(0)
    p_con.paragraph_format.space_after = Pt(0)
    p_con.paragraph_format.line_spacing = 1.0
    r_con = p_con.add_run(contact_line)
    set_run_font(r_con, font_name="Times New Roman", size_pt=9.0, bold=False)

    # Border bottom kontak sz="12" space="4"
    pBdr = parse_xml(r'<w:pBdr %s><w:bottom w:val="single" w:color="000000" w:sz="12" w:space="4"/></w:pBdr>' % nsdecls('w'))
    p_con._p.get_or_add_pPr().append(pBdr)

def add_section_heading(doc, title):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8.0)
    p.paragraph_format.space_after = Pt(3.0)
    p.paragraph_format.line_spacing = 1.0
    r = p.add_run(title.upper())
    set_run_font(r, font_name="Times New Roman", size_pt=11.5, bold=True)

    # Border bottom heading sz="8" space="2"
    pBdr = parse_xml(r'<w:pBdr %s><w:bottom w:val="single" w:color="000000" w:sz="8" w:space="2"/></w:pBdr>' % nsdecls('w'))
    p._p.get_or_add_pPr().append(pBdr)

def add_entry_title(doc, title_bold, org_regular, date_str):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2.0)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.0

    # keepNext & Tab Stop pos="9962" val="right"
    pPr = p._p.get_or_add_pPr()
    keepNext = parse_xml(r'<w:keepNext %s/>' % nsdecls('w'))
    tabs = parse_xml(r'<w:tabs %s><w:tab w:val="right" w:pos="9962"/></w:tabs>' % nsdecls('w'))
    pPr.append(keepNext)
    pPr.append(tabs)

    r_title = p.add_run(title_bold)
    set_run_font(r_title, font_name="Times New Roman", size_pt=10.5, bold=True)

    if org_regular:
        r_org = p.add_run(org_regular)
        set_run_font(r_org, font_name="Times New Roman", size_pt=10.5, bold=False)

    if date_str:
        r_tab = p.add_run("\t" + date_str)
        set_run_font(r_tab, font_name="Times New Roman", size_pt=10.5, bold=False)

def add_entry_italic_desc(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(1.0)
    p.paragraph_format.line_spacing = 1.0
    r = p.add_run(text)
    set_run_font(r, font_name="Times New Roman", size_pt=10.5, bold=False, italic=True)

def add_body_paragraph(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2.0)
    p.paragraph_format.line_spacing = 1.0
    r = p.add_run(text)
    set_run_font(r, font_name="Times New Roman", size_pt=10.5, bold=False)

def add_bullet(doc, text, bold_prefix=None):
    p = doc.add_paragraph(style="List Paragraph")
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(1.5)
    p.paragraph_format.line_spacing = 1.0

    pPr = p._p.get_or_add_pPr()
    numPr = parse_xml(r'<w:numPr %s><w:ilvl w:val="0"/><w:numId w:val="2"/></w:numPr>' % nsdecls('w'))
    pPr.append(numPr)

    if bold_prefix:
        r_b = p.add_run(bold_prefix)
        set_run_font(r_b, font_name="Times New Roman", size_pt=10.5, bold=True)
    
    r_t = p.add_run(text)
    set_run_font(r_t, font_name="Times New Roman", size_pt=10.5, bold=False)

# ========================================================
# 1. HEADER
# ========================================================
add_header(
    doc,
    name="RIZKY MAULANA HARAHAP",
    subtitle="Apple Developer Academy Candidate  |  AI & Mobile Engineer  |  IoT Specialist",
    contact_line="Kabupaten Bekasi, Indonesia  •  227007098@student.unsil.ac.id  •  +62895-1985-1142  •  linkedin.com/in/rizky-maulana-harahap-6198342a0  •  timely-wisp-5cdb20.netlify.app  •  github.com/Rizky-777"
)

# ========================================================
# 2. PROFESSIONAL SUMMARY
# ========================================================
add_section_heading(doc, "PROFESSIONAL SUMMARY")
add_body_paragraph(
    doc,
    "Mahasiswa Sistem Informasi Universitas Siliwangi (IPK 3.72/4.00) yang berdedikasi tinggi dalam menjembatani teknologi Machine Learning tingkat lanjut dengan arsitektur perangkat lunak yang kokoh dan pengalaman pengguna (User Experience) yang bermakna. Memiliki rekam jejak kuat dalam membangun solusi AI secara end-to-end—mulai dari Computer Vision, NLP, hingga platform IoT cerdas berbasis Mobile (React Native) dan Web melalui Samsung Innovation Campus Batch 7. Berfokus pada pemecahan masalah secara kreatif, analitis, dan kolaboratif, dengan dedikasi kuat untuk mendalami ekosistem Apple (pengembangan aplikasi iOS dan optimalisasi model Machine Learning pada CoreML) guna menciptakan aplikasi seluler cerdas yang intuitif, berkinerja tinggi, dan berdampak luas bagi masyarakat."
)

# ========================================================
# 3. EDUCATION
# ========================================================
add_section_heading(doc, "EDUCATION")
add_entry_title(doc, "Universitas Siliwangi – Kota Tasikmalaya", "", "Aug 2022 – Present")
add_entry_italic_desc(doc, "Prodi S1 Sistem Informasi | Fakultas Teknik (IPK: 3.72 / 4.00)")
add_bullet(doc, "Pemrograman Berorientasi Objek, Pemrograman Web, Mobile Technology, Rekayasa Kebutuhan Perangkat Lunak, Rancang Bangun Perangkat Lunak, Manajemen Basis Data, Cloud Computing, Sistem Rekomendasi, Analisis & Desain UI/UX, Internet of Things, Keamanan Sistem Informasi, Forensika Digital.", bold_prefix="Relevant Coursework: ")

add_entry_title(doc, "SMK Karya Guna Bhakti 1 – Duren Jaya, Kota Bekasi", "", "Aug 2019 – Jun 2021")
add_entry_italic_desc(doc, "Teknik Elektronika Industri (Nilai Akhir: 4.00 / 4.00)")
add_bullet(doc, "Internet of Things (IoT), Sistem Kendali Otomatis, Mikrokontroler & Pemrograman Embedded, Pengukuran & Instrumentasi Elektronika, Elektronika Analog & Digital, Pneumatik & Hidrolik Industri, Sistem Kontrol PLC, Dasar-Dasar Robotika & Rancang Bangun Robotik.", bold_prefix="Relevant Coursework: ")

# ========================================================
# 4. PROJECTS
# ========================================================
add_section_heading(doc, "PROJECTS")

# Project 1: PlantCare
add_entry_title(doc, "PlantCare: Smart Plant Monitoring Platform", " | Lead Mobile & Web Developer", "Sep 2025 – Jan 2026")
add_entry_italic_desc(doc, "Samsung Innovation Campus Batch 7 (React Native, React, TypeScript, Encore.ts, Gemini AI, IoT)")
add_bullet(doc, "Merancang dan membangun aplikasi mobile lintas platform menggunakan React Native serta antarmuka web responsif dengan React + TypeScript untuk pemantauan tanaman cerdas berbasis telemetri IoT.")
add_bullet(doc, "Mengintegrasikan model AI dan Gemini API untuk analisis kesehatan daun secara real-time dan algoritma prediksi jadwal penyiraman otomatis berdasarkan sensor kelembaban tanah.")
add_bullet(doc, "Mengembangkan arsitektur backend microservices berperforma tinggi menggunakan Encore.ts dengan basis data relasional PostgreSQL, menjamin komunikasi data telemetri yang handal.")
add_bullet(doc, "Tautan Proyek: Mobile App (plantwise-smart-garden-assistant.rork.app) • Web App (staging-iot-plant-monitoring-system-diu2.frontend.encr.app) • GitHub (github.com/Rizky-777).")

# Project 2: NLP Sentiment Analysis
add_entry_title(doc, "Multilingual NLP Sentiment Analysis Engine", " | AI Engineer Mentee", "Mar 2026 – May 2026")
add_entry_italic_desc(doc, "Pijak × IBM SkillsBuild Program (Python, Scikit-learn, TF-IDF, LinearSVC)")
add_bullet(doc, "Membangun pipeline prapemrosesan teks (text preprocessing) end-to-end untuk data tidak terstruktur multibahasa (Indonesia & Inggris), mencakup pembersihan noise URL, normalisasi teks, tokenisasi, dan stopword removal.")
add_bullet(doc, "Mengekstraksi fitur teks menggunakan pembobotan TF-IDF dan melatih model klasifikasi LinearSVC, sukses mencapai tingkat akurasi tinggi sebesar 93.78% dalam mengklasifikasikan sentimen pengguna.")
add_bullet(doc, "Mengembangkan arsitektur inferensi modular yang siap diintegrasikan ke dalam antarmuka aplikasi seluler untuk moderasi konten dan analisis umpan balik (feedback) secara real-time.")
add_bullet(doc, "Tautan Proyek: GitHub (github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak).")

# Project 3: MLOps Credit Scoring
add_entry_title(doc, "MLOps Credit Scoring Production Pipeline & Automation", " | Lead ML Engineer", "May 2026 – Jul 2026")
add_entry_italic_desc(doc, "Pijak × IBM SkillsBuild Program (MLflow, GitHub Actions, Prometheus, Grafana, Docker)")
add_bullet(doc, "Merancang dan mengembangkan end-to-end pipeline Machine Learning Operations (MLOps) untuk prediksi kelayakan kredit menggunakan algoritma RandomForestClassifier.")
add_bullet(doc, "Mengotomatisasi pelacakan eksperimen dan model registry menggunakan MLflow Autolog untuk mencatat puluhan parameter, metrik evaluasi (Accuracy, Precision, Recall, F1-Score), serta artifak model.")
add_bullet(doc, "Membangun alur kerja Continuous Integration (CI) menggunakan GitHub Actions untuk validasi otomatis kode preprocessing data dan pengujian kebersihan skrip sebelum rilis produksi.")
add_bullet(doc, "Mengintegrasikan sistem monitoring performa real-time dan logging menggunakan Prometheus serta dashboard Grafana untuk memantau kesehatan API model di lingkungan produksi.")
add_bullet(doc, "Tautan Proyek: GitHub (github.com/Rizky-777/Eksperimen_SML_Rizky).")

# Project 4: Recommendation System
add_entry_title(doc, "Machine Learning Movie Recommendation System", " | Researcher & Developer", "2024 – 2025")
add_entry_italic_desc(doc, "Dipublikasikan di Jurnal Ilmiah JITER Universitas Lampung (Python, Collaborative Filtering)")
add_bullet(doc, "Meneliti dan merancang sistem rekomendasi film berbasis Machine Learning yang berhasil dipublikasikan pada Jurnal Ilmiah JITER (Jurnal Ilmiah Teknik Elektro Komputer dan Informatika) Universitas Lampung.")
add_bullet(doc, "Menerapkan algoritma Collaborative Filtering dan Content-Based Filtering untuk memprediksi preferensi konten pengguna dengan tingkat presisi dan relevansi tinggi.")

# ========================================================
# 5. EXPERIENCE
# ========================================================
add_section_heading(doc, "EXPERIENCE")

# Exp 1: Samsung Innovation Campus
add_entry_title(doc, "Samsung Innovation Campus Batch 7, Samsung Electronics Indonesia", "", "Aug 2025 – Jan 2026")
add_entry_italic_desc(doc, "Cohort Participant & Team Developer (IoT, Mobile Application, Artificial Intelligence)")
add_bullet(doc, "Terpilih dalam program intensif Samsung Innovation Campus; menuntaskan kurikulum mendalam dalam Coding & Programming, Internet of Things (IoT), Kecerdasan Buatan (AI), serta pemecahan masalah berbasis proyek.")
add_bullet(doc, "Memimpin pengembangan prototipe aplikasi mobile IoT terintegrasi (PlantCare), menggabungkan React Native, microservices, dan machine learning.")
add_bullet(doc, "Menerapkan pendekatan user-centric design untuk memastikan antarmuka mobile intuitif dan visualisasi data sensor mudah dipahami oleh pengguna awam.")

# Exp 2: Pijak x IBM SkillsBuild
add_entry_title(doc, "AI Engineer Cohort, Pijak × IBM SkillsBuild", "", "Feb 2026 – Jul 2026")
add_entry_italic_desc(doc, "Selected AI Engineer Mentee (Dicoding Indonesia & IBM SkillsBuild)")
add_bullet(doc, "Menyelesaikan 900+ jam pelatihan terstruktur mencakup Artificial Intelligence, Machine Learning, Deep Learning, SQL, Data Visualization, dan praktik pengembangan berstandar industri.")
add_bullet(doc, "Melatih dan mengoptimasi model Deep Learning Computer Vision dengan dataset berskala besar (3.000 citra), menembus tingkat akurasi hingga >96%.")
add_bullet(doc, "Memenuhi seluruh pencapaian wajib (Mandatory Achievements) melalui penilaian berbasis proyek dan aktif dalam sesi evaluasi arsitektur deployment model.")

# Exp 3: Brighton Real Estate
add_entry_title(doc, "Intern Data Manager, Brighton Real Estate", "", "Jun 2025 – Sep 2025")
add_entry_italic_desc(doc, "Data Management & Platform Operations")
add_bullet(doc, "Mengelola pemrosesan data properti mentah menjadi format final yang memenuhi standar publikasi visual dan deskripsi teknis, konsisten mencapai target harian.")
add_bullet(doc, "Mempublikasikan dan mengelola distribusi tautan listing pada forum platform Brighton Apps serta merespons pertanyaan prospek klien awal.")

# Exp 4: PT Epson Indonesia
add_entry_title(doc, "Intern Technician, PT Epson Indonesia – Bekasi", "", "Jan 2020 – Mar 2020")
add_entry_italic_desc(doc, "Industrial Maintenance & Technical Support")
add_bullet(doc, "Melakukan pemeliharaan rutin dan perbaikan pada mesin pendingin industri dan peralatan pendingin udara, serta mendokumentasikan laporan servis berkala.")

# Exp 5: PT PLN (Persero)
add_entry_title(doc, "Intern Electrical Technician, PT PLN (Persero) – Bekasi", "", "Aug 2019 – Oct 2019")
add_entry_italic_desc(doc, "Power Distribution & Safety Inspection")
add_bullet(doc, "Berpartisipasi dalam instalasi dan inspeksi sistem kelistrikan tegangan rendah pada fasilitas komersial dan residensial, memastikan kepatuhan penuh terhadap standar keselamatan.")

# ========================================================
# 6. TECHNICAL SKILLS
# ========================================================
add_section_heading(doc, "TECHNICAL SKILLS")
add_bullet(doc, "React Native (Cross-Platform Mobile), React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, UI/UX Design (Figma), PWA, RESTful API Integration, Kesiapan Adaptasi iOS / Swift / SwiftUI & CoreML.", bold_prefix="Mobile & Web Development: ")
add_bullet(doc, "Python (Scikit-learn, PyTorch, Pandas, NumPy, OpenCV), Natural Language Processing (NLP), Computer Vision, Deep Learning, MLOps (MLflow, GitHub Actions CI/CD), Prometheus, Grafana, ETL Pipelines, Gemini API & OpenAI API.", bold_prefix="AI & Data Engineering: ")
add_bullet(doc, "Encore.ts (Microservices), Node.js, PostgreSQL, MySQL, Relational Database Design, AWS Services (re/Start Graduate), Linux/Ubuntu, Git, GitHub, Docker, Postman, IoT Hardware Integration.", bold_prefix="Backend, Cloud & Database: ")
add_bullet(doc, "Analytical Problem Solving, Agile/Scrum Methodology, User-Centric Mindset, Technical Documentation, Cross-Functional Team Collaboration, Creative Troubleshooting, Growth Mindset.", bold_prefix="Soft Skills & Methodologies: ")

# ========================================================
# 7. CERTIFICATIONS
# ========================================================
add_section_heading(doc, "CERTIFICATIONS")
add_bullet(doc, "Samsung Innovation Campus Batch 7 – Samsung Electronics Indonesia (2025 – 2026)")
add_bullet(doc, "AI Engineer Program (900+ Hours) – Pijak in Collaboration with IBM SkillsBuild (2026)")
add_bullet(doc, "AWS re/Start Graduate (Cloud Infrastructure, Linux, Networking) – Amazon Web Services (2025)")
add_bullet(doc, "Cyber Security Penetration Testing Bootcamp – ID-Networkers (2026)")
add_bullet(doc, "JavaScript Mobile Path – Test Automation University (2022)")
add_bullet(doc, "Complete Python Bootcamp from Zero to Hero – Udemy (2025)")
add_bullet(doc, "Rest API Testing Automation & Software QA – Udemy (2023)")

# ========================================================
# 8. ACHIEVEMENTS
# ========================================================
add_section_heading(doc, "ACHIEVEMENTS")
add_bullet(doc, "Publikasi Karya Ilmiah: Mempublikasikan artikel penelitian sistem rekomendasi berbasis Machine Learning pada Jurnal Ilmiah JITER Universitas Lampung (2025).")
add_bullet(doc, "Top Participant Samsung Innovation Campus Batch 7: Sukses membangun platform IoT cerdas 'PlantCare' yang mengintegrasikan React Native, AI, dan arsitektur Microservices (2025/2026).")
add_bullet(doc, "High-Accuracy Deep Learning Modeling: Mencapai akurasi >96% pada pelatihan model klasifikasi Computer Vision dengan dataset 3.000 citra (Pijak × IBM SkillsBuild 2026).")
add_bullet(doc, "Outstanding NLP Implementation: Sukses meraih akurasi 93.78% pada klasifikasi sentimen multibahasa menggunakan LinearSVC & TF-IDF (2026).")
add_bullet(doc, "Prestasi Akademik: Mempertahankan Indeks Prestasi Kumulatif (IPK) 3.72/4.00 di Program Studi S1 Sistem Informasi Universitas Siliwangi.")

# ========================================================
# 9. LANGUAGES
# ========================================================
add_section_heading(doc, "LANGUAGES")
add_bullet(doc, "Indonesian (Native / Bilingual Proficiency) • English (Working Proficiency / Technical Documentation).")

doc.save(OUTPUT_PATH)
print(f"CV Rizky Apple Academy successfully created at: {OUTPUT_PATH}")
