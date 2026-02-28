# EU Health Policy Intelligence Tracker

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

> A production-grade legislative intelligence dashboard tracking the full EU health policy pipeline — what's enacted, what's in trilogue, what's coming — with WHO, ECDC, and DG SANTE implications for each dossier.

---

## The Problem This Solves

WHO EURO, ECDC, and DG SANTE staff currently monitor the EU legislative calendar across four or more separate sources: EUR-Lex, the EP Legislative Train, Council press releases, and the Commission Work Programme. There is no single dashboard that shows every active health dossier, its current procedural stage, what it means for public health institutions, and what's arriving in the next quarter.

This tool is that dashboard.

---

## What's Inside

**12 real, current EU health legislative dossiers** — every one sourced from official EUR-Lex, Council, and Commission publications:

| # | Dossier | Stage |
|---|---------|-------|
| 01 | European Health Data Space (EHDS) — Reg. 2025/327 | ✅ Enacted |
| 02 | EU Pharmaceutical Legislation Reform (Pharma Package) | ✅ Agreed |
| 03 | Critical Medicines Act | 🔵 Council Position |
| 04 | EU Biotech Act — Health Phase | 🟡 Proposed |
| 05 | MDR/IVDR Simplification Regulation | 🟡 Proposed |
| 06 | Safe Hearts Plan — CVD | 🟡 Plan |
| 07 | New EP SANTE Committee | ✅ Enacted |
| 08 | AMR Transferable Exclusivity Voucher | ✅ Agreed |
| 09 | EU4Health Programme 2021–2027 | ✅ In Force |
| 10 | Cross-Border Healthcare Directive (EHDS amendment) | ✅ Enacted |
| 11 | HERA — Health Emergency Preparedness & Response Authority | ✅ Operational |
| 12 | European Health Union — Next Phase Agenda | 📋 Roadmap |

**Each dossier includes:**
- Current procedural stage with EUR-Lex reference
- Full legislative timeline with past/current/upcoming steps
- Policy implications specifically for WHO, ECDC, EMA, DG SANTE, and Member States
- Key actor tagging
- Impact level classification

**Sidebar:**
- Pipeline distribution chart by stage
- 7-item upcoming deadline calendar through 2029
- 4 current intelligence signals from EMA, Council, Commission

---

## Key Features

- **Filter by stage** — narrow to Enacted, Agreed, Trilogue, Council Position, Proposed, Announced
- **Full-text search** — across titles, domains, references, and lead text
- **Expand any dossier** — three-column detail panel: timeline · implications · actors
- **Priority indicators** — high/medium/low urgency dots
- **Sticky masthead** — real-time stats: total dossiers, in-trilogue count, enacted count, next wave

---

## Data Sources

All data sourced from official EU institutional publications. Every number, date, and procedural status is traceable to primary sources cited in `src/lib/data.ts`.

| Source | What it provides |
|--------|-----------------|
| [EUR-Lex](https://eur-lex.europa.eu) | Official legislative texts, references, publication dates |
| [EP Legislative Train](https://www.europarl.europa.eu/legislative-train/) | Procedural stage, trilogue status, EP position dates |
| [Council of the EU](https://www.consilium.europa.eu) | Council positions, General Approach dates |
| [Commission Work Programme 2025](https://commission.europa.eu) | Upcoming proposals, strategic priorities |
| [EMA](https://www.ema.europa.eu) | Mandate extensions, regulatory changes |
| [DG SANTE](https://health.ec.europa.eu) | Health union strategy, programme updates |

---

## Run It

```bash
# Clone or unzip
cd eu-health-policy-tracker

# Install
npm install

# Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Windows:**
```powershell
cd C:\Users\YourName\Downloads\eu-health-policy-tracker
npm install
npm run dev
```

No database. No environment variables. No external API calls. Works fully offline after `npm install`.

---

## Architecture

```
src/
  app/
    page.tsx              # Server component — renders full page
    layout.tsx            # Root layout with metadata
    globals.css           # CSS variables, DM Serif/Sans/Mono fonts, animations
    api/dossiers/route.ts # REST endpoint returning all data as JSON
  components/
    Masthead.tsx          # Sticky header, dateline, alert strip
    Tracker.tsx           # Client component: filter state, search, layout
    DossierCard.tsx       # Expandable dossier card with timeline + implications
    Sidebar.tsx           # Pipeline chart, deadline calendar, intelligence signals
  lib/
    types.ts              # TypeScript interfaces: Dossier, Stage, TimelineStep, etc.
    data.ts               # All 12 dossiers + signals + calendar — fully typed
```

**Why Next.js 14 App Router:** Server components process and enrich data before it reaches the client. Filter and search state lives in the client Tracker component; data is typed and validated server-side.

**Why data embedded in `lib/data.ts`:** Every number is auditable. Every source is traceable in code comments. Zero configuration deployment. In a production WHO or EU environment these would connect to EUR-Lex SPARQL endpoints and EP Legislative Train APIs — the architecture is identical, only the data source changes.

---

## Aesthetic

**Editorial newspaper** — DM Serif Display + DM Mono + DM Sans. Warm cream paper background (`#f5f2ec`), ink-black masthead, rule-line borders. Designed to feel like a Financial Times briefing document, not a generic SaaS dashboard. The typographic system signals: *this is a professional policy intelligence tool, not a student project.*

---

## Part of the EU Health Intelligence Suite

| App | Domain |
|-----|--------|
| [workforce-crisis-monitor](https://github.com/eu-health-intelligence/workforce-crisis-monitor) | Physician workforce gaps |
| [avoidable-mortality-atlas](https://github.com/eu-health-intelligence/avoidable-mortality-atlas) | Preventable & amenable deaths |
| [amr-surveillance-dashboard](https://github.com/eu-health-intelligence/amr-surveillance-dashboard) | Antimicrobial resistance |
| [austerity-impact-analyzer](https://github.com/eu-health-intelligence/austerity-impact-analyzer) | Spending cuts & mortality |
| [mental-health-gap](https://github.com/eu-health-intelligence/mental-health-gap) | MH infrastructure deficit |
| [pandemic-preparedness-scorecard](https://github.com/eu-health-intelligence/pandemic-preparedness-scorecard) | Health security capacity |
| [nurse-ratio-crisis](https://github.com/eu-health-intelligence/nurse-ratio-crisis) | Nursing workforce & safety |
| [health-inequality](https://github.com/eu-health-intelligence/health-inequality) | Socioeconomic disparities |
| [cross-border-patient-flow](https://github.com/eu-health-intelligence/cross-border-patient-flow) | EU patient mobility |
| [long-covid-burden](https://github.com/eu-health-intelligence/long-covid-burden) | Post-COVID burden |
| **eu-health-policy-tracker** | **Legislative pipeline** |

---

## Author

**Ofile Mfetane** — Health systems data analyst and developer based in Botswana, building applied analytics tools for European public health and policy research contexts.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-in%2Fofile--mfetane-0a66c2?style=flat-square&logo=linkedin)](https://linkedin.com/in/ofile-mfetane)
[![Medium](https://img.shields.io/badge/Medium-%40ofilemfetane-000000?style=flat-square&logo=medium)](https://medium.com/@ofilemfetane)
[![GitHub](https://img.shields.io/badge/GitHub-eu--health--intelligence-181717?style=flat-square&logo=github)](https://github.com/eu-health-intelligence)

---

## Licence

MIT — use freely. Cite original sources when reproducing outputs.

Underlying legislative data is from EUR-Lex, the European Parliament, and the Council of the EU — all public domain under EU institutional open data policies.
