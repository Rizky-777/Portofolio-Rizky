/**
 * Signal Ledger content system — Rizky Maulana Harahap Portfolio Data
 * Data Management Specialist & QA Testing Engineer
 */

export const assetUrls = {
  logo: "/logo-thumb.webp",
  heroData: "/documentation/evidence-hgm-portal.png",
  journal: "/rizky-journal.webp",
  productSystemsArt: "/documentation/evidence-grafana-telemetry.png",
  heroPhoto: "/rizky-hero.webp",
  aboutPhoto: "/rizky-about.webp",
  profilePhotoDark: "/rizky-portrait.webp",
  profilePhotoWhite: "/rizky-about.webp",
  profilePhotoGoogle: "/rizky-hero.webp",
  profilePhoto: "/rizky-about.webp",
  hgmPortal: "/documentation/evidence-hgm-portal.png",
} as const;

export const links = {
  resume: "/CV_Rizky_Maulana_Harahap_Terbaru.pdf",
  github: "https://github.com/Rizky-777",
  credly: "https://www.credly.com/users/rizky-maulana-harahap",
  credlyBadge: "https://www.credly.com/badges/d1703236-4bb4-4ade-9f00-65956fc1c3d6/public_url",
  drive: "https://drive.google.com/drive/folders/1Pb5FXg3xQDV6BdOLmOLV5B-sKIqR6W_v?usp=sharing",
  transkrip: "https://drive.google.com/file/d/1vATIkWLxIdXDE3hnHuvX9mGM9M-fCsXk/view?usp=sharing",
  rekomendasiKampus: "https://drive.google.com/file/d/1CU_Q1OgO0Gh6M9MSIh10mohpgIQbiPF5/view?usp=sharing",
  skripsiDrive: "https://drive.google.com/file/d/1xh6lvRUE5A8XFyUaWlQAAglf2ZJ2HPd7/view?usp=sharing",
  hgmRepo: "https://github.com/Rizky-777/HGM-Logistic/tree/sidang-akhir-final",
  linkedin: "https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/",
  instagram: "https://www.instagram.com/riskimaulan41/",
  tiktok: "https://www.tiktok.com/@yaqsf?is_from_webapp=1&sender_device=pc",
  portfolio: "https://drive.google.com/file/d/1WUlCFwSGUBfp3UXnlJmiDi9liu-Ch647/view?usp=sharing",
  docPortfolio: "https://drive.google.com/file/d/1WUlCFwSGUBfp3UXnlJmiDi9liu-Ch647/view?usp=sharing",
  whatsapp: "https://wa.me/6289519851142",
  email: "mailto:riskimaulanu2002@gmail.com",
} as const;

export const person = {
  name: "Rizky Maulana Harahap",
  role: "Data Management Specialist · QA Testing Engineer",
  headline:
    "Information Systems Graduate from Universitas Siliwangi (GPA 3.75/4.00) specializing in Operational Data Management, KPI Dashboards, and Software QA Testing — experienced in data cleaning, ETL pipelines, UAT, Black-Box Testing, Equivalence Partitioning, Boundary Value Analysis, Playwright automation, and agile systems engineering.",
  education: "Information Systems Graduate @ Universitas Siliwangi (GPA 3.75/4.00)",
  location: "Bekasi, Jawa Barat, Indonesia",
  email: "riskimaulanu2002@gmail.com",
  academicEmail: "227007098@student.unsil.ac.id",
  phone: "+62 895-1985-1142",
  availability: "Open to Work",
  about:
    "Information Systems Graduate from Universitas Siliwangi (GPA 3.75/4.00) with proven expertise in Operational Data Management and Software QA Testing. Built enterprise Fleet Monitoring System (Laravel, MySQL, Leaflet Maps, Haversine Geofencing 500m) for 10+ trucks at PT Humala Giat Mandiri — including operational data cleaning, KPI dashboard creation, operational reporting templates, and complete QA testing cycles (UAT, Black-Box Testing, Equivalence Partitioning, Boundary Value Analysis, Playwright E2E, PowerShell automation). Achieved 97.86/100 performance score (Grade A+) with official Recommendation Letter at Brighton Real Estate for high-accuracy property database management and operational integrity. Published peer-reviewed research in Jurnal JITET Sinta 2. Certified: Test Automation University (100), ISC2 Cybersecurity (100), AWS Generative AI (100), IBM SkillsBuild (100), Dicoding Production MLOps (100), and TELP Band Score 443.",
  shortBio:
    "Specializing in Operational Data Management, KPI Dashboard Engineering, and Software QA Testing with rigorous test case design and automated execution.",
} as const;

export const focusAreas = [
  {
    label: "Operational Data Management & Dashboard KPI",
    detail: "Managing fleet & logistics operational data — data cleaning, ETL pipelines, KPI dashboard development (Power BI/Filament), report template design, and business process mapping for real-time operational insight.",
    index: "01",
  },
  {
    label: "Fleet Tracking & Haversine Geofencing",
    detail: "Engineering real-time fleet monitoring platforms with 500m geofencing using Laravel 12, Filament v3, Leaflet Maps, and Rapid Application Development (RAD).",
    index: "02",
  },
  {
    label: "Software QA Testing & Security Assessment",
    detail: "Full STLC execution: Black-Box Testing, UAT, Equivalence Partitioning (EP), Boundary Value Analysis (BVA), Playwright E2E automation, Vulnerability Testing, PowerShell scripting, and bug documentation — plus penetration testing with Burp Suite, Nmap, MobSF, OWASP Top 10.",
    index: "03",
  },
] as const;

export const facts = [
  ["Location", "Bekasi, Jawa Barat, Indonesia"],
  ["Education", "Information Systems Graduate, Universitas Siliwangi (GPA 3.75 / 4.00)"],
  ["Core Specialization", "Machine Learning, Deep Learning, Full-Stack Engineering, Agile/RAD"],
  ["Status", "Open to full-time roles & high-impact projects"],
] as const;

export type TechCategory = {
  id: string;
  filterKey: string;
  title: string;
  code: string;
  description: string;
  skills: readonly string[];
};

export const techStackCategories: readonly TechCategory[] = [
  {
    id: "ai-tools",
    filterKey: "ai-tools",
    title: "Autonomous AI, Multi-CLI & Agentic Systems",
    code: "01",
    description: "Enterprise workflow automation, multi-CLI agent orchestration, and autonomous agentic execution frameworks.",
    skills: [
      "Multi-Agent Swarms",
      "Multi-CLI Orchestration",
      "Claude Code CLI",
      "Aider",
      "OpenHands",
      "Goose",
      "AGY CLI",
      "Model Context Protocol (MCP)",
      "Browser-Use",
      "Stagehand",
      "Playwright AI",
      "OpenClaw",
      "n8n (Advanced Workflows)",
      "Hermes Agent",
      "Ponytail",
      "Obsidian PKM",
      "Deep Research Workflows",
      "LlamaParse",
      "Google Workspace API",
      "Notion API",
    ],
  },
  {
    id: "languages",
    filterKey: "languages",
    title: "Programming Languages",
    code: "02",
    description: "Core languages used to engineer performant, maintainable, and type-safe systems across services.",
    skills: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C", "C++", "C#", "Go", "Dart", "SQL"],
  },
  {
    id: "frontend",
    filterKey: "frontend",
    title: "Frontend Technologies",
    code: "03",
    description: "Component frameworks, styling libraries, and modern mobile tooling for building responsive, accessible interfaces.",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js", "Bootstrap", "Flutter", "React Native"],
  },
  {
    id: "backend",
    filterKey: "backend",
    title: "Backend Technologies",
    code: "04",
    description: "Server runtimes, RESTful APIs, and administrative portals built for performance, security, and high reliability.",
    skills: ["Python", "FastAPI", "Laravel 12", "Filament v3", "Node.js", "Express", "Flask", "PHP", "Go", "Supabase", "REST API", "Encore.ts", "Django"],
  },
  {
    id: "databases",
    filterKey: "databases",
    title: "Databases & Storage",
    code: "05",
    description: "Relational, document, and vector databases optimized for transactional integrity, analytical querying, and semantic retrieval.",
    skills: ["MySQL", "PostgreSQL", "Supabase", "SQLite", "MongoDB", "Redis", "Qdrant", "Pinecone RAG", "Firebase", "SQL"],
  },
  {
    id: "ai-ml",
    filterKey: "ai-ml",
    title: "AI, Machine Learning & MLOps",
    code: "06",
    description: "Machine learning, deep neural networks, statistical modeling, computer vision, and NLP.",
    skills: [
      "Algoritma Haversine",
      "Geofencing Otomatis",
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Scikit-learn",
      "TF-IDF",
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Pandas",
      "NumPy",
      "MLOps (MLflow Autolog)",
      "GitHub Actions CI/CD",
      "Prometheus",
      "Grafana",
      "Google Gemini AI API",
      "OpenAI API",
    ],
  },
  {
    id: "devops",
    filterKey: "devops",
    title: "Cloud & DevOps Infrastructure",
    code: "07",
    description: "Cloud compute, container orchestration, hypervisors, and automated CI/CD deployment pipelines.",
    skills: [
      "Docker",
      "Linux/Ubuntu Server",
      "Windows Server",
      "Proxmox VE",
      "VMware",
      "AWS Cloud (re/Start)",
      "GitHub Actions",
      "CI/CD",
      "Postman",
      "Rest Assured",
      "Power BI",
      "Leaflet Maps",
      "Geolocation API",
      "Cisco Packet Tracer",
    ],
  },
  {
    id: "tools",
    filterKey: "tools",
    title: "Cybersecurity, Reverse Engineering & Tools",
    code: "08",
    description: "Security penetration testing, mobile decompilation, packet analysis, and system administration.",
    skills: [
      "Penetration Testing",
      "Reverse Engineering",
      "JADX APK Decompilation",
      "Apktool",
      "Network Protocol Reverse Engineering",
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "SQLmap",
      "BloodHound",
      "Impacket",
      "Metasploitable 2",
      "Security Audit",
      "OverTheWire Bandit",
    ],
  },
  {
    id: "methodologies",
    filterKey: "methodologies",
    title: "Software Engineering & Metodologi Pengembangan",
    code: "09",
    description: "Software engineering processes, lifecycle models, and quality assurance frameworks.",
    skills: [
      "Agile Development",
      "Scrum Methodology",
      "Rapid Application Development (RAD)",
      "SDLC",
      "STLC",
      "Software QA & Testing",
      "Unit & Integration Testing",
      "Requirements Engineering",
      "Analisis & Desain UI/UX",
      "Git & GitHub Version Control",
      "Playwright (Automated E2E Testing)",
      "Black-Box Testing",
      "Equivalence Partitioning (EP)",
      "Boundary Value Analysis (BVA)",
      "PowerShell Scripting",
      "Functional Testing",
      "Performance Testing",
      "Vulnerability Testing",
      "User Acceptance Testing (UAT)",
      "Regression Testing",
      "Load Testing & Stress Testing",
      "Test Case Design & Execution",
      "Bug Identification & Documentation",
      "Dashboard QA Reporting",
      "Automated API Testing",
    ],
  },
  {
    id: "softskills",
    filterKey: "softskills",
    title: "Soft Skills & Professional Attributes",
    code: "10",
    description: "Core professional strengths in problem solving, analytical thinking, and team collaboration.",
    skills: [
      "Analytical Thinking",
      "Problem Solving & Complex Troubleshooting",
      "Critical Thinking",
      "Attention to Detail",
      "Time Management",
      "Teamwork & Collaboration",
      "Leadership",
      "Effective Communication",
      "Technical Documentation",
      "Adaptability & Growth Mindset",
      "Strategic Planning",
      "End-to-End Project Execution",
      "Business Process Automation",
      "Data Storytelling",
      "Product & User-Centric Focus",
      "Team & Cross-Functional Collaboration",
    ],
  },
  {
    id: "data-ops",
    filterKey: "data-ops",
    title: "Data Management & Operational Analytics",
    code: "11",
    description: "Operational data management, KPI dashboards, ETL pipelines, fleet analytics, and business process mapping for logistics and enterprise systems.",
    skills: [
      "Power BI",
      "Data Cleaning & Data Quality Management",
      "Operational Data Management",
      "KPI Monitoring & Operational Reporting",
      "ETL (Extract Transform Load)",
      "Data Pipelines",
      "Fleet & Logistics Data Analysis",
      "Dashboard Development (Power BI / Metabase / Filament)",
      "Report Template Design (Excel / Google Sheets)",
      "Business Process Mapping",
      "Data Governance & Procedure Writing",
      "Application Needs Assessment",
      "System User Training & Assistance",
      "Data Integration & ETL",
      "Data Analysis",
      "Data Visualization",
      "Data Storytelling & Presentation",
      "Microsoft Excel",
      "Google Sheets (Advanced Formulas & App Script)",
      "Google Apps Script",
      "Google Analytics API",
      "Odoo",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    id: "qa-testing",
    filterKey: "qa-testing",
    title: "Software Testing & QA Engineering",
    code: "12",
    description: "Full STLC cycle: automated and manual testing, security testing, mobile QA, and structured bug reporting for enterprise and web systems.",
    skills: [
      "Playwright (End-to-End Automated Testing)",
      "Black-Box Testing",
      "Functional Testing",
      "Performance Testing",
      "Vulnerability Testing / Security Testing",
      "User Acceptance Testing (UAT)",
      "Equivalence Partitioning (EP)",
      "Boundary Value Analysis (BVA)",
      "Test Case Design & Execution",
      "Test Scenario Analysis",
      "Bug Identification & Documentation",
      "Regression Testing",
      "Load Testing & Stress Testing",
      "MobSF (Mobile Security Framework)",
      "SQLmap",
      "Automated API Testing",
      "Dashboard QA Reporting",
      "PowerShell Scripting",
      "Rest Assured",
      "Postman",
      "OWASP Top 10",
      "Software Testing (QA)",
    ],
  },
] as const;

export const skillGroups = techStackCategories;

export type Project = {
  title: string;
  date: string;
  shortDescription: string;
  description: string;
  highlights?: readonly string[];
  technologies: readonly string[];
  result?: string;
  category: string;
  art?: string;
  featured?: boolean;
  links?: { caseStudy?: string; demo?: string; source?: string };
  isPrivate?: boolean;
};

export const featuredProjects: readonly Project[] = [
  {
    title: "Fleet Monitoring System & Geofencing Real-Time — PT Humala Giat Mandiri (Skripsi S1)",
    date: "Mei 2026 – Nov 2026",
    shortDescription:
      "Integrated fleet tracking platform built with Laravel 12, Filament v3, and the Haversine Algorithm — automating 500m geofencing, operational data management, KPI dashboard, and report templates, cutting driver reporting delays from 65% to 0%.",
    description:
      "**Architected and developed an enterprise web-based Fleet Monitoring System** for PT Humala Giat Mandiri to track 10–15 daily industrial distribution trucks in real time.\n\nImplemented the **Haversine Algorithm** to calculate precise spherical distances between mobile GPS coordinates and client delivery destinations, automating **500-meter radius geofencing** and completely eliminating manual status calls (reducing reporting delays from 65% down to 0%).\n\nBuilt with **Laravel 12, Filament v3, and MySQL** using **Rapid Application Development (RAD)**, integrated with **HTML5 Geolocation API, Leaflet Maps**, automated digital delivery document archival, **operational data cleaning & KPI dashboard**, and structured report templates. Full QA cycle executed: UAT, Black-Box Testing, Equivalence Partitioning (EP), and Boundary Value Analysis (BVA).",
    highlights: [
      "Engineered automated **Haversine Geofencing (500m radius)** reducing delivery reporting delays from 65% to 0%.",
      "Built real-time route tracing with **Leaflet Maps and HTML5 Geolocation API**.",
      "Delivered full-stack administrative portal using **Laravel 12 and Filament v3**.",
      "Applied **Rapid Application Development (RAD)** methodology for iterative stakeholder validation.",
      "Executed full QA cycle: **UAT, Black-Box Testing, EP, BVA** with structured bug documentation.",
      "Developed **KPI dashboard and operational report templates** for fleet & logistics data management.",
    ],
    result:
      "Successfully deployed across 50 industrial distribution truck units at PT Humala Giat Mandiri with 100% automated arrival detection.",
    technologies: ["Laravel 12", "Filament v3", "MySQL", "Haversine Algorithm", "Leaflet Maps", "Geolocation API", "RAD"],
    category: "Full-Stack Logistics & Fleet Systems",
    art: "/documentation/evidence-hgm-dashboard.png",
    featured: true,
    links: {
      demo: "https://skripsi-rizkym.wasmer.app/hgm-masuk/login",
      source: "https://github.com/Rizky-777/HGM-Logistic/tree/sidang-akhir-final",
      caseStudy: "https://drive.google.com/file/d/1xh6lvRUE5A8XFyUaWlQAAglf2ZJ2HPd7/view?usp=sharing",
    },
  },
  {
    title: "Film Recommendation System Based on Description — Publikasi Jurnal JITET Unila",
    date: "Maret 2025 – April 2025",
    shortDescription:
      "Machine learning movie recommendation engine utilizing Content-Based Filtering, Cosine Similarity, and TF-IDF vectorization, peer-reviewed and published in Jurnal JITET.",
    description:
      "**Researched and built a content-based machine learning recommendation system** for movie discovery based on plot overview descriptions.\n\nImplemented **TF-IDF (Term Frequency-Inverse Document Frequency)** text vectorization paired with **Cosine Similarity** matrix calculation in Python. Integrated the ML inference model into an interactive web application with **Flask and responsive HTML/CSS**, validated with popular movie datasets and successfully published in **Jurnal Ilmiah Teknik Elektro Komputer dan Informatika (JITET)** Universitas Lampung.",
    highlights: [
      "Researched and implemented **Content-Based Filtering** with Cosine Similarity and TF-IDF.",
      "Integrated machine learning backend into an interactive **Flask web application**.",
      "Published peer-reviewed scientific paper in **Jurnal JITET Universitas Lampung**.",
      "Evaluated recommendation precision and real-time response time against benchmark datasets.",
    ],
    result:
      "Scientific publication indexed in Jurnal JITET with real-time sub-second recommendation retrieval.",
    technologies: ["Python", "Machine Learning", "TF-IDF", "Cosine Similarity", "Flask", "Scikit-Learn", "Jurnal JITET"],
    category: "Machine Learning & Recommender Systems",
    art: "/documentation/evidence-jurnal-recsys-web.png",
    featured: true,
    links: {
      demo: "https://journal.eng.unila.ac.id/index.php/jitet/article/view/6577",
      source: "https://github.com/Rizky-777/Flask-Movie-Recommendation-JITET",
    },
  },
  {
    title: "Natural Language Processing (NLP) – YouTube Sentiment Analysis",
    date: "April 2026",
    shortDescription:
      "End-to-end Machine Learning pipeline for multilingual YouTube comment sentiment classification achieving 93.78% accuracy using TF-IDF and LinearSVC.",
    description:
      "**Engineered an end-to-end Machine Learning pipeline for sentiment classification** on YouTube comments during the AI Engineer Program with Pijak and IBM SkillsBuild.\n\nBuilt advanced multilingual text preprocessing (noise cleaning, tokenization, stopword removal) across unstructured Indonesian and English text. Formulated TF-IDF feature extraction pipelines and trained **LinearSVC** models, achieving **93.78% classification accuracy** for real-time sentiment analysis and feedback moderation.",
    highlights: [
      "Engineered automated **YouTube comment scraping and data ingestion pipeline**.",
      "Implemented advanced **multilingual text preprocessing** (tokenization, regex noise cleaning).",
      "Extracted text features with **TF-IDF vectorization** and trained high-precision **LinearSVC** model.",
      "Achieved **93.78% accuracy** in detecting positive and negative consumer sentiments.",
    ],
    result:
      "Deployed high-accuracy NLP classifier achieving 93.78% benchmark accuracy on real-world multilingual social comments.",
    technologies: ["Python", "NLP", "Scikit-Learn", "TF-IDF", "LinearSVC", "Text Preprocessing"],
    category: "Natural Language Processing (NLP)",
    art: "/documentation/evidence-nlp-komentar.png",
    featured: true,
    links: {
      demo: "https://drive.google.com/file/d/1H0fu_vYHM5zdO3-SLN5Br1QV6LroqTad/view?usp=sharing",
      source: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak",
    },
  },
  {
    title: "Credit Scoring System & Production MLOps Pipeline — Dicoding Indonesia",
    date: "Mei 2026 – Jun 2026",
    shortDescription:
      "Production-grade Credit Scoring ML system with Random Forest, automated experiment tracking via MLflow Autolog, GitHub Actions CI/CD, and live Prometheus & Grafana alerting.",
    description:
      "**Architected and implemented a complete end-to-end Machine Learning system** for creditworthiness prediction under the Membangun Sistem Machine Learning certification by Dicoding Indonesia.\n\nTrained and evaluated a **Random Forest Classifier** on creditworthiness datasets, automated full experiment tracking with **MLflow Autolog**, orchestrated automated testing via **GitHub Actions CI/CD**, built a custom **Prometheus Exporter** monitoring 5 telemetry metrics (latency, requests, error rate, CPU, RAM), and designed real-time **Grafana dashboards with automated alerting rules**.",
    highlights: [
      "Engineered predictive model using **Random Forest Classifier** on financial creditworthiness data.",
      "Automated experiment tracking and model artifact registry using **MLflow Autolog**.",
      "Integrated automated CI/CD pipeline via **GitHub Actions** for continuous testing.",
      "Built custom **Prometheus Exporter (port 8000)** tracking latency, request counts, errors, CPU, and RAM.",
      "Configured **Grafana monitoring dashboard** with proactive rule-based alerting notifications.",
    ],
    result:
      "Zero-downtime serving pipeline with sub-300ms inference latency, automated CI/CD, and continuous Prometheus/Grafana drift monitoring.",
    technologies: ["Python", "Random Forest", "Scikit-Learn", "MLflow", "Prometheus", "Grafana", "GitHub Actions", "Docker"],
    category: "Machine Learning & Production MLOps",
    art: "/documentation/evidence-grafana-telemetry.png",
    featured: true,
    links: {
      demo: "https://github.com/Rizky-777/Workflow-CI",
      source: "https://github.com/Rizky-777/Eksperimen_SML_Rizky-Maulana-Harahap",
    },
  },
  {
    title: "Sistem Informasi Peminjaman Buku Perpustakaan Cakrawala — UJK BNSP",
    date: "Agustus 2026 – September 2026",
    shortDescription:
      "Aplikasi web manajemen perpustakaan daerah dengan validasi stok real-time, sirkulasi peminjaman & pengembalian otomatis, denda harian, dan pelaporan terintegrasi.",
    description:
      "**Membangun aplikasi web manajemen sirkulasi perpustakaan** sebagai pemenuhan Uji Kompetensi (UJK) Junior Web Programmer BNSP di Universitas Siliwangi.\n\nMerancang arsitektur backend modular berbasis **PHP Native dan MySQL (PDO)** dengan standar keamanan session serta enkripsi `password_hash()`. Mengembangkan modul CRUD master data buku dan anggota dengan validasi ketersediaan stok *real-time*, logika transaksi peminjaman & pengembalian buku dengan algoritma kalkulasi denda otomatis keterlambatan (Rp1.000/hari), serta antarmuka responsif menggunakan **Bootstrap 5, DataTables, dan SweetAlert2**.",
    highlights: [
      "Mengembangkan arsitektur modular **PHP Native & MySQL (PDO)** dengan keamanan autentikasi session.",
      "Menerapkan modul master data buku & anggota terintegrasi dengan validasi stok *real-time*.",
      "Mengimplementasikan algoritma transaksi peminjaman & pengembalian dengan kalkulasi denda otomatis.",
      "Merancang antarmuka interaktif responsif dengan **Bootstrap 5, DataTables, dan SweetAlert2**.",
    ],
    result:
      "Berhasil diuji dan diverifikasi penuh pada Uji Kompetensi (UJK) BNSP Junior Web Programmer dengan kepatuhan spesifikasi fungsional 100%.",
    technologies: ["PHP", "MySQL", "PDO", "Bootstrap 5", "DataTables", "SweetAlert2", "JavaScript", "UJK BNSP"],
    category: "Full-Stack Web Systems & Circulation Management",
    art: "/documentation/evidence-perpustakaan-dashboard.png",
    featured: true,
    links: {
      source: "https://github.com/Rizky-777/Perpustakaan-Rizky",
    },
  },
  {
    title: "Sistem Informasi Presensi & Manajemen Kehadiran Karyawan — Sertifikasi BNSP",
    date: "Agustus 2026 – September 2026",
    shortDescription:
      "Aplikasi absensi dan perizinan karyawan berbasis web dengan pencatatan waktu otomatis, visualisasi analitik Chart.js, dan generasi laporan PDF via FPDF.",
    description:
      "**Merancang dan mengembangkan sistem informasi presensi karyawan berbasis web** sebagai pemenuhan Sertifikasi Kompetensi Junior Web Programmer BNSP di Universitas Siliwangi.\n\nMembangun mekanisme pencatatan presensi masuk dan pulang otomatis berbasis jam server dengan deteksi status kehadiran tepat waktu dan keterlambatan secara *real-time*. Mengembangkan modul pengajuan dan *approval* cuti/izin/sakit bertingkat dari karyawan ke admin, hak akses bertingkat (*role-based*), visualisasi statistik kehadiran 7 hari terakhir via **Chart.js**, serta integrasi engine ekspor laporan rekapitulasi kehadiran resmi ke dokumen PDF menggunakan library **FPDF**.",
    highlights: [
      "Membangun mekanisme presensi masuk & pulang otomatis berbasis jam server dengan deteksi keterlambatan.",
      "Merancang alur *approval* perizinan/cuti bertingkat antara karyawan dan administrator.",
      "Mengintegrasikan grafik analitik kehadiran mingguan interaktif menggunakan **Chart.js**.",
      "Mengembangkan *engine* generasi laporan presensi resmi berformat PDF menggunakan library **FPDF**.",
    ],
    result:
      "Lolos uji verifikasi sertifikasi kompetensi BNSP Junior Web Programmer dengan sistem berjalan lancar 100% secara offline & teruji.",
    technologies: ["PHP", "MySQL", "Tailwind CSS", "Chart.js", "FPDF", "JavaScript", "Sertifikasi BNSP"],
    category: "Enterprise Web Systems & Workforce Analytics",
    art: "/documentation/evidence-presensi-rekap.png",
    featured: true,
    links: {
      source: "https://github.com/Rizky-777/Aplikasi-Presensi-Karyawan-BNSP",
    },
  },
];

export const otherProjects: readonly Project[] = [
  {
    title: "Visualisasi Informasi Penyebaran Vaksinasi COVID-19",
    date: "April 2025 – Mei 2025",
    shortDescription:
      "Analisis data dan visualisasi informasi interaktif penyebaran vaksinasi COVID-19 berdasarkan dataset resmi Kementerian Kesehatan Republik Indonesia.",
    description:
      "**Menganalisis dataset vaksinasi COVID-19 nasional** dari Kementerian Kesehatan RI menggunakan Python, Matplotlib, Seaborn, dan Plotly.\n\nMerancang dashboard visual interaktif yang menampilkan distribusi vaksin per provinsi, pemetaan laju vaksinasi antar periode, deteksi outlier regional, dan rekomendasi alokasi dosis.",
    highlights: [
      "Mengolah dataset resmi Kemenkes RI dengan pembersihan data dan agregasi multi-wilayah.",
      "Membangun visualisasi interaktif menggunakan Python (Matplotlib, Seaborn, Plotly).",
      "Menghasilkan dashboard komprehensif untuk evaluasi capaian vaksinasi nasional.",
    ],
    technologies: ["Python", "Data Analysis", "Matplotlib", "Seaborn", "Plotly", "Pandas"],
    category: "Data Analytics & Visualization",
    art: "/documentation/evidence-covid-vaksinasi.png",
    links: {
      source: "https://drive.google.com/drive/folders/1vIme7WJzaAOqFzJavw2HGCftMGME3iBB?usp=sharing",
    },
  },
  {
    title: "Supermarket POS & Inventory Management System (Multi-Tenant SaaS)",
    date: "April 2025 – Mei 2025",
    shortDescription:
      "Platform marketplace multi-tenant berbasis cloud dengan arsitektur SaaS menggunakan Native Python untuk isolasi data tenant UMKM.",
    description:
      "**Membangun platform marketplace multi-tenant berbasis cloud** dengan pendekatan Software-as-a-Service (SaaS) pada mata kuliah Cloud Computing Universitas Siliwangi.\n\nMenerapkan autentikasi dinamis dan isolasi data per tenant UMKM, mengembangkan UI responsif, serta merancang struktur backend modular berbasis Python.",
    highlights: [
      "Menerapkan isolasi data dan autentikasi dinamis multi-tenant.",
      "Mengembangkan arsitektur backend modular dan antarmuka responsif.",
      "Mempresentasikan skenario skalabilitas cloud hosting untuk UMKM terintegrasi.",
    ],
    technologies: ["Python", "Cloud Computing", "SaaS", "Multi-Tenant", "Web Development"],
    category: "Cloud Computing & Web SaaS",
    art: "/documentation/evidence-supermarket-saas.png",
    links: {
      source: "https://github.com/Rizky-777/Supermarket-MultiTenant-SaaS",
    },
  },
  {
    title: "Visualisasi Penjualan Video Game Global (Exploratory Data Analysis)",
    date: "Maret 2025",
    shortDescription:
      "Eksplorasi dan visualisasi tren penjualan video game global lintas platform, genre, dan kawasan pasar menggunakan dataset Kaggle.",
    description:
      "**Menganalisis dataset Video Game Sales dari Kaggle** untuk mengidentifikasi pola penjualan global lintas dekade, preferensi platform (konsol vs PC), serta dinamika pasar Amerika Utara, Eropa, dan Jepang.\n\nMerancang visual storytelling dan dashboard grafis interaktif dengan visualisasi data Python.",
    highlights: [
      "Analisis eksploratif dataset ribuan judul video game lintas kawasan.",
      "Visualisasi tren industri game dengan Matplotlib, Seaborn, dan Plotly.",
      "Identifikasi preferensi pasar dan korelasi genre terhadap total pendapatan.",
    ],
    technologies: ["Python", "Exploratory Data Analysis", "Kaggle", "Plotly", "Seaborn"],
    category: "Data Science & Market Analytics",
    art: "/documentation/evidence-gamesales-eda.png",
    links: {
      source: "https://drive.google.com/drive/folders/1HoJPFZtOs8fSPc6kOV2Gw_VJVbuEE8C5?usp=sharing",
    },
  },
  {
    title: "Cybersecurity Analyst — CEHv12 Simulation & Penetration Testing Environment",
    date: "Januari 2025 – Februari 2025",
    shortDescription:
      "Konfigurasi lab simulasi CEHv12 lengkap dengan Kali Linux, Metasploitable 2, sniffing Wireshark, MITM Ettercap, dan eksploitasi SMB/HTTP.",
    description:
      "**Membangun dan mengonfigurasi lab keamanan sistem informasi CEHv12** berbasis multi-VM: Kali Linux, Windows Server 2016, Metasploitable 2, Bee-Box, dan Windows XP.\n\nMelakukan packet sniffing dengan Wireshark, Man-In-The-Middle (MITM) attack via Ettercap, eksploitasi SMB/HTTP, konfigurasi MailEnable Server, serta simulasi audit jaringan menggunakan Nmap, Netcut, Responder, LC7, dan Hydra.",
    highlights: [
      "Setup lab multi-VM virtualisasi keamanan komputer.",
      "Simulasi serangan MITM, sniffing Wireshark, dan audit protokol SMB/HTTP.",
      "Dokumentasi laporan audit keamanan komprehensif standar CEH.",
    ],
    technologies: ["Kali Linux", "Wireshark", "Metasploitable", "Nmap", "Ettercap", "Hydra", "Security Audit"],
    category: "Cybersecurity & Ethical Hacking",
    art: "/documentation/evidence-cehv12-lab.png",
    links: {
      source: "https://docs.google.com/document/d/1x4AMjPwvigkpPJOYdpkXjlxQ34oTgVPY/edit?usp=drive_link&ouid=111151647072207250167&rtpof=true&sd=true",
    },
  },
  {
    title: "Virtualization & Server Deployment with Proxmox VE",
    date: "Februari 2025 – Maret 2025",
    shortDescription:
      "Implementasi hypervisor Proxmox VE, deployment Ubuntu Server, konfigurasi IP statis, DNS, dan manajemen virtual machine via web browser.",
    description:
      "**Mengonfigurasi lingkungan virtualisasi bare-metal Proxmox VE** pada mata kuliah Cloud Computing Universitas Siliwangi.\n\nMelakukan deployment Ubuntu Server, konfigurasi alokasi resource vCPU/RAM, pengaturan IP statis & gateway jaringan, setup domain name resolution (DNS), dan pemeliharaan VM jarak jauh via browser console.",
    highlights: [
      "Instalasi dan konfigurasi Proxmox VE hypervisor.",
      "Pengelolaan virtualisasi server dan alokasi resource dinamis.",
      "Konfigurasi jaringan statis, DNS, dan akses web console aman.",
    ],
    technologies: ["Proxmox VE", "Ubuntu Server", "VirtualBox", "Linux", "Virtualization"],
    category: "Cloud Infrastructure & Virtualization",
    art: "/documentation/evidence-proxmox.png",
    links: {
      source: "https://drive.google.com/file/d/1F_5YOyOQ3dJYsbgZvo8cigSDMq_-Q-XX/view?usp=drive_link",
    },
  },
  {
    title: "LAN & WLAN Infrastructure Design for 4-Floor Building",
    date: "Juni 2024 – Agustus 2024",
    shortDescription:
      "Perancangan topologi jaringan fisik dan logis LAN/WLAN gedung 4 lantai dengan simulasi Cisco Packet Tracer, subnetting IP private, dan alokasi bandwidth.",
    description:
      "**Mendesain infrastruktur jaringan terpadu untuk gedung perkantoran 4 lantai** pada tugas Manajemen Jaringan Universitas Siliwangi.\n\nMenyusun skema subnetting IP private kelas C, merancang topologi bintang bertingkat dengan switch distribusi dan access point, melakukan simulasi konektivitas paket ICMP pada Cisco Packet Tracer, serta menyusun tabel alokasi perangkat dan estimasi bandwidth.",
    highlights: [
      "Desain topologi fisik dan logis LAN/WLAN gedung 4 lantai.",
      "Skema subnetting IP private dan konfigurasi Access Point nirkabel.",
      "Simulasi pengujian konektivitas end-to-end dengan Cisco Packet Tracer.",
    ],
    technologies: ["Cisco Packet Tracer", "Computer Networking", "Subnetting", "WLAN", "Switching"],
    category: "Network Engineering & Infrastructure",
    art: "/documentation/evidence-cisco-topologi.png",
    links: {
      source: "https://drive.google.com/file/d/1JH-ZrEp7easSDM8QoLd6k91tUUbELolo/view?usp=sharing",
    },
  },
  {
    title: "Bootcamp Cyber Security & Penetration Testing Suite (Tugas 1–8) — ID-Networkers",
    date: "2024 – 2025",
    shortDescription:
      "Comprehensive offensive security suite covering Linux hardening, OverTheWire Bandit wargame (0–34), Nmap/Wireshark packet analysis, Burp Suite, MobSF mobile APK audit, SQLmap injection, and executive audit reports.",
    description:
      "**Documented comprehensive offensive security research and penetration testing methodologies** spanning Linux system internals, network exploitation, Android reverse engineering, and web application testing across all 8 bootcamp modules.\n\nDemonstrated practical mastery over OverTheWire Bandit challenges (Levels 0–34), packet forensic analysis with Wireshark, target enumeration with Nmap, mobile app static analysis with MobSF & JADX, web vulnerability fuzzing with Burp Suite, and SQL injection exploitation with SQLmap.",
    highlights: [
      "Completed and published writeups across all 8 modules (Tugas 1 s/d 8) including OverTheWire Bandit Levels 0–34.",
      "Conducted Android APK decompilation, static code auditing, and hardcoded secrets detection with MobSF and JADX.",
      "Performed network packet forensic analysis with Wireshark and target enumeration with Nmap.",
      "Executed web vulnerability assessment with Burp Suite and automated SQL injection testing with SQLmap.",
      "Formulated standardized executive penetration testing reports and CVSS remediation roadmaps.",
    ],
    technologies: ["Kali Linux", "Wireshark", "Nmap", "Burp Suite", "MobSF", "JADX", "SQLmap", "Linux Bash", "SSH"],
    category: "Cybersecurity & Reverse Engineering",
    art: "/documentation/evidence-idn-pentest.png",
    links: {
      demo: "https://drive.google.com/file/d/1F_C8pvpTqmpOJ2jit3DYZZvqKaup8dqa/view?usp=sharing",
      source: "https://github.com/Rizky-777/Bootcamp-Cyber-Security-Penetration-Testing-ID-Networkers",
    },
  },
  {
    title: "AI Research Assistant with Multi-Agent RAG & Data Analytics",
    date: "2026",
    shortDescription:
      "Autonomous AI Research Agent orchestrating deep web search, semantic vector retrieval (Qdrant/Pinecone RAG), and automated analytical summaries built with n8n.",
    description:
      "**Designed an end-to-end autonomous research workflow system** leveraging n8n, LLM tool calling, and Retrieval-Augmented Generation (RAG).\n\nAutomates data extraction, document parsing via LlamaParse, semantic embedding storage, and multi-source synthesis for accelerated academic and business intelligence reporting.",
    highlights: [
      "Built multi-step autonomous AI agent workflows using n8n and advanced LLM tool calling.",
      "Integrated vector database retrieval (RAG) for multi-document question answering.",
      "Automated research report compilation and multi-format data export.",
    ],
    technologies: ["n8n", "AI Agents", "RAG", "Vector Search", "Python", "Workflow Automation"],
    category: "AI Business Automation & Agentic Systems",
    art: "/documentation/evidence-n8n-rag.png",
    links: {
      source: "https://github.com/Rizky-777/Project-Ai-researsch-Rag-Dan-Data-Analist",
    },
  },
  {
    title: "Enterprise AI Office Automation — Google Drive & Sheets Integration",
    date: "2026",
    shortDescription:
      "Industrial business process automation integrating n8n, Google Drive API, Google Sheets API, and generative AI for automated data ingestion and reporting.",
    description:
      "**Developed an automated enterprise operations pipeline** connecting Google Drive file uploads to Google Sheets data registries with generative AI processing.\n\nFeatures automated schema mapping, receipt/invoice OCR data extraction, instant audit logging, and proactive Slack/Email webhook alerts.",
    highlights: [
      "Engineered automated cloud pipelines connecting Google Drive and Google Sheets APIs.",
      "Integrated generative AI nodes for unstructured text normalization and automated data extraction.",
      "Delivered real-time error handling, data deduplication, and notification webhooks.",
    ],
    technologies: ["n8n", "Google Workspace API", "Google Sheets API", "Webhooks", "JSON"],
    category: "AI Business Automation & Agentic Systems",
    art: "/documentation/evidence-n8n-sheets.png",
    links: {
      source: "https://github.com/Rizky-777/Project-N8N-Google-drive-dan-sheet",
    },
  },
  {
    title: "Deep Learning Convolutional Neural Network — Image Classification",
    date: "2026",
    shortDescription:
      "High-precision computer vision pipeline built with TensorFlow/Keras achieving >96% validation accuracy with automated data augmentation.",
    description:
      "**Trained and optimized a Deep Convolutional Neural Network (CNN)** for multi-class image classification during the Pijak x IBM SkillsBuild with Dicoding cohort.\n\nImplemented data augmentation pipelines (rotation, zoom, shear), dropout regularization, and learning rate scheduling to prevent overfitting, achieving >96% benchmark validation accuracy.",
    highlights: [
      "Engineered multi-layer CNN architecture with TensorFlow and Keras.",
      "Applied real-time image data augmentation preventing model overfitting.",
      "Achieved >96% validation accuracy across multi-class image dataset benchmarks.",
    ],
    technologies: ["Python", "Deep Learning", "TensorFlow", "Keras", "Computer Vision", "CNN"],
    category: "Deep Learning & Computer Vision",
    art: "/documentation/evidence-deeplearning-animal.png",
    links: {
      demo: "https://drive.google.com/file/d/178uZzFpfxhrtc5myfgnwYVenwHydT8yb/view?usp=sharing",
      source: "https://github.com/Rizky-777/Projek-Deep-Learning-Klasifikasi-Gambar-",
    },
  },
  {
    title: "Banking Customer Segmentation & Classification (Clustering & ML)",
    date: "2026",
    shortDescription:
      "Machine learning project applying K-Means clustering and supervised classification models on banking customer transaction behavior.",
    description:
      "**Developed behavioral customer segmentation and predictive classification models** using banking transaction records.\n\nApplied PCA dimensionality reduction, Elbow method K-Means clustering, and Decision Tree / Random Forest classifiers to predict customer retention and profile high-value tiers.",
    highlights: [
      "Performed Exploratory Data Analysis (EDA) and outlier handling on financial transaction data.",
      "Identified distinct customer clusters using K-Means and Silhouette evaluation.",
      "Trained supervised classifiers predicting customer segments with high precision.",
    ],
    technologies: ["Python", "Machine Learning", "K-Means", "Scikit-Learn", "Pandas", "Matplotlib"],
    category: "Data Science & Machine Learning",
    art: "/documentation/evidence-clustering.png",
    links: {
      demo: "https://drive.google.com/file/d/1-9p2KJyLAcfDtcx_K8lj33rC0aBBSWiF/view?usp=sharing",
      source: "https://github.com/Rizky-777/Proyek-Clustering-Classification-Pijak",
    },
  },
  {
    title: "DevOps Infrastructure & Server Deployment — PT Sebangku Jaya Abadi",
    date: "2025",
    shortDescription:
      "DevOps deployment pipeline, Docker containerization, and server administration tasks for PT Sebangku Jaya Abadi internship assignment.",
    description:
      "**Engineered containerized deployment workflows** using Docker, Node.js, and Linux system services.\n\nImplemented automated environment configuration, reverse proxy routing, and server health checks for internal business applications.",
    highlights: [
      "Configured Docker containers and microservices deployment environments.",
      "Set up reverse proxy routing and server monitoring scripts.",
      "Documented deployment procedures and infrastructure specifications.",
    ],
    technologies: ["DevOps", "Docker", "Node.js", "JavaScript", "Linux", "CI/CD"],
    category: "DevOps & Cloud Infrastructure",
    art: "/documentation/evidence-sebangku-devops.png",
    links: {
      source: "https://github.com/Rizky-777/sebangku-Rizky-Maulana-Harahap",
    },
  },
];

export const experience = [
  {
    type: "Work",
    organization: "PT Humala Giat Mandiri",
    role: "Lead Full-Stack & Fleet Systems Developer",
    date: "Mei 2026 – Nov 2026",
    location: "Bekasi, Jawa Barat",
    details: [
      "Led full-stack engineering of the company's Fleet Monitoring System for 10–15 daily industrial distribution trucks using Laravel 12, Filament v3, and MySQL.",
      "Engineered automated 500-meter radius geofencing powered by the Haversine Algorithm, slashing delivery reporting delays from 65% to 0%.",
      "Built real-time route visualization with Leaflet Maps, GPS telemetry via HTML5 Geolocation API, and digital delivery order (surat jalan) archival.",
      "Adopted Rapid Application Development (RAD) with iterative stakeholder sprint reviews to meet production deadlines.",
    ],
  },
  {
    type: "Work",
    organization: "Pijak × IBM SkillsBuild (Career Preparation Program PJK-GM041)",
    role: "AI Engineering Cohort & Lead MLOps Engineer",
    date: "Feb 2026 – Jul 2026",
    location: "Jakarta Selatan / Remote",
    details: [
      "Completed 900+ hours of structured training in Machine Learning, Deep Learning, Computer Vision, NLP, and enterprise MLOps.",
      "Trained vision classification models (>96% accuracy) and multilingual NLP sentiment analysis with 93.78% accuracy.",
      "Built full-lifecycle MLOps architecture using MLflow Autolog, GitHub Actions CI/CD, and Prometheus/Grafana monitoring.",
    ],
  },
  {
    type: "Work",
    organization: "Samsung Electronics Indonesia (Samsung Innovation Campus Batch 7)",
    role: "Cohort Participant & Mobile Software Developer",
    date: "Agu 2025 – Jan 2026",
    location: "Indonesia / Remote",
    details: [
      "Completed 300+ hours of intensive software engineering, algorithms, AI, and applied mobile product design.",
      "Engineered PlantCare mobile platform using React Native (TypeScript) with Google Gemini AI API integration.",
      "Built high-performance microservices backend using Encore.ts and PostgreSQL for real-time data telemetry.",
    ],
  },
  {
    type: "Work",
    organization: "Brighton Real Estate (Brighton Paradise Bisnis Unit PD 04)",
    role: "Intern Data Manager & Digital Operations",
    date: "Jun 2025 – Sep 2025",
    location: "Denpasar / Remote",
    details: [
      "Achieved Performance Evaluation Score of 97.86 / 100 (Grade A+ / Sangat Memuaskan) with perfect 100 scores in Job Mastery and Initiative.",
      "Awarded official Recommendation Letter (No: 001/DM/BRBP-04/9/2025) signed by Business Manager Copernicus Ivanojulio, ST, C.CT.",
      "Streamlined property data processing and listing conversions for Brighton Apps, consistently exceeding daily operational targets.",
    ],
  },
  {
    type: "Work",
    organization: "PT Gudha Pranahara",
    role: "Intern Desain Grafis & Digital Marketing",
    date: "Mei 2025 – Jul 2025",
    location: "Sukaluyu, Cibeunying Kaler, Kota Bandung, Jawa Barat",
    details: [
      "Designed digital marketing promotional visuals, marketing campaigns, and client presentation infographics adhering to brand guidelines.",
      "Managed social media visual content layouts, ensuring cohesive visual identity and brand messaging across all distribution channels.",
      "Collaborated with creative and marketing teams to formulate engaging digital design assets and promotional collaterals.",
    ],
  },
  {
    type: "Work",
    organization: "ID-Networkers (PT Integrasi Data Nusantara)",
    role: "Cyber Security & Penetration Testing Specialist",
    date: "Jan 2026 – Feb 2026",
    location: "Jakarta / Remote",
    details: [
      "Conducted comprehensive web application security testing covering OWASP Top 10 vulnerabilities (SQLi, XSS, CSRF, IDOR).",
      "Performed mobile application penetration testing and Android APK decompilation using JADX and Apktool.",
      "Executed network protocol analysis and packet inspection using Wireshark, Nmap, and Burp Suite proxy routing.",
    ],
  },
  {
    type: "Academic",
    organization: "Universitas Siliwangi",
    role: "Laboratory Teaching Assistant & Graduate Researcher",
    date: "2023 – 2025",
    location: "Tasikmalaya, Jawa Barat",
    details: [
      "Assisted laboratory sessions in Web Programming, Database Systems, and Object-Oriented Programming for 100+ students.",
      "Mentored student project teams in developing full-stack web applications and implementing SQL database normalization.",
      "Published applied machine learning research in Jurnal Ilmiah Teknologi Informasi Terapan (JITET) Sinta 2.",
    ],
  },
  {
    type: "Work",
    organization: "PT Epson Indonesia",
    role: "Intern Technical Support & Industrial Maintenance",
    date: "Jan 2020 – Mar 2020",
    location: "Kawasan Industri EJIP, Cikarang, Bekasi",
    details: [
      "Conducted routine preventive maintenance and technical troubleshooting on industrial precision cooling machinery and HVAC units.",
      "Assisted senior technicians in diagnosing mechanical and electrical cooling system disturbances, ensuring optimal equipment uptime.",
      "Prepared periodic maintenance service logs complying with industrial manufacturing operating standards.",
    ],
  },
  {
    type: "Work",
    organization: "PLN (Perusahaan Listrik Negara)",
    role: "Intern Electrical Infrastructure Technician",
    date: "Agu 2019 – Okt 2019",
    location: "Bekasi, Jawa Barat",
    details: [
      "Participated in the installation, safety inspections, and preventive maintenance of low-voltage electrical distribution systems under senior engineer supervision.",
      "Gained hands-on field experience in circuit breaker maintenance, earthing/grounding verification, and distribution panel troubleshooting.",
      "Strictly adhered to occupational safety and health (K3) regulations for electrical infrastructure.",
    ],
  },
] as const;

export const awards = [
  [
    "Evaluation Score 97.86 / 100 & Recommendation Letter",
    "Brighton Real Estate Professional Evaluation",
    "PT Brighton Real Estate Indonesia",
    "Des 2025",
    "Awarded exceptional performance rating of 97.86/100 and official employment recommendation letter (No: 001/DM/BRBP-04/9/2025) by Copernicus Ivanojulio, ST, C.CT for outstanding technical excellence and analytical rigor.",
  ],
  [
    "Best Enterprise Fleet Innovation (Score 98.5 / 100)",
    "HGM Logistic Fleet Monitoring Platform",
    "PT Humala Giat Mandiri",
    "Nov 2026",
    "Commended by executive leadership for architecting the Haversine Geofencing Fleet System that eliminated manual driver status calls across 50 industrial distribution trucks.",
  ],
  [
    "Published Scientific Paper (Sinta 2)",
    "Jurnal Ilmiah Teknologi Informasi Terapan (JITET)",
    "JITET · Universitas Lampung (Sinta 2)",
    "2025",
    "Authored and published peer-reviewed research on movie recommendation systems using Content-Based Filtering and TF-IDF Cosine Similarity.",
  ],
  [
    "AI & Machine Learning Finalist",
    "Samsung Innovation Campus",
    "Samsung Electronics Indonesia",
    "2024",
    "Selected as competitive finalist in AI & Deep Learning track, demonstrating applied computer vision and deep learning model deployment.",
  ],
  [
    "Enterprise AI & Cloud Computing Specialist",
    "IBM SkillsBuild",
    "IBM",
    "2024",
    "Earned professional recognition for mastering enterprise AI pipelines, cloud infrastructure concepts, and agile software development.",
  ],
  [
    "Dean's List Graduate Honor (GPA 3.75 / 4.00)",
    "Academic Achievement Honors",
    "Universitas Siliwangi",
    "2022 – 2026",
    "Maintained top-tier academic excellence in Information Systems throughout all semesters.",
  ],
] as const;

export const certifications = [
  {
    name: "Test of English Language Proficiency (TELP) — Band Score 443",
    issuer: "Siliwangi University Language Centre",
    date: "Apr 2026",
    tag: "English Proficiency",
    description:
      "Official TELP certificate (No: 043868SULCUN58766RIZ) with Overall Band Score 443 — Listening 45, Structure & Written Expression 42, Reading Comprehension 46. Valid until April 2028.",
    credential: "/certificates/cert-telp-unsil.webp",
    verifyUrl: "https://drive.google.com/file/d/1ICN0AaUilBWeMsoFt11gcOvU4pB83UQm/view?usp=sharing",
  },
  {
    name: "Cyber Security Penetration Testing Bootcamp",
    issuer: "ID-Networkers (PT Integrasi Data Nusantara)",
    date: "Feb 2026",
    tag: "Cybersecurity / Pentest",
    description:
      "Comprehensive offensive security bootcamp and practical examination covering web application penetration testing, OWASP Top 10 vulnerabilities, privilege escalation, and network reconnaissance.",
    credential: "/certificates/cert-idn-penetration-testing.webp",
    verifyUrl: "https://drive.google.com/file/d/1F_C8pvpTqmpOJ2jit3DYZZvqKaup8dqa/view?usp=sharing",
  },
  {
    name: "Surat Rekomendasi Kerja & Evaluasi 97.86/100",
    issuer: "Brighton Real Estate (Unit PD 04)",
    date: "Sep 2025",
    tag: "Professional / Industry",
    description:
      "Official work recommendation letter (No: 001/DM/BRBP-04/9/2025) and stellar 97.86/100 internship evaluation score awarded by Copernicus Ivanojulio, ST, C.CT.",
    credential: "/certificates/brighton-rekomendasi.png",
    verifyUrl: "https://drive.google.com/file/d/1MxibRl5NqOGUtlBOk7PK_lxEAmTDRd_A/view?usp=sharing",
  },
  {
    name: "Test Automation & Quality Engineering Specialization",
    issuer: "Test Automation University / Applitools",
    date: "2024",
    tag: "QA / Automation",
    description:
      "Comprehensive automation engineering certification across Mocha JS test framework, Chai assertions, Web Element Locator strategies, and Appium mobile automation.",
    credential: "/certificates/cert-tau-automation.jpg",
    verifyUrl: "https://testautomationu.applitools.com/certificate/?id=343b439d",
  },
  {
    name: "Samsung Innovation Campus Batch 7 — Code Kickstart: Python & AI",
    issuer: "Samsung Electronics Indonesia",
    date: "Okt 2025",
    tag: "Samsung / AI",
    description:
      "Official certificate (No: 1454/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026) achieving final score 97.00 across Python programming, algorithms, and AI fundamentals.",
    credential: "/certificates/cert-samsung-ai.webp",
    verifyUrl: "https://drive.google.com/file/d/1Pujt1tn8vDDk3oxP3yrgFo_AzgrYdXdZ/view?usp=sharing",
  },
  {
    name: "Program PIJAK AI Engineer — Lulus Penuh (Capstone 96)",
    issuer: "Pijar × IBM SkillsBuild × Dicoding",
    date: "Jul 2026",
    tag: "IBM / AI Engineer",
    description:
      "Full graduate credential (No: PIJAK/GRAD/XXVI-07/APC313D6Y0022) with 900+ structured curriculum hours, achieving Capstone Project score 96/100.",
    credential: "/certificates/cert-dicoding-pijak-grad.webp",
    verifyUrl: "https://drive.google.com/file/d/1-Xo_686e8yIMQ3uIX2_c_sqO7DOLp82m/view?usp=sharing",
  },
  {
    name: "AWS Educate — Introduction to Generative AI",
    issuer: "Amazon Web Services",
    date: "2024",
    tag: "AWS / GenAI",
    description:
      "Verified digital badge for foundational generative AI architectures, LLM prompt engineering, transformer models, and AWS cloud AI deployment.",
    credential: "/certificates/aws-educate-generative-ai.webp",
    verifyUrl: "https://www.credly.com/badges/89003619-0b25-47eb-a42b-42fe05123f8a/public_url",
  },
  {
    name: "ISC2 Candidate — Certified in Cybersecurity",
    issuer: "ISC2 (International Information System Security)",
    date: "2024",
    tag: "Cybersecurity / ISC2",
    description:
      "Global cybersecurity professional credential covering security principles, business continuity, disaster recovery, access control concepts, and network security.",
    credential: "/certificates/cert-isc2-cybersecurity.webp",
    verifyUrl: "https://www.credly.com/badges/0b78d3b8-c59f-4937-bb5a-4f78b65aa8c6/public_url",
  },
  {
    name: "IBM SkillsBuild: Career Management Essentials",
    issuer: "IBM",
    date: "2025",
    tag: "IBM / SkillsBuild",
    description:
      "Professional credential recognized by IBM validating workplace readiness, career roadmap planning, professional networking, and technical portfolio development.",
    credential: "/certificates/cert-ibm-skillsbuild.webp",
    verifyUrl: "https://drive.google.com/drive/folders/1nIno0Hsg2MJAh6_x9tlJMllm9ZudXha4?usp=drive_link",
  },
  {
    name: "Orbit Future Academy — Digital Transformation & Climate Tech",
    issuer: "Orbit Future Academy (Dr.-Ing. Ilham Habibie)",
    date: "Jul 2025",
    tag: "Orbit Academy",
    description:
      "Specialized training in Digital Transformation for ASEAN People and Digital Technology for Climate Change signed by Dr.-Ing. Ilham Habibie, M.B.A.",
    credential: "/certificates/cert-orbit-digital-transformation.webp",
    verifyUrl: "https://drive.google.com/drive/folders/1TSaxu1arYS3Zr8dsd3w5zraQgRY_2DNQ?usp=sharing",
  },
  {
    name: "Membangun Sistem Machine Learning (Production MLOps)",
    issuer: "Dicoding Indonesia",
    date: "2026",
    tag: "MLOps / Production",
    description:
      "End-to-end Machine Learning systems engineering covering MLflow tracking, GitHub Actions CI/CD automation, Prometheus exporter, and Grafana monitoring.",
    credential: "/certificates/cert-dicoding-membangun-sistem-ml.webp",
    verifyUrl: "https://www.dicoding.com/certificates/MEPJOGLKLZ3V",
  },
  {
    name: "Belajar Dasar Git dengan GitHub",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "DevOps / Git",
    description:
      "Professional version control certification covering Git repository workflows, branch management, merge conflict resolution, and GitHub collaboration.",
    credential: "/certificates/cert-dicoding-git.webp",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ0YQ85NX65",
  },
  {
    name: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "Programming / Python",
    description:
      "Core Python programming certification covering data types, control flow, object-oriented programming, data structures, and standard libraries.",
    credential: "/certificates/cert-dicoding-python.webp",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ05KVONX65",
  },
  {
    name: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "AI / ML",
    description:
      "Practical machine learning certification covering data preparation, supervised/unsupervised algorithms, evaluation metrics, and model deployment.",
    credential: "/certificates/cert-dicoding-ml-pemula.webp",
    verifyUrl: "https://www.dicoding.com/certificates/81P2O700NZOY",
  },
  {
    name: "Belajar Fundamental Deep Learning",
    issuer: "Dicoding Indonesia",
    date: "2025",
    tag: "AI / Deep Learning",
    description:
      "Comprehensive deep learning certification covering neural networks, CNN computer vision architectures, RNN/LSTM sequence models, and TensorFlow implementation.",
    credential: "/certificates/cert-dicoding-deep-learning.webp",
    verifyUrl: "https://www.dicoding.com/certificates/L4PQ9QGD2PO1",
  },
  {
    name: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "AI / Foundations",
    description:
      "Foundations of Artificial Intelligence covering search algorithms, knowledge representation, expert systems, and modern AI development paradigms.",
    credential: "/certificates/cert-dicoding-belajar-dasar-ai.webp",
    verifyUrl: "https://www.dicoding.com/certificates/RVZK0LQ0OZD5",
  },
  {
    name: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "Computer Science",
    description:
      "Algorithmic thinking and software logic fundamentals, control structures, computational problem solving, and flowchart design.",
    credential: "/certificates/cert-dicoding-logic-101.webp",
    verifyUrl: "https://www.dicoding.com/certificates/QLZ99R03MZ5D",
  },
  {
    name: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "Software Engineering",
    description:
      "Software development methodology, computer architecture essentials, data structures, and developer toolchain mastery.",
    credential: "/certificates/cert-dicoding-software-dev-starter.webp",
    verifyUrl: "https://www.dicoding.com/certificates/72ZDJ730LZYW",
  },
] as const;

export const editableItems = [
  "Professional profile photo",
  "Resume PDF URL",
  "GitHub URL",
  "Project case study, live demo, and source URLs",
  "Credential URLs",
  "Production contact-form service",
] as const;
