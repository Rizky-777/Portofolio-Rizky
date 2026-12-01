export interface DocumentationItem {
  id: string;
  category: {
    en: string;
    id: string;
  };
  title: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
  image: string;
  date: string;
  tag: string;
  link?: string;
}

export const documentationItems: readonly DocumentationItem[] = [
  {
    id: "hgm-dashboard",
    category: {
      en: "Fleet Telemetry & Real-Time Monitoring",
      id: "Telemetri Armada & Monitoring Real-Time",
    },
    title: {
      en: "Dashboard Monitoring Armada Real-Time — PT Humala Giat Mandiri",
      id: "Dashboard Monitoring Armada Real-Time — PT Humala Giat Mandiri",
    },
    description: {
      en: "Real-time fleet monitoring system tracking 10–15 daily distribution trucks with Leaflet map visualization, 500m Haversine geofencing, and automated driver arrival detection.",
      id: "Sistem monitoring armada real-time melacak 10–15 truk distribusi harian dengan visualisasi peta Leaflet, 500m geofencing Haversine, dan deteksi kedatangan otomatis.",
    },
    image: "/documentation/evidence-hgm-dashboard.png",
    date: "2026",
    tag: "Laravel 12 & Leaflet",
    link: "https://skripsi-rizkym.wasmer.app/hgm-masuk/login",
  },
  {
    id: "hgm-sidang-skripsi",
    category: {
      en: "Graduate Thesis Defense & Academic Verification",
      id: "Ujian Sidang Skripsi S1 & Verifikasi Akademik",
    },
    title: {
      en: "Dokumentasi Sidang Skripsi S1 — PT Humala Giat Mandiri",
      id: "Dokumentasi Sidang Skripsi S1 — PT Humala Giat Mandiri",
    },
    description: {
      en: "Official thesis defense presentation: 'Rancang Bangun Fleet Monitoring System Berbasis Web Menggunakan Algoritma Haversine untuk Mendukung Pemantauan Armada Logistik di PT Humala Giat Mandiri' by Rizky Maulana Harahap (227007098).",
      id: "Presentasi ujian sidang skripsi resmi: 'Rancang Bangun Fleet Monitoring System Berbasis Web Menggunakan Algoritma Haversine untuk Mendukung Pemantauan Armada Logistik di PT Humala Giat Mandiri' oleh Rizky Maulana Harahap (227007098).",
    },
    image: "/documentation/evidence-hgm-sidang.png",
    date: "2026",
    tag: "Skripsi S1 Unsil",
    link: "https://drive.google.com/file/d/1xh6lvRUE5A8XFyUaWlQAAglf2ZJ2HPd7/view?usp=sharing",
  },
  {
    id: "rekomendasi-msib-2333",
    category: {
      en: "Academic Endorsement & Campus Recommendation",
      id: "Rekomendasi Akademik & Verifikasi Kampus",
    },
    title: {
      en: "Surat Rekomendasi MSIB (No. 2333/UN39.11/KM.01.00/2024) — Universitas Siliwangi",
      id: "Surat Rekomendasi MSIB (No. 2333/UN39.11/KM.01.00/2024) — Universitas Siliwangi",
    },
    description: {
      en: "Official campus recommendation letter for Magang Studi Independen Bersertifikat (MSIB) issued by Wakil Rektor Bidang Akademik Universitas Siliwangi for Rizky Maulana Harahap (NPM 227007098).",
      id: "Surat rekomendasi resmi program Magang dan Studi Independen Bersertifikat (MSIB) yang diterbitkan oleh Wakil Rektor Bidang Akademik Universitas Siliwangi untuk Rizky Maulana Harahap (NPM 227007098).",
    },
    image: "/documentation/evidence-rekomendasi-msib-2333.png",
    date: "2024",
    tag: "Surat Rekomendasi MSIB No. 2333",
    link: "https://drive.google.com/file/d/1CU_Q1OgO0Gh6M9MSIh10mohpgIQbiPF5/view?usp=sharing",
  },
  {
    id: "recsys-web-flask",
    category: {
      en: "Machine Learning & Scientific Publication",
      id: "Machine Learning & Publikasi Ilmiah",
    },
    title: {
      en: "Antarmuka Web Recommender System Film — Publikasi Jurnal JITET",
      id: "Antarmuka Web Recommender System Film — Publikasi Jurnal JITET",
    },
    description: {
      en: "Interactive Python Flask web interface recommending movies based on plot overviews utilizing Content-Based Filtering, peer-reviewed and published in Jurnal JITET (SINTA 5).",
      id: "Antarmuka web interaktif Python Flask merekomendasikan film berdasarkan sinopsis menggunakan Content-Based Filtering, diterbitkan di Jurnal Ilmiah JITET (SINTA 5).",
    },
    image: "/documentation/evidence-jurnal-recsys-web.png",
    date: "2025",
    tag: "Flask & Scikit-learn",
    link: "https://github.com/Rizky-777/Flask-Movie-Recommendation-JITET",
  },
  {
    id: "recsys-tfidf-diagram",
    category: {
      en: "Algorithm Architecture & Vector Mathematics",
      id: "Arsitektur Algoritma & Matematika Vektor",
    },
    title: {
      en: "Diagram Alur Arsitektur TF-IDF & Cosine Similarity — JITET",
      id: "Diagram Alur Arsitektur TF-IDF & Cosine Similarity — JITET",
    },
    description: {
      en: "Architectural pipeline of text vectorization with Term Frequency-Inverse Document Frequency (TF-IDF) and geometric angle Cosine Similarity calculation for movie discovery.",
      id: "Alur arsitektur vektorisasi teks dengan TF-IDF dan kalkulasi sudut geometris Cosine Similarity untuk sistem temu kembali rekomendasi film.",
    },
    image: "/documentation/evidence-jurnal-recsys-diagram.png",
    date: "2025",
    tag: "JITET Sinta 5",
    link: "https://journal.eng.unila.ac.id/index.php/jitet/article/view/6577",
  },
  {
    id: "nlp-sentiment-komentar",
    category: {
      en: "Natural Language Processing & Data Pipeline",
      id: "Natural Language Processing & Analisis Data",
    },
    title: {
      en: "Dataset & Analisis Sentimen Komentar YouTube — IBM Pijak",
      id: "Dataset & Analisis Sentimen Komentar YouTube — IBM Pijak",
    },
    description: {
      en: "Multilingual text processing pipeline categorizing positive and negative consumer sentiments on YouTube comments using TF-IDF and LinearSVC achieving 93.78% accuracy.",
      id: "Pipeline pemrosesan teks multibahasa mengklasifikasikan sentimen positif dan negatif komentar YouTube dengan TF-IDF dan LinearSVC akurasi 93.78%.",
    },
    image: "/documentation/evidence-nlp-komentar.png",
    date: "2026",
    tag: "LinearSVC 93.78%",
    link: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak",
  },
  {
    id: "mlops-grafana-telemetry",
    category: {
      en: "Production MLOps & Observability Dashboard",
      id: "Observabilitas & Telemetri Produksi MLOps",
    },
    title: {
      en: "Dashboard Telemetri Prometheus & Grafana Live Monitoring",
      id: "Dashboard Telemetri Prometheus & Grafana Live Monitoring",
    },
    description: {
      en: "End-to-end production monitoring capturing model request volume, error rates, sub-300ms inference latency, CPU utilization, and RAM usage with proactive alerting.",
      id: "Sistem monitoring produksi melacak volume request model, error rate, latensi inferensi <300ms, utilisasi CPU, dan memori RAM dengan notifikasi peringatan otomatis.",
    },
    image: "/documentation/evidence-grafana-telemetry.png",
    date: "2026",
    tag: "Prometheus & Grafana",
    link: "https://github.com/Rizky-777/Eksperimen_SML_Rizky-Maulana-Harahap",
  },
  {
    id: "mlops-mlflow-tracking",
    category: {
      en: "Machine Learning Lifecycle & Experiment Tracking",
      id: "Manajemen Siklus Hidup & Pelacakan Model ML",
    },
    title: {
      en: "MLflow Experiment Tracking & Model Artifact Registry",
      id: "Pelacakan Eksperimen MLflow & Registrasi Model",
    },
    description: {
      en: "Automated ML lifecycle tracking logging hyperparameters, cross-validation metrics, and model binaries for financial credit scoring classifiers via MLflow Autolog.",
      id: "Pelacakan siklus hidup ML otomatis mencatat hiperparameter, metrik evaluasi k-fold, dan artifak biner model Credit Scoring via MLflow Autolog.",
    },
    image: "/documentation/evidence-mlflow-dashboard.png",
    date: "2026",
    tag: "MLflow Autolog",
    link: "https://github.com/Rizky-777/Workflow-CI",
  },
  {
    id: "perpustakaan-dashboard",
    category: {
      en: "Circulation Management & Web Architecture",
      id: "Sistem Sirkulasi & Arsitektur Web",
    },
    title: {
      en: "Dashboard Sistem Informasi Perpustakaan Cakrawala — UJK BNSP",
      id: "Dashboard Sistem Informasi Perpustakaan Cakrawala — UJK BNSP",
    },
    description: {
      en: "Web management system for library book inventory, real-time stock verification, automated daily late fines (Rp1,000/day), and member circulation records verified on UJK BNSP.",
      id: "Aplikasi manajemen web inventaris buku perpustakaan, validasi stok real-time, denda harian keterlambatan otomatis (Rp1.000/hari), dan sirkulasi anggota UJK BNSP.",
    },
    image: "/documentation/evidence-perpustakaan-dashboard.png",
    date: "2026",
    tag: "UJK BNSP",
    link: "https://github.com/Rizky-777/Perpustakaan-Rizky",
  },
  {
    id: "presensi-rekap",
    category: {
      en: "Workforce Analytics & Reporting Automation",
      id: "Analitik Kehadiran & Otomasi Pelaporan",
    },
    title: {
      en: "Rekapitulasi Kehadiran & Grafik Mingguan — Sertifikasi BNSP",
      id: "Rekapitulasi Kehadiran & Grafik Mingguan — Sertifikasi BNSP",
    },
    description: {
      en: "Employee presence management with real-time server timestamping, role-based multi-tier approval workflows, Chart.js weekly analytics, and official PDF export engine.",
      id: "Aplikasi presensi karyawan dengan pencatatan waktu otomatis jam server, workflow approval perizinan bertingkat, grafik Chart.js, dan engine ekspor PDF resmi FPDF.",
    },
    image: "/documentation/evidence-presensi-rekap.png",
    date: "2026",
    tag: "Sertifikasi BNSP",
    link: "https://github.com/Rizky-777/Aplikasi-Presensi-Karyawan-BNSP",
  },
  {
    id: "proxmox-virtualization",
    category: {
      en: "Cloud Infrastructure & Hypervisor Management",
      id: "Infrastruktur Cloud & Manajemen Hypervisor",
    },
    title: {
      en: "Implementasi Hypervisor Proxmox VE & VM Ubuntu Server",
      id: "Implementasi Hypervisor Proxmox VE & VM Ubuntu Server",
    },
    description: {
      en: "Bare-metal Proxmox VE hypervisor setup, Ubuntu Server virtual machines deployment, static IP/DNS allocation, and secure remote management via web browser console.",
      id: "Instalasi hypervisor bare-metal Proxmox VE, deployment virtual machine Ubuntu Server, pengaturan IP statis/DNS, dan pemeliharaan server via web console.",
    },
    image: "/documentation/evidence-proxmox.png",
    date: "2025",
    tag: "Proxmox & Linux",
    link: "https://drive.google.com/file/d/1F_5YOyOQ3dJYsbgZvo8cigSDMq_-Q-XX/view?usp=drive_link",
  },
  {
    id: "cisco-topologi",
    category: {
      en: "Network Architecture & Cisco Simulation",
      id: "Arsitektur Jaringan & Simulasi Cisco",
    },
    title: {
      en: "Desain Topologi Jaringan Gedung 4 Lantai — Cisco Packet Tracer",
      id: "Desain Topologi Jaringan Gedung 4 Lantai — Cisco Packet Tracer",
    },
    description: {
      en: "Enterprise network design featuring multi-tier star topology, Private Class C IP subnetting, access point distribution, and ICMP connectivity simulation across 4 floors.",
      id: "Perancangan jaringan terpadu gedung 4 lantai dengan topologi bintang bertingkat, subnetting IP private Kelas C, alokasi access point, dan simulasi ICMP Cisco Packet Tracer.",
    },
    image: "/documentation/evidence-cisco-topologi.png",
    date: "2024",
    tag: "Cisco Networking",
    link: "https://drive.google.com/file/d/1JH-ZrEp7easSDM8QoLd6k91tUUbELolo/view?usp=sharing",
  },
  {
    id: "deeplearning-animal",
    category: {
      en: "Deep Learning & Computer Vision",
      id: "Deep Learning & Computer Vision",
    },
    title: {
      en: "Pelatihan Model CNN Klasifikasi Gambar — TensorFlow/Keras",
      id: "Pelatihan Model CNN Klasifikasi Gambar — TensorFlow/Keras",
    },
    description: {
      en: "High-precision Convolutional Neural Network (CNN) multi-class image classification model with data augmentation and dropout regularization achieving >96% validation accuracy.",
      id: "Model Convolutional Neural Network (CNN) untuk klasifikasi gambar multi-kelas dengan augmentasi data dan regularisasi dropout mencapai akurasi validasi >96%.",
    },
    image: "/documentation/evidence-deeplearning-animal.png",
    date: "2026",
    tag: "CNN TensorFlow",
    link: "https://github.com/Rizky-777/Projek-Deep-Learning-Klasifikasi-Gambar-",
  },
  {
    id: "clustering-kmeans",
    category: {
      en: "Data Science & Customer Segmentation",
      id: "Data Science & Segmentasi Nasabah",
    },
    title: {
      en: "Segmentasi Nasabah Bank Menggunakan K-Means Clustering",
      id: "Segmentasi Nasabah Bank Menggunakan K-Means Clustering",
    },
    description: {
      en: "Unsupervised machine learning applying PCA dimensionality reduction, Elbow method optimization, and K-Means clustering to uncover customer behavioral segments.",
      id: "Machine learning unsupervised menerapkan reduksi dimensi PCA, optimasi metode Elbow, dan K-Means clustering untuk segmentasi perilaku nasabah perbankan.",
    },
    image: "/documentation/evidence-clustering.png",
    date: "2026",
    tag: "K-Means Clustering",
    link: "https://github.com/Rizky-777/Proyek-Clustering-Classification-Pijak",
  },
  {
    id: "pijak-graduation-cert",
    category: {
      en: "Artificial Intelligence & MLOps Specialization",
      id: "Spesialisasi Artificial Intelligence & MLOps",
    },
    title: {
      en: "Sertifikat Kelulusan Penuh Program PIJAK AI Engineer (Capstone 96)",
      id: "Sertifikat Kelulusan Penuh Program PIJAK AI Engineer (Capstone 96)",
    },
    description: {
      en: "Program Pijak (Pijar x IBM SkillsBuild x Dicoding) Full Graduate credential (No: PIJAK/GRAD/XXVI-07/APC313D6Y0022), completing 900+ structured hours with Capstone Project score 96/100.",
      id: "Sertifikat Kelulusan Penuh Program Pijak (Pijar x IBM SkillsBuild x Dicoding) No: PIJAK/GRAD/XXVI-07/APC313D6Y0022, menyelesaikan 900+ jam kurikulum dengan nilai Proyek Akhir 96/100.",
    },
    image: "/documentation/evidence-pijak-grad.png",
    date: "2026",
    tag: "IBM × Dicoding",
    link: "https://drive.google.com/file/d/1-Xo_686e8yIMQ3uIX2_c_sqO7DOLp82m/view?usp=sharing",
  },
  {
    id: "samsung-innovation-campus",
    category: {
      en: "Applied AI & Python Software Engineering",
      id: "Applied AI & Rekayasa Perangkat Lunak Python",
    },
    title: {
      en: "Sertifikat Kelulusan Samsung Innovation Campus (SIC) Batch 7",
      id: "Sertifikat Kelulusan Samsung Innovation Campus (SIC) Batch 7",
    },
    description: {
      en: "Official SIC Batch 7 certificate (No: 1454/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026) achieving final score 97.00 across Python programming, algorithms, and applied AI systems.",
      id: "Sertifikat resmi Samsung Innovation Campus Batch 7 (No: 1454/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026) dengan skor akhir 97.00 pada pemrograman Python, algoritma, dan sistem AI terapan.",
    },
    image: "/documentation/evidence-samsung-campus.png",
    date: "2025 – 2026",
    tag: "Samsung Electronics",
    link: "https://drive.google.com/file/d/1Pujt1tn8vDDk3oxP3yrgFo_AzgrYdXdZ/view?usp=sharing",
  },
  {
    id: "brighton-rekomendasi",
    category: {
      en: "Professional Endorsement & Industry Recommendation",
      id: "Rekomendasi Profesional & Industri",
    },
    title: {
      en: "Surat Rekomendasi Kerja Resmi — Brighton Real Estate",
      id: "Surat Rekomendasi Kerja Resmi — Brighton Real Estate",
    },
    description: {
      en: "Official employment recommendation letter (No: 001/DM/BRBP-04/9/2025) issued by Business Manager Copernicus Ivanojulio, ST, C.CT, commending outstanding technical execution and data operations.",
      id: "Surat rekomendasi kerja resmi (No: 001/DM/BRBP-04/9/2025) ditandatangani oleh Business Manager Copernicus Ivanojulio, ST, C.CT atas integritas, dedikasi, dan penguasaan operasional data.",
    },
    image: "/documentation/evidence-brighton-rekomendasi.png",
    date: "2025",
    tag: "Brighton Bali",
    link: "https://drive.google.com/file/d/1MxibRl5NqOGUtlBOk7PK_lxEAmTDRd_A/view?usp=sharing",
  },
  {
    id: "brighton-evaluasi",
    category: {
      en: "Performance Evaluation & Work Mastery",
      id: "Evaluasi Kinerja & Penguasaan Pekerjaan",
    },
    title: {
      en: "Lembar Penilaian Kinerja Magang Data Manager (Skor 97.86 / 100)",
      id: "Lembar Penilaian Kinerja Magang Data Manager (Skor 97.86 / 100)",
    },
    description: {
      en: "Outstanding 97.86/100 performance rating (Grade A+ / Sangat Memuaskan) with perfect 100 scores in Technical Mastery, Job Initiative, and Team Collaboration.",
      id: "Nilai evaluasi kinerja luar biasa 97.86/100 (Predikat A+ / Sangat Memuaskan) dengan skor sempurna 100 pada Penguasaan Tugas, Inisiatif Kerja, dan Kerjasama Tim.",
    },
    image: "/documentation/evidence-brighton-evaluation.png",
    date: "2025",
    tag: "Grade A+ (97.86)",
    link: "https://drive.google.com/drive/folders/1kFm66j6w05O_eX5W3-57H6J-m7g28Nl4?usp=sharing",
  },
  {
    id: "brighton-paradise-award",
    category: {
      en: "Professional Recognition & Work Mastery",
      id: "Penghargaan Profesional & Kinerja Magang",
    },
    title: {
      en: "Sertifikat Penghargaan Data Manager — Brighton Paradise Home",
      id: "Sertifikat Penghargaan Data Manager — Brighton Paradise Home",
    },
    description: {
      en: "Official Certificate of Appreciation awarded to Rizky Maulana Harahap for outstanding technical execution as Data Manager, signed by Business Manager Copernicus Ivanojulio, ST, C.CT.",
      id: "Piagam penghargaan resmi Certificate of Appreciation diberikan kepada Rizky Maulana Harahap atas dedikasi dan penguasaan tugas sebagai Data Manager oleh Business Manager Copernicus Ivanojulio, ST, C.CT.",
    },
    image: "/documentation/evidence-brighton-cert.jpg",
    date: "2025",
    tag: "Brighton Paradise",
    link: "https://drive.google.com/file/d/11V9YDOMEcRJEWqwHdSnH9HSsvssDHmNG/view?usp=sharing",
  },
  {
    id: "gudha-pranahara-internship",
    category: {
      en: "Design & Digital Marketing Internship",
      id: "Magang Desain Grafis & Digital Marketing",
    },
    title: {
      en: "Surat Penerimaan & Perjanjian Magang — PT Gudha Pranahara",
      id: "Surat Penerimaan & Perjanjian Magang — PT Gudha Pranahara",
    },
    description: {
      en: "Official Letter of Acceptance (LoA) and Memorandum of Understanding (MoU) for Graphic Design & Digital Marketing Internship at PT Gudha Pranahara, Bandung.",
      id: "Dokumen resmi Letter of Acceptance (LoA) dan Memorandum of Understanding (MoU) Magang Desain Grafis & Digital Marketing di PT Gudha Pranahara, Bandung.",
    },
    image: "/documentation/evidence-gudha-pranahara.png",
    date: "2025",
    tag: "PT Gudha Pranahara",
    link: "https://drive.google.com/drive/folders/1Ho-JoRhnmpUNMZxELsgmFb3HH8CpG77s?usp=sharing",
  },
  {
    id: "idn-pentest-bootcamp",
    category: {
      en: "Offensive Security & Penetration Testing",
      id: "Keamanan Ofensif & Penetration Testing",
    },
    title: {
      en: "Sertifikat & Repositori Tugas 1–8 Cyber Security Penetration Testing — ID-Networkers",
      id: "Sertifikat & Repositori Tugas 1–8 Cyber Security Penetration Testing — ID-Networkers",
    },
    description: {
      en: "Official credential and complete GitHub repository covering all 8 bootcamp modules: Linux hardening, OverTheWire Bandit 0–34, Nmap & Wireshark reconnaissance, MobSF mobile audit, Burp Suite, and SQLmap injection.",
      id: "Sertifikat resmi dan repositori lengkap GitHub tugas 1–8 bootcamp keamanan siber mencakup pengerasan Linux, OverTheWire Bandit 0–34, analisis Nmap & Wireshark, audit mobile MobSF, Burp Suite, dan SQLmap injection.",
    },
    image: "/documentation/evidence-idn-pentest.png",
    date: "2026",
    tag: "ID-Networkers (Tugas 1–8)",
    link: "https://github.com/Rizky-777/Bootcamp-Cyber-Security-Penetration-Testing-ID-Networkers",
  },
  {
    id: "orbit-future-academy",
    category: {
      en: "Digital Transformation & Technology Leadership",
      id: "Transformasi Digital & Kepemimpinan Teknologi",
    },
    title: {
      en: "Sertifikat Orbit Future Academy — Dr.-Ing. Ilham Habibie, M.B.A",
      id: "Sertifikat Orbit Future Academy — Dr.-Ing. Ilham Habibie, M.B.A",
    },
    description: {
      en: "Professional completion certificates in 'Digital Transformation for ASEAN People' and 'Digital Technology for Climate Change' issued by Orbit Future Academy.",
      id: "Sertifikat penyelesaian pelatihan 'Digital Transformation for ASEAN People' dan 'Digital Technology for Climate Change' diterbitkan oleh Orbit Future Academy dan ditandatangani Dr.-Ing. Ilham Habibie, M.B.A.",
    },
    image: "/documentation/evidence-orbit-academy.png",
    date: "2025",
    tag: "Orbit Academy",
    link: "https://drive.google.com/drive/folders/1TSaxu1arYS3Zr8dsd3w5zraQgRY_2DNQ?usp=sharing",
  },
  {
    id: "tau-test-automation",
    category: {
      en: "Quality Assurance & Test Automation Architecture",
      id: "Quality Assurance & Arsitektur Pengujian Otomatis",
    },
    title: {
      en: "Test Automation Specialization — Mocha, Chai & Appium",
      id: "Spesialisasi Test Automation — Mocha, Chai & Appium",
    },
    description: {
      en: "Certified specialization from Test Automation University / Applitools mastering automated API and UI testing frameworks with Mocha, Chai assertions, web element locators, and Appium mobile automation.",
      id: "Sertifikasi spesialisasi resmi dari Test Automation University / Applitools mencakup pengujian API & UI otomatis dengan framework Mocha, Chai assertion, strategi locator web, dan automasi mobile Appium.",
    },
    image: "/documentation/evidence-tau-mocha.jpg",
    date: "2024",
    tag: "TAU / Applitools",
    link: "https://testautomationu.applitools.com/certificate/?id=343b439d",
  },
] as const;
