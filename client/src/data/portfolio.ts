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
  portfolio: "https://drive.google.com/file/d/1d7dhzhnszV7WIDE0yJ5RfH3MIADFNYie/view?usp=sharing",
  docPortfolio: "https://drive.google.com/file/d/1d7dhzhnszV7WIDE0yJ5RfH3MIADFNYie/view?usp=sharing",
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
    "Information Systems Graduate from Universitas Siliwangi (GPA 3.75/4.00) with proven expertise in Operational Data Management and Software QA Testing. Built enterprise Fleet Monitoring System (Laravel, MySQL, Leaflet Maps, Haversine Geofencing 500m) for 10+ trucks at PT Humala Giat Mandiri — including operational data cleaning, KPI dashboard creation, operational reporting templates, and complete QA testing cycles (UAT, Black-Box Testing, Equivalence Partitioning, Boundary Value Analysis, Playwright E2E, PowerShell automation). Achieved 97.86/100 performance score (Grade A+) with official Recommendation Letter at Brighton Real Estate for high-accuracy property database management and operational integrity. Published peer-reviewed research in Jurnal JITET Sinta 5. Certified: Test Automation University (100), ISC2 Cybersecurity (100), AWS Generative AI (100), IBM SkillsBuild (100), Dicoding Production MLOps (100), and TELP Band Score 443.",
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
    skills: ["HTML5", "CSS3", "Tailwind CSS", "React.js", "Next.js", "Vue.js", "Bootstrap", "Flutter", "React Native", "Leaflet Maps", "Geolocation API"],
  },
  {
    id: "backend",
    filterKey: "backend",
    title: "Backend Technologies",
    code: "04",
    description: "Server runtimes, RESTful APIs, and administrative portals built for performance, security, and high reliability.",
    skills: ["FastAPI", "Laravel 12", "Filament v3", "Node.js", "Express", "Flask", "REST API", "Encore.ts", "Django"],
  },
  {
    id: "databases",
    filterKey: "databases",
    title: "Databases & Storage",
    code: "05",
    description: "Relational, document, and vector databases optimized for transactional integrity, analytical querying, and semantic retrieval.",
    skills: ["MySQL", "PostgreSQL", "Supabase", "SQLite", "MongoDB", "Redis", "Qdrant", "Pinecone RAG", "Firebase"],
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
      "OWASP Top 10",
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
      "Vulnerability Testing",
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
      "Automated API Testing",
      "Dashboard QA Reporting",
      "PowerShell Scripting",
      "Rest Assured",
      "Postman",
      "Software Testing (QA)",
    ],
  },
] as const;

export const skillGroups = techStackCategories;

export type Project = {
  title: string;
  titleId?: string;
  date: string;
  dateId?: string;
  shortDescription: string;
  shortDescriptionId?: string;
  description: string;
  descriptionId?: string;
  highlights?: readonly string[];
  highlightsId?: readonly string[];
  technologies: readonly string[];
  result?: string;
  resultId?: string;
  category: string;
  categoryId?: string;
  art?: string;
  featured?: boolean;
  links?: { caseStudy?: string; demo?: string; source?: string; journal?: string };
  isPrivate?: boolean;
};

export const featuredProjects: readonly Project[] = [
  {
    title: "Fleet Monitoring System & Real-Time Geofencing — PT Humala Giat Mandiri (Thesis)",
    titleId: "Fleet Monitoring System & Geofencing Real-Time — PT Humala Giat Mandiri (Skripsi S1)",
    date: "May 2026 – Nov 2026",
    dateId: "Mei 2026 – Nov 2026",
    shortDescription:
      "Integrated fleet tracking platform built with Laravel 12, Filament v3, and the Haversine Algorithm — automating 500m geofencing, operational data management, KPI dashboard, and report templates, cutting driver reporting delays from 65% to 0%.",
    shortDescriptionId:
      "Platform pelacakan armada logistik terintegrasi (Laravel 12, Filament v3, MySQL, Algoritma Haversine) dengan geofencing otomatis 500m, manajemen data operasional, dashboard KPI, serta template laporan otomatis — memangkas keterlambatan laporan supir dari 65% ke 0%.",
    description:
      "**Architected and developed an enterprise web-based Fleet Monitoring System** for PT Humala Giat Mandiri to track 10–15 daily industrial distribution trucks in real time.\n\nImplemented the **Haversine Algorithm** to calculate precise spherical distances between mobile GPS coordinates and client delivery destinations, automating **500-meter radius geofencing** and completely eliminating manual status calls (reducing reporting delays from 65% down to 0%).\n\nBuilt with **Laravel 12, Filament v3, and MySQL** using **Rapid Application Development (RAD)**, integrated with **HTML5 Geolocation API, Leaflet Maps**, automated digital delivery document archival, **operational data cleaning & KPI dashboard**, and structured report templates. Full QA cycle executed: UAT, Black-Box Testing, Equivalence Partitioning (EP), and Boundary Value Analysis (BVA).",
    descriptionId:
      "**Merancang dan membangun Fleet Monitoring System berbasis web skala enterprise** untuk PT Humala Giat Mandiri guna memantau 10–15 armada truk distribusi industri secara real-time.\n\nMengimplementasikan **Algoritma Haversine** untuk menghitung jarak sferis presisi antara koordinat GPS dan lokasi tujuan klien, mengotomatiskan **geofencing radius 500 meter** serta mengeliminasi laporan manual (memangkas keterlambatan pelaporan dari 65% menjadi 0%).\n\nDibangun menggunakan **Laravel 12, Filament v3, dan MySQL** dengan metodologi **Rapid Application Development (RAD)**, terintegrasi **HTML5 Geolocation API, Leaflet Maps**, arsip surat jalan digital, **pembersihan data operasional & dashboard KPI**, serta template laporan otomatis. Pengujian penuh meliputi UAT, Black-Box Testing, Equivalence Partitioning (EP), dan Boundary Value Analysis (BVA).",
    highlights: [
      "Engineered automated **Haversine Geofencing (500m radius)** reducing delivery reporting delays from 65% to 0%.",
      "Built real-time route tracing with **Leaflet Maps and HTML5 Geolocation API**.",
      "Delivered full-stack administrative portal using **Laravel 12 and Filament v3**.",
      "Applied **Rapid Application Development (RAD)** methodology for iterative stakeholder validation.",
      "Executed full QA cycle: **UAT, Black-Box Testing, EP, BVA** with structured bug documentation.",
      "Developed **KPI dashboard and operational report templates** for fleet & logistics data management.",
    ],
    highlightsId: [
      "Merancang **Geofencing Haversine otomatis (radius 500m)** yang memangkas keterlambatan laporan pengiriman dari 65% ke 0%.",
      "Membangun pelacakan rute real-time dengan **Leaflet Maps dan HTML5 Geolocation API**.",
      "Menghadirkan portal administrasi full-stack menggunakan **Laravel 12 dan Filament v3**.",
      "Menerapkan metodologi **Rapid Application Development (RAD)** untuk validasi bertahap bersama pengguna.",
      "Melaksanakan siklus QA lengkap: **UAT, Black-Box Testing, EP, BVA** dengan dokumentasi bug terstruktur.",
      "Menyusun **dashboard KPI dan template laporan operasional** untuk manajemen data armada & logistik.",
    ],
    result:
      "Successfully deployed across 50 industrial distribution truck units at PT Humala Giat Mandiri with 100% automated arrival detection.",
    resultId:
      "Berhasil diterapkan pada cakupan 50 unit truk distribusi industri di PT Humala Giat Mandiri dengan deteksi kedatangan otomatis 100% (Evaluasi 98.5/100).",
    technologies: ["Laravel 12", "Filament v3", "MySQL", "Haversine Algorithm", "Leaflet Maps", "Geolocation API", "RAD"],
    category: "Full-Stack Logistics & Fleet Systems",
    categoryId: "Sistem Logistik & Manajemen Armada",
    art: "/documentation/evidence-hgm-dashboard.png",
    featured: true,
    links: {
      demo: "https://skripsi-rizkym.wasmer.app/hgm-masuk/login",
      source: "https://github.com/Rizky-777/HGM-Logistic/tree/sidang-akhir-final",
      caseStudy: "https://drive.google.com/file/d/1xh6lvRUE5A8XFyUaWlQAAglf2ZJ2HPd7/view?usp=sharing",
    },
  },
  {
    title: "Film Recommendation System Based on Description — Jurnal JITET (Sinta 5)",
    titleId: "Sistem Rekomendasi Film Berbasis Deskripsi — Publikasi Jurnal JITET (Sinta 5)",
    date: "Mar 2025 – Apr 2025",
    dateId: "Maret 2025 – April 2025",
    shortDescription:
      "Machine learning movie recommendation engine utilizing Content-Based Filtering, Cosine Similarity, and TF-IDF vectorization, peer-reviewed and published in Jurnal JITET (Sinta 5).",
    shortDescriptionId:
      "Mesin rekomendasi film berbasis Machine Learning menggunakan Content-Based Filtering, Cosine Similarity, dan TF-IDF, telah melalui peer-review dan terbit di Jurnal JITET Universitas Lampung (Sinta 5).",
    description:
      "**Researched and built a content-based machine learning recommendation system** for movie discovery based on plot overview descriptions.\n\nImplemented **TF-IDF (Term Frequency-Inverse Document Frequency)** text vectorization paired with **Cosine Similarity** matrix calculation in Python. Integrated the ML inference model into an interactive web application with **Flask and responsive HTML/CSS**, validated with popular movie datasets and successfully published in **Jurnal Ilmiah Teknik Elektro Komputer dan Informatika (JITET)** Universitas Lampung (Sinta 5).",
    descriptionId:
      "**Meneliti dan membangun sistem rekomendasi film berbasis konten (Machine Learning)** berdasarkan deskripsi sinopsis film.\n\nMengimplementasikan vektorisasi teks **TF-IDF (Term Frequency-Inverse Document Frequency)** dipadukan dengan kalkulasi matriks **Cosine Similarity** di Python. Mengintegrasikan model inferensi ke aplikasi web interaktif **Flask**, divalidasi dengan dataset film populer dan dipublikasikan di **Jurnal Ilmiah Teknik Elektro Komputer dan Informatika (JITET)** Universitas Lampung (Terakreditasi Sinta 5).",
    highlights: [
      "Researched and implemented **Content-Based Filtering** with Cosine Similarity and TF-IDF.",
      "Integrated machine learning backend into an interactive **Flask web application**.",
      "Published peer-reviewed scientific paper in **Jurnal JITET Universitas Lampung (Sinta 5)**.",
      "Evaluated recommendation precision and real-time response time against benchmark datasets.",
    ],
    highlightsId: [
      "Meneliti dan mengimplementasikan **Content-Based Filtering** dengan Cosine Similarity dan TF-IDF.",
      "Mengintegrasikan backend machine learning ke dalam **aplikasi web interaktif Flask**.",
      "Mempublikasikan artikel ilmiah terakreditasi di **Jurnal JITET Universitas Lampung (Sinta 5)**.",
      "Mengevaluasi presisi rekomendasi dan kecepatan respons inferensi terhadap dataset tolok ukur.",
    ],
    result:
      "Scientific publication indexed in Jurnal JITET (Sinta 5) with real-time sub-second recommendation retrieval.",
    resultId:
      "Publikasi ilmiah terindeks di Jurnal JITET (Sinta 5) dengan waktu temu kembali rekomendasi di bawah 1 detik.",
    technologies: ["Python", "Machine Learning", "TF-IDF", "Cosine Similarity", "Flask", "Scikit-Learn", "Jurnal JITET"],
    category: "Machine Learning & Recommender Systems",
    categoryId: "Machine Learning & Sistem Rekomendasi",
    art: "/documentation/evidence-jurnal-recsys-diagram.png",
    featured: true,
    links: {
      demo: "https://movie-jitet-rizkym.wasmer.app",
      journal: "https://journal.eng.unila.ac.id/index.php/jitet/article/view/6577",
      source: "https://github.com/Rizky-777/Flask-Movie-Recommendation-JITET",
    },
  },
  {
    title: "Natural Language Processing (NLP) – YouTube Sentiment Analysis",
    titleId: "Natural Language Processing (NLP) – Analisis Sentimen Komentar YouTube",
    date: "Apr 2026",
    dateId: "April 2026",
    shortDescription:
      "End-to-end Machine Learning pipeline for multilingual YouTube comment sentiment classification achieving 93.78% accuracy using TF-IDF and LinearSVC.",
    shortDescriptionId:
      "Pipeline Machine Learning end-to-end untuk klasifikasi sentimen komentar YouTube multibahasa dengan akurasi 93.78% menggunakan TF-IDF dan LinearSVC.",
    description:
      "**Engineered an end-to-end Machine Learning pipeline for sentiment classification** on YouTube comments during the AI Engineer Program with Pijak and IBM SkillsBuild.\n\nBuilt advanced multilingual text preprocessing (noise cleaning, tokenization, stopword removal) across unstructured Indonesian and English text. Formulated TF-IDF feature extraction pipelines and trained **LinearSVC** models, achieving **93.78% classification accuracy** for real-time sentiment analysis and feedback moderation.",
    descriptionId:
      "**Merancang pipeline Machine Learning end-to-end untuk klasifikasi sentimen** komentar YouTube selama Program AI Engineer bersama Pijak dan IBM SkillsBuild.\n\nMembangun pra-pemrosesan teks multibahasa lanjutan (pembersihan noise regex, tokenisasi, penghapusan stopword) pada teks tidak terstruktur bahasa Indonesia & Inggris. Menyusun ekstraksi fitur TF-IDF dan melatih model **LinearSVC** hingga mencapai **akurasi klasifikasi 93.78%**.",
    highlights: [
      "Engineered automated **YouTube comment scraping and data ingestion pipeline**.",
      "Implemented advanced **multilingual text preprocessing** (tokenization, regex noise cleaning).",
      "Extracted text features with **TF-IDF vectorization** and trained high-precision **LinearSVC** model.",
      "Achieved **93.78% accuracy** in detecting positive and negative consumer sentiments.",
    ],
    highlightsId: [
      "Membangun pipeline **scraping komentar YouTube dan ingesti data otomatis**.",
      "Menerapkan **pra-pemrosesan teks multibahasa** (tokenisasi, pembersihan noise regex).",
      "Mengekstrak fitur teks dengan **vektorisasi TF-IDF** dan melatih model **LinearSVC** presisi tinggi.",
      "Mencapai **akurasi 93.78%** dalam mendeteksi sentimen positif dan negatif pengguna.",
    ],
    result:
      "Deployed high-accuracy NLP classifier achieving 93.78% benchmark accuracy on real-world multilingual social comments.",
    resultId:
      "Model klasifikasi NLP berakurasi 93.78% pada komentar media sosial multibahasa dengan weighted F1-score 0.94.",
    technologies: ["Python", "NLP", "Scikit-Learn", "TF-IDF", "LinearSVC", "Text Preprocessing"],
    category: "Natural Language Processing (NLP)",
    categoryId: "Pemrosesan Bahasa Alami (NLP)",
    art: "/documentation/evidence-nlp-komentar.png",
    featured: true,
    links: {
      demo: "https://drive.google.com/file/d/1EzhtCif_9c9gPz52hkzDy69sVKJ0uqqW/view?usp=sharing",
      source: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak",
    },
  },
  {
    title: "Credit Scoring System & Production MLOps Pipeline — Dicoding Indonesia",
    titleId: "Sistem Credit Scoring & Pipeline MLOps Produksi — Dicoding Indonesia",
    date: "May 2026 – Jun 2026",
    dateId: "Mei 2026 – Jun 2026",
    shortDescription:
      "Production-grade Credit Scoring ML system with Random Forest, automated experiment tracking via MLflow Autolog, GitHub Actions CI/CD, and live Prometheus & Grafana alerting.",
    shortDescriptionId:
      "Sistem ML Credit Scoring berstandar produksi dengan Random Forest, pelacakan eksperimen otomatis via MLflow Autolog, CI/CD GitHub Actions, serta pemantauan Prometheus & Grafana.",
    description:
      "**Architected and implemented a complete end-to-end Machine Learning system** for creditworthiness prediction under the Membangun Sistem Machine Learning certification by Dicoding Indonesia.\n\nTrained and evaluated a **Random Forest Classifier** on creditworthiness datasets, automated full experiment tracking with **MLflow Autolog**, orchestrated automated testing via **GitHub Actions CI/CD**, built a custom **Prometheus Exporter** monitoring 5 telemetry metrics (latency, requests, error rate, CPU, RAM), and designed real-time **Grafana dashboards with automated alerting rules**.",
    descriptionId:
      "**Merancang dan mengimplementasikan sistem Machine Learning end-to-end** untuk prediksi kelayakan kredit nasabah pada sertifikasi Membangun Sistem Machine Learning dari Dicoding Indonesia.\n\nMelatih model **Random Forest Classifier**, mengotomatiskan pelacakan eksperimen dengan **MLflow Autolog**, menjalankan pengujian otomatis via **GitHub Actions CI/CD**, membangun **Prometheus Exporter** kustom untuk 5 metrik telemetri (latensi, request, error rate, CPU, RAM), serta merancang **dashboard Grafana dengan aturan alerting otomatis**.",
    highlights: [
      "Engineered predictive model using **Random Forest Classifier** on financial creditworthiness data.",
      "Automated experiment tracking and model artifact registry using **MLflow Autolog**.",
      "Integrated automated CI/CD pipeline via **GitHub Actions** for continuous testing.",
      "Built custom **Prometheus Exporter (port 8000)** tracking latency, request counts, errors, CPU, and RAM.",
      "Configured **Grafana monitoring dashboard** with proactive rule-based alerting notifications.",
    ],
    highlightsId: [
      "Membangun model prediktif menggunakan **Random Forest Classifier** pada data kelayakan kredit.",
      "Mengotomatiskan pelacakan eksperimen dan registri model menggunakan **MLflow Autolog**.",
      "Mengintegrasikan pipeline **CI/CD otomatis via GitHub Actions** untuk pengujian berkelanjutan.",
      "Membangun **Prometheus Exporter (port 8000)** untuk memantau latensi, request, error, CPU, dan RAM.",
      "Mengonfigurasi **dashboard monitoring Grafana** dengan notifikasi alerting proaktif berbasis aturan.",
    ],
    result:
      "Zero-downtime serving pipeline with sub-300ms inference latency, automated CI/CD, and continuous Prometheus/Grafana drift monitoring.",
    resultId:
      "Pipeline inferensi tanpa henti dengan latensi <300ms, CI/CD otomatis, dan pemantauan drift berkelanjutan via Prometheus/Grafana.",
    technologies: ["Python", "Random Forest", "Scikit-Learn", "MLflow", "Prometheus", "Grafana", "GitHub Actions", "Docker"],
    category: "Machine Learning & Production MLOps",
    categoryId: "Machine Learning & MLOps Produksi",
    art: "/documentation/evidence-grafana-telemetry.png",
    featured: true,
    links: {
      demo: "https://github.com/Rizky-777/Workflow-CI",
      source: "https://github.com/Rizky-777/Eksperimen_SML_Rizky-Maulana-Harahap",
    },
  },
  {
    title: 'Cakrawala Library Circulation Information System — Universitas Siliwangi',
    titleId: 'Sistem Informasi Peminjaman Buku Perpustakaan "Cakrawala" — Universitas Siliwangi',
    date: "Aug 2026 – Sep 2026",
    dateId: "Agustus 2026 – September 2026",
    shortDescription:
      "Web-based library circulation management app featuring real-time stock validation, automated borrow & return workflows, overdue fine calculation, and integrated transaction reporting.",
    shortDescriptionId:
      "Aplikasi web manajemen sirkulasi perpustakaan dengan validasi stok real-time, sirkulasi peminjaman & pengembalian otomatis, denda harian, dan pelaporan terintegrasi.",
    description:
      "**Built a web-based library circulation management application** for the Web Programming Competency Assessment at Universitas Siliwangi.\n\nDesigned a modular backend architecture using **Native PHP and MySQL (PDO)** with session security and `password_hash()` encryption. Developed master data CRUD modules for books and members with *real-time* stock validation, borrowing & return transaction logic with automated late-fee calculation (Rp1,000/day), and a responsive UI using **Bootstrap 5, DataTables, and SweetAlert2**.",
    descriptionId:
      "**Membangun aplikasi web manajemen sirkulasi perpustakaan** pada Uji Kompetensi Pemrograman Web di Universitas Siliwangi.\n\nMerancang arsitektur backend modular berbasis **PHP Native dan MySQL (PDO)** dengan standar keamanan session serta enkripsi `password_hash()`. Mengembangkan modul CRUD master data buku dan anggota dengan validasi ketersediaan stok *real-time*, logika transaksi peminjaman & pengembalian buku dengan algoritma kalkulasi denda otomatis keterlambatan (Rp1.000/hari), serta antarmuka responsif menggunakan **Bootstrap 5, DataTables, dan SweetAlert2**.",
    highlights: [
      "Developed modular **Native PHP & MySQL (PDO)** architecture with secure session authentication.",
      "Implemented integrated book & member master data modules with *real-time* stock validation.",
      "Built borrowing & return transaction logic with automated daily late-fee calculation.",
      "Designed responsive interactive UI with **Bootstrap 5, DataTables, and SweetAlert2**.",
    ],
    highlightsId: [
      "Mengembangkan arsitektur modular **PHP Native & MySQL (PDO)** dengan keamanan autentikasi session.",
      "Menerapkan modul master data buku & anggota terintegrasi dengan validasi stok *real-time*.",
      "Mengimplementasikan algoritma transaksi peminjaman & pengembalian dengan kalkulasi denda otomatis.",
      "Merancang antarmuka interaktif responsif dengan **Bootstrap 5, DataTables, dan SweetAlert2**.",
    ],
    result:
      "Verified 100% functional specification compliance across borrow, return, fine calculation, and dynamic transaction reporting modules.",
    resultId:
      "Berhasil diuji secara fungsional dengan kepatuhan spesifikasi 100% pada modul peminjaman, pengembalian, denda otomatis, dan pelaporan transaksi.",
    technologies: ["PHP", "MySQL", "PDO", "Bootstrap 5", "DataTables", "SweetAlert2", "JavaScript"],
    category: "Full-Stack Web Systems & Circulation Management",
    categoryId: "Sistem Web Full-Stack & Manajemen Sirkulasi",
    art: "/documentation/evidence-perpustakaan-dashboard.png",
    featured: true,
    links: {
      demo: "https://perpustakaan-rizkym.wasmer.app",
      source: "https://github.com/Rizky-777/Perpustakaan-Rizky",
    },
  },
  {
    title: "Employee Attendance & Workforce Management System — Universitas Siliwangi",
    titleId: "Sistem Informasi Presensi & Manajemen Kehadiran Karyawan — Universitas Siliwangi",
    date: "Aug 2026 – Sep 2026",
    dateId: "Agustus 2026 – September 2026",
    shortDescription:
      "Web-based employee attendance and leave approval platform with automated server-clock check-in, Chart.js analytics visualization, and official PDF reporting via FPDF.",
    shortDescriptionId:
      "Aplikasi absensi dan perizinan karyawan berbasis web dengan pencatatan waktu otomatis, visualisasi analitik Chart.js, dan generasi laporan PDF via FPDF.",
    description:
      "**Designed and developed a web-based employee attendance information system** at Universitas Siliwangi.\n\nBuilt server-clock-synchronized check-in and check-out mechanisms with *real-time* on-time/lateness status detection. Implemented tiered leave/sick/permission submission and *approval* workflows from employee to admin, *role-based* access control, 7-day attendance statistics visualization via **Chart.js**, and an official PDF recapitulation export engine using **FPDF**.",
    descriptionId:
      "**Merancang dan mengembangkan sistem informasi presensi karyawan berbasis web** di Universitas Siliwangi.\n\nMembangun mekanisme pencatatan presensi masuk dan pulang otomatis berbasis jam server dengan deteksi status kehadiran tepat waktu dan keterlambatan secara *real-time*. Mengembangkan modul pengajuan dan *approval* cuti/izin/sakit bertingkat dari karyawan ke admin, hak akses bertingkat (*role-based*), visualisasi statistik kehadiran 7 hari terakhir via **Chart.js**, serta integrasi engine ekspor laporan rekapitulasi kehadiran resmi ke dokumen PDF menggunakan library **FPDF**.",
    highlights: [
      "Built server-clock-based check-in & check-out mechanism with real-time lateness detection.",
      "Designed tiered leave/permission *approval* workflows between employees and administrators.",
      "Integrated interactive weekly attendance analytics charts using **Chart.js**.",
      "Developed an official PDF attendance report generation *engine* using **FPDF**.",
    ],
    highlightsId: [
      "Membangun mekanisme presensi masuk & pulang otomatis berbasis jam server dengan deteksi keterlambatan.",
      "Merancang alur *approval* perizinan/cuti bertingkat antara karyawan dan administrator.",
      "Mengintegrasikan grafik analitik kehadiran mingguan interaktif menggunakan **Chart.js**.",
      "Mengembangkan *engine* generasi laporan presensi resmi berformat PDF menggunakan library **FPDF**.",
    ],
    result:
      "Fully tested end-to-end across role-based access, leave approval state transitions, Chart.js reporting, and FPDF document generation.",
    resultId:
      "Teruji menyeluruh pada kontrol akses berbasis peran, transisi status approval cuti, grafik Chart.js, serta ekspor dokumen PDF FPDF.",
    technologies: ["PHP", "MySQL", "Tailwind CSS", "Chart.js", "FPDF", "JavaScript"],
    category: "Enterprise Web Systems & Workforce Analytics",
    categoryId: "Sistem Web Enterprise & Analitik SDM",
    art: "/documentation/evidence-presensi-rekap.png",
    featured: true,
    links: {
      demo: "https://presensi-rizkym.wasmer.app",
      source: "https://github.com/Rizky-777/Aplikasi-Presensi-Karyawan-BNSP",
    },
  },
  {
    title: "Web E2E, Accessibility & Performance QA Suite — HGM Fleet Monitoring",
    titleId: "Suite QA E2E Web, Aksesibilitas & Performa — HGM Fleet Monitoring",
    date: "Dec 2026",
    dateId: "Des 2026",
    shortDescription:
      "Playwright E2E, multi-role RBAC, WCAG 2.1 axe-core, and Chromium CDP / Lighthouse QA suite with IEEE 829 reports (.md & .docx) and live HTML report demo.",
    shortDescriptionId:
      "Suite QA Playwright E2E, multi-role RBAC, aksesibilitas WCAG 2.1 axe-core, dan performa Chromium CDP / Lighthouse lengkap dengan laporan standar IEEE 829 (.md & .docx) serta Live HTML Report.",
    description:
      "**Engineered a full-stack Web E2E, Accessibility, and Core Web Vitals QA Suite** targeting the live PT Humala Giat Mandiri Fleet Monitoring System (`TrukKu`).\n\nExecuted **11 automated Playwright tests** across Desktop (`1440×900`) and Mobile (`390×844`) covering Admin, Staf, and Supir roles, Haversine calculation math, **WCAG 2.1 A/AA auditing (`@axe-core/playwright`)**, and **Chromium CDP / Lighthouse metrics** (LCP `528ms–2056ms`, CLS `≤ 0.0167`, 0 console/5xx errors). Documented **6 genuine UI/A11y/SEO defects** in IEEE 829 `TEST_SUMMARY_REPORT`, `TEST_CASES`, and `BUG_REPORT` (`.md` & `.docx`).",
    descriptionId:
      "**Merancang Suite QA Web E2E, Aksesibilitas, dan Core Web Vitals** untuk sistem Fleet Monitoring PT Humala Giat Mandiri (`TrukKu`).\n\nMenjalankan **11 pengujian otomatis Playwright** pada Desktop (`1440×900`) & Mobile (`390×844`) mencakup peran Admin, Staf, dan Supir, verifikasi matematis Haversine, **audit WCAG 2.1 A/AA (`@axe-core/playwright`)**, serta **metrik Chromium CDP / Lighthouse** (LCP `528ms–2056ms`, CLS `≤ 0.0167`, 0 error konsol/5xx). Mendokumentasikan **6 temuan bug nyata UI/A11y/SEO** pada laporan IEEE 829 `.md` & `.docx`.",
    highlights: [
      "**11/11 Playwright tests passed** across Admin, Staf, and Supir multi-role flows (1440×900 & 390×844).",
      "Captured real **Chromium CDP Core Web Vitals** (TTFB 352–453ms, LCP 528–2056ms, CLS ≤ 0.0167).",
      "Identified **6 real defects** via `@axe-core/playwright` & Lighthouse (400px mobile overflow, 44 color-contrast nodes, `user-scalable=no`).",
      "Delivered **IEEE 829 reports** (`TEST_SUMMARY_REPORT`, `TEST_CASES`, `BUG_REPORT`) in `.md` & `.docx` plus Live HTML Report.",
    ],
    highlightsId: [
      "**11/11 pengujian Playwright lulus** untuk alur multi-role Admin, Staf, dan Supir (1440×900 & 390×844).",
      "Mengukur **Core Web Vitals Chromium CDP** secara langsung (TTFB 352–453ms, LCP 528–2056ms, CLS ≤ 0.0167).",
      "Menemukan **6 bug nyata** melalui `@axe-core/playwright` & Lighthouse (overflow mobile 400px, 44 node kontras warna, `user-scalable=no`).",
      "Menghasilkan **laporan standar IEEE 829** (`.md` & `.docx`) beserta Live HTML Report interaktif.",
    ],
    result:
      "100% automated E2E suite pass rate (11/11) with 6 actionable UI/A11y/SEO defects documented and live Playwright HTML report deployed.",
    resultId:
      "Tingkat kelulusan suite E2E 100% (11/11) dengan 6 temuan bug UI/A11y/SEO tervalidasi dan laporan HTML Playwright aktif.",
    technologies: ["Playwright", "Chromium CDP", "axe-core", "Lighthouse", "IEEE 829", "TypeScript", "WCAG 2.1"],
    category: "QA Engineering & E2E Automation",
    categoryId: "QA Engineering & Otomasi E2E",
    art: "/documentation/evidence-hgm-e2e-qa.png",
    featured: true,
    links: {
      demo: "/qa-report/index.html",
      source: "https://github.com/Rizky-777/HGM-Fleet-QA-Suite/tree/main/01-e2e-ui-qa",
      caseStudy: "https://github.com/Rizky-777/HGM-Fleet-QA-Suite/blob/main/01-e2e-ui-qa/TEST_SUMMARY_REPORT.md",
    },
  },
  {
    title: "Automated API & Load Testing Suite — HGM Fleet Monitoring",
    titleId: "Suite Pengujian API Otomatis & Load Testing — HGM Fleet Monitoring",
    date: "Dec 2026",
    dateId: "Des 2026",
    shortDescription:
      "Postman/Newman CLI, Playwright APIRequestContext, PowerShell latency sampler, and 10-VU concurrent load benchmark (160 req, 0% errors, 13.64–17.21 RPS).",
    shortDescriptionId:
      "Pengujian kontrak API dengan Postman/Newman CLI, Playwright APIRequestContext, PowerShell latency sampler, dan benchmark beban 10 VU (160 request, 0% error, 13.64–17.21 RPS).",
    description:
      "**Built an automated API contract and concurrent load testing suite** for PT Humala Giat Mandiri's Fleet Monitoring System.\n\nCombined **Playwright `APIRequestContext` (6/6 passed)**, **Postman Collection v2.1 via Newman CLI (6/7 assertions passed)**, **PowerShell `.ps1` latency sampling (80 requests)**, a **k6 load script** for CI, and a **Node.js 10-VU concurrent load runner (160 requests, 0% error rate, 13.64–17.21 RPS, P50 ~510ms, P95 1.43s–1.76s)**.",
    descriptionId:
      "**Membangun suite pengujian kontrak API otomatis dan uji beban konkuren** untuk sistem Fleet Monitoring PT Humala Giat Mandiri.\n\nMenggabungkan **Playwright `APIRequestContext` (6/6 lulus)**, **Postman Collection via Newman CLI (6/7 asersi lulus)**, **PowerShell `.ps1` latency sampler (80 request)**, **skrip k6**, serta **load runner konkuren 10 VU (160 request, 0% error, 13.64–17.21 RPS, P50 ~510ms, P95 1.43s–1.76s)**.",
    highlights: [
      "**6/6 Playwright API contract tests passed** verifying auth guards, 404/405 handling, and authenticated Filament routes.",
      "Executed **Postman Collection via Newman CLI** (5 requests, 6/7 assertions passed, avg 879ms).",
      "Ran **160 concurrent requests (10 VUs)** achieving **13.64–17.21 RPS** with **0.00% error rate**.",
      "Delivered `API_LOAD_TEST_REPORT` in `.md` & `.docx` with matplotlib latency percentile charts.",
    ],
    highlightsId: [
      "**6/6 pengujian kontrak API Playwright lulus** memverifikasi auth guard, 404/405, dan rute terautentikasi.",
      "Menjalankan **Postman Collection via Newman CLI** (5 request, 6/7 asersi lulus, rata-rata 879ms).",
      "Menjalankan **160 request konkuren (10 VU)** dengan throughput **13.64–17.21 RPS** dan **0.00% error**.",
      "Menghasilkan `API_LOAD_TEST_REPORT` (`.md` & `.docx`) lengkap dengan grafik persentil latensi.",
    ],
    result:
      "Verified 0% error rate under 10-VU concurrent load (160 requests) and full API contract compliance across public and authenticated routes.",
    resultId:
      "Terbukti 0% error rate pada beban konkuren 10 VU (160 request) serta kepatuhan kontrak API penuh.",
    technologies: ["Postman", "Newman", "Playwright API", "k6", "PowerShell", "Load Testing", "Node.js"],
    category: "API & Performance Load QA",
    categoryId: "QA API & Pengujian Beban",
    art: "/documentation/evidence-hgm-api-load.png",
    featured: true,
    links: {
      source: "https://github.com/Rizky-777/HGM-Fleet-QA-Suite/tree/main/02-api-load-qa",
      caseStudy: "https://github.com/Rizky-777/HGM-Fleet-QA-Suite/blob/main/02-api-load-qa/API_LOAD_TEST_REPORT.md",
    },
  },
  {
    title: "Web Security & OWASP QA Audit Suite — HGM Fleet Monitoring",
    titleId: "Suite Audit Keamanan Web & OWASP QA — HGM Fleet Monitoring",
    date: "Dec 2026",
    dateId: "Des 2026",
    shortDescription:
      "OWASP Top 10 & Nuclei v3.11.1 security audit covering Chromium CDP cookie flags, HTTP security headers, CSRF enforcement, RBAC 403 isolation, and PowerShell .ps1 scanning.",
    shortDescriptionId:
      "Audit keamanan OWASP Top 10 & Nuclei v3.11.1 mencakup atribut cookie Chromium CDP, HTTP security headers, validasi CSRF, isolasi RBAC 403, dan skrip PowerShell .ps1.",
    description:
      "**Conducted a live OWASP Top 10 security & access control audit** against PT Humala Giat Mandiri's Fleet Monitoring System.\n\nVerified **session cookie hardening** via Chromium CDP (`trukku-session` `HttpOnly: true`, `Secure: true`, `SameSite: Lax`), confirmed **RBAC isolation (OWASP A01)** blocking cross-role escalation (`staf` → `/users` and `supir` → `/hgm-masuk/*` returned **403 Forbidden**), and exposed **6 missing HTTP Security Headers (OWASP A05)** plus unauthenticated `/driver/dashboard` → `/login` redirect mismatch.",
    descriptionId:
      "**Melaksanakan audit keamanan OWASP Top 10 & kontrol akses** pada sistem Fleet Monitoring PT Humala Giat Mandiri.\n\nMemverifikasi **keamanan cookie sesi** via Chromium CDP (`trukku-session` `HttpOnly: true`, `Secure: true`, `SameSite: Lax`), memastikan **isolasi RBAC (OWASP A01)** memblokir akses lintas peran dengan **403 Forbidden**, serta mengidentifikasi **6 HTTP Security Headers yang belum terpasang (OWASP A05)**.",
    highlights: [
      "**4/4 Playwright Security tests passed**: CDP cookie audit, CSRF check, RBAC 403 isolation, and redirect audit.",
      "Confirmed **RBAC isolation (OWASP A01)** with HTTP 403 Forbidden on all cross-role escalation attempts.",
      "Detected **6+ missing OWASP A05 Security Headers** (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) via PowerShell & **Nuclei v3.11.1** (42 templates, 18 matches, 0 `.git` exposure).",
      "Documented local CLI readiness (`SonarQube`, `TestMu AI`, `Rook`) and remediation steps in `.md` & `.docx`.",
    ],
    highlightsId: [
      "**4/4 pengujian keamanan Playwright lulus**: audit cookie CDP, cek CSRF, isolasi RBAC 403, dan audit redirect.",
      "Memastikan **isolasi RBAC (OWASP A01)** mengembalikan HTTP 403 Forbidden pada akses lintas peran.",
      "Mendeteksi **6+ OWASP A05 Security Headers yang belum terpasang** melalui PowerShell & **Nuclei v3.11.1** (42 template, 18 temuan, 0 eksposur `.git`).",
      "Mendokumentasikan status kesiapan CLI (`SonarQube`, `TestMu AI`, `Rook`) serta rekomendasi mitigasi (`.md` & `.docx`).",
    ],
    result:
      "100% RBAC 403 enforcement and HttpOnly/Secure session cookies verified; 6 missing security headers and redirect anomalies documented for hardening.",
    resultId:
      "Penegakan RBAC 403 dan cookie HttpOnly/Secure terverifikasi 100%; 6 header keamanan yang hilang terdokumentasi untuk hardening.",
    technologies: ["OWASP Top 10", "Nuclei", "Playwright", "Chromium CDP", "PowerShell", "RBAC", "CSRF", "Cookie Security"],
    category: "Web Security & OWASP QA",
    categoryId: "Keamanan Web & Audit OWASP",
    art: "/documentation/evidence-hgm-security-owasp.png",
    featured: true,
    links: {
      source: "https://github.com/Rizky-777/HGM-Fleet-QA-Suite/tree/main/03-security-owasp-qa",
      caseStudy: "https://github.com/Rizky-777/HGM-Fleet-QA-Suite/blob/main/03-security-owasp-qa/SECURITY_AUDIT_REPORT.md",
    },
  },
  {
    title: "Web E2E, Accessibility & Performance QA Suite — ZiuLabs Digital Catalog",
    titleId: "Suite QA E2E Web, Aksesibilitas & Performa — ZiuLabs Digital Catalog",
    date: "Dec 2026",
    dateId: "Des 2026",
    shortDescription:
      "Playwright E2E (10/10 passed), 26-SKU catalog & Cmd+K search verification, WCAG 2.1 axe-core audit, Chromium CDP Core Web Vitals, IEEE 829 reports (.md/.docx/.txt), and Live HTML Report.",
    shortDescriptionId:
      "Suite QA Playwright E2E (10/10 lulus), verifikasi 26 SKU katalog & pencarian Cmd+K, audit WCAG 2.1 axe-core, Chromium CDP Core Web Vitals, laporan IEEE 829 (.md/.docx/.txt), dan Live HTML Report.",
    description:
      "**Engineered a full-stack Web E2E, Accessibility, and Core Web Vitals QA Suite** targeting the live ZiuLabs Digital Catalog (`https://ziulabs.biz.id/catalog/`).\n\nExecuted **10 automated Playwright tests** across Desktop (`1440×900`) and Mobile (`390×844`) verifying all **26 SKUs** (1 in-stock + 25 sold-out WhatsApp CTAs), 6 category filters, `#catalog-search` & `Cmd+K` palette, unauthenticated add-to-cart auth-gate redirect, checkout modal CSRF/validation, and Clerk Google OAuth initiation (post-login gated by External Google OAuth Gate). Measured **Chromium CDP Core Web Vitals** (TTFB `244ms`, FCP/LCP `664ms`, CLS `0.0017`, 0px mobile overflow) and documented **6 genuine defects** (CSP blocking Clerk JS, HTTP login downgrade, 4 WCAG 2.1 violations, duplicate SKU `CR-ADB-12M`) in IEEE 829 `.md`, `.docx`, and `.txt` reports.",
    descriptionId:
      "**Merancang Suite QA Web E2E, Aksesibilitas, dan Core Web Vitals** pada ZiuLabs Digital Catalog (`https://ziulabs.biz.id/catalog/`).\n\nMenjalankan **10 pengujian otomatis Playwright** pada Desktop (`1440×900`) & Mobile (`390×844`) yang memverifikasi **26 SKU** (1 tersedia + 25 CTA WhatsApp stok habis), 6 filter kategori, pencarian `#catalog-search` & palette `Cmd+K`, pengalihan auth-gate keranjang, validasi & token CSRF modal checkout, serta inisiasi Clerk Google OAuth. Mengukur **Core Web Vitals Chromium CDP** (TTFB `244ms`, FCP/LCP `664ms`, CLS `0.0017`, 0px overflow mobile) dan mendokumentasikan **6 temuan bug nyata** pada laporan IEEE 829 `.md`, `.docx`, dan `.txt`.",
    highlights: [
      "**10/10 Playwright E2E tests passed** across 26 SKUs, 6 category tabs, `Cmd+K` search, checkout modal, and WhatsApp CTAs.",
      "Measured **Chromium CDP Core Web Vitals** (TTFB `244ms`, FCP/LCP `664ms`, CLS `0.0017`, 0px overflow at `390px` & `1440px`).",
      "Uncovered **6 genuine defects** including CSP blocking `clerk.ziulabs.biz.id`, HTTP login redirect downgrade, 4 WCAG 2.1 rules (`71` contrast nodes), and duplicate SKU `CR-ADB-12M`.",
      "Delivered **IEEE 829 reports** (`TEST_SUMMARY_REPORT`, `TEST_CASES`, `BUG_REPORT`) in `.md`, `.docx`, and `.txt` plus Live HTML Report.",
    ],
    highlightsId: [
      "**10/10 pengujian Playwright E2E lulus** mencakup 26 SKU, 6 tab kategori, pencarian `Cmd+K`, modal checkout, dan CTA WhatsApp.",
      "Mengukur **Core Web Vitals Chromium CDP** (TTFB `244ms`, FCP/LCP `664ms`, CLS `0.0017`, 0px overflow di `390px` & `1440px`).",
      "Menemukan **6 cacat nyata** termasuk pemblokiran CSP terhadap `clerk.ziulabs.biz.id`, penurunan protokol ke HTTP saat login, 4 pelanggaran WCAG 2.1 (`71` node kontras), dan duplikasi SKU `CR-ADB-12M`.",
      "Menghasilkan **laporan standar IEEE 829** dalam format `.md`, `.docx`, dan `.txt` beserta Live HTML Report interaktif.",
    ],
    result:
      "100% automated E2E suite pass rate (10/10) with 6 actionable UI/A11y/CSP/data defects documented and live Playwright HTML report deployed.",
    resultId:
      "Tingkat kelulusan suite E2E 100% (10/10) dengan 6 temuan cacat UI/A11y/CSP/data terdokumentasi dan Live HTML Report aktif.",
    technologies: ["Playwright", "Chromium CDP", "axe-core", "IEEE 829", "TypeScript", "WCAG 2.1", "Matplotlib"],
    category: "QA Engineering & E2E Automation",
    categoryId: "QA Engineering & Otomasi E2E",
    art: "/documentation/evidence-ziulabs-e2e-qa.jpg",
    featured: true,
    links: {
      demo: "/qa-report-ziulabs/index.html",
      source: "https://github.com/Rizky-777/ZiuLabs-Catalog-QA-Suite/tree/main/01-e2e-ui-qa",
      caseStudy: "https://github.com/Rizky-777/ZiuLabs-Catalog-QA-Suite/blob/main/01-e2e-ui-qa/TEST_SUMMARY_REPORT.md",
    },
  },
  {
    title: "Automated API & Load Testing Suite — ZiuLabs Digital Catalog",
    titleId: "Suite Pengujian API Otomatis & Load Testing — ZiuLabs Digital Catalog",
    date: "Dec 2026",
    dateId: "Des 2026",
    shortDescription:
      "Playwright APIRequestContext (6/6), Postman/Newman CLI (9/9 assertions), PowerShell latency sampler (60 req), and 10-VU concurrent load benchmark (160 req, 42.49 RPS, 0% errors).",
    shortDescriptionId:
      "Playwright APIRequestContext (6/6), Postman/Newman CLI (9/9 asersi), PowerShell latency sampler (60 req), dan benchmark beban konkuren 10 VU (160 req, 42.49 RPS, 0% error).",
    description:
      "**Built an automated API contract and concurrent load testing suite** for the ZiuLabs Digital Catalog (`https://ziulabs.biz.id`).\n\nCombined **Playwright `APIRequestContext` (6/6 passed)**, **Postman Collection v2.1 via Newman CLI (5 requests, 9/9 assertions passed, avg 306ms)**, **PowerShell `.ps1` sequential latency sampling (60 requests across 4 endpoints, avg 215.87–246.13ms)**, a **k6 load script**, and a **Node.js 10-VU concurrent load runner (160 requests, 42.49 RPS, 0.00% error rate, P50 204.89ms, P95 449.38ms)**.",
    descriptionId:
      "**Membangun suite pengujian kontrak API otomatis dan uji beban konkuren** untuk ZiuLabs Digital Catalog (`https://ziulabs.biz.id`).\n\nMenggabungkan **Playwright `APIRequestContext` (6/6 lulus)**, **Postman Collection via Newman CLI (5 request, 9/9 asersi lulus, rata-rata 306ms)**, **PowerShell `.ps1` sequential latency sampler (60 request pada 4 endpoint, rata-rata 215.87–246.13ms)**, **skrip k6**, serta **load runner konkuren 10 VU (160 request, 42.49 RPS, 0.00% error, P50 204.89ms, P95 449.38ms)**.",
    highlights: [
      "**6/6 Playwright API contract tests passed** verifying `/catalog/`, `/`, `/dashboard/`, `/api/checkout.php`, and 404 boundaries.",
      "Executed **Postman Collection via Newman CLI** (5 requests, **9/9 assertions passed**, avg `306ms`).",
      "Ran **160 concurrent requests (10 VUs)** achieving **42.49 RPS** with **0.00% error rate** (`P50 204.89ms`, `P95 449.38ms`).",
      "Delivered `API_LOAD_TEST_REPORT` in `.md`, `.docx`, and `.txt` with matplotlib latency percentile charts.",
    ],
    highlightsId: [
      "**6/6 pengujian kontrak API Playwright lulus** memverifikasi `/catalog/`, `/`, `/dashboard/`, `/api/checkout.php`, dan batas 404.",
      "Menjalankan **Postman Collection via Newman CLI** (5 request, **9/9 asersi lulus**, rata-rata `306ms`).",
      "Menjalankan **160 request konkuren (10 VU)** dengan throughput **42.49 RPS** dan **0.00% error** (`P50 204.89ms`, `P95 449.38ms`).",
      "Menghasilkan `API_LOAD_TEST_REPORT` (`.md`, `.docx`, `.txt`) lengkap dengan grafik persentil latensi.",
    ],
    result:
      "Verified 0% error rate under 10-VU concurrent load (160 requests, 42.49 RPS) and 100% Postman/Newman & Playwright API contract pass rate.",
    resultId:
      "Terbukti 0% error rate pada beban konkuren 10 VU (160 request, 42.49 RPS) serta kelulusan 100% kontrak API.",
    technologies: ["Postman", "Newman", "Playwright API", "k6", "PowerShell", "Load Testing", "Node.js"],
    category: "API & Performance Load QA",
    categoryId: "QA API & Pengujian Beban",
    art: "/documentation/evidence-ziulabs-api-load.png",
    featured: true,
    links: {
      source: "https://github.com/Rizky-777/ZiuLabs-Catalog-QA-Suite/tree/main/02-api-load-qa",
      caseStudy: "https://github.com/Rizky-777/ZiuLabs-Catalog-QA-Suite/blob/main/02-api-load-qa/API_LOAD_TEST_REPORT.md",
    },
  },
  {
    title: "Web Security & OWASP QA Audit Suite — ZiuLabs Digital Catalog",
    titleId: "Suite Audit Keamanan Web & OWASP QA — ZiuLabs Digital Catalog",
    date: "Dec 2026",
    dateId: "Des 2026",
    shortDescription:
      "OWASP Top 10 & Nuclei v3.11.1 security audit (42 templates, 22 matches) covering Chromium CDP cookie flags, 10 missing HTTP security headers, HTTP login downgrade, and meta CSP mismatch.",
    shortDescriptionId:
      "Audit keamanan OWASP Top 10 & Nuclei v3.11.1 (42 template, 22 temuan) mencakup atribut cookie Chromium CDP, 10 HTTP security headers yang hilang, downgrade HTTP login, dan kesalahan meta CSP.",
    description:
      "**Conducted a live OWASP Top 10 & Nuclei v3.11.1 security audit** against ZiuLabs Digital Catalog (`https://ziulabs.biz.id/catalog/`).\n\nExecuted **Nuclei v3.11.1** (`nuclei-templates v10.5.3`, 42 signed templates, 11.34s, 22 matches) alongside **4/4 Playwright OWASP checks** and Chromium CDP cookie inspection. Verified 0 sensitive file exposures (`.git/config`, `.env`, `phpinfo.php`, `composer.json`) and 0 reflected XSS, while uncovering **HTTPS-to-HTTP downgrade on `/auth/login.php`**, **meta CSP blocking `clerk.ziulabs.biz.id`**, **10 missing HTTP security headers**, and **TLS 1.0/1.1 weak CBC cipher suites**.",
    descriptionId:
      "**Melaksanakan audit keamanan OWASP Top 10 & Nuclei v3.11.1** pada ZiuLabs Digital Catalog (`https://ziulabs.biz.id/catalog/`).\n\nMenjalankan **Nuclei v3.11.1** (`nuclei-templates v10.5.3`, 42 template, 11.34 detik, 22 temuan) bersama **4/4 pengujian OWASP Playwright** dan inspeksi cookie Chromium CDP. Memastikan 0 eksposur berkas sensitif dan 0 Reflected XSS, sekaligus mengungkap **downgrade HTTPS ke HTTP pada `/auth/login.php`**, **meta CSP memblokir `clerk.ziulabs.biz.id`**, **10 HTTP security headers hilang**, serta **cipher TLS 1.0/1.1 CBC**.",
    highlights: [
      "**Nuclei v3.11.1** (42 signed templates, 11.34s, 22 matches): detected TLS 1.0/1.1 weak CBC suites & 10 missing HTTP security headers.",
      "**4/4 Playwright OWASP checks passed**: exposed HTTP login redirect downgrade (`http://ziulabs.biz.id/auth/login.php`) and meta CSP blocking Clerk JS.",
      "Audited Chromium CDP cookies (`__test`, `csrf_token`) missing `Secure` and `HttpOnly` flags.",
      "Verified **0 `.git`/`.env` exposures** and **0 Reflected XSS**; delivered `SECURITY_AUDIT_REPORT` in `.md`, `.docx`, and `.txt`.",
    ],
    highlightsId: [
      "**Nuclei v3.11.1** (42 template, 11.34s, 22 temuan): mendeteksi cipher TLS 1.0/1.1 CBC & 10 HTTP security headers hilang.",
      "**4/4 pengujian OWASP Playwright lulus**: mengungkap downgrade HTTP pada pengalihan login dan meta CSP yang memblokir Clerk JS.",
      "Mengaudit cookie Chromium CDP (`__test`, `csrf_token`) yang belum memiliki flag `Secure` dan `HttpOnly`.",
      "Memastikan **0 eksposur `.git`/`.env`** dan **0 Reflected XSS**; menyusun `SECURITY_AUDIT_REPORT` dalam `.md`, `.docx`, dan `.txt`.",
    ],
    result:
      "0 sensitive file exposures and 0 reflected XSS verified; critical HTTP login downgrade, CSP misconfiguration, and 10 missing security headers documented.",
    resultId:
      "0 eksposur berkas sensitif dan 0 Reflected XSS terverifikasi; temuan downgrade HTTP login, kesalahan CSP, dan 10 header keamanan terdokumentasi.",
    technologies: ["OWASP Top 10", "Nuclei", "Playwright", "Chromium CDP", "PowerShell", "CSP", "TLS", "Cookie Security"],
    category: "Web Security & OWASP QA",
    categoryId: "Keamanan Web & Audit OWASP",
    art: "/documentation/evidence-ziulabs-security-owasp.png",
    featured: true,
    links: {
      source: "https://github.com/Rizky-777/ZiuLabs-Catalog-QA-Suite/tree/main/03-security-owasp-qa",
      caseStudy: "https://github.com/Rizky-777/ZiuLabs-Catalog-QA-Suite/blob/main/03-security-owasp-qa/SECURITY_AUDIT_REPORT.md",
    },
  },
];

export const otherProjects: readonly Project[] = [
  {
    title: "COVID-19 Vaccination Distribution Data Visualization",
    titleId: "Visualisasi Informasi Penyebaran Vaksinasi COVID-19",
    date: "Apr 2025 – May 2025",
    dateId: "April 2025 – Mei 2025",
    shortDescription:
      "Data analysis and interactive information visualization of COVID-19 vaccination distribution based on the official Indonesian Ministry of Health dataset.",
    shortDescriptionId:
      "Analisis data dan visualisasi informasi interaktif penyebaran vaksinasi COVID-19 berdasarkan dataset resmi Kementerian Kesehatan Republik Indonesia.",
    description:
      "**Analyzed the national COVID-19 vaccination dataset** from the Indonesian Ministry of Health using Python, Matplotlib, Seaborn, and Plotly.\n\nDesigned interactive visual dashboards presenting vaccine distribution per province, vaccination velocity across periods, regional outlier detection, and dose allocation insights.",
    descriptionId:
      "**Menganalisis dataset vaksinasi COVID-19 nasional** dari Kementerian Kesehatan RI menggunakan Python, Matplotlib, Seaborn, dan Plotly.\n\nMerancang dashboard visual interaktif yang menampilkan distribusi vaksin per provinsi, pemetaan laju vaksinasi antar periode, deteksi outlier regional, dan rekomendasi alokasi dosis.",
    highlights: [
      "Processed official Ministry of Health datasets with data cleaning and multi-region aggregation.",
      "Built interactive visualizations using Python (Matplotlib, Seaborn, Plotly).",
      "Delivered comprehensive dashboards to evaluate national vaccination coverage.",
    ],
    highlightsId: [
      "Mengolah dataset resmi Kemenkes RI dengan pembersihan data dan agregasi multi-wilayah.",
      "Membangun visualisasi interaktif menggunakan Python (Matplotlib, Seaborn, Plotly).",
      "Menghasilkan dashboard komprehensif untuk evaluasi capaian vaksinasi nasional.",
    ],
    technologies: ["Python", "Data Analysis", "Matplotlib", "Seaborn", "Plotly", "Pandas"],
    category: "Data Analytics & Visualization",
    categoryId: "Analitik & Visualisasi Data",
    art: "/documentation/evidence-covid-vaksinasi.png",
    links: {
      source: "https://drive.google.com/drive/folders/1vIme7WJzaAOqFzJavw2HGCftMGME3iBB?usp=sharing",
    },
  },
  {
    title: "Supermarket POS & Inventory Management System (Multi-Tenant SaaS)",
    titleId: "Sistem POS & Manajemen Inventaris Supermarket (Multi-Tenant SaaS)",
    date: "Apr 2025 – May 2025",
    dateId: "April 2025 – Mei 2025",
    shortDescription:
      "Cloud-based multi-tenant marketplace platform with SaaS architecture built in Native Python for SME tenant data isolation.",
    shortDescriptionId:
      "Platform marketplace multi-tenant berbasis cloud dengan arsitektur SaaS menggunakan Native Python untuk isolasi data tenant UMKM.",
    description:
      "**Built a cloud-based multi-tenant marketplace platform** following the Software-as-a-Service (SaaS) paradigm for Cloud Computing at Universitas Siliwangi.\n\nImplemented dynamic authentication and per-tenant data isolation for SMEs, responsive UI, and modular Python backend architecture.",
    descriptionId:
      "**Membangun platform marketplace multi-tenant berbasis cloud** dengan pendekatan Software-as-a-Service (SaaS) pada mata kuliah Cloud Computing Universitas Siliwangi.\n\nMenerapkan autentikasi dinamis dan isolasi data per tenant UMKM, mengembangkan UI responsif, serta merancang struktur backend modular berbasis Python.",
    highlights: [
      "Implemented multi-tenant data isolation and dynamic tenant authentication.",
      "Developed modular backend architecture and responsive web interface.",
      "Presented cloud hosting scalability scenarios for integrated SMEs.",
    ],
    highlightsId: [
      "Menerapkan isolasi data dan autentikasi dinamis multi-tenant.",
      "Mengembangkan arsitektur backend modular dan antarmuka responsif.",
      "Mempresentasikan skenario skalabilitas cloud hosting untuk UMKM terintegrasi.",
    ],
    technologies: ["Python", "Cloud Computing", "SaaS", "Multi-Tenant", "Web Development"],
    category: "Cloud Computing & Web SaaS",
    categoryId: "Komputasi Awan & Web SaaS",
    art: "/documentation/evidence-supermarket-saas.png",
    links: {
      demo: "https://supermarket-rizkym.wasmer.app",
      source: "https://github.com/Rizky-777/Supermarket-MultiTenant-SaaS",
    },
  },
  {
    title: "FOMO Behavior & Digital Consumption Analysis (Exploratory Data Analysis)",
    titleId: "Analisis Perilaku FOMO & Konsumsi Digital (Exploratory Data Analysis)",
    date: "Mar 2025",
    dateId: "Maret 2025",
    shortDescription:
      "Exploratory data analysis and visualization of Fear of Missing Out (FOMO) behavior, social media usage patterns, and digital consumption trends.",
    shortDescriptionId:
      "Eksplorasi dan visualisasi data perilaku Fear of Missing Out (FOMO), pola penggunaan media sosial, serta tren konsumsi digital.",
    description:
      "**Analyzed FOMO (Fear of Missing Out) behavioral datasets** to uncover correlations between social media intensity, digital consumption habits, and psychological triggers across demographics.\n\nDesigned visual storytelling and interactive Python analytical charts.",
    descriptionId:
      "**Menganalisis dataset perilaku FOMO (Fear of Missing Out)** untuk mengidentifikasi korelasi antara intensitas penggunaan media sosial, kebiasaan konsumsi digital, dan pemicu psikologis lintas demografi.\n\nMerancang visual storytelling dan grafik analitik interaktif menggunakan Python.",
    highlights: [
      "Exploratory analysis of FOMO indicators and social media engagement patterns.",
      "Visualized behavioral correlations using Matplotlib, Seaborn, and Plotly.",
      "Identified key demographic and usage-frequency drivers behind FOMO tendencies.",
    ],
    highlightsId: [
      "Analisis eksploratif indikator FOMO dan pola keterlibatan media sosial.",
      "Visualisasi korelasi perilaku dengan Matplotlib, Seaborn, dan Plotly.",
      "Identifikasi faktor demografi dan frekuensi penggunaan utama di balik kecenderungan FOMO.",
    ],
    technologies: ["Python", "Exploratory Data Analysis", "Plotly", "Seaborn", "Data Visualization"],
    category: "Data Science & Behavioral Analytics",
    categoryId: "Sains Data & Analitik Perilaku",
    art: "/documentation/evidence-gamesales-eda.png",
    links: {
      demo: "https://drive.google.com/file/d/1gkc08R903gNK8yPVXXCIvV0Nq8n_SIIu/view?usp=sharing",
      source: "https://drive.google.com/drive/folders/1HoJPFZtOs8fSPc6kOV2Gw_VJVbuEE8C5?usp=sharing",
    },
  },
  {
    title: "Cybersecurity Analyst — CEHv12 Simulation & Penetration Testing Lab",
    titleId: "Analis Keamanan Siber — Lab Simulasi CEHv12 & Penetration Testing",
    date: "Jan 2025 – Feb 2025",
    dateId: "Januari 2025 – Februari 2025",
    shortDescription:
      "Complete CEHv12 simulation lab setup featuring Kali Linux, Metasploitable 2, Wireshark sniffing, Ettercap MITM, and SMB/HTTP exploitation.",
    shortDescriptionId:
      "Konfigurasi lab simulasi CEHv12 lengkap dengan Kali Linux, Metasploitable 2, sniffing Wireshark, MITM Ettercap, dan eksploitasi SMB/HTTP.",
    description:
      "**Built and configured a multi-VM CEHv12 cybersecurity simulation lab** integrating Kali Linux, Windows Server 2016, Metasploitable 2, Bee-Box, and Windows XP.\n\nConducted Wireshark packet sniffing, Ettercap Man-In-The-Middle (MITM) simulations, SMB/HTTP vulnerability testing, MailEnable Server setup, and network auditing with Nmap, Responder, and Hydra.",
    descriptionId:
      "**Membangun dan mengonfigurasi lab keamanan sistem informasi CEHv12** berbasis multi-VM: Kali Linux, Windows Server 2016, Metasploitable 2, Bee-Box, dan Windows XP.\n\nMelakukan packet sniffing dengan Wireshark, Man-In-The-Middle (MITM) attack via Ettercap, eksploitasi SMB/HTTP, konfigurasi MailEnable Server, serta simulasi audit jaringan menggunakan Nmap, Netcut, Responder, LC7, dan Hydra.",
    highlights: [
      "Set up multi-VM virtualized cybersecurity testing environment.",
      "Simulated MITM attacks, Wireshark packet capture, and SMB/HTTP protocol audits.",
      "Documented comprehensive CEH-standard security audit findings.",
    ],
    highlightsId: [
      "Setup lab multi-VM virtualisasi keamanan komputer.",
      "Simulasi serangan MITM, sniffing Wireshark, dan audit protokol SMB/HTTP.",
      "Dokumentasi laporan audit keamanan komprehensif standar CEH.",
    ],
    technologies: ["Kali Linux", "Wireshark", "Metasploitable", "Nmap", "Ettercap", "Hydra", "Security Audit"],
    category: "Cybersecurity & Ethical Hacking",
    categoryId: "Keamanan Siber & Ethical Hacking",
    art: "/documentation/evidence-cehv12-lab.png",
    links: {
      source: "https://docs.google.com/document/d/1x4AMjPwvigkpPJOYdpkXjlxQ34oTgVPY/edit?usp=drive_link&ouid=111151647072207250167&rtpof=true&sd=true",
    },
  },
  {
    title: "Virtualization & Server Deployment with Proxmox VE",
    titleId: "Virtualisasi & Deployment Server dengan Proxmox VE",
    date: "Feb 2025 – Mar 2025",
    dateId: "Februari 2025 – Maret 2025",
    shortDescription:
      "Proxmox VE bare-metal hypervisor implementation, Ubuntu Server deployment, static IP routing, DNS setup, and web-based VM management.",
    shortDescriptionId:
      "Implementasi hypervisor Proxmox VE, deployment Ubuntu Server, konfigurasi IP statis, DNS, dan manajemen virtual machine via web browser.",
    description:
      "**Configured a Proxmox VE bare-metal virtualization environment** for Cloud Computing at Universitas Siliwangi.\n\nDeployed Ubuntu Server instances, managed vCPU/RAM resource allocation, configured static IPs & network gateways, set up local DNS resolution, and administered VMs remotely via web console.",
    descriptionId:
      "**Mengonfigurasi lingkungan virtualisasi bare-metal Proxmox VE** pada mata kuliah Cloud Computing Universitas Siliwangi.\n\nMelakukan deployment Ubuntu Server, konfigurasi alokasi resource vCPU/RAM, pengaturan IP statis & gateway jaringan, setup domain name resolution (DNS), dan pemeliharaan VM jarak jauh via browser console.",
    highlights: [
      "Installed and configured Proxmox VE hypervisor.",
      "Managed server virtualization and dynamic resource allocation.",
      "Configured static networking, DNS, and secure web console access.",
    ],
    highlightsId: [
      "Instalasi dan konfigurasi Proxmox VE hypervisor.",
      "Pengelolaan virtualisasi server dan alokasi resource dinamis.",
      "Konfigurasi jaringan statis, DNS, dan akses web console aman.",
    ],
    technologies: ["Proxmox VE", "Ubuntu Server", "VirtualBox", "Linux", "Virtualization"],
    category: "Cloud Infrastructure & Virtualization",
    categoryId: "Infrastruktur Cloud & Virtualisasi",
    art: "/documentation/evidence-proxmox.png",
    links: {
      source: "https://drive.google.com/file/d/1F_5YOyOQ3dJYsbgZvo8cigSDMq_-Q-XX/view?usp=drive_link",
    },
  },
  {
    title: "LAN & WLAN Infrastructure Design for 4-Floor Building",
    titleId: "Desain Infrastruktur Jaringan LAN & WLAN Gedung 4 Lantai",
    date: "Jun 2024 – Aug 2024",
    dateId: "Juni 2024 – Agustus 2024",
    shortDescription:
      "Physical and logical LAN/WLAN network topology design for a 4-floor office building with Cisco Packet Tracer simulation, private IP subnetting, and bandwidth planning.",
    shortDescriptionId:
      "Perancangan topologi jaringan fisik dan logis LAN/WLAN gedung 4 lantai dengan simulasi Cisco Packet Tracer, subnetting IP private, dan alokasi bandwidth.",
    description:
      "**Designed integrated network infrastructure for a 4-floor office building** at Universitas Siliwangi.\n\nFormulated Class-C private IP subnetting schemes, hierarchical star topology with distribution switches and access points, simulated ICMP packet connectivity in Cisco Packet Tracer, and compiled device allocation & bandwidth tables.",
    descriptionId:
      "**Mendesain infrastruktur jaringan terpadu untuk gedung perkantoran 4 lantai** pada tugas Manajemen Jaringan Universitas Siliwangi.\n\nMenyusun skema subnetting IP private kelas C, merancang topologi bintang bertingkat dengan switch distribusi dan access point, melakukan simulasi konektivitas paket ICMP pada Cisco Packet Tracer, serta menyusun tabel alokasi perangkat dan estimasi bandwidth.",
    highlights: [
      "Designed physical and logical LAN/WLAN topology for a 4-floor building.",
      "Engineered private IP subnetting and wireless Access Point placement.",
      "Validated end-to-end connectivity simulations in Cisco Packet Tracer.",
    ],
    highlightsId: [
      "Desain topologi fisik dan logis LAN/WLAN gedung 4 lantai.",
      "Skema subnetting IP private dan konfigurasi Access Point nirkabel.",
      "Simulasi pengujian konektivitas end-to-end dengan Cisco Packet Tracer.",
    ],
    technologies: ["Cisco Packet Tracer", "Computer Networking", "Subnetting", "WLAN", "Switching"],
    category: "Network Engineering & Infrastructure",
    categoryId: "Rekayasa & Infrastruktur Jaringan",
    art: "/documentation/evidence-cisco-topologi.png",
    links: {
      source: "https://drive.google.com/file/d/1JH-ZrEp7easSDM8QoLd6k91tUUbELolo/view?usp=sharing",
    },
  },
  {
    title: "Bootcamp Cyber Security & Penetration Testing Suite (Tasks 1–8) — ID-Networkers",
    titleId: "Bootcamp Cyber Security & Penetration Testing Suite (Tugas 1–8) — ID-Networkers",
    date: "2024 – 2025",
    dateId: "2024 – 2025",
    shortDescription:
      "Comprehensive offensive security suite covering Linux hardening, OverTheWire Bandit wargame (0–34), Nmap/Wireshark packet analysis, Burp Suite, MobSF mobile APK audit, SQLmap injection, and executive audit reports.",
    shortDescriptionId:
      "Rangkaian pengujian keamanan komprehensif mencakup Linux hardening, OverTheWire Bandit (Level 0–34), analisis paket Nmap/Wireshark, Burp Suite, audit APK MobSF, SQLmap, dan laporan audit.",
    description:
      "**Documented comprehensive offensive security research and penetration testing methodologies** spanning Linux system internals, network exploitation, Android reverse engineering, and web application testing across all 8 bootcamp modules.",
    descriptionId:
      "**Mendokumentasikan riset keamanan ofensif dan metodologi penetration testing** mencakup internal sistem Linux, eksploitasi jaringan, reverse engineering Android, serta pengujian keamanan web pada seluruh 8 modul bootcamp.",
    highlights: [
      "Completed and published writeups across all 8 modules including OverTheWire Bandit Levels 0–34.",
      "Conducted Android APK decompilation, static code auditing, and secret detection with MobSF and JADX.",
      "Performed network packet forensics with Wireshark and target enumeration with Nmap.",
      "Executed web vulnerability assessment with Burp Suite and automated SQL injection testing with SQLmap.",
    ],
    highlightsId: [
      "Menyelesaikan dan mempublikasikan laporan seluruh 8 modul (Tugas 1–8) termasuk OverTheWire Bandit Level 0–34.",
      "Melakukan dekompilasi APK Android, audit kode statis, dan deteksi kredensial dengan MobSF & JADX.",
      "Menjalankan forensik paket jaringan dengan Wireshark dan enumerasi target dengan Nmap.",
      "Melaksanakan uji kerentanan web dengan Burp Suite serta uji injeksi SQL otomatis menggunakan SQLmap.",
    ],
    technologies: ["Kali Linux", "Wireshark", "Nmap", "Burp Suite", "MobSF", "JADX", "SQLmap", "Linux Bash", "SSH"],
    category: "Cybersecurity & Reverse Engineering",
    categoryId: "Keamanan Siber & Reverse Engineering",
    art: "/documentation/evidence-idn-pentest.png",
    links: {
      demo: "https://drive.google.com/file/d/1F_C8pvpTqmpOJ2jit3DYZZvqKaup8dqa/view?usp=sharing",
      source: "https://github.com/Rizky-777/Bootcamp-Cyber-Security-Penetration-Testing-ID-Networkers",
    },
  },
  {
    title: "AI Research Assistant with Multi-Agent RAG & Data Analytics",
    titleId: "Asisten Riset AI dengan Multi-Agent RAG & Analitik Data",
    date: "2026",
    dateId: "2026",
    shortDescription:
      "Autonomous AI Research Agent orchestrating deep web search, semantic vector retrieval (Qdrant/Pinecone RAG), and automated analytical summaries built with n8n.",
    shortDescriptionId:
      "Agen riset AI otonom yang mengorkestrasi pencarian web mendalam, temu kembali vektor semantik (Qdrant/Pinecone RAG), dan ringkasan analitik otomatis dengan n8n.",
    description:
      "**Designed an end-to-end autonomous research workflow system** leveraging n8n, LLM tool calling, and Retrieval-Augmented Generation (RAG) for automated data extraction and business intelligence reporting.",
    descriptionId:
      "**Merancang sistem alur kerja riset otonom end-to-end** menggunakan n8n, pemanggilan alat LLM, dan Retrieval-Augmented Generation (RAG) untuk ekstraksi data otomatis dan pelaporan intelijen bisnis.",
    highlights: [
      "Built multi-step autonomous AI agent workflows using n8n and advanced LLM tool calling.",
      "Integrated vector database retrieval (RAG) for multi-document question answering.",
      "Automated research report compilation and multi-format data export.",
    ],
    highlightsId: [
      "Membangun alur kerja agen AI otonom multi-tahap menggunakan n8n dan tool calling LLM.",
      "Mengintegrasikan temu kembali basis data vektor (RAG) untuk tanya-jawab multi-dokumen.",
      "Mengotomatiskan penyusunan laporan riset dan ekspor data multi-format.",
    ],
    technologies: ["n8n", "AI Agents", "RAG", "Vector Search", "Python", "Workflow Automation"],
    category: "AI Business Automation & Agentic Systems",
    categoryId: "Otomasi Bisnis AI & Sistem Agentic",
    art: "/documentation/evidence-n8n-rag.png",
    links: {
      source: "https://github.com/Rizky-777/Project-Ai-researsch-Rag-Dan-Data-Analist",
    },
  },
  {
    title: "Enterprise AI Office Automation — Google Drive & Sheets Integration",
    titleId: "Otomasi Perkantoran AI Enterprise — Integrasi Google Drive & Sheets",
    date: "2026",
    dateId: "2026",
    shortDescription:
      "Industrial business process automation integrating n8n, Google Drive API, Google Sheets API, and generative AI for automated data ingestion and reporting.",
    shortDescriptionId:
      "Otomasi proses bisnis industri mengintegrasikan n8n, Google Drive API, Google Sheets API, dan AI generatif untuk ingesti data dan pelaporan otomatis.",
    description:
      "**Developed an automated enterprise operations pipeline** connecting Google Drive file uploads to Google Sheets data registries with automated schema mapping, OCR extraction, and webhook alerts.",
    descriptionId:
      "**Mengembangkan pipeline operasional enterprise otomatis** yang menghubungkan unggahan Google Drive ke registri Google Sheets dengan pemetaan skema, ekstraksi OCR, dan notifikasi webhook otomatis.",
    highlights: [
      "Engineered automated cloud pipelines connecting Google Drive and Google Sheets APIs.",
      "Integrated generative AI nodes for unstructured text normalization and data extraction.",
      "Delivered real-time error handling, data deduplication, and notification webhooks.",
    ],
    highlightsId: [
      "Membangun pipeline cloud otomatis yang menghubungkan API Google Drive dan Google Sheets.",
      "Mengintegrasikan node AI untuk normalisasi teks dan ekstraksi data terstruktur.",
      "Menghadirkan penanganan error real-time, deduplikasi data, dan notifikasi webhook.",
    ],
    technologies: ["n8n", "Google Workspace API", "Google Sheets API", "Webhooks", "JSON"],
    category: "AI Business Automation & Agentic Systems",
    categoryId: "Otomasi Bisnis AI & Sistem Agentic",
    art: "/documentation/evidence-n8n-sheets.png",
    links: {
      source: "https://github.com/Rizky-777/Project-N8N-Google-drive-dan-sheet",
    },
  },
  {
    title: "Deep Learning Convolutional Neural Network — Image Classification",
    titleId: "Deep Learning Convolutional Neural Network — Klasifikasi Citra",
    date: "2026",
    dateId: "2026",
    shortDescription:
      "High-precision computer vision pipeline built with TensorFlow/Keras achieving >96% validation accuracy with automated data augmentation.",
    shortDescriptionId:
      "Pipeline computer vision presisi tinggi menggunakan TensorFlow/Keras dengan akurasi validasi >96% dan augmentasi data otomatis.",
    description:
      "**Trained and optimized a Deep Convolutional Neural Network (CNN)** for multi-class image classification during the Pijak x IBM SkillsBuild cohort, achieving >96% validation accuracy.",
    descriptionId:
      "**Melatih dan mengoptimasi Deep Convolutional Neural Network (CNN)** untuk klasifikasi citra multi-kelas selama program Pijak × IBM SkillsBuild, mencapai akurasi validasi >96%.",
    highlights: [
      "Engineered multi-layer CNN architecture with TensorFlow and Keras.",
      "Applied real-time image data augmentation preventing model overfitting.",
      "Achieved >96% validation accuracy across multi-class image dataset benchmarks.",
    ],
    highlightsId: [
      "Merancang arsitektur CNN multi-lapisan menggunakan TensorFlow dan Keras.",
      "Menerapkan augmentasi citra real-time untuk mencegah overfitting model.",
      "Mencapai akurasi validasi >96% pada dataset tolok ukur klasifikasi citra.",
    ],
    technologies: ["Python", "Deep Learning", "TensorFlow", "Keras", "Computer Vision", "CNN"],
    category: "Deep Learning & Computer Vision",
    categoryId: "Deep Learning & Visi Komputer",
    art: "/documentation/evidence-deeplearning-animal.png",
    links: {
      demo: "https://drive.google.com/file/d/178uZzFpfxhrtc5myfgnwYVenwHydT8yb/view?usp=sharing",
      source: "https://github.com/Rizky-777/Projek-Deep-Learning-Klasifikasi-Gambar-",
    },
  },
  {
    title: "Banking Customer Segmentation & Classification (Clustering & ML)",
    titleId: "Segmentasi & Klasifikasi Nasabah Perbankan (Clustering & ML)",
    date: "2026",
    dateId: "2026",
    shortDescription:
      "Machine learning project applying K-Means clustering and supervised classification models on banking customer transaction behavior.",
    shortDescriptionId:
      "Proyek machine learning yang menerapkan clustering K-Means dan model klasifikasi terawasi pada perilaku transaksi nasabah perbankan.",
    description:
      "**Developed behavioral customer segmentation and predictive classification models** using banking transaction records, PCA dimensionality reduction, K-Means clustering, and Random Forest classifiers.",
    descriptionId:
      "**Mengembangkan segmentasi perilaku nasabah dan model klasifikasi prediktif** menggunakan data transaksi perbankan, reduksi dimensi PCA, K-Means clustering, serta Random Forest classifier.",
    highlights: [
      "Performed Exploratory Data Analysis (EDA) and outlier handling on financial transaction data.",
      "Identified distinct customer clusters using K-Means and Silhouette evaluation.",
      "Trained supervised classifiers predicting customer segments with high precision.",
    ],
    highlightsId: [
      "Melakukan Exploratory Data Analysis (EDA) dan penanganan outlier pada data transaksi keuangan.",
      "Mengidentifikasi klaster nasabah menggunakan K-Means dan evaluasi Silhouette.",
      "Melatih model klasifikasi terawasi untuk memprediksi segmen nasabah secara presisi.",
    ],
    technologies: ["Python", "Machine Learning", "K-Means", "Scikit-Learn", "Pandas", "Matplotlib"],
    category: "Data Science & Machine Learning",
    categoryId: "Sains Data & Machine Learning",
    art: "/documentation/evidence-clustering.png",
    links: {
      demo: "https://drive.google.com/file/d/1-9p2KJyLAcfDtcx_K8lj33rC0aBBSWiF/view?usp=sharing",
      source: "https://github.com/Rizky-777/Proyek-Clustering-Classification-Pijak",
    },
  },
  {
    title: "DevOps Infrastructure & Server Deployment — PT Sebangku Jaya Abadi",
    titleId: "Infrastruktur DevOps & Deployment Server — PT Sebangku Jaya Abadi",
    date: "2025",
    dateId: "2025",
    shortDescription:
      "DevOps deployment pipeline, Docker containerization, and server administration tasks for PT Sebangku Jaya Abadi internship assignment.",
    shortDescriptionId:
      "Pipeline deployment DevOps, kontainerisasi Docker, dan administrasi server untuk penugasan PT Sebangku Jaya Abadi.",
    description:
      "**Engineered containerized deployment workflows** using Docker, Node.js, and Linux system services with automated environment configuration, reverse proxy routing, and server health checks.",
    descriptionId:
      "**Merancang alur kerja deployment terkontainerisasi** menggunakan Docker, Node.js, dan layanan Linux dengan konfigurasi lingkungan otomatis, routing reverse proxy, serta pemantauan kesehatan server.",
    highlights: [
      "Configured Docker containers and microservices deployment environments.",
      "Set up reverse proxy routing and server monitoring scripts.",
      "Documented deployment procedures and infrastructure specifications.",
    ],
    highlightsId: [
      "Mengonfigurasi kontainer Docker dan lingkungan deployment microservices.",
      "Menyiapkan routing reverse proxy dan skrip pemantauan server.",
      "Mendokumentasikan prosedur deployment serta spesifikasi infrastruktur.",
    ],
    technologies: ["DevOps", "Docker", "Node.js", "JavaScript", "Linux", "CI/CD"],
    category: "DevOps & Cloud Infrastructure",
    categoryId: "DevOps & Infrastruktur Cloud",
    art: "/documentation/evidence-sebangku-devops.png",
    links: {
      source: "https://github.com/Rizky-777/sebangku-Rizky-Maulana-Harahap",
    },
  },
];

export const experience = [
  {
    type: "Work",
    typeId: "Kerja",
    organization: "PT Humala Giat Mandiri",
    role: "Lead System Developer, Data Operations & QA Tester",
    roleId: "Lead System Developer, Manajemen Data & QA Tester",
    date: "May 2026 – Nov 2026",
    dateId: "Mei 2026 – Nov 2026",
    location: "Bekasi, Jawa Barat",
    details: [
      "Led end-to-end engineering of the company's Fleet Monitoring System for 10–15 daily industrial distribution trucks using Laravel 12, Filament v3, and MySQL.",
      "Engineered automated 500-meter radius geofencing powered by the Haversine Algorithm, slashing delivery reporting delays from 65% to 0%.",
      "Managed fleet operational data cleaning, KPI dashboard development, and structured operational report templates.",
      "Executed full QA testing cycle (UAT, Black-Box Testing, Equivalence Partitioning, Boundary Value Analysis, Playwright E2E) using RAD methodology.",
    ],
    detailsId: [
      "Memimpin perancangan dan pengembangan Fleet Monitoring System untuk 10–15 armada truk distribusi harian menggunakan Laravel 12, Filament v3, dan MySQL.",
      "Mengimplementasikan geofencing otomatis radius 500 meter berbasis Algoritma Haversine, memangkas keterlambatan pelaporan supir dari 65% menjadi 0%.",
      "Mengelola pembersihan data operasional armada, penyusunan dashboard kinerja KPI, dan pembuatan template laporan operasional terstruktur.",
      "Melaksanakan siklus pengujian QA penuh (UAT, Black-Box Testing, Equivalence Partitioning, Boundary Value Analysis, Playwright E2E) dengan metodologi RAD.",
    ],
  },
  {
    type: "Work",
    typeId: "Program Industri",
    organization: "Pijak × IBM SkillsBuild (Career Preparation Program PJK-GM041)",
    role: "AI Engineering Cohort & Lead MLOps Engineer",
    roleId: "Peserta AI Engineering & Lead MLOps Engineer",
    date: "Feb 2026 – Jul 2026",
    dateId: "Feb 2026 – Jul 2026",
    location: "Jakarta Selatan / Remote",
    details: [
      "Completed 900+ hours of structured training in Machine Learning, Deep Learning, Computer Vision, NLP, and enterprise MLOps.",
      "Trained vision classification models (>96% accuracy) and multilingual NLP sentiment analysis with 93.78% accuracy.",
      "Built full-lifecycle MLOps architecture using MLflow Autolog, GitHub Actions CI/CD, and Prometheus/Grafana monitoring.",
    ],
    detailsId: [
      "Menyelesaikan 900+ jam pelatihan terstruktur bidang Machine Learning, Deep Learning, Computer Vision, NLP, dan MLOps skala enterprise.",
      "Melatih model klasifikasi citra (>96% akurasi) serta modul analisis sentimen NLP multibahasa dengan akurasi 93.78%.",
      "Membangun arsitektur MLOps siklus penuh menggunakan MLflow Autolog, CI/CD GitHub Actions, serta pemantauan Prometheus & Grafana.",
    ],
  },
  {
    type: "Work",
    typeId: "Program Industri",
    organization: "Samsung Electronics Indonesia (Samsung Innovation Campus Batch 7)",
    role: "Cohort Participant & Mobile Software Developer",
    roleId: "Peserta Cohort & Pengembang Aplikasi Mobile",
    date: "Aug 2025 – Jan 2026",
    dateId: "Agu 2025 – Jan 2026",
    location: "Indonesia / Remote",
    details: [
      "Completed 300+ hours of intensive software engineering, algorithms, AI, and applied mobile product design.",
      "Engineered PlantCare mobile platform using React Native (TypeScript) with Google Gemini AI API integration.",
      "Built high-performance microservices backend using Encore.ts and PostgreSQL for real-time data telemetry.",
    ],
    detailsId: [
      "Menuntaskan 300+ jam pelatihan intensif rekayasa perangkat lunak, algoritma, AI, dan perancangan produk mobile terapan.",
      "Merancang aplikasi mobile PlantCare menggunakan React Native (TypeScript) terintegrasi dengan Google Gemini AI API.",
      "Membangun arsitektur backend microservices berperforma tinggi menggunakan Encore.ts dan PostgreSQL untuk telemetri real-time.",
    ],
  },
  {
    type: "Work",
    typeId: "Magang",
    organization: "Brighton Real Estate (Brighton Paradise Bisnis Unit PD 04)",
    role: "Intern Data Manager & Digital Operations",
    roleId: "Intern Data Manager & Operasional Digital",
    date: "Jun 2025 – Sep 2025",
    dateId: "Jun 2025 – Sep 2025",
    location: "Denpasar / Remote",
    details: [
      "Achieved Performance Evaluation Score of 97.86 / 100 (Grade A+ / Sangat Memuaskan) with perfect 100 scores in Job Mastery and Initiative.",
      "Awarded official Recommendation Letter (No: 001/DM/BRBP-04/9/2025) signed by Business Manager Copernicus Ivanojulio, ST, C.CT.",
      "Streamlined property data processing and listing conversions for Brighton Apps, consistently exceeding daily operational targets.",
    ],
    detailsId: [
      "Meraih Nilai Evaluasi Kinerja 97.86 / 100 (Predikat Sangat Memuaskan / A+) dengan skor sempurna 100 pada Penguasaan Materi dan Inisiatif Kerja.",
      "Menerima Surat Rekomendasi Kerja Resmi (No: 001/DM/BRBP-04/9/2025) yang ditandatangani oleh Business Manager Copernicus Ivanojulio, ST, C.CT.",
      "Mengelola pembersihan, validasi, dan konversi database properti ke Brighton Apps secara konsisten melampaui target harian.",
    ],
  },
  {
    type: "Work",
    typeId: "Magang",
    organization: "PT Gudha Pranahara",
    role: "Intern Graphic Design & Digital Marketing",
    roleId: "Intern Desain Grafis & Digital Marketing",
    date: "May 2025 – Jul 2025",
    dateId: "Mei 2025 – Jul 2025",
    location: "Sukaluyu, Cibeunying Kaler, Kota Bandung, Jawa Barat",
    details: [
      "Designed digital marketing promotional visuals, marketing campaigns, and client presentation infographics adhering to brand guidelines.",
      "Managed social media visual content layouts, ensuring cohesive visual identity and brand messaging across all distribution channels.",
      "Collaborated with creative and marketing teams to formulate engaging digital design assets and promotional collaterals.",
    ],
    detailsId: [
      "Merancang materi visual promosi digital, grafis kampanye pemasaran, dan infografis presentasi klien sesuai panduan merek.",
      "Mengelola tata letak konten visual media sosial guna menjaga konsistensi identitas visual di seluruh kanal distribusi.",
      "Berkolaborasi dengan tim kreatif dan pemasaran dalam menyusun aset desain digital serta materi promosi.",
    ],
  },
  {
    type: "Work",
    typeId: "Pelatihan & Audit",
    organization: "ID-Networkers (PT Integrasi Data Nusantara)",
    role: "Cyber Security & Penetration Testing Specialist",
    roleId: "Spesialis Keamanan Siber & Penetration Testing",
    date: "Jan 2026 – Feb 2026",
    dateId: "Jan 2026 – Feb 2026",
    location: "Jakarta / Remote",
    details: [
      "Conducted comprehensive web application security testing covering OWASP Top 10 vulnerabilities (SQLi, XSS, CSRF, IDOR).",
      "Performed mobile application penetration testing and Android APK decompilation using JADX and Apktool.",
      "Executed network protocol analysis and packet inspection using Wireshark, Nmap, and Burp Suite proxy routing.",
    ],
    detailsId: [
      "Melakukan pengujian keamanan aplikasi web secara menyeluruh mencakup kerentanan OWASP Top 10 (SQLi, XSS, CSRF, IDOR).",
      "Melaksanakan uji penetrasi aplikasi mobile serta dekompilasi APK Android menggunakan JADX, MobSF, dan Apktool.",
      "Menjalankan analisis protokol jaringan dan inspeksi paket data menggunakan Wireshark, Nmap, dan Burp Suite.",
    ],
  },
  {
    type: "Academic",
    typeId: "Akademik",
    organization: "Universitas Siliwangi",
    role: "Laboratory Teaching Assistant & Graduate Researcher",
    roleId: "Asisten Praktikum Laboratorium & Peneliti",
    date: "2023 – 2025",
    dateId: "2023 – 2025",
    location: "Tasikmalaya, Jawa Barat",
    details: [
      "Assisted laboratory sessions in Web Programming, Database Systems, and Object-Oriented Programming for 100+ students.",
      "Mentored student project teams in developing full-stack web applications and implementing SQL database normalization.",
      "Published applied machine learning research in Jurnal Ilmiah Teknologi Informasi Terapan (JITET) Sinta 5.",
    ],
    detailsId: [
      "Mendampingi praktikum Pemrograman Web, Sistem Basis Data, dan Pemrograman Berorientasi Objek untuk 100+ mahasiswa.",
      "Membimbing tim proyek mahasiswa dalam membangun aplikasi web dan menerapkan normalisasi basis data SQL.",
      "Mempublikasikan riset terapan machine learning pada Jurnal Ilmiah Teknologi Informasi Terapan (JITET) Terakreditasi Sinta 5.",
    ],
  },
  {
    type: "Work",
    typeId: "Magang",
    organization: "PT Epson Indonesia",
    role: "Intern Technical Support & Industrial Maintenance",
    roleId: "Intern Dukungan Teknis & Pemeliharaan Industri",
    date: "Jan 2020 – Mar 2020",
    dateId: "Jan 2020 – Mar 2020",
    location: "Kawasan Industri EJIP, Cikarang, Bekasi",
    details: [
      "Conducted routine preventive maintenance and technical troubleshooting on industrial precision cooling machinery and HVAC units.",
      "Assisted senior technicians in diagnosing mechanical and electrical cooling system disturbances, ensuring optimal equipment uptime.",
      "Prepared periodic maintenance service logs complying with industrial manufacturing operating standards.",
    ],
    detailsId: [
      "Melakukan pemeliharaan preventif rutin dan troubleshooting teknis pada mesin pendingin industri presisi serta unit HVAC.",
      "Membantu teknisi senior dalam mendiagnosis gangguan sistem pendingin mekanikal dan kelistrikan guna menjaga keandalan produksi.",
      "Menyusun log servis pemeliharaan berkala sesuai standar operasional manufaktur industri.",
    ],
  },
  {
    type: "Work",
    typeId: "Magang",
    organization: "PLN (Perusahaan Listrik Negara)",
    role: "Intern Electrical Infrastructure Technician",
    roleId: "Intern Teknisi Infrastruktur Kelistrikan",
    date: "Aug 2019 – Oct 2019",
    dateId: "Agu 2019 – Okt 2019",
    location: "Bekasi, Jawa Barat",
    details: [
      "Participated in the installation, safety inspections, and preventive maintenance of low-voltage electrical distribution systems under senior engineer supervision.",
      "Gained hands-on field experience in circuit breaker maintenance, earthing/grounding verification, and distribution panel troubleshooting.",
      "Strictly adhered to occupational safety and health (K3) regulations for electrical infrastructure.",
    ],
    detailsId: [
      "Berpartisipasi dalam instalasi, inspeksi keselamatan, dan pemeliharaan preventif sistem distribusi listrik tegangan rendah di bawah supervisi teknisi senior.",
      "Memperoleh pengalaman lapangan dalam pemeliharaan circuit breaker, verifikasi grounding, dan troubleshooting panel distribusi.",
      "Menerapkan standar Keselamatan dan Kesehatan Kerja (K3) ketenagalistrikan secara ketat.",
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
    "Published Scientific Paper (Sinta 5)",
    "Jurnal Ilmiah Teknologi Informasi Terapan (JITET)",
    "JITET · Universitas Lampung (Sinta 5)",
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
    nameId: "Tes Kemampuan Bahasa Inggris (TELP) — Band Score 443",
    issuer: "Siliwangi University Language Centre",
    date: "Apr 2026",
    dateId: "Apr 2026",
    tag: "English Proficiency",
    tagId: "Kemampuan Bahasa Inggris",
    description:
      "Official TELP certificate (No: 043868SULCUN58766RIZ) with Overall Band Score 443 — Listening 45, Structure & Written Expression 42, Reading Comprehension 46. Valid until April 2028.",
    descriptionId:
      "Sertifikat resmi TELP (No: 043868SULCUN58766RIZ) dengan Overall Band Score 443 — Listening 45, Structure & Written Expression 42, Reading Comprehension 46. Berlaku hingga April 2028.",
    credential: "/certificates/cert-telp-unsil.webp",
    verifyUrl: "https://drive.google.com/file/d/1ICN0AaUilBWeMsoFt11gcOvU4pB83UQm/view?usp=sharing",
  },
  {
    name: "Cyber Security Penetration Testing Bootcamp",
    nameId: "Bootcamp Cyber Security & Penetration Testing",
    issuer: "ID-Networkers (PT Integrasi Data Nusantara)",
    date: "Feb 2026",
    tag: "Cybersecurity / Pentest",
    tagId: "Keamanan Siber / Pentest",
    description:
      "Comprehensive offensive security bootcamp and practical examination covering web application penetration testing, OWASP Top 10 vulnerabilities, privilege escalation, and network reconnaissance.",
    descriptionId:
      "Pelatihan dan ujian praktik keamanan siber ofensif komprehensif mencakup pengujian penetrasi web, kerentanan OWASP Top 10, eskalasi hak akses, dan pengintaian jaringan.",
    credential: "/certificates/cert-idn-penetration-testing.webp",
    verifyUrl: "https://drive.google.com/file/d/1F_C8pvpTqmpOJ2jit3DYZZvqKaup8dqa/view?usp=sharing",
  },
  {
    name: "Work Recommendation Letter & 97.86/100 Evaluation",
    nameId: "Surat Rekomendasi Kerja & Evaluasi 97.86/100",
    issuer: "Brighton Real Estate (Unit PD 04)",
    date: "Sep 2025",
    tag: "Professional / Industry",
    tagId: "Profesional / Industri",
    description:
      "Official work recommendation letter (No: 001/DM/BRBP-04/9/2025) and stellar 97.86/100 internship evaluation score awarded by Copernicus Ivanojulio, ST, C.CT.",
    descriptionId:
      "Surat rekomendasi kerja resmi (No: 001/DM/BRBP-04/9/2025) dan nilai evaluasi kinerja magang istimewa 97.86/100 yang diberikan oleh Copernicus Ivanojulio, ST, C.CT.",
    credential: "/certificates/brighton-rekomendasi.png",
    verifyUrl: "https://drive.google.com/file/d/1MxibRl5NqOGUtlBOk7PK_lxEAmTDRd_A/view?usp=sharing",
  },
  {
    name: "Test Automation & Quality Engineering Specialization",
    nameId: "Spesialisasi Test Automation & Quality Engineering",
    issuer: "Test Automation University / Applitools",
    date: "2024",
    tag: "QA / Automation",
    tagId: "QA / Otomatisasi",
    description:
      "Comprehensive automation engineering certification across Mocha JS test framework, Chai assertions, Web Element Locator strategies, and Appium mobile automation.",
    descriptionId:
      "Sertifikasi rekayasa otomatisasi pengujian mencakup framework Mocha JS, assertion Chai, strategi Web Element Locator, serta otomatisasi mobile Appium (Nilai 100).",
    credential: "/certificates/cert-tau-automation.jpg",
    verifyUrl: "https://testautomationu.applitools.com/certificate/?id=343b439d",
  },
  {
    name: "Samsung Innovation Campus Batch 7 — Code Kickstart: Python & AI",
    nameId: "Samsung Innovation Campus Batch 7 — Python & AI",
    issuer: "Samsung Electronics Indonesia",
    date: "Oct 2025",
    dateId: "Okt 2025",
    tag: "Samsung / AI",
    tagId: "Samsung / AI",
    description:
      "Official certificate (No: 1454/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026) achieving final score 97.00 across Python programming, algorithms, and AI fundamentals.",
    descriptionId:
      "Sertifikat resmi (No: 1454/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026) dengan nilai akhir 97.00 mencakup pemrograman Python, algoritma, dan dasar kecerdasan buatan.",
    credential: "/certificates/cert-samsung-ai.webp",
    verifyUrl: "https://drive.google.com/file/d/1Pujt1tn8vDDk3oxP3yrgFo_AzgrYdXdZ/view?usp=sharing",
  },
  {
    name: "PIJAK AI Engineer Program — Full Graduate (Capstone 96)",
    nameId: "Program PIJAK AI Engineer — Lulus Penuh (Capstone 96)",
    issuer: "Pijar × IBM SkillsBuild × Dicoding",
    date: "Jul 2026",
    tag: "IBM / AI Engineer",
    tagId: "IBM / AI Engineer",
    description:
      "Full graduate credential (No: PIJAK/GRAD/XXVI-07/APC313D6Y0022) with 900+ structured curriculum hours, achieving Capstone Project score 96/100.",
    descriptionId:
      "Kredensial kelulusan penuh (No: PIJAK/GRAD/XXVI-07/APC313D6Y0022) dengan 900+ jam kurikulum terstruktur dan nilai Proyek Akhir Capstone 96/100.",
    credential: "/certificates/cert-dicoding-pijak-grad.webp",
    verifyUrl: "https://drive.google.com/file/d/1-Xo_686e8yIMQ3uIX2_c_sqO7DOLp82m/view?usp=sharing",
  },
  {
    name: "AWS Educate — Introduction to Generative AI",
    nameId: "AWS Educate — Pengantar Generative AI",
    issuer: "Amazon Web Services",
    date: "2024",
    tag: "AWS / GenAI",
    tagId: "AWS / GenAI",
    description:
      "Verified digital badge for foundational generative AI architectures, LLM prompt engineering, transformer models, and AWS cloud AI deployment.",
    descriptionId:
      "Lencana digital terverifikasi untuk fondasi arsitektur generative AI, rekayasa prompt LLM, model transformer, dan deployment AI di AWS Cloud (Nilai 100).",
    credential: "/certificates/aws-educate-generative-ai.webp",
    verifyUrl: "https://www.credly.com/badges/89003619-0b25-47eb-a42b-42fe05123f8a/public_url",
  },
  {
    name: "ISC2 Candidate — Certified in Cybersecurity",
    nameId: "Kandidat ISC2 — Certified in Cybersecurity",
    issuer: "ISC2 (International Information System Security)",
    date: "2024",
    tag: "Cybersecurity / ISC2",
    tagId: "Keamanan Siber / ISC2",
    description:
      "Global cybersecurity professional credential covering security principles, business continuity, disaster recovery, access control concepts, and network security.",
    descriptionId:
      "Kredensial profesional keamanan siber global mencakup prinsip keamanan, kontinuitas bisnis, pemulihan bencana, kontrol akses, dan keamanan jaringan (Nilai 100).",
    credential: "/certificates/cert-isc2-cybersecurity.webp",
    verifyUrl: "https://www.credly.com/badges/0b78d3b8-c59f-4937-bb5a-4f78b65aa8c6/public_url",
  },
  {
    name: "IBM SkillsBuild: Career Management Essentials",
    nameId: "IBM SkillsBuild: Esensi Manajemen Karier",
    issuer: "IBM",
    date: "2025",
    tag: "IBM / SkillsBuild",
    tagId: "IBM / SkillsBuild",
    description:
      "Professional credential recognized by IBM validating workplace readiness, career roadmap planning, professional networking, and technical portfolio development.",
    descriptionId:
      "Kredensial profesional resmi dari IBM yang memvalidasi kesiapan kerja industri, perencanaan karier, jejaring profesional, dan pengembangan portofolio teknis (Nilai 100).",
    credential: "/certificates/cert-ibm-skillsbuild.webp",
    verifyUrl: "https://drive.google.com/drive/folders/1nIno0Hsg2MJAh6_x9tlJMllm9ZudXha4?usp=drive_link",
  },
  {
    name: "Orbit Future Academy — Digital Transformation & Climate Tech",
    nameId: "Orbit Future Academy — Transformasi Digital & Teknologi Iklim",
    issuer: "Orbit Future Academy (Dr.-Ing. Ilham Habibie)",
    date: "Jul 2025",
    tag: "Orbit Academy",
    tagId: "Orbit Academy",
    description:
      "Specialized training in Digital Transformation for ASEAN People and Digital Technology for Climate Change signed by Dr.-Ing. Ilham Habibie, M.B.A.",
    descriptionId:
      "Pelatihan khusus Transformasi Digital untuk Masyarakat ASEAN dan Teknologi Digital untuk Perubahan Iklim, ditandatangani oleh Dr.-Ing. Ilham Habibie, M.B.A.",
    credential: "/certificates/cert-orbit-digital-transformation.webp",
    verifyUrl: "https://drive.google.com/drive/folders/1TSaxu1arYS3Zr8dsd3w5zraQgRY_2DNQ?usp=sharing",
  },
  {
    name: "Building Machine Learning Systems (Production MLOps)",
    nameId: "Membangun Sistem Machine Learning (Production MLOps)",
    issuer: "Dicoding Indonesia",
    date: "2026",
    tag: "MLOps / Production",
    tagId: "MLOps / Produksi",
    description:
      "End-to-end Machine Learning systems engineering covering MLflow tracking, GitHub Actions CI/CD automation, Prometheus exporter, and Grafana monitoring.",
    descriptionId:
      "Rekayasa sistem Machine Learning end-to-end mencakup pelacakan MLflow, otomatisasi CI/CD GitHub Actions, Prometheus exporter, dan pemantauan Grafana (Nilai 100).",
    credential: "/certificates/cert-dicoding-membangun-sistem-ml.webp",
    verifyUrl: "https://www.dicoding.com/certificates/MEPJOGLKLZ3V",
  },
  {
    name: "Git Fundamentals with GitHub",
    nameId: "Belajar Dasar Git dengan GitHub",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "DevOps / Git",
    tagId: "DevOps / Git",
    description:
      "Professional version control certification covering Git repository workflows, branch management, merge conflict resolution, and GitHub collaboration.",
    descriptionId:
      "Sertifikasi kontrol versi profesional mencakup alur kerja repositori Git, manajemen branch, penyelesaian konflik merge, dan kolaborasi GitHub.",
    credential: "/certificates/cert-dicoding-git.webp",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ0YQ85NX65",
  },
  {
    name: "Getting Started with Python Programming",
    nameId: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "Programming / Python",
    tagId: "Pemrograman / Python",
    description:
      "Core Python programming certification covering data types, control flow, object-oriented programming, data structures, and standard libraries.",
    descriptionId:
      "Sertifikasi dasar pemrograman Python mencakup tipe data, alur kontrol, pemrograman berorientasi objek (OOP), struktur data, dan pustaka standar.",
    credential: "/certificates/cert-dicoding-python.webp",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ05KVONX65",
  },
  {
    name: "Machine Learning for Beginners",
    nameId: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "AI / ML",
    tagId: "AI / ML",
    description:
      "Practical machine learning certification covering data preparation, supervised/unsupervised algorithms, evaluation metrics, and model deployment.",
    descriptionId:
      "Sertifikasi machine learning praktis mencakup persiapan data, algoritma supervised/unsupervised, metrik evaluasi model, dan deployment dasar.",
    credential: "/certificates/cert-dicoding-ml-pemula.webp",
    verifyUrl: "https://www.dicoding.com/certificates/81P2O700NZOY",
  },
  {
    name: "Deep Learning Fundamentals",
    nameId: "Belajar Fundamental Deep Learning",
    issuer: "Dicoding Indonesia",
    date: "2025",
    tag: "AI / Deep Learning",
    tagId: "AI / Deep Learning",
    description:
      "Comprehensive deep learning certification covering neural networks, CNN computer vision architectures, RNN/LSTM sequence models, and TensorFlow implementation.",
    descriptionId:
      "Sertifikasi deep learning komprehensif mencakup jaringan saraf tiruan, arsitektur CNN computer vision, model sekuensial RNN/LSTM, dan implementasi TensorFlow.",
    credential: "/certificates/cert-dicoding-deep-learning.webp",
    verifyUrl: "https://www.dicoding.com/certificates/L4PQ9QGD2PO1",
  },
  {
    name: "Artificial Intelligence Fundamentals",
    nameId: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "AI / Foundations",
    tagId: "AI / Dasar",
    description:
      "Foundations of Artificial Intelligence covering search algorithms, knowledge representation, expert systems, and modern AI development paradigms.",
    descriptionId:
      "Dasar-dasar Kecerdasan Buatan mencakup algoritma pencarian, representasi pengetahuan, sistem pakar, dan paradigma pengembangan AI modern.",
    credential: "/certificates/cert-dicoding-belajar-dasar-ai.webp",
    verifyUrl: "https://www.dicoding.com/certificates/RVZK0LQ0OZD5",
  },
  {
    name: "Introduction to Programming Logic 101",
    nameId: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "Computer Science",
    tagId: "Ilmu Komputer",
    description:
      "Algorithmic thinking and software logic fundamentals, control structures, computational problem solving, and flowchart design.",
    descriptionId:
      "Fundamental berpikir algoritmik dan logika perangkat lunak, struktur kontrol, pemecahan masalah komputasional, dan perancangan diagram alir.",
    credential: "/certificates/cert-dicoding-logic-101.webp",
    verifyUrl: "https://www.dicoding.com/certificates/QLZ99R03MZ5D",
  },
  {
    name: "Software Development Starter Basics",
    nameId: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
    issuer: "Dicoding Indonesia",
    date: "2024",
    tag: "Software Engineering",
    tagId: "Rekayasa Perangkat Lunak",
    description:
      "Software development methodology, computer architecture essentials, data structures, and developer toolchain mastery.",
    descriptionId:
      "Metodologi pengembangan perangkat lunak, dasar arsitektur komputer, struktur data, dan penguasaan perangkat kerja pengembang.",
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
