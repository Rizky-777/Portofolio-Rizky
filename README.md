# Rizky Maulana Harahap — Signal Ledger Portfolio & AI Engineering Dossier

<div align="center">

[![React 19](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 7](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br />

**A high-performance, editorial single-page portfolio and applied AI engineering dossier.**  
Engineered with an evidence-first philosophy, bilingual internationalization, persistent dual-theme architecture, and bespoke technical interactions.

[**GitHub Repository**](https://github.com/Rizky-777/Portofolio-Rizky) · [**GitHub Profile**](https://github.com/Rizky-777) · [**Connect on LinkedIn**](https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/)

</div>

---

## 📑 Table of Contents

- [Executive Summary](#-executive-summary)
- [Key Features & Capabilities](#-key-features--capabilities)
- [Architecture & System Design](#-architecture--system-design)
- [Design System: Signal Ledger](#-design-system-signal-ledger)
  - [Color Palette Tokens](#color-palette-tokens)
  - [Typographic Hierarchy](#typographic-hierarchy)
  - [Motion & Micro-Interaction Philosophy](#motion--micro-interaction-philosophy)
- [Engineering Toolkit & Tech Stack](#-engineering-toolkit--tech-stack)
- [Featured Engineering Projects](#-featured-engineering-projects)
- [Repository Structure](#-repository-structure)
- [Single Source of Truth Configuration](#-single-source-of-truth-configuration)
- [Getting Started & Local Development](#-getting-started--local-development)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development Server](#development-server)
  - [Type Checking & Production Build](#type-checking--production-build)
- [Deployment & CI/CD Pipeline](#-deployment--cicd-pipeline)
- [Performance, Accessibility & SEO](#-performance-accessibility--seo)
- [Professional Profile & Contact](#-professional-profile--contact)
- [License & Acknowledgments](#-license--acknowledgments)

---

## 💡 Executive Summary

This repository houses the source code for the personal portfolio of **Rizky Maulana Harahap**, an **AI Engineer & Full-Stack Developer** studying Information Systems at Universitas Siliwangi (*GPA 3.75 / 4.00*).

Rather than defaulting to cookie-cutter developer landing page templates with generic glass cards, this application implements the bespoke **Signal Ledger** design system: an editorial visual experience influenced by academic research journals, system dossiers, and high-end institutional reports.

### Professional Snapshot
- **Core Specialization:** Applied Artificial Intelligence, Machine Learning & Deep Learning, Full-Stack Software Engineering (Laravel 12, Filament v3, React 19, TypeScript), MLOps Experiment Tracking (MLflow, Prometheus, Grafana, GitHub Actions CI/CD), and Network Penetration Testing.
- **Industry & Academic Impact:**
  - **PT Humala Giat Mandiri:** Evaluated **98.5 / 100** for engineering a production Fleet Monitoring System with 500m Haversine geofencing using Laravel 12 & Filament v3.
  - **Brighton Real Estate:** Evaluated **97.86 / 100** with an official Recommendation Letter (No: `001/DM/BRBP-04/9/2025`) from Business Manager Copernicus Ivanojulio, ST, C.CT.
  - **Scientific Research:** Published peer-reviewed research on Movie Recommender Systems in **Jurnal JITET** (SINTA 2 accredited).
  - **Certifications:** Samsung Innovation Campus AI & Deep Learning (Batch 7), Program PIJAK AI Engineer IBM SkillsBuild x Dicoding (Capstone Score 96), AWS Educate Generative AI, ISC2 Candidate in Cybersecurity, ID-Networkers.

---

## 🌟 Key Features & Capabilities

| Capability | Engineering Implementation | Benefit |
| :--- | :--- | :--- |
| **🌐 Full Bilingual i18n** | Custom React `LanguageContext` with `localStorage` memory and dictionary tree in `translations.ts` | Seamless one-click toggling between **English** and **Bahasa Indonesia** across all UI elements, headings, case study summaries, and timelines without layout reflow. |
| **🌓 Adaptive Dual Themes** | `ThemeContext` utilizing DOM root class toggling (`dark`) + local storage persistence | Flawless readability in both a warm editorial cream paper theme (`#FAF9F5`) and deep midnight navy dark mode (`#0B1735`), compliant with WCAG AAA contrast ratios. |
| **🧭 Sliding Active Nav Pill** | Real-time viewport scroll-spy coupled with hardware-accelerated CSS `transform` interpolation | Tactile, fluid navigation tracking the reader's vertical reading progress across 6 thematic page sections. |
| **🔍 Interactive Project Modals** | Accessible Radix UI Dialog primitives (`client/src/components/ui/dialog.tsx`) | Allows deep technical inspection of projects (architecture details, metric outcomes, stack badges, and live demo / source links) with focus traps and keyboard dismissal (`ESC`). |
| **🏆 3D Certificate Coverflow** | Bespoke carousel engine (`CertificateCoverflow.tsx`) with dynamic perspective, drag physics, and modal zoom | Interactive presentation of verified diplomas, Brighton Real Estate credentials, Samsung AI, IBM SkillsBuild, and AWS credentials. |
| **🎨 Bespoke Tech Stack Matrix** | Custom SVG icon component (`TechIcon.tsx`) with 8 categorization tabs | Filterable catalog covering 80+ tools, languages, and frameworks with theme-aware hover contrast and brand accents. |
| **⚡ Watermark Typography** | Giant display text **RIZKY / MAULANA HARAHAP** with responsive viewport units (`vw`) | Sophisticated editorial branding anchored in the background canvas that does not obstruct interactive elements. |
| **♿ Strict Accessibility** | Native skip-links, ARIA landmarks, semantic HTML5, visible focus indicators, and `prefers-reduced-motion` | Usable across all modern assistive devices, keyboard-only operators, and low-bandwidth connections. |

---

## 🏗️ Architecture & System Design

The application is structured as a zero-latency client-side Single Page Application (SPA) powered by **React 19**, **Vite 7**, and **Tailwind CSS 4**, bundled for high-efficiency edge delivery on **Vercel** or **Wasmer**.

```mermaid
graph TD
    User([Client / Browser]) -->|HTTPS Request| CDN[Vercel / Wasmer Global Edge CDN]
    CDN -->|Static Assets & PDF| SPA[Single Page Application Bundle]
    
    subgraph Client-Side Runtime [React 19 Application Root]
        SPA --> App[App.tsx]
        App --> ErrBound[ErrorBoundary]
        ThemeCtx[ThemeProvider<br/>Light / Dark Switchable]
        LangCtx[LanguageProvider<br/>EN / ID Localization]
        App --> ThemeCtx
        ThemeCtx --> LangCtx
        LangCtx --> TooltipProv[Radix Tooltip & Toast Provider]
        
        TooltipProv --> Wouter[Wouter Router]
        Wouter -->|Route: /| Home[Home.tsx - Main Dossier]
        Wouter -->|Route: /creator| Creator[Creator.tsx - AI Lab]
        Wouter -->|Route: /creator/:slug| CreatorDetail[CreatorDetail.tsx - Case Study]
        Wouter -->|Route: /404| NotFound[NotFound.tsx - Branded 404]
    end

    subgraph Data Layer [Single Source of Truth]
        Home -->|Reads Config & Data| PortfolioData[(portfolio.ts)]
        Home -->|Reads i18n Strings| Translations[(translations.ts)]
        Creator -->|Reads Lab Data| CreatorData[(creator.ts)]
        PortfolioData -.-> PublicAssets[/public/ WebP Images & PDFs/]
    end
```

---

## 🎨 Design System: Signal Ledger

### Color Palette Tokens

```css
:root {
  --signal-cream: #FAF9F5;       /* Warm editorial paper ground */
  --signal-navy: #0B1735;        /* Deep midnight navy authority */
  --signal-cobalt: #246BFD;      /* Precision primary accent */
  --signal-slate: #1E293B;       /* Secondary typography & surfaces */
  --signal-graphite: #64748B;    /* Monospace metadata rules */
  --signal-border: rgba(11, 23, 53, 0.08);
}

.dark {
  --signal-cream: #0B1735;       /* Deep canvas */
  --signal-navy: #FAF9F5;        /* High-contrast headlines */
  --signal-cobalt: #3B82F6;      /* High-visibility blue accent */
  --signal-border: rgba(250, 249, 245, 0.12);
}
```

---

## 🛠️ Getting Started & Local Development

### Prerequisites
- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation
```bash
npm install --legacy-peer-deps
```

### Development Server
```bash
npm run dev
```

### Type Checking & Build
```bash
npm run check
npm run build
```

---

## 📬 Contact & Connect

- **Email:** `227007098@student.unsil.ac.id` / `riskimaulanu2002@gmail.com`
- **WhatsApp:** `+62 895-1985-1142`
- **LinkedIn:** [Rizky Maulana Harahap](https://www.linkedin.com/in/rizky-maulana-harahap-6198342a0/)
- **GitHub:** [@Rizky-777](https://github.com/Rizky-777)
- **Doc Portofolio:** [Google Drive Dossier](https://drive.google.com/file/d/1WUlCFwSGUBfp3UXnlJmiDi9liu-Ch647/view?usp=sharing)
