# Migration Tasks — Rizky Maulana Harahap Portfolio

- [x] Complete overhaul of `client/src/data/portfolio.ts` with 100% Rizky Maulana Harahap credentials, academic data (IPK 3.74), Brighton Real Estate (97.86), PT Humala Giat Mandiri (98.5), and Jurnal JITER.
- [x] Enforce Zero-Leak Rule: strictly 0 occurrences of "Apple" and 0 occurrences of "IoT" across all source files and data.
- [x] Rewrite `client/src/data/translations.ts` in English & Bahasa Indonesia with zero Fauzi/FN references and full RMH metadata.
- [x] Update `client/index.html` title and SEO meta tags to Rizky Maulana Harahap.
- [x] Refactor `TechIcon.tsx` with bespoke theme-adaptive SVGs for Hermes Agent, Claude Code, Aider, OpenHands, Goose, MCP, Browser-Use, Stagehand, OpenClaw, n8n, Obsidian, Ponytail, Laravel 12, Filament v3, Reverse Engineering (JADX, Apktool, Burp Suite, Wireshark), Proxmox VE, and RAD.
- [x] Refactor `Home.tsx` replacing all FN monograms with **RMH**, giant watermark with **RIZKY / MAULANA HARAHAP**, and fixing Credly to Google Drive Credentials Vault.
- [x] Refactor `AwardsGrid.tsx` with 6 verified honors (Brighton 97.86, PT HGM 98.5, JITER paper, Samsung AI, IBM SkillsBuild, Unsil Dean's List).
- [x] Refactor `creator.ts`, `Creator.tsx`, and `CreatorDetail.tsx` into **AI Automation & Security Lab** showcases (`hermes-orchestration`, `n8n-deep-research`, `fleet-telemetry`, `security-audit-lab`).
- [x] Configure production deployment files: `vercel.json` (with SPA rewrites and PDF headers) and `wasmer.toml`.
- [x] Protect `server/index.ts` against returning HTML for missing static assets (.js, .css, .pdf, .webp).
- [x] Create automated audit script `scripts/test_portfolio_migration.ps1` and verify 100% PASS (19/19 checks).
- [x] Verify complete TypeScript typecheck (`tsc --noEmit`) with 0 errors.
- [x] Build production bundle (`npm run build`) with exit code 0.
