import { useState } from "react";
import { Trophy, Calendar, ChevronDown, ChevronUp } from "lucide-react";

export interface AwardItem {
  id: string;
  tier: "National" | "University" | "Global";
  placement: { en: string; id: string };
  title: { en: string; id: string };
  organizer: string;
  date: string;
  tags: string[];
  bullets: { en: string[]; id: string[] };
}

export const awardsData: AwardItem[] = [
  {
    id: "brighton-2025",
    tier: "National",
    placement: {
      en: "Score 97.86 / 100",
      id: "Nilai 97.86 / 100",
    },
    title: {
      en: "Stellar Performance Evaluation & Official Recommendation Letter",
      id: "Evaluasi Kinerja Istimewa & Surat Rekomendasi Kerja",
    },
    organizer: "PT Brighton Real Estate Indonesia",
    date: "Des 2025",
    tags: ["Brighton Real Estate", "Property Data Analytics", "Work Recommendation", "97.86/100"],
    bullets: {
      en: [
        "**Awarded stellar performance rating of 97.86 / 100** for exceptional technical excellence and data analytics rigor.",
        "Received official **Surat Rekomendasi Kerja (No: 001/DM/BRBP-04/9/2025)** signed by Copernicus Ivanojulio, ST, C.CT.",
        "Commended for automated listing data extraction and branch performance analytics, **reducing reporting overhead by 70%**.",
      ],
      id: [
        "**Meraih nilai evaluasi kinerja 97.86 / 100** atas keunggulan analisis data properti dan otomatisasi pelaporan.",
        "Menerima **Surat Rekomendasi Kerja resmi (No: 001/DM/BRBP-04/9/2025)** yang ditandatangani oleh Copernicus Ivanojulio, ST, C.CT.",
        "Diapresiasi atas keberhasilan memangkas beban kerja manual rekapitulasi data listing **hingga 70%**.",
      ],
    },
  },
  {
    id: "hgm-2026",
    tier: "National",
    placement: {
      en: "Score 98.5 / 100",
      id: "Nilai 98.5 / 100",
    },
    title: {
      en: "Best Enterprise Fleet Innovation — Haversine Geofencing Platform",
      id: "Inovasi Armada Enterprise Terbaik — Platform Geofencing Haversine",
    },
    organizer: "PT Humala Giat Mandiri",
    date: "Nov 2026",
    tags: ["Fleet Tracking", "Haversine Algorithm", "Laravel 12", "Filament v3", "RAD"],
    bullets: {
      en: [
        "Commended by executive leadership for engineering the **Haversine 500m Geofencing platform** across 50 industrial trucks.",
        "Reduced delivery driver status reporting delays from **65% down to 0%** with 100% automated arrival detection.",
        "Delivered complete production system under **Rapid Application Development (RAD)** methodology with stakeholder validation.",
      ],
      id: [
        "Diapresiasi oleh direksi atas keberhasilan merancang **sistem geofencing Haversine 500 meter** untuk 50 armada truk industri.",
        "Mengeliminasi keterlambatan pelaporan status pengemudi dari **65% menjadi 0%** secara otomatis.",
        "Menyelesaikan seluruh sistem produksi menggunakan metodologi **Rapid Application Development (RAD)** dengan validasi bertahap.",
      ],
    },
  },
  {
    id: "jitet-2025",
    tier: "National",
    placement: {
      en: "Published Paper (Sinta 2)",
      id: "Publikasi Ilmiah (Sinta 2)",
    },
    title: {
      en: "Scientific Publication — Jurnal Ilmiah Teknologi Informasi Terapan (JITET)",
      id: "Publikasi Jurnal Ilmiah — Jurnal Ilmiah Teknologi Informasi Terapan (JITET)",
    },
    organizer: "Jurnal Ilmiah Teknologi Informasi Terapan (JITET) · Universitas Lampung (Sinta 2)",
    date: "2025",
    tags: ["Peer-Reviewed Journal", "Sinta 2", "Recommender System", "Content-Based Filtering", "TF-IDF"],
    bullets: {
      en: [
        "Authored and published peer-reviewed research on **Movie Recommendation Systems** utilizing Content-Based Filtering and Cosine Similarity.",
        "Engineered TF-IDF feature extraction pipelines on film metadata, achieving high-accuracy recommendation relevance.",
        "Officially published in accredited national scientific journal JITET Universitas Lampung (Sinta 2).",
      ],
      id: [
        "Menulis dan mempublikasikan penelitian ilmiah terakreditasi mengenai **Sistem Rekomendasi Film** berbasis Content-Based Filtering dan Cosine Similarity.",
        "Merancang pipeline ekstraksi fitur TF-IDF pada metadata film untuk menghasilkan relevansi rekomendasi yang akurat.",
        "Dipublikasikan secara resmi di jurnal ilmiah nasional terakreditasi JITET Universitas Lampung (Sinta 2).",
      ],
    },
  },
  {
    id: "samsung-2024",
    tier: "National",
    placement: {
      en: "National Finalist",
      id: "Finalis Nasional",
    },
    title: {
      en: "AI & Deep Learning Finalist — Samsung Innovation Campus",
      id: "Finalis AI & Deep Learning — Samsung Innovation Campus",
    },
    organizer: "Samsung Electronics Indonesia",
    date: "2024",
    tags: ["Samsung", "Artificial Intelligence", "Deep Learning", "Computer Vision"],
    bullets: {
      en: [
        "Selected as competitive national finalist in the **Samsung Innovation Campus AI curriculum**.",
        "Trained neural network architectures for **real-time visual classification and computer vision**.",
        "Validated end-to-end model performance across strict empirical accuracy metrics.",
      ],
      id: [
        "Terpilih sebagai finalis nasional kompetitif pada kurikulum **AI Samsung Innovation Campus**.",
        "Melatih arsitektur neural network untuk **klasifikasi visual real-time dan computer vision**.",
        "Memvalidasi performa model secara menyeluruh dengan metrik evaluasi empiris yang ketat.",
      ],
    },
  },
  {
    id: "ibm-2024",
    tier: "Global",
    placement: {
      en: "Enterprise Specialist",
      id: "Spesialis Enterprise",
    },
    title: {
      en: "Enterprise AI & Cloud Computing Specialist",
      id: "Spesialis AI Enterprise & Komputasi Cloud",
    },
    organizer: "IBM SkillsBuild",
    date: "2024",
    tags: ["IBM SkillsBuild", "Enterprise AI", "Cloud Computing", "Agile"],
    bullets: {
      en: [
        "Completed intensive enterprise AI curriculum covering **scalable model pipelines, cloud architecture, and agile software development**.",
        "Mastered enterprise data governance principles and **reliable cloud deployment strategies**.",
      ],
      id: [
        "Menyelesaikan kurikulum intensif AI enterprise mencakup **pipeline model terukur, arsitektur cloud, dan pengembangan agile**.",
        "Menguasai prinsip tata kelola data enterprise dan **strategi deployment cloud yang andal**.",
      ],
    },
  },
  {
    id: "unsil-2026",
    tier: "University",
    placement: {
      en: "Dean's List (GPA 3.75)",
      id: "Dean's List (IPK 3.75)",
    },
    title: {
      en: "Dean's List Academic Honor — Information Systems Graduate",
      id: "Penghargaan Prestasi Akademik Dean's List — Lulusan S1 Sistem Informasi",
    },
    organizer: "Fakultas Teknik, Universitas Siliwangi",
    date: "2022 – 2026",
    tags: ["Universitas Siliwangi", "Dean's List", "GPA 3.75 / 4.00", "Academic Excellence"],
    bullets: {
      en: [
        "Maintained top-tier academic standing **(GPA 3.75 / 4.00)** as an Information Systems Graduate from Universitas Siliwangi.",
        "Served as **Laboratory Teaching Assistant** across web programming, database systems, and algorithms courses.",
      ],
      id: [
        "Mempertahankan prestasi akademik papan atas **(IPK 3.75 / 4.00)** sebagai lulusan S1 Sistem Informasi Universitas Siliwangi.",
        "Mengabdi sebagai **Asisten Praktikum Laboratorium** untuk mata kuliah pemrograman web, sistem basis data, dan algoritma.",
      ],
    },
  },
];

interface AwardsGridProps {
  language: "en" | "id";
}

function renderHighlightedText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-neutral-950 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function AwardsGrid({ language }: AwardsGridProps) {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    "brighton-2025": true,
    "hgm-2026": true,
  });

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full">
      {/* Awards 3-Column Card Grid — Monochrome Black & White Aesthetic */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {awardsData.map((item) => {
          const isExpanded = !!expandedCards[item.id];
          const bulletsList = item.bullets[language] ?? item.bullets.en;
          const displayBullets = isExpanded ? bulletsList : bulletsList.slice(0, 2);
          const placementText = item.placement[language] ?? item.placement.en;
          const titleText = item.title[language] ?? item.title.en;

          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-neutral-900 dark:hover:border-neutral-400 p-6 transition-all duration-300 shadow-xs hover:shadow-lg dark:hover:shadow-neutral-950/50 group"
            >
              <div>
                {/* Header Badges — Monochrome */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="mono-type text-[0.62rem] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900/80">
                    {item.tier === "National"
                      ? language === "en"
                        ? "National"
                        : "Nasional"
                      : item.tier === "University"
                      ? language === "en"
                        ? "University"
                        : "Universitas"
                      : "Global"}
                  </span>
                  <span className="mono-type text-[0.62rem] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-950 dark:text-white bg-neutral-100/90 dark:bg-neutral-800/80">
                    {placementText}
                  </span>
                </div>

                {/* Trophy & Title — Monochrome Icon */}
                <div className="flex items-start gap-3 mb-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 shadow-xs group-hover:scale-105 transition-transform duration-200">
                    <Trophy className="h-4 w-4" />
                  </span>
                  <h3 className="display-type text-lg font-bold text-neutral-950 dark:text-white tracking-tight leading-snug">
                    {titleText}
                  </h3>
                </div>

                {/* Organizer */}
                <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 ml-11 mb-3">
                  {item.organizer}
                </p>

                {/* Date */}
                <div className="flex items-center gap-1.5 text-xs mono-type text-neutral-500 dark:text-neutral-400 ml-11 mb-4 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-neutral-400 dark:text-neutral-500" />
                  <span>{item.date}</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="mono-type text-[0.6rem] font-semibold px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800/60 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bullet Points with Bold Emphasis */}
                <ul className="space-y-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {displayBullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-neutral-800 dark:text-neutral-300 text-[10px] mt-0.5 shrink-0" aria-hidden="true">▪</span>
                      <span>{renderHighlightedText(bullet)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Expand/Collapse Toggle */}
              <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => toggleExpand(item.id)}
                  className="w-full flex items-center justify-center gap-1 text-xs mono-type font-semibold text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors py-1 cursor-pointer"
                >
                  {isExpanded ? (
                    <>
                      <span>{language === "en" ? "Collapse" : "Tutup"}</span>
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <span>{language === "en" ? "View full details" : "Lihat detail"}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
