import re

portfolio_path = r"client\src\data\portfolio.ts"

with open(portfolio_path, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Update links object to include transkrip, rekomendasiKampus, hgmRepo
links_replacement = """export const links = {
  resume: "/CV_Rizky_Maulana_Harahap_Terbaru.pdf",
  github: "https://github.com/Rizky-777",
  credly: "https://www.credly.com/users/rizky-maulana-harahap",
  credlyBadge: "https://www.credly.com/badges/d1703236-4bb4-4ade-9f00-65956fc1c3d6/public_url",
  drive: "https://drive.google.com/drive/folders/185Jw8Q0Qj0kfeEG_cDtzcrApM7g_je_Q?usp=sharing",
  transkrip: "https://drive.google.com/file/d/1vATIkWLxIdXDE3hnHuvX9mGM9M-fCsXk/view?usp=sharing",
  rekomendasiKampus: "https://drive.google.com/file/d/1seXW0DvkZgJe7aqGIT1wRrvxO-MBUnEk/view?usp=sharing",
  hgmRepo: "https://github.com/Rizky-777/HGM-Logistic/tree/sidang-akhir-final",
  linkedin: "https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/",
  instagram: "https://www.instagram.com/riskimaulan41/",
  tiktok: "https://www.tiktok.com/@yaqsf?is_from_webapp=1&sender_device=pc",
  portfolio: "https://rizkymh.my.id",
  whatsapp: "https://wa.me/6289519851142",
  email: "mailto:riskimaulanu2002@gmail.com",
} as const;"""

content = re.sub(r"export const links = \{[\s\S]*?\} as const;", links_replacement, content)

# 2. Update featuredProjects
# Proyek 0: HGM
content = re.sub(
    r'(title:\s*"Fleet Monitoring System & Geofencing Real-Time[^\n]*[\s\S]*?art:\s*)"[^"]*"',
    r'\1"/documentation/evidence-hgm-dashboard.png"',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"Fleet Monitoring System & Geofencing Real-Time[^\n]*[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://github.com/Rizky-777/HGM-Logistic/tree/sidang-akhir-final"',
    content,
    count=1
)

# Proyek 1: JITET Film Recsys
content = re.sub(
    r'(title:\s*"Film Recommendation System Based on Description[^\n]*[\s\S]*?art:\s*)"[^"]*"',
    r'\1"/documentation/evidence-jurnal-recsys-web.png"',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"Film Recommendation System Based on Description[^\n]*[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://github.com/Rizky-777/Flask-Movie-Recommendation-JITET"',
    content,
    count=1
)

# Proyek 2: NLP
content = re.sub(
    r'(title:\s*"Natural Language Processing \(NLP\) – YouTube Sentiment Analysis"[^\n]*[\s\S]*?art:\s*)"[^"]*"',
    r'\1"/documentation/evidence-nlp-komentar.png"',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"Natural Language Processing \(NLP\) – YouTube Sentiment Analysis"[^\n]*[\s\S]*?links:\s*\{)([^}]*?)(\},)',
    r'\1\n      demo: "https://drive.google.com/file/d/1H0fu_vYHM5zdO3-SLN5Br1QV6LroqTad/view?usp=sharing",\n      source: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak",\n    \3',
    content,
    count=1
)

# Proyek 4: Perpustakaan
content = re.sub(
    r'(title:\s*"Sistem Informasi Peminjaman Buku Perpustakaan Cakrawala[^\n]*[\s\S]*?art:\s*)"[^"]*"',
    r'\1"/documentation/evidence-perpustakaan-dashboard.png"',
    content,
    count=1
)

# Proyek 5: Presensi
content = re.sub(
    r'(title:\s*"Sistem Informasi Presensi & Manajemen Kehadiran Karyawan[^\n]*[\s\S]*?art:\s*)"[^"]*"',
    r'\1"/documentation/evidence-presensi-rekap.png"',
    content,
    count=1
)

# 3. Update otherProjects
# COVID-19
content = re.sub(
    r'(title:\s*"Visualisasi Informasi Penyebaran Vaksinasi COVID-19"[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://drive.google.com/drive/folders/1vIme7WJzaAOqFzJavw2HGCftMGME3iBB?usp=sharing"',
    content,
    count=1
)

# Marketplace Multi-Tenant -> Supermarket Multi-Tenant SaaS
content = re.sub(
    r'title:\s*"Marketplace Website Multi-Tenant \(SaaS Cloud Architecture\)"',
    r'title: "Supermarket POS & Inventory Management System (Multi-Tenant SaaS)"',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"Supermarket POS & Inventory Management System \(Multi-Tenant SaaS\)"[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://github.com/Rizky-777/Supermarket-MultiTenant-SaaS"',
    content,
    count=1
)

# Video Game Sales
content = re.sub(
    r'(title:\s*"Visualisasi Penjualan Video Game Global \(Exploratory Data Analysis\)"[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://drive.google.com/drive/folders/1HoJPFZtOs8fSPc6kOV2Gw_VJVbuEE8C5?usp=sharing"',
    content,
    count=1
)

# CEHv12
content = re.sub(
    r'(title:\s*"Cybersecurity Analyst — CEHv12 Simulation & Penetration Testing Environment"[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://docs.google.com/document/d/1x4AMjPwvigkpPJOYdpkXjlxQ34oTgVPY/edit?usp=drive_link&ouid=111151647072207250167&rtpof=true&sd=true"',
    content,
    count=1
)

# Proxmox VE
content = re.sub(
    r'(title:\s*"Virtualization & Server Deployment with Proxmox VE"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-proxmox.png",\2',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"Virtualization & Server Deployment with Proxmox VE"[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://drive.google.com/file/d/1F_5YOyOQ3dJYsbgZvo8cigSDMq_-Q-XX/view?usp=drive_link"',
    content,
    count=1
)

# LAN 4-Floor
content = re.sub(
    r'(title:\s*"LAN & WLAN Infrastructure Design for 4-Floor Building"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-cisco-topologi.png",\2',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"LAN & WLAN Infrastructure Design for 4-Floor Building"[\s\S]*?source:\s*)"[^"]*"',
    r'\1"https://drive.google.com/file/d/1JH-ZrEp7easSDM8QoLd6k91tUUbELolo/view?usp=sharing"',
    content,
    count=1
)

# ID-Networkers pentest
content = re.sub(
    r'(title:\s*"OverTheWire Bandit & Network Security Penetration Testing Suite"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-idn-pentest.png",\2',
    content,
    count=1
)

# AI Research Assistant n8n RAG
content = re.sub(
    r'(title:\s*"AI Research Assistant with Multi-Agent RAG & Data Analytics"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-n8n-rag.png",\2',
    content,
    count=1
)

# Enterprise AI Office Automation n8n
content = re.sub(
    r'(title:\s*"Enterprise AI Office Automation — Google Drive & Sheets Integration"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-n8n-sheets.png",\2',
    content,
    count=1
)

# Deep Learning CNN
content = re.sub(
    r'(title:\s*"Deep Learning Convolutional Neural Network — Image Classification"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-deeplearning-animal.png",\2',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"Deep Learning Convolutional Neural Network — Image Classification"[\s\S]*?links:\s*\{)([^}]*?)(\},)',
    r'\1\n      demo: "https://drive.google.com/file/d/178uZzFpfxhrtc5myfgnwYVenwHydT8yb/view?usp=sharing",\n      source: "https://github.com/Rizky-777/Projek-Deep-Learning-Klasifikasi-Gambar-",\n    \3',
    content,
    count=1
)

# Banking Customer Segmentation
content = re.sub(
    r'(title:\s*"Banking Customer Segmentation & Classification \(Clustering & ML\)"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-clustering.png",\2',
    content,
    count=1
)
content = re.sub(
    r'(title:\s*"Banking Customer Segmentation & Classification \(Clustering & ML\)"[\s\S]*?links:\s*\{)([^}]*?)(\},)',
    r'\1\n      demo: "https://drive.google.com/file/d/1-9p2KJyLAcfDtcx_K8lj33rC0aBBSWiF/view?usp=sharing",\n      source: "https://github.com/Rizky-777/Proyek-Clustering-Classification-Pijak",\n    \3',
    content,
    count=1
)

# Sebangku DevOps
content = re.sub(
    r'(title:\s*"DevOps Infrastructure & Server Deployment — PT Sebangku Jaya Abadi"[\s\S]*?technologies:[^\n]*,\n\s*category:[^\n]*,)(\n\s*links:)',
    r'\1\n    art: "/documentation/evidence-sebangku-devops.png",\2',
    content,
    count=1
)

# ID-Networkers Cisco Routing Lab -> add art & links
content = re.sub(
    r'(title:\s*"ID-Networkers Enterprise Networking & Cisco Routing Lab"[\s\S]*?category:\s*"[^"]*",)(\n  \},)',
    r'\1\n    art: "/documentation/evidence-idn-pentest.png",\n    links: {\n      source: "https://github.com/Rizky-777/Tugas-Penetrasion-Testing-2-Idn-Networker_Rizky-Maulana-Harahap",\n    },\2',
    content,
    count=1
)

# 4. Update certifications
# Brighton
content = re.sub(
    r'(name:\s*"Surat Rekomendasi Kerja & Evaluasi 97.86/100"[\s\S]*?credential:\s*)"[^"]*"',
    r'\1"/certificates/brighton-rekomendasi.png"',
    content,
    count=1
)
content = re.sub(
    r'(name:\s*"Surat Rekomendasi Kerja & Evaluasi 97.86/100"[\s\S]*?verifyUrl:\s*)"[^"]*"',
    r'\1"https://drive.google.com/file/d/1MxibRl5NqOGUtlBOk7PK_lxEAmTDRd_A/view?usp=sharing"',
    content,
    count=1
)

# Samsung SIC
content = re.sub(
    r'(name:\s*"Samsung Innovation Campus Batch 7 — Code Kickstart: Python & AI"[\s\S]*?verifyUrl:\s*)"[^"]*"',
    r'\1"https://drive.google.com/file/d/1Pujt1tn8vDDk3oxP3yrgFo_AzgrYdXdZ/view?usp=sharing"',
    content,
    count=1
)

# PIJAK AI
content = re.sub(
    r'(name:\s*"Program PIJAK AI Engineer — Lulus Penuh \(Capstone 96\)"[\s\S]*?verifyUrl:\s*)"[^"]*"',
    r'\1"https://drive.google.com/file/d/1-Xo_686e8yIMQ3uIX2_c_sqO7DOLp82m/view?usp=sharing"',
    content,
    count=1
)

# Orbit Future Academy
content = re.sub(
    r'(name:\s*"Orbit Future Academy — Digital Transformation & Climate Tech"[\s\S]*?verifyUrl:\s*)"[^"]*"',
    r'\1"https://drive.google.com/drive/folders/1YPUC5ujR1qQ-dhA2WQUp8FbOxh1ve_H5?usp=sharing"',
    content,
    count=1
)

# IBM SkillsBuild
content = re.sub(
    r'(name:\s*"IBM SkillsBuild: Career Management Essentials"[\s\S]*?verifyUrl:\s*)"[^"]*"',
    r'\1"https://drive.google.com/drive/folders/1nIno0Hsg2MJAh6_x9tlJMllm9ZudXha4?usp=drive_link"',
    content,
    count=1
)

# Add ID-Networkers Bootcamp certificate after Brighton if not present
if "Cyber Security Penetration Testing Bootcamp" not in content:
    idn_cert = """  {
    name: "Cyber Security Penetration Testing Bootcamp",
    issuer: "ID-Networkers (PT Integrasi Data Nusantara)",
    date: "Feb 2026",
    tag: "Cybersecurity / Pentest",
    description:
      "Comprehensive offensive security bootcamp and practical examination covering web application penetration testing, OWASP Top 10 vulnerabilities, privilege escalation, and network reconnaissance.",
    credential: "/certificates/cert-idn-penetration-testing.webp",
    verifyUrl: "https://drive.google.com/file/d/1F_C8pvpTqmpOJ2jit3DYZZvqKaup8dqa/view?usp=sharing",
  },
"""
    content = content.replace("export const certifications = [\n", "export const certifications = [\n" + idn_cert)

with open(portfolio_path, "w", encoding="utf-8") as f:
    f.write(content)

print(">>> portfolio.ts updated successfully!")
