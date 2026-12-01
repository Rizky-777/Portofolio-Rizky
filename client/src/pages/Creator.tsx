import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FolderOpen,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  creatorBrands,
  creatorProfile,
  creatorSpeakingPrints,
  creatorTestimonials,
  creatorTools,
  type CreatorBrand,
} from "@/data/creator";

/**
 * Deterministic 38-week × 7-day activity matrix for "Shipping & Creating in Public"
 */
function useActivityHeatmap() {
  return useMemo(() => {
    const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
    const cols: {
      level: 0 | 1 | 2 | 3 | 4;
      count: string;
      date: string;
    }[][] = [];

    for (let w = 0; w < 38; w++) {
      const week: { level: 0 | 1 | 2 | 3 | 4; count: string; date: string }[] = [];
      const monthName = months[Math.min(Math.floor(w / 4.3), months.length - 1)];
      for (let d = 0; d < 7; d++) {
        const seed = (w * 13 + d * 7 + (w % 5) * 3) % 19;
        let level: 0 | 1 | 2 | 3 | 4 = 0;
        let num = 0;
        if (seed >= 17) {
          level = 4;
          num = 18 + (seed % 7);
        } else if (seed >= 13) {
          level = 3;
          num = 11 + (seed % 6);
        } else if (seed >= 8) {
          level = 2;
          num = 5 + (seed % 5);
        } else if (seed >= 4) {
          level = 1;
          num = 1 + (seed % 3);
        }
        const dayOfMonth = ((w * 7 + d) % 28) + 1;
        week.push({
          level,
          count: num === 0 ? "No posts or commits" : `${num} content & code contributions`,
          date: `on ${monthName} ${dayOfMonth}, 2026`,
        });
      }
      cols.push(week);
    }
    return cols;
  }, []);
}

export default function Creator() {
  const [, navigate] = useLocation();

  // Inline hover preview card for intro links
  const [hoveredIntroKey, setHoveredIntroKey] = useState<string | null>(null);
  const [introMousePos, setIntroMousePos] = useState<{ x: number; y: number }>({ x: 140, y: 0 });
  const introRef = useRef<HTMLDivElement | null>(null);

  // Email copy state
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailHovered, setEmailHovered] = useState(false);

  // Selected work / brand carousel ref & continuous marquee state
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [carouselPaused, setCarouselPaused] = useState(false);

  // Speaking polaroid active highlight
  const [hoveredPrintId, setHoveredPrintId] = useState<number | null>(null);

  // Kind words quote slider
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Heatmap tooltip
  const heatmapCols = useActivityHeatmap();
  const [hoveredDay, setHoveredDay] = useState<{
    count: string;
    date: string;
    x: number;
    y: number;
  } | null>(null);
  const heatmapRef = useRef<HTMLDivElement | null>(null);

  // Tools hover preview
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [toolPos, setToolPos] = useState<{ x: number; y: number }>({ x: 130, y: 0 });
  const toolsRef = useRef<HTMLDivElement | null>(null);

  // Floating Contact Dock state
  const [dockOpen, setDockOpen] = useState(false);
  const [dockStep, setDockStep] = useState<"intro" | "form" | "sent">("intro");
  const [msgName, setMsgName] = useState("");
  const [msgEmail, setMsgEmail] = useState("");
  const [msgBody, setMsgBody] = useState("");

  useEffect(() => {
    document.title = "Rizky Maulana Harahap — AI Automation & Security Lab";
  }, []);

  // Continuous smooth right-to-left animation that pauses on hover / touch
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 58; // smooth continuous motion from right to left

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      if (!carouselPaused && el) {
        el.scrollLeft += speedPxPerSec * dt;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [carouselPaused]);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.min(520, el.clientWidth * 0.8);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(creatorProfile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${creatorProfile.email}`;
    }
  };

  const handleIntroHover = (key: string, e: React.MouseEvent<HTMLElement>) => {
    if (!introRef.current) return;
    const parentRect = introRef.current.getBoundingClientRect();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(
      Math.max(rect.left - parentRect.left + rect.width / 2, 130),
      parentRect.width - 130
    );
    const y = rect.top - parentRect.top;
    setIntroMousePos({ x, y });
    setHoveredIntroKey(key);
  };

  const handleToolHover = (name: string, e: React.MouseEvent<HTMLElement>) => {
    if (!toolsRef.current) return;
    const parentRect = toolsRef.current.getBoundingClientRect();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(
      Math.max(rect.left - parentRect.left + rect.width / 2, 130),
      parentRect.width - 130
    );
    const y = rect.top - parentRect.top;
    setToolPos({ x, y });
    setHoveredTool(name);
  };

  const handleDockSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!msgName.trim() || !msgEmail.trim() || !msgBody.trim()) return;
    const subject = encodeURIComponent(`AI & Engineering Collaboration — ${msgName}`);
    const body = encodeURIComponent(
      `Hi Rizky,\n\nName: ${msgName}\nEmail: ${msgEmail}\n\n${msgBody}`
    );
    window.open(`mailto:${creatorProfile.email}?subject=${subject}&body=${body}`, "_blank");
    setDockStep("sent");
  };

  const introPreviews: Record<string, { title: string; badge: string; image: string }> = {
    mlops: {
      title: "Production Credit Scoring & MLOps Telemetry",
      badge: "MLflow · Prometheus & Grafana Telemetry",
      image: "/documentation/evidence-grafana-telemetry.png",
    },
    brighton: {
      title: "Brighton Real Estate (Score 97.86)",
      badge: "Official Recommendation No. 001/DM/BRBP-04/9/2025",
      image: "/documentation/evidence-brighton-cert.jpg",
    },
    fleet: {
      title: "PT Humala Giat Mandiri (Score 98.5/100)",
      badge: "Fleet Monitoring & 500m Geofencing",
      image: "/documentation/evidence-hgm-portal.png",
    },
    jitet: {
      title: "Jurnal JITET Scientific Publication (Sinta 5)",
      badge: "Movie Recommender Systems",
      image: "/rizky-journal.webp",
    },
    samsung: {
      title: "Samsung Innovation Campus",
      badge: "AI & Deep Learning Certification",
      image: "/documentation/evidence-samsung-campus.png",
    },
    pijak: {
      title: "PIJAK (Pijar × IBM × Dicoding)",
      badge: "Enterprise Artificial Intelligence",
      image: "/documentation/evidence-pijak-grad.png",
    },
    credly: {
      title: "Credly Verified Badges (18 Credentials)",
      badge: "AWS, ISC2, IBM & Google Cloud",
      image: "/certificates/aws-educate-generative-ai.webp",
    },
    github: {
      title: "GitHub (@Rizky-777)",
      badge: "Open Source AI & Production Repos",
      image: "/documentation/evidence-mlflow-dashboard.png",
    },
    linkedin: {
      title: "LinkedIn (Rizky Maulana Harahap)",
      badge: "AI & Machine Learning Developer",
      image: "/rizky-portrait.webp",
    },
    instagram: {
      title: "Instagram (@riskimaulan41)",
      badge: "Tech Insights & Development Updates",
      image: "/rizky-portrait.webp",
    },
    tiktok: {
      title: "TikTok (@yaqsf)",
      badge: "Workflow Automation & CLI Demos",
      image: "/rizky-portrait.webp",
    },
  };

  const activeIntroPreview = hoveredIntroKey ? introPreviews[hoveredIntroKey] : null;
  const activeToolPreview = creatorTools.find((t) => t.name === hoveredTool) ?? null;

  return (
    <div className="min-h-dvh bg-[#FFFFFF] text-[#0A0A0A] antialiased selection:bg-[#ff6308]/15 selection:text-[#0A0A0A]">
      {/* Top Bar to switch between Engineering Dossier & Creator Portfolio */}
      <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-2 px-5 pt-5 text-[13px] text-[#0A0A0A]/65 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#f2f1ef] px-3 py-1.5 font-medium text-[#0A0A0A] transition-colors hover:bg-[#e5e4e0]"
        >
          <ArrowLeft className="size-3.5" />
          Main AI &amp; Data Portfolio
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#28c840]/12 px-2.5 py-1 text-[12px] font-medium text-[#1a7f2b]">
            <span className="size-1.5 rounded-full bg-[#28c840]" />
            Available for Content Creator (Part-Time · Remote)
          </span>
        </div>
      </div>

      {/* Main Container matching Faiz Intifada's exact 600px center + 960px breakout + full-bleed track anatomy */}
      <main className="pt-8 pb-32 sm:pt-16 sm:pb-40 lg:pt-20">
        {/* 1. HEADER & INTRO (600px column) */}
        <div className="mx-auto max-w-[600px] px-5 sm:px-0">
          <header className="relative z-10 flex items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => setDockOpen((v) => !v)}
              title="Open creator contact card"
              className="group relative size-12 shrink-0 cursor-pointer rounded-[16px] shadow-[0_4px_12px_#0000001f] outline-2 -outline-offset-1 outline-white sm:size-14 sm:rounded-[18px]"
            >
              <img
                src={creatorProfile.avatar}
                alt="Portrait of Rizky Maulana Harahap"
                className="size-full rounded-[16px] object-cover sm:rounded-[18px]"
              />
              <span className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full bg-[#28c840] ring-2 ring-white" />
            </button>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[17px] font-medium tracking-[-0.01em] text-[#0A0A0A]">
                  {creatorProfile.name}
                </h1>
              </div>
              <p className="text-[14px] text-[#0A0A0A]/65">{creatorProfile.role}</p>
            </div>
          </header>

          {/* Editorial Bio with Hover Preview Links (Faiz Intifada style: 65% black body, 100% black underlined links) */}
          <div
            ref={introRef}
            onMouseLeave={() => setHoveredIntroKey(null)}
            className="relative mt-8 flex flex-col gap-5 text-justify text-[16px]/[1.65] text-[#0A0A0A]/65 sm:mt-10"
          >
            <p className="text-justify">
              I’m an AI &amp; Machine Learning Developer and Full-Stack Software Engineer who architects end-to-end autonomous agent swarms, production telemetry systems, and data pipelines. Follow my technical journey, experiments, and code across{" "}
              <a
                href={creatorProfile.github}
                target="_blank"
                rel="noopener"
                onMouseEnter={(e) => handleIntroHover("github", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                GitHub
              </a>
              ,{" "}
              <a
                href={creatorProfile.linkedin}
                target="_blank"
                rel="noopener"
                onMouseEnter={(e) => handleIntroHover("linkedin", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                LinkedIn
              </a>
              , and verified credentials on{" "}
              <a
                href={creatorProfile.credly}
                target="_blank"
                rel="noopener"
                onMouseEnter={(e) => handleIntroHover("credly", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                Credly
              </a>
              . In my capstone project for{" "}
              <Link
                href="/creator/fleet-telemetry"
                onMouseEnter={(e) => handleIntroHover("fleet", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                PT Humala Giat Mandiri
              </Link>
              , I engineered a mission-critical Fleet Monitoring System with 500m Haversine geofencing, evaluated with an outstanding score of{" "}
              <span className="font-medium text-[#0A0A0A]">98.5 / 100</span>.
            </p>

            <p className="text-justify">
              I’m also an Outstanding Intern at{" "}
              <a
                href="#speaking"
                onMouseEnter={(e) => handleIntroHover("brighton", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                Brighton Real Estate
              </a>{" "}
              (Score 97.86 / 100 — Grade A+, Recommendation No. 001/DM/BRBP-04/9/2025), a published scientific researcher in{" "}
              <Link
                href="/creator/movie-recsys-jitet"
                onMouseEnter={(e) => handleIntroHover("jitet", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                Jurnal JITET (SINTA 5 Accredited)
              </Link>{" "}
              for movie recommendation systems, an AI Engineer graduate from{" "}
              <a
                href="#speaking"
                onMouseEnter={(e) => handleIntroHover("samsung", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                Samsung Innovation Campus (Batch 7, Score 97.00)
              </a>
              , and a full graduate of{" "}
              <a
                href="#speaking"
                onMouseEnter={(e) => handleIntroHover("pijak", e)}
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                PIJAK (Pijar × IBM × Dicoding)
              </a>{" "}
              with a capstone score of 96.00.
            </p>

            <p className="text-justify">
              Click any{" "}
              <a
                href="#work"
                className="font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
              >
                engineering lab below
              </a>{" "}
              to open its dedicated showcase page with technical architecture, evidence &amp; deliverables, or
              reach me directly by{" "}
              <span
                className="relative inline-block"
                onMouseEnter={() => setEmailHovered(true)}
                onMouseLeave={() => setEmailHovered(false)}
              >
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-pointer font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[4px] transition-colors hover:decoration-[#0A0A0A]"
                >
                  email
                </button>
                {/* Floating Copy Pill */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-20 flex h-8 -translate-x-1/2 items-center gap-1.5 rounded-full bg-white px-3 text-[13px] font-medium whitespace-nowrap shadow-[0_0_1px_#0000000f,0_4px_12px_#00000024] ring-1 ring-black/10 transition-all duration-150 ${
                    emailHovered || emailCopied
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-1 scale-95 opacity-0"
                  }`}
                >
                  {emailCopied ? (
                    <span className="inline-flex items-center gap-1 text-[#0c8463]">
                      <Check className="size-3.5" />
                      Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#0A0A0A]">
                      <Copy className="size-3.5 opacity-60" />
                      Copy email
                    </span>
                  )}
                </span>
              </span>
              .
            </p>

            {/* Quick Verified Metric Strip */}
            <div className="mt-2 grid grid-cols-2 gap-3 rounded-2xl bg-[#f9f8f6] p-4 ring-1 ring-[#0a0a0a]/8 sm:grid-cols-4">
              <div>
                <p className="text-[18px] font-semibold tracking-tight text-[#0A0A0A] tabular-nums">
                  98.5 / 100
                </p>
                <p className="text-[12px] text-[#0A0A0A]/60">PT HGM Evaluation</p>
              </div>
              <div>
                <p className="text-[18px] font-semibold tracking-tight text-[#0A0A0A] tabular-nums">
                  97.86 / 100
                </p>
                <p className="text-[12px] text-[#0A0A0A]/60">Brighton Recommendation</p>
              </div>
              <div>
                <p className="text-[18px] font-semibold tracking-tight text-[#0A0A0A] tabular-nums">
                  18 Badges
                </p>
                <p className="text-[12px] text-[#0A0A0A]/60">Credly Verified Wallet</p>
              </div>
              <div>
                <p className="text-[18px] font-semibold tracking-tight text-[#0A0A0A] tabular-nums">
                  4 Labs
                </p>
                <p className="text-[12px] text-[#0A0A0A]/60">AI · MLOps · Fleet · Security</p>
              </div>
            </div>

            {/* Floating Hover Image Preview Tooltip */}
            {activeIntroPreview ? (
              <div
                aria-hidden="true"
                style={{
                  left: `${introMousePos.x}px`,
                  top: `${Math.max(introMousePos.y - 178, -120)}px`,
                }}
                className="pointer-events-none absolute z-30 hidden w-[265px] -translate-x-1/2 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_0_1px_#0000000f,0_18px_40px_#00000026] ring-1 ring-black/10 transition-all duration-200 sm:block"
              >
                <div className="relative h-[142px] w-full overflow-hidden rounded-xl bg-[#f2f1ef]">
                  <img
                    src={activeIntroPreview.image}
                    alt=""
                    className="size-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-2.5 text-white">
                    <p className="truncate text-[12px] font-medium">{activeIntroPreview.title}</p>
                    <p className="truncate text-[11px] text-white/75">{activeIntroPreview.badge}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* 2. SELECTED WORK / BRAND COLLABORATIONS CAROUSEL (Auto-sliding right-to-left, pauses on hover) */}
        <section id="work" className="mt-16 scroll-mt-6 sm:mt-24">
          <div className="mx-auto flex max-w-[600px] items-center justify-between px-5 sm:px-0">
            <h2 className="text-[14px] text-[#0A0A0A]/65">
              Selected engineering labs &amp; production systems
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous engineering lab"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full text-[#0A0A0A]/65 transition-colors hover:bg-[#0a0a0a]/5 hover:text-[#0A0A0A]"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next engineering lab"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full text-[#0A0A0A]/65 transition-colors hover:bg-[#0a0a0a]/5 hover:text-[#0A0A0A]"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            onTouchStart={() => setCarouselPaused(true)}
            onTouchEnd={() => setCarouselPaused(false)}
            className="no-scrollbar mt-3 overflow-x-auto overscroll-x-contain py-2"
          >
            <ul className="flex w-max gap-4 px-5 sm:gap-6">
              {[...creatorBrands, ...creatorBrands].map((brand: CreatorBrand, idx) => (
                <li key={`${brand.id}-${idx}`} className="shrink-0">
                  <Link
                    href={`/creator/${brand.slug}`}
                    className="group relative block aspect-[1120/746] w-[min(520px,84vw)] overflow-hidden rounded-[24px] bg-[#f2f1ef] text-left shadow-sm ring-1 ring-black/10 transition-all"
                  >
                    <img
                      src={brand.image}
                      alt={brand.name}
                      loading="lazy"
                      className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

                    {/* Top Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium text-[#0A0A0A] shadow-sm backdrop-blur-xs">
                        <span
                          className="size-2 rounded-full"
                          style={{ backgroundColor: brand.accent }}
                        />
                        {brand.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-[11.5px] font-medium text-white backdrop-blur-xs transition-transform group-hover:scale-105">
                        Open Page
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>

                    {/* Bottom Details */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                      <p className="text-[12px] font-medium tracking-wide text-white/75 uppercase">
                        {brand.role} · {brand.contentCountLabel}
                      </p>
                      <h3 className="mt-1 text-[20px] font-semibold tracking-tight text-white sm:text-[22px]">
                        {brand.shortName}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-white/85">
                        {brand.summary}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. COLLABORATION DIRECTORY (Clean Per-Partnership Index — Click to open dedicated page with all videos) */}
        <section id="directory" className="mx-auto mt-16 max-w-[600px] scroll-mt-6 px-5 sm:mt-24 sm:px-0">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] text-[#0A0A0A]/65">
              Engineering archive by production lab
            </h2>
            <span className="text-[13px] text-[#0A0A0A]/65 tabular-nums">
              4 production labs · 15+ engineering modules &amp; evidence
            </span>
          </div>

          <ul className="mt-3 divide-y divide-[#0a0a0a]/6 border-t border-[#0a0a0a]/6">
            {creatorBrands.map((brand) => (
              <li key={brand.id}>
                <Link
                  href={`/creator/${brand.slug}`}
                  className="group flex flex-col justify-between gap-2 py-4 transition-colors sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f2f1ef] ring-1 ring-black/10">
                      <img
                        src={brand.image}
                        alt=""
                        className="size-full object-cover"
                      />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-[#0A0A0A] transition-colors group-hover:text-[#ff6308]">
                          {brand.shortName}
                        </span>
                        <span className="rounded-full bg-[#f2f1ef] px-2 py-0.5 text-[11px] font-medium text-[#0A0A0A]/75">
                          {brand.contentCountLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13.5px] text-[#0A0A0A]/65">
                        {brand.role} · {brand.period}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pl-13.5 sm:justify-end sm:pl-0">
                    <span className="text-[13px] font-medium text-[#1a7f2b] tabular-nums">
                      {brand.totalViewsSummary}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f2f1ef] px-2.5 py-1 text-[12px] font-medium text-[#0A0A0A] transition-colors group-hover:bg-[#0A0A0A] group-hover:text-white">
                      <FolderOpen className="size-3" />
                      View contents
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. SPEAKING, WORKSHOPS & CAMPAIGN MILESTONES (Faiz Polaroid Stack + Synchronized Hover List) */}
        <section id="speaking" className="mt-20 scroll-mt-6 sm:mt-28">
          <div className="mx-auto flex max-w-[600px] items-center justify-between px-5 sm:px-0">
            <h2 className="text-[14px] text-[#0A0A0A]/65">
              Campaign milestones, speaking &amp; awards
            </h2>
            <p className="text-[13px] text-[#0A0A0A]/65 tabular-nums">
              8+ workshops · 1,000+ students
            </p>
          </div>

          {/* Desktop Scattered Polaroid Pile (960px breakout container, visible on lg+) */}
          <div className="relative mx-auto mt-6 hidden h-[540px] max-w-[960px] lg:block">
            {creatorSpeakingPrints.map((item) => {
              const isHighlighted = hoveredPrintId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => navigate(`/creator/${item.brandSlug}`)}
                  onMouseEnter={() => setHoveredPrintId(item.id)}
                  onMouseLeave={() => setHoveredPrintId(null)}
                  style={{
                    left: item.desktopPos.left,
                    top: item.desktopPos.top,
                    width: item.desktopPos.width,
                    transform: isHighlighted
                      ? "translateY(-10px) rotate(0deg) scale(1.04)"
                      : `rotate(${item.desktopPos.rotate})`,
                    zIndex: isHighlighted ? 20 : item.desktopPos.zIndex,
                  }}
                  className={`absolute cursor-pointer rounded-[2px] bg-[#f7f3ea] p-3 pb-0 transition-all duration-250 ease-out ${
                    isHighlighted
                      ? "shadow-[0_6px_12px_-4px_#00000014,0_28px_44px_-12px_#00000045]"
                      : "shadow-[0_0_0_1px_#0000000d,0_2px_4px_#0000000f,0_14px_28px_-8px_#00000038]"
                  }`}
                >
                  <span
                    className={`relative block overflow-hidden bg-[#f2f1ef] ${
                      item.aspect === "3/4" ? "aspect-[3/4]" : "aspect-[3/2]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="block size-full object-cover contrast-[1.04] saturate-90 sepia-[0.06]"
                    />
                    <span className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_10px_#0000002e] ring-1 ring-black/10 ring-inset" />
                  </span>
                  <span
                    style={{ fontFamily: "'Caveat', cursive" }}
                    className="flex h-[52px] items-end justify-between gap-2 px-0.5 pb-2.5 leading-none text-[#1f2a44]"
                  >
                    <span className="truncate text-[21px] font-semibold">{item.caption}</span>
                    <span className="shrink-0 text-[16px] text-[#1f2a44]/75">{item.date}</span>
                  </span>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Swipe Row of Polaroids */}
          <ul className="no-scrollbar -mt-1 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto overscroll-x-contain px-5 py-8 lg:hidden">
            {creatorSpeakingPrints.map((item) => (
              <li key={item.id} className="shrink-0 snap-start">
                <Link
                  href={`/creator/${item.brandSlug}`}
                  style={{ transform: `rotate(${item.mobileRotate})` }}
                  className="block w-[min(260px,72vw)] rounded-[2px] bg-[#f7f3ea] p-3 pb-0 shadow-[0_0_0_1px_#0000000d,0_2px_4px_#0000000f,0_14px_28px_-8px_#00000038]"
                >
                  <span className="relative block aspect-[3/2] overflow-hidden bg-[#f2f1ef]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="block size-full object-cover contrast-[1.04] saturate-90 sepia-[0.06]"
                    />
                    <span className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_10px_#0000002e] ring-1 ring-black/10 ring-inset" />
                  </span>
                  <span
                    style={{ fontFamily: "'Caveat', cursive" }}
                    className="flex h-[52px] items-end justify-between gap-2 px-0.5 pb-2.5 leading-none text-[#1f2a44]"
                  >
                    <span className="truncate text-[21px] font-semibold">{item.caption}</span>
                    <span className="shrink-0 text-[16px] text-[#1f2a44]/75">{item.date}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Table rows below Polaroids — hovering a row lifts the matching polaroid */}
          <div className="mx-auto max-w-[600px] px-5 sm:px-0">
            <ul className="mt-2 divide-y divide-[#0a0a0a]/6 border-t border-[#0a0a0a]/6 lg:mt-6">
              {creatorSpeakingPrints.map((item) => {
                const isActive = hoveredPrintId === item.id;
                return (
                  <li
                    key={item.id}
                    onClick={() => navigate(`/creator/${item.brandSlug}`)}
                    onMouseEnter={() => setHoveredPrintId(item.id)}
                    onMouseLeave={() => setHoveredPrintId(null)}
                    className={`grid cursor-pointer grid-cols-1 items-baseline gap-0.5 py-3 transition-colors sm:grid-cols-[1fr_auto] sm:gap-6 ${
                      isActive ? "text-[#ff6308]" : "text-[#0A0A0A]"
                    }`}
                  >
                    <span className="flex flex-col">
                      <span className="font-medium text-pretty">{item.title}</span>
                      <span className="text-[14px] text-[#0A0A0A]/65">{item.organizer}</span>
                    </span>
                    <span className="text-[13px] whitespace-nowrap text-[#0A0A0A]/65 tabular-nums">
                      {item.date} · {item.audience}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 5. WHY TEHC HOUSE / KIND WORDS (Faiz "Kind words" blur-transition quote slider) */}
        <section className="mx-auto mt-16 max-w-[600px] px-5 sm:mt-24 sm:px-0">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] text-[#0A0A0A]/65">
              Campaign evidence &amp; impact
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-[#0A0A0A]/65 tabular-nums">
                {quoteIndex + 1} / {creatorTestimonials.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuoteIndex((i) => (i - 1 + creatorTestimonials.length) % creatorTestimonials.length)
                }
                aria-label="Previous quote"
                className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 transition-colors hover:bg-[#0a0a0a]/5 hover:text-[#0A0A0A]"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setQuoteIndex((i) => (i + 1) % creatorTestimonials.length)}
                aria-label="Next quote"
                className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 transition-colors hover:bg-[#0a0a0a]/5 hover:text-[#0A0A0A]"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid">
            {creatorTestimonials.map((q, idx) => {
              const active = idx === quoteIndex;
              return (
                <figure
                  key={idx}
                  aria-hidden={!active}
                  className={`col-start-1 row-start-1 flex flex-col justify-between gap-5 transition-all duration-300 ${
                    active
                      ? "visible translate-y-0 opacity-100 blur-none"
                      : "pointer-events-none invisible translate-y-1 opacity-0 blur-[3px]"
                  }`}
                >
                  <blockquote className="text-[18px]/[1.55] tracking-[-0.01em] text-pretty text-[#0A0A0A]">
                    “{q.quote}”
                  </blockquote>
                  <figcaption className="flex items-center gap-2.5 text-[14px]">
                    <img
                      src={q.avatar}
                      alt=""
                      className="size-7 rounded-lg bg-[#f2f1ef] object-cover ring-1 ring-black/10"
                    />
                    <span>
                      <span className="font-medium text-[#0A0A0A]">{q.author}</span>
                      <span className="text-[#0A0A0A]/65"> · {q.role}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* 6. SHIPPING & CREATING IN PUBLIC (Faiz orange GitHub / Content activity heatmap) */}
        <section className="mx-auto mt-16 max-w-[600px] px-5 sm:mt-24 sm:px-0">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] text-[#0A0A0A]/65">
              Shipping &amp; creating in public
            </h2>
            <a
              href={creatorProfile.github}
              target="_blank"
              rel="noopener"
              className="text-[14px] text-[#0A0A0A]/65 transition-colors hover:text-[#0A0A0A]"
            >
              @Rizky-777
            </a>
          </div>

          <p className="mt-4 text-[15px]">
            <span className="font-medium tabular-nums">1,240+</span>{" "}
            <span className="text-[#0A0A0A]/65">
              code commits, short-form Reels &amp; technical case studies in the last 9 months
            </span>
          </p>

          <div
            ref={heatmapRef}
            onMouseLeave={() => setHoveredDay(null)}
            className="relative mt-4 flex justify-end overflow-x-clip sm:justify-start"
          >
            <div className="flex gap-[3px]" role="img" aria-label="Content and code activity heatmap">
              {heatmapCols.map((week, wIdx) => (
                <div
                  key={wIdx}
                  className={`flex flex-col gap-[3px] ${wIdx < 14 ? "hidden sm:flex" : "flex"}`}
                >
                  {week.map((day, dIdx) => {
                    const bgClass =
                      day.level === 4
                        ? "bg-[#ff6308]"
                        : day.level === 3
                          ? "bg-[#ff6308]/75"
                          : day.level === 2
                            ? "bg-[#ff6308]/50"
                            : day.level === 1
                              ? "bg-[#ff6308]/25"
                              : "bg-[#0A0A0A]/5";
                    return (
                      <span
                        key={dIdx}
                        onMouseEnter={(e) => {
                          if (!heatmapRef.current) return;
                          const parentRect = heatmapRef.current.getBoundingClientRect();
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredDay({
                            count: day.count,
                            date: day.date,
                            x: Math.min(
                              Math.max(rect.left - parentRect.left + rect.width / 2, 110),
                              parentRect.width - 110
                            ),
                            y: rect.top - parentRect.top,
                          });
                        }}
                        className={`size-3 rounded-[3px] transition-transform hover:scale-125 hover:outline hover:outline-1 hover:outline-[#0A0A0A]/40 ${bgClass}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            {hoveredDay ? (
              <div
                aria-hidden="true"
                style={{
                  left: `${hoveredDay.x}px`,
                  top: `${hoveredDay.y - 34}px`,
                }}
                className="pointer-events-none absolute z-20 flex h-7 -translate-x-1/2 items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-2.5 text-[12px] whitespace-nowrap text-white shadow-md"
              >
                <span className="font-medium tabular-nums">{hoveredDay.count}</span>
                <span className="text-white/60">{hoveredDay.date}</span>
              </div>
            ) : null}
          </div>
        </section>

        {/* 7. TOOLS I USE FOR CONTENT & ANALYTICS (Faiz "Tools I use" inline squircle list with floating preview) */}
        <section className="mx-auto mt-16 max-w-[600px] px-5 sm:mt-24 sm:px-0">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] text-[#0A0A0A]/65">
              Tools I use to script, edit, design &amp; track
            </h2>
          </div>

          <div
            ref={toolsRef}
            onMouseLeave={() => setHoveredTool(null)}
            className="relative mt-4"
          >
            <ul className="flex flex-wrap gap-y-2.5 text-[15px] text-[#0A0A0A]/65">
              {creatorTools.map((tool, index) => (
                <li key={tool.name} className="flex items-center whitespace-nowrap">
                  <span
                    onMouseEnter={(e) => handleToolHover(tool.name, e)}
                    className="inline-flex cursor-default items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors duration-150 hover:bg-[#0a0a0a]/5 hover:text-[#0A0A0A]"
                  >
                    <span
                      style={{ backgroundColor: tool.color }}
                      className="inline-flex size-[18px] shrink-0 items-center justify-center rounded-[5px] text-[10px] font-bold text-white shadow-2xs"
                    >
                      {tool.name.slice(0, 1)}
                    </span>
                    <span className="font-medium">{tool.name}</span>
                  </span>
                  {index < creatorTools.length - 1 ? (
                    <span aria-hidden="true" className="mx-1.5 text-[#0A0A0A]/30">
                      ·
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>

            {activeToolPreview ? (
              <div
                aria-hidden="true"
                style={{
                  left: `${toolPos.x}px`,
                  top: `${toolPos.y - 178}px`,
                }}
                className="pointer-events-none absolute z-30 hidden w-[265px] -translate-x-1/2 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_0_1px_#0000000f,0_18px_40px_#00000026] ring-1 ring-black/10 sm:block"
              >
                <div className="relative h-[142px] w-full overflow-hidden rounded-xl bg-[#f2f1ef]">
                  <img
                    src={activeToolPreview.previewImage}
                    alt=""
                    className="size-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-2.5 text-white">
                    <p className="text-[12px] font-semibold">
                      {activeToolPreview.name} · {activeToolPreview.category}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white/80">
                      {activeToolPreview.description}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* 8. ENGINEERING VALUE PROPOSITION */}
        <section className="mx-auto mt-16 max-w-[600px] px-5 sm:mt-24 sm:px-0">
          <div className="rounded-[22px] bg-[#f9f8f6] p-6 ring-1 ring-[#0a0a0a]/8">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff6308]/12 px-2.5 py-1 text-[12px] font-medium text-[#ff6308]">
                <Sparkles className="size-3.5" />
                Engineering Capabilities &amp; Value Proposition
              </span>
              <span className="text-[12px] text-[#0A0A0A]/50 tabular-nums">
                AI &amp; Full-Stack Systems
              </span>
            </div>
            <h3 className="mt-3 text-[18px] font-semibold tracking-tight text-[#0A0A0A]">
              How I Architect Scalable Systems, Autonomous AI &amp; Robust Solutions
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-justify text-[14px] leading-relaxed text-[#0A0A0A]/75">
              <li className="flex items-start gap-2.5">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#ff6308]" />
                <span>
                  <strong className="font-medium text-[#0A0A0A]">
                    Proven Production Systems &amp; Field Track Record:
                  </strong>{" "}
                  Architected the Fleet Monitoring System for PT Humala Giat Mandiri with 500m Haversine geofencing (evaluated at 98.5/100) + Outstanding Performance at Brighton Real Estate (Score 97.86/100, Grade A+) + Published paper in Jurnal JITET (Sinta 5).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#ff6308]" />
                <span>
                  <strong className="font-medium text-[#0A0A0A]">
                    Strong Academic &amp; Certification Grounding:
                  </strong>{" "}
                  Information Systems Graduate from Universitas Siliwangi (IPK 3.75), 18 verified Credly credentials (AWS, ISC2 Candidate, IBM SkillsBuild), Samsung Innovation Campus Batch 7 (97.00), and Test Automation University.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#ff6308]" />
                <span>
                  <strong className="font-medium text-[#0A0A0A]">
                    Autonomous AI Swarms &amp; Full-Stack Fluency:
                  </strong>{" "}
                  End-to-end execution across Laravel 12, Filament v3, Python, PyTorch, Scikit-learn, MLOps (Prometheus, Grafana, MLflow), n8n RAG, and MCP terminal automation swarms.
                </span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${creatorProfile.email}?subject=${encodeURIComponent("Collaboration Inquiry — Rizky Maulana Harahap")}`}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0A0A0A] px-4 text-[13.5px] font-medium text-white transition-transform active:scale-[0.97]"
              >
                <Mail className="size-4" />
                Email Rizky
              </a>
              <Link
                href="/creator/fleet-telemetry"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-[13.5px] font-medium text-[#0A0A0A] ring-1 ring-black/12 transition-colors hover:bg-[#f2f1ef]"
              >
                View Fleet Telemetry
                <ArrowUpRight className="size-3.5 opacity-60" />
              </Link>
              <a
                href="/CV_Rizky_Maulana_Harahap_Terbaru.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-[13.5px] font-medium text-[#0A0A0A] ring-1 ring-black/12 transition-colors hover:bg-[#f2f1ef]"
              >
                Resume PDF
                <ExternalLink className="size-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </section>

        {/* 9. MINIMAL FOOTER (Faiz exact footer) */}
        <footer className="mx-auto mt-20 max-w-[600px] border-t border-[#0a0a0a]/6 px-5 pt-6 text-[13px] text-[#0A0A0A]/65 tabular-nums sm:mt-[120px] sm:px-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>© 2026 Rizky Maulana Harahap</span>
            <Link
              href="/"
              className="underline decoration-[#0A0A0A]/30 underline-offset-[3px] hover:text-[#0A0A0A]"
            >
              portofolio-rizky-psi.vercel.app
            </Link>
          </div>
        </footer>
      </main>

      {/* FLOATING BOTTOM-LEFT CONTACT DOCK (Exact Faiz Intifada Contact Card Dock) */}
      <div className="fixed bottom-6 left-6 z-40">
        <div className="relative flex items-end gap-3">
          {/* Squircle Avatar Trigger with Green Status Dot */}
          <button
            type="button"
            onClick={() => {
              setDockOpen((v) => !v);
              setDockStep("intro");
            }}
            aria-label="Contact Rizky"
            className="group relative block size-11 shrink-0 cursor-pointer rounded-xl shadow-[0_4px_12px_#00000026] ring-1 ring-black/15 transition-transform active:scale-95"
          >
            <img
              src={creatorProfile.avatar}
              alt="Rizky Maulana Harahap"
              className="size-full rounded-xl object-cover"
            />
            <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full bg-[#28c840] ring-2 ring-white" />
          </button>

          {/* Morphing Contact Card */}
          {dockOpen ? (
            <div
              role="group"
              aria-label="Contact Rizky"
              className="flex w-[min(321px,calc(100vw-88px))] flex-col rounded-[22px] bg-white shadow-[0_0_0.5px_#0003,0_18px_28px_#00000026] ring-1 ring-black/10 transition-all duration-200"
            >
              {dockStep === "intro" ? (
                <div className="flex flex-col gap-3.5 px-4 pt-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={creatorProfile.avatar}
                      alt=""
                      className="size-11 shrink-0 rounded-[13px] object-cover ring-1 ring-black/10"
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[15.5px] font-medium text-[#0A0A0A]">
                        {creatorProfile.name}
                      </span>
                      <span className="text-[12.5px] text-[#0A0A0A]/65">
                        AI Engineer &amp; Full-Stack Developer
                      </span>
                    </div>
                  </div>
                  <span className="flex w-fit items-center gap-1.5 rounded-full bg-[#28c840]/12 px-2.5 py-[5px] text-[12.5px] font-medium text-[#1a7f2b]">
                    <span className="size-[7px] rounded-full bg-[#28c840]" />
                    Available for AI &amp; Full-Stack roles
                  </span>
                  <div className="flex flex-col gap-2.5 pt-1 pb-3">
                    <button
                      type="button"
                      onClick={() => setDockStep("form")}
                      className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A0A0A] text-[14px] font-medium text-white transition-transform active:scale-[0.97]"
                    >
                      Write a message
                    </button>
                    <p className="text-center text-[12.5px] text-[#0A0A0A]/65">
                      or email{" "}
                      <a
                        href={`mailto:${creatorProfile.email}`}
                        className="text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-[3px] hover:decoration-[#0A0A0A]"
                      >
                        {creatorProfile.email}
                      </a>
                    </p>
                  </div>
                </div>
              ) : null}

              {dockStep === "form" ? (
                <form onSubmit={handleDockSubmit} className="flex flex-col gap-3 px-4 pt-3.5 pb-3">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setDockStep("intro")}
                      className="inline-flex items-center gap-1 text-[13px] text-[#0A0A0A]/65 hover:text-[#0A0A0A]"
                    >
                      <ChevronLeft className="size-4" />
                      Back
                    </button>
                    <span className="text-[14px] font-medium">Message Rizky</span>
                    <span className="w-8" />
                  </div>
                  <label className="flex flex-col gap-1">
                    <span className="text-[12px] text-[#0A0A0A]/65">Name</span>
                    <input
                      type="text"
                      required
                      value={msgName}
                      onChange={(e) => setMsgName(e.target.value)}
                      placeholder="Your name / agency"
                      className="h-10 w-full rounded-xl bg-[#f9f8f6] px-3 text-[14px] text-[#0A0A0A] ring-1 ring-black/10 ring-inset focus:outline-2 focus:outline-[#0A0A0A]"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[12px] text-[#0A0A0A]/65">Email</span>
                    <input
                      type="email"
                      required
                      value={msgEmail}
                      onChange={(e) => setMsgEmail(e.target.value)}
                      placeholder="team@tehchouse.com"
                      className="h-10 w-full rounded-xl bg-[#f9f8f6] px-3 text-[14px] text-[#0A0A0A] ring-1 ring-black/10 ring-inset focus:outline-2 focus:outline-[#0A0A0A]"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[12px] text-[#0A0A0A]/65">Message</span>
                    <textarea
                      required
                      rows={3}
                      value={msgBody}
                      onChange={(e) => setMsgBody(e.target.value)}
                      placeholder="What content are we building?"
                      className="w-full resize-none rounded-xl bg-[#f9f8f6] p-3 text-[14px] text-[#0A0A0A] ring-1 ring-black/10 ring-inset focus:outline-2 focus:outline-[#0A0A0A]"
                    />
                  </label>
                  <button
                    type="submit"
                    className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A0A0A] text-[13.5px] font-medium text-white transition-transform active:scale-[0.97]"
                  >
                    <Send className="size-3.5" />
                    Send message
                  </button>
                </form>
              ) : null}

              {dockStep === "sent" ? (
                <div className="flex flex-col items-center gap-2 px-4 py-6 text-center">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#28c840] text-white">
                    <Check className="size-5" />
                  </span>
                  <p className="text-[15px] font-medium">Email draft opened!</p>
                  <button
                    type="button"
                    onClick={() => {
                      setMsgBody("");
                      setDockStep("intro");
                    }}
                    className="text-[13px] text-[#0A0A0A]/65 underline underline-offset-2 hover:text-[#0A0A0A]"
                  >
                    Back to card
                  </button>
                </div>
              ) : null}

              {/* Bottom Icon Bar */}
              <div className="h-px bg-[#0a0a0a]/6" />
              <div className="flex h-11 items-center justify-between px-2">
                <div className="flex items-center gap-0.5">
                  <a
                    href={`mailto:${creatorProfile.email}`}
                    title="Email"
                    className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                  >
                    <Mail className="size-4" />
                  </a>
                  <a
                    href={creatorProfile.whatsapp}
                    target="_blank"
                    rel="noopener"
                    title="WhatsApp"
                    className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                  >
                    <MessageCircle className="size-4" />
                  </a>
                  <a
                    href={creatorProfile.instagram}
                    target="_blank"
                    rel="noopener"
                    title="Instagram (@riskimaulan41)"
                    className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                  >
                    <Instagram className="size-4" />
                  </a>
                  <a
                    href={creatorProfile.tiktok}
                    target="_blank"
                    rel="noopener"
                    title="TikTok (@yaqsf)"
                    className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                  >
                    <svg className="size-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.32a6.34 6.34 0 0 0-.85-.06A6.34 6.34 0 0 0 3.15 15.6a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V7.93a8.16 8.16 0 0 0 4.81 1.56V6.04a4.85 4.85 0 0 1-1.05-.25v.9z"/>
                    </svg>
                  </a>
                  <a
                    href={creatorProfile.linkedin}
                    target="_blank"
                    rel="noopener"
                    title="LinkedIn"
                    className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                  >
                    <Linkedin className="size-4" />
                  </a>
                  <a
                    href={creatorProfile.github}
                    target="_blank"
                    rel="noopener"
                    title="GitHub"
                    className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                  >
                    <Github className="size-4" />
                  </a>
                  <a
                    href={creatorProfile.credly}
                    target="_blank"
                    rel="noopener"
                    title="Credly Verified Badges"
                    className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                  >
                    <span className="flex size-4 items-center justify-center rounded-full bg-[#FF6B00] text-[9px] font-black text-white">
                      C
                    </span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setDockOpen(false)}
                  aria-label="Close contact card"
                  className="flex size-8 items-center justify-center rounded-full text-[#0A0A0A]/65 hover:bg-[#f2f1ef] hover:text-[#0A0A0A]"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
