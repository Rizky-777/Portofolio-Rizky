/**
 * AI Automation & Engineering Lab Showcase Data (/creator and /creator/:slug)
 * Rizky Maulana Harahap — AI Engineer & Full-Stack Developer
 */

export interface CreatorContentVideo {
  id: string;
  number: string;
  title: string;
  hook: string;
  partner: string;
  brandSlug: string;
  category: string;
  date: string;
  durationOrFormat: string;
  totalViews: string;
  igViews: string;
  tiktokViews?: string;
  fbViews?: string;
  igInteractions: string;
  nonFollowerReach: string;
  igUrl: string;
  tiktokUrl?: string;
  fbUrl?: string;
  igProofImage: string;
  tiktokProofImage?: string;
  fbProofImage?: string;
}

export interface CreatorBrand {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  clientLocation: string;
  badge: string;
  role: string;
  period: string;
  metric: string;
  totalViewsSummary: string;
  contentCountLabel: string;
  summary: string;
  overview: string;
  challenge: string;
  execution: string;
  image: string;
  secondaryImage?: string;
  url: string;
  accent: string;
  deliverables: readonly string[];
  keyMetrics: readonly { label: string; value: string; sub: string }[];
  contents: readonly CreatorContentVideo[];
  hasPlatformSummaryTable?: boolean;
}

export interface CreatorSpeakingPrint {
  id: number;
  title: string;
  organizer: string;
  date: string;
  audience: string;
  caption: string;
  image: string;
  brandSlug: string;
  desktopPos: {
    left: string;
    top: string;
    width: string;
    rotate: string;
    zIndex: number;
  };
  mobileRotate: string;
  aspect?: "3/2" | "3/4";
}

export interface CreatorTestimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface CreatorTool {
  name: string;
  category: string;
  description: string;
  previewImage: string;
  color: string;
}

export const creatorProfile = {
  name: "Rizky Maulana Harahap",
  handle: "@riskimaulan41",
  role: "AI & Machine Learning Developer · Full-Stack Software Engineer · Indonesia",
  status: "Available for AI Engineering, Machine Learning & Full-Stack Roles",
  email: "riskimaulanu2002@gmail.com",
  academicEmail: "227007098@student.unsil.ac.id",
  whatsapp: "https://wa.me/6289519851142",
  linkedin: "https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/",
  credly: "https://www.credly.com/users/rizky-maulana-harahap",
  credlyBadge: "https://www.credly.com/badges/d1703236-4bb4-4ade-9f00-65956fc1c3d6/public_url",
  instagram: "https://www.instagram.com/riskimaulan41/",
  tiktok: "https://www.tiktok.com/@yaqsf?is_from_webapp=1&sender_device=pc",
  facebook: "https://facebook.com/rizky.m.harahap",
  github: "https://github.com/Rizky-777",
  medium: "https://portofolio-rizky-psi.vercel.app",
  avatar: "/rizky-portrait.webp",
  totalCampaignViews: "Evaluation: 98.5/100 · 18 Verified Badges",
  videottoIgViews: "500m Geofence",
  videottoTotalViews: "1,200,000+ Operations",
  totalPublishedVideos: "15+ Production Modules & Open-Source Tools",
};

export const fleetLabVideos: readonly CreatorContentVideo[] = [
  {
    id: "fleet-01",
    number: "01",
    title: "PT Humala Giat Mandiri Fleet Monitoring & Geofencing Engine",
    hook: "Real-time geographical vehicle tracking, Haversine 500m geofencing, Laravel 12 backend, and reactive Filament v3 dashboards.",
    partner: "PT Humala Giat Mandiri",
    brandSlug: "fleet-telemetry",
    category: "Full-Stack Logistics",
    date: "Mei — Nov 2026",
    durationOrFormat: "Laravel 12 · Filament v3",
    totalViews: "Evaluation: 98.5/100",
    igViews: "Haversine 500m Geofence",
    tiktokViews: "0% Reporting Delay",
    fbViews: "Active Fleet",
    igInteractions: "Production Logistics Dashboard",
    nonFollowerReach: "Real-time coordinate calculations & alert triggers",
    igUrl: "https://skripsi-rizkym.wasmer.app/hgm-masuk/login",
    tiktokUrl: "https://github.com/Rizky-777/HGM-Logistic/tree/sidang-akhir-final",
    fbUrl: "https://skripsi-rizkym.wasmer.app/hgm-masuk/login",
    igProofImage: "/documentation/evidence-hgm-dashboard.png",
    tiktokProofImage: "/documentation/evidence-hgm-portal.png",
    fbProofImage: "/documentation/evidence-hgm-sidang.png",
  },
];

export const movieRecsysVideos: readonly CreatorContentVideo[] = [
  {
    id: "movie-01",
    number: "01",
    title: "Movie Recommendation System & Machine Learning — Jurnal JITET (SINTA 5)",
    hook: "Content-Based Filtering using TF-IDF and Cosine Similarity for personalized movie recommendations, published in accredited journal JITET Universitas Lampung.",
    partner: "Jurnal JITET (SINTA 5) & Academic Research",
    brandSlug: "movie-recsys-jitet",
    category: "Machine Learning & Research",
    date: "2025 — 2026",
    durationOrFormat: "Content-Based Filtering · TF-IDF",
    totalViews: "Published Paper (JITET Sinta 5)",
    igViews: "Recommender Systems",
    tiktokViews: "Sub-second Retrieval",
    fbViews: "Verified Journal",
    igInteractions: "Cosine Similarity Precision",
    nonFollowerReach: "Rigorous metadata feature extraction and validation",
    igUrl: "https://journal.eng.unila.ac.id/index.php/jitet/article/view/6577",
    tiktokUrl: "https://github.com/Rizky-777/Flask-Movie-Recommendation-JITET",
    fbUrl: "https://journal.eng.unila.ac.id/index.php/jitet/article/view/6577",
    igProofImage: "/documentation/evidence-jurnal-recsys-web.png",
    tiktokProofImage: "/documentation/evidence-jurnal-recsys-diagram.png",
    fbProofImage: "/rizky-journal.webp",
  },
];

export const nlpLabVideos: readonly CreatorContentVideo[] = [
  {
    id: "nlp-01",
    number: "01",
    title: "Multilingual NLP Sentiment Analysis — YouTube Comment Intelligence",
    hook: "End-to-end Machine Learning pipeline achieving 93.78% accuracy using TF-IDF vectorization and LinearSVC classification for consumer feedback moderation.",
    partner: "Pijak × IBM SkillsBuild × Dicoding",
    brandSlug: "nlp-sentiment-analysis",
    category: "Natural Language Processing",
    date: "2026",
    durationOrFormat: "TF-IDF · LinearSVC",
    totalViews: "93.78% Accuracy",
    igViews: "Multilingual Preprocessing",
    tiktokViews: "YouTube Ingestion",
    fbViews: "Production Ready",
    igInteractions: "Automated sentiment scoring",
    nonFollowerReach: "Indonesian and English text sentiment classification",
    igUrl: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak",
    tiktokUrl: "https://drive.google.com/file/d/1H0fu_vYHM5zdO3-SLN5Br1QV6LroqTad/view?usp=sharing",
    fbUrl: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak",
    igProofImage: "/documentation/evidence-nlp-komentar.png",
    tiktokProofImage: "/documentation/evidence-nlp-akurasi.png",
    fbProofImage: "/documentation/evidence-confusion-matrix.png",
  },
];

export const creditScoringVideos: readonly CreatorContentVideo[] = [
  {
    id: "credit-01",
    number: "01",
    title: "Credit Scoring System & Production MLOps Pipeline — Dicoding Indonesia",
    hook: "Full-lifecycle Machine Learning operations: Random Forest modeling, MLflow Autolog experiment tracking, GitHub Actions CI/CD, and Prometheus/Grafana monitoring.",
    partner: "Dicoding Indonesia & MLOps Specialization",
    brandSlug: "credit-scoring-mlops",
    category: "Machine Learning & MLOps",
    date: "2026",
    durationOrFormat: "MLOps · CI/CD · Telemetry",
    totalViews: "Sub-300ms Inference",
    igViews: "Random Forest Classifier",
    tiktokViews: "Prometheus & Grafana",
    fbViews: "MLflow Tracking",
    igInteractions: "Automated drift monitoring & alerting",
    nonFollowerReach: "Zero-downtime ML serving with telemetry instrumentation",
    igUrl: "https://github.com/Rizky-777/Eksperimen_SML_Rizky-Maulana-Harahap",
    tiktokUrl: "https://github.com/Rizky-777/Workflow-CI",
    fbUrl: "https://github.com/Rizky-777/Eksperimen_SML_Rizky-Maulana-Harahap",
    igProofImage: "/documentation/evidence-grafana-telemetry.png",
    tiktokProofImage: "/documentation/evidence-mlflow-dashboard.png",
    fbProofImage: "/documentation/evidence-roc-curve.png",
  },
];

export const creatorBrands: readonly CreatorBrand[] = [
  {
    id: "fleet-telemetry",
    slug: "fleet-telemetry",
    name: "PT Humala Giat Mandiri Fleet Geofencing & Telemetry",
    shortName: "PT HGM Telemetry",
    clientLocation: "Bekasi, West Java · Production Logistics System",
    badge: "Production Fleet System · Score 98.5/100",
    role: "Lead Full-Stack Developer",
    period: "Mei — Nov 2026",
    metric: "Evaluation: 98.5/100 · 500m Haversine Radius",
    totalViewsSummary: "Enterprise Logistics Management",
    contentCountLabel: "Production Fleet Telemetry System",
    summary:
      "Architected and deployed an enterprise web-based Fleet Monitoring System for PT Humala Giat Mandiri using Laravel 12, Filament v3, Leaflet Maps, and Rapid Application Development (RAD) methodology.",
    overview:
      "During my final year project and internship at PT Humala Giat Mandiri, I designed a production-grade fleet monitoring system with real-time GPS coordinate ingestion, interactive Leaflet maps, and automated Haversine geofencing to eliminate manual status reporting.",
    challenge:
      "Processing continuous vehicle telemetry streams, calculating spherical distances accurately on low-power devices, and eliminating manual delivery status calls.",
    execution:
      "Implemented the Haversine trigonometric formula (with Earth radius R = 6,371 km) with a strict 500-meter threshold, paired with Laravel 12 and Filament v3 reactive admin components, cutting reporting delays from 65% down to 0%.",
    image: "/documentation/evidence-hgm-dashboard.png",
    secondaryImage: "/documentation/evidence-hgm-portal.png",
    url: "https://skripsi-rizkym.wasmer.app/hgm-masuk/login",
    accent: "#16A34A",
    deliverables: [
      "Production web system built with Laravel 12, Filament v3, and MySQL",
      "Interactive Leaflet maps integration with vehicle marker clustering and breadcrumb tracking",
      "Haversine geofencing algorithm checking perimeter thresholds within 500 meters",
      "Evaluated with an outstanding score of 98.5/100 by company leadership and academic advisors",
    ],
    keyMetrics: [
      { label: "Official Score", value: "98.5 / 100", sub: "PT Humala Giat Mandiri Evaluation" },
      { label: "Geofence Radius", value: "500m", sub: "Haversine algorithm threshold" },
      { label: "Reporting Delays", value: "0%", sub: "Down from 65% baseline" },
      { label: "Methodology", value: "RAD", sub: "Rapid Application Development" },
    ],
    contents: fleetLabVideos,
  },
  {
    id: "movie-recsys-jitet",
    slug: "movie-recsys-jitet",
    name: "Movie Recommendation System & Machine Learning Lab",
    shortName: "JITET ML Lab",
    clientLocation: "Scientific Research · Jurnal JITET (SINTA 5)",
    badge: "Published Paper (JITET Sinta 5) · Recommender System",
    role: "Machine Learning & Recommender System Researcher",
    period: "2025 — 2026",
    metric: "Published in Jurnal JITET · SINTA 5 Accredited",
    totalViewsSummary: "Scientific Recommendation Analysis",
    contentCountLabel: "Algorithms & Feature Engineering",
    summary:
      "Conducted machine learning research on movie recommendation systems using Content-Based Filtering and TF-IDF Cosine Similarity, resulting in a peer-reviewed scientific publication in Jurnal JITET (SINTA 5).",
    overview:
      "Developing accurate personalized recommendation systems requires robust feature extraction over unstructured text metadata, term weighting through TF-IDF, and geometric angle measurement with Cosine Similarity. This research evaluates recommendation quality and ranking precision over extensive movie catalog metadata.",
    challenge:
      "Eliminating data sparsity, normalizing diverse text attributes (genres, directors, plot keywords), and computing high-throughput pairwise similarity matrices efficiently.",
    execution:
      "Engineered automated text preprocessing pipelines, vectorized multidimensional text corpora with Scikit-learn TF-IDF Vectorizer, and benchmarked Top-N cosine distance rankings with ground-truth user preferences in an interactive Flask application.",
    image: "/documentation/evidence-jurnal-recsys-web.png",
    secondaryImage: "/documentation/evidence-jurnal-recsys-diagram.png",
    url: "https://journal.eng.unila.ac.id/index.php/jitet/article/view/6577",
    accent: "#8B5CF6",
    deliverables: [
      "Peer-reviewed scientific research paper published in Jurnal JITET (SINTA 5 indexed)",
      "Automated TF-IDF vectorization and cosine similarity recommendation engine",
      "Interactive web application built with Python Flask",
      "Open source repository on GitHub: Flask-Movie-Recommendation-JITET",
    ],
    keyMetrics: [
      { label: "Publication", value: "Jurnal JITET", sub: "SINTA 5 Accredited Peer-Reviewed" },
      { label: "Methodology", value: "Content-Based", sub: "TF-IDF & Cosine Similarity" },
      { label: "Framework", value: "Python Flask", sub: "Interactive web inference UI" },
      { label: "Indexing", value: "SINTA 5", sub: "Kemenristekdikti accredited" },
    ],
    contents: movieRecsysVideos,
  },
  {
    id: "nlp-sentiment-analysis",
    slug: "nlp-sentiment-analysis",
    name: "Multilingual NLP Sentiment Analysis Pipeline",
    shortName: "NLP Sentiment Lab",
    clientLocation: "Pijak × IBM SkillsBuild · Machine Learning Cohort",
    badge: "93.78% Benchmark Accuracy · NLP Classifier",
    role: "Lead Machine Learning Engineer",
    period: "2026",
    metric: "LinearSVC 93.78% Accuracy · TF-IDF Pipeline",
    totalViewsSummary: "Multilingual Comment Classification",
    contentCountLabel: "End-to-End NLP Pipeline",
    summary:
      "Engineered an end-to-end Machine Learning pipeline for sentiment classification on YouTube comments using TF-IDF feature extraction and LinearSVC, achieving 93.78% accuracy during the AI Engineer Program with Pijak and IBM SkillsBuild.",
    overview:
      "Consumer opinion moderation on video platforms requires fast, accurate classification across informal, multilingual text. This pipeline scrapes comments, cleans noise, removes stopwords, computes n-gram TF-IDF representations, and classifies polarity with high precision.",
    challenge:
      "Overcoming noisy slang, emojis, code-switching between Indonesian and English, and unbalanced sentiment classes in user-generated comments.",
    execution:
      "Designed regex-based text normalization, sub-word tokenization, and hyperparameter-tuned LinearSVC with calibrated decision thresholds to maximize F1-score across all sentiment categories.",
    image: "/documentation/evidence-nlp-komentar.png",
    secondaryImage: "/documentation/evidence-nlp-akurasi.png",
    url: "https://github.com/Rizky-777/NLP-Sentiment-Analysis-IBM-Pijak",
    accent: "#EA580C",
    deliverables: [
      "Automated scraping pipeline extracting structured comments and metadata",
      "Multilingual text preprocessing and normalization routines",
      "TF-IDF vectorizer paired with LinearSVC classifier achieving 93.78% accuracy",
      "Open source GitHub repository with Jupyter Notebook and requirements",
    ],
    keyMetrics: [
      { label: "Accuracy", value: "93.78%", sub: "LinearSVC validation accuracy" },
      { label: "Feature Extraction", value: "TF-IDF", sub: "N-gram word vectorization" },
      { label: "Language", value: "Multilingual", sub: "Indonesian & English comments" },
      { label: "Cohort", value: "IBM Pijak", sub: "AI Engineer Program" },
    ],
    contents: nlpLabVideos,
  },
  {
    id: "credit-scoring-mlops",
    slug: "credit-scoring-mlops",
    name: "Production Credit Scoring & MLOps Telemetry Pipeline",
    shortName: "Credit Scoring MLOps",
    clientLocation: "Dicoding Indonesia · Production MLOps Track",
    badge: "MLOps Pipeline · Prometheus & Grafana Monitoring",
    role: "MLOps Architect & Data Scientist",
    period: "2026",
    metric: "Sub-300ms Serving · 5 Live Telemetry Metrics",
    totalViewsSummary: "Production Model Governance",
    contentCountLabel: "Production MLOps Architecture",
    summary:
      "Architected and deployed a production-grade Credit Scoring Machine Learning system with Random Forest, automated experiment tracking via MLflow Autolog, GitHub Actions CI/CD, and live Prometheus & Grafana monitoring.",
    overview:
      "Deploying machine learning models to production requires more than training code. This project implements full MLOps lifecycle governance: automated artifact versioning, CI/CD automated testing, a custom Prometheus metric exporter, and real-time Grafana dashboards.",
    challenge:
      "Detecting data drift, serving predictions with sub-second latency, and continuously observing model performance without human intervention.",
    execution:
      "Configured MLflow Autolog for automated run logging, built a custom Python Prometheus exporter tracking inference latency, request throughput, and system resource utilization, and set up automated alert thresholds.",
    image: "/documentation/evidence-grafana-telemetry.png",
    secondaryImage: "/documentation/evidence-mlflow-dashboard.png",
    url: "https://github.com/Rizky-777/Eksperimen_SML_Rizky-Maulana-Harahap",
    accent: "#246BFD",
    deliverables: [
      "Random Forest credit scoring model trained on financial risk datasets",
      "Automated experiment logging and artifact registry using MLflow Autolog",
      "CI/CD testing pipeline configured via GitHub Actions (Workflow-CI)",
      "Prometheus metrics exporter and interactive Grafana monitoring dashboards",
    ],
    keyMetrics: [
      { label: "Latency", value: "<300ms", sub: "Inference response time" },
      { label: "Metrics", value: "5 Telemetry", sub: "Latency, requests, errors, CPU, RAM" },
      { label: "Tracking", value: "MLflow", sub: "Automated parameter & artifact logs" },
      { label: "CI/CD", value: "GitHub Actions", sub: "Automated test & build pipelines" },
    ],
    contents: creditScoringVideos,
  },
] as const;

export const creatorSpeakingPrints: readonly CreatorSpeakingPrint[] = [
  {
    id: 0,
    title: "PT Humala Giat Mandiri Fleet Monitoring System (Score 98.5/100)",
    organizer: "PT Humala Giat Mandiri · Engineering Leadership",
    date: "Mei — Nov 2026",
    audience: "Logistics Fleet Operations",
    caption: "PT HGM Fleet Telemetry",
    image: "/documentation/evidence-hgm-dashboard.png",
    brandSlug: "fleet-telemetry",
    desktopPos: { left: "10px", top: "26px", width: "325px", rotate: "-4deg", zIndex: 1 },
    mobileRotate: "-2deg",
    aspect: "3/2",
  },
  {
    id: 1,
    title: "Brighton Real Estate Outstanding Internship (Score 97.86/100)",
    organizer: "Brighton Real Estate · Director Recommendation",
    date: "Jul — Sep 2025",
    audience: "Official Recommendation No. 001/DM/BRBP-04/9/2025",
    caption: "Brighton Excellence 97.86",
    image: "/certificates/brighton-rekomendasi.png",
    brandSlug: "fleet-telemetry",
    desktopPos: { left: "600px", top: "10px", width: "325px", rotate: "4deg", zIndex: 2 },
    mobileRotate: "1.5deg",
    aspect: "3/2",
  },
  {
    id: 2,
    title: "Scientific Research Publication in Jurnal JITET (SINTA 5 Accredited)",
    organizer: "Jurnal JITET Editorial Board · Universitas Lampung",
    date: "2025 — 2026",
    audience: "Machine Learning & Recommender Systems Researchers",
    caption: "Jurnal JITET Publication",
    image: "/documentation/evidence-jurnal-recsys-web.png",
    brandSlug: "movie-recsys-jitet",
    desktopPos: { left: "65px", top: "265px", width: "330px", rotate: "3deg", zIndex: 2 },
    mobileRotate: "-1deg",
    aspect: "3/2",
  },
  {
    id: 3,
    title: "Credit Scoring System & Production MLOps Pipeline with Grafana",
    organizer: "Dicoding Indonesia · Machine Learning Operations",
    date: "2026",
    audience: "Production MLOps Track",
    caption: "MLOps Grafana Telemetry",
    image: "/documentation/evidence-grafana-telemetry.png",
    brandSlug: "credit-scoring-mlops",
    desktopPos: { left: "630px", top: "230px", width: "295px", rotate: "5deg", zIndex: 3 },
    mobileRotate: "2deg",
    aspect: "3/2",
  },
  {
    id: 4,
    title: "Multilingual NLP Sentiment Analysis (93.78% Accuracy)",
    organizer: "Pijak × IBM SkillsBuild × Dicoding",
    date: "2026",
    audience: "Artificial Intelligence & NLP Engineering",
    caption: "NLP YouTube Sentiment",
    image: "/documentation/evidence-nlp-komentar.png",
    brandSlug: "nlp-sentiment-analysis",
    desktopPos: { left: "295px", top: "75px", width: "375px", rotate: "-2deg", zIndex: 4 },
    mobileRotate: "-1.5deg",
    aspect: "3/2",
  },
] as const;

export const creatorTestimonials: readonly CreatorTestimonial[] = [
  {
    quote:
      "At PT Humala Giat Mandiri, Rizky architected our Fleet Monitoring System with 500m Haversine geofencing using Laravel 12 and Filament v3, earning an outstanding performance score of 98.5/100 and eliminating manual delivery status calls.",
    author: "PT Humala Giat Mandiri",
    role: "Fleet Engineering Leadership",
    avatar: "/documentation/evidence-hgm-portal.png",
  },
  {
    quote:
      "Rizky completed his internship with an exceptional score of 97.86/100. His technical diligence, workflow automation, and problem-solving skills earned him our highest official recommendation (Letter No: 001/DM/BRBP-04/9/2025).",
    author: "Copernicus Ivanojulio, ST, C.CT",
    role: "Business Manager · Brighton Real Estate",
    avatar: "/documentation/evidence-brighton-logo.jpg",
  },
  {
    quote:
      "Rigorous machine learning recommender methodology combining Content-Based Filtering with TF-IDF and Cosine Similarity, peer-reviewed and published in Jurnal JITET (Sinta 5).",
    author: "Jurnal JITET Editorial Review",
    role: "SINTA 5 Accredited Scientific Journal · Universitas Lampung",
    avatar: "/rizky-journal.webp",
  },
  {
    quote:
      "Rizky successfully completed the 900+ hour AI Engineering cohort with Capstone score 96/100, demonstrating deep proficiency in NLP, Computer Vision, and production-grade MLOps pipelines.",
    author: "Program PIJAK × IBM SkillsBuild",
    role: "AI Engineering Specialization Cohort",
    avatar: "/certificates/cert-dicoding-pijak-grad.webp",
  },
] as const;

export const creatorTools: readonly CreatorTool[] = [
  {
    name: "Laravel 12 & Filament v3",
    category: "Full-Stack Logistics & Web",
    description: "Enterprise PHP architecture, reactive admin dashboards, and robust REST APIs.",
    previewImage: "/documentation/evidence-hgm-dashboard.png",
    color: "#FF2D20",
  },
  {
    name: "Python & Scikit-learn",
    category: "Machine Learning & NLP",
    description: "TF-IDF vectorization, Cosine Similarity recommender, and LinearSVC classification.",
    previewImage: "/documentation/evidence-jurnal-recsys-web.png",
    color: "#3776AB",
  },
  {
    name: "MLflow, Prometheus & Grafana",
    category: "Production MLOps & Telemetry",
    description: "Automated experiment tracking, real-time metrics telemetry, and drift alerting.",
    previewImage: "/documentation/evidence-grafana-telemetry.png",
    color: "#F46800",
  },
  {
    name: "Leaflet Maps & Haversine",
    category: "Geographical Telemetry",
    description: "Spherical coordinate math (R = 6,371 km), 500m radial geofencing, and GPS markers.",
    previewImage: "/documentation/evidence-hgm-portal.png",
    color: "#16A34A",
  },
  {
    name: "Flask & Web APIs",
    category: "Python Web Inference",
    description: "Lightweight serving backend for machine learning recommendation systems.",
    previewImage: "/documentation/evidence-jurnal-recsys-diagram.png",
    color: "#000000",
  },
  {
    name: "Proxmox VE & Ubuntu Server",
    category: "Virtualization & Cloud Infra",
    description: "Bare-metal hypervisor management, VM resource allocation, and DNS configuration.",
    previewImage: "/documentation/evidence-proxmox.png",
    color: "#E11D48",
  },
  {
    name: "Cisco Packet Tracer",
    category: "Network Engineering",
    description: "Multi-floor LAN/WLAN design, VLAN segmentation, and ICMP connectivity simulation.",
    previewImage: "/documentation/evidence-cisco-topologi.png",
    color: "#1BA0D7",
  },
  {
    name: "Penetration Testing Tools",
    category: "Cybersecurity & Pentest",
    description: "Wireshark packet analysis, Burp Suite proxy routing, and OWASP Top 10 testing.",
    previewImage: "/documentation/evidence-idn-pentest.png",
    color: "#8B5CF6",
  },
] as const;
