# Altamash Ahmad — Full-Stack & Enterprise GenAI Portfolio Redesign

This plan delivers a complete visual and functional overhaul of the portfolio into a sleek, dark-first engineering showcase with vibrant indigo-blue accents, authentic project links from GitHub and AWS Amplify, high-resolution custom project visuals, and progressive disclosure across projects and skills.

## User Review & Critical Decisions

> [!IMPORTANT]
> All choices confirmed during our interactive clarification have been locked into this plan:

- **Confirmed Visual Aesthetic**: Modern sleek dark-first UI (`#090A0F` deep obsidian canvas, `#11131C` elevated card surfaces, and `#4F46E5` / `#3B82F6` indigo-cobalt focal accents) with full light-mode support.
- **Confirmed Project Lineup (CV-Exact 3 Projects)**:
  1. **One Point Interview AI** (*Selected GenAI Project*): Updated with verified GitHub repository (`https://github.com/AltamashAhmad/one-point-interview-ai`) and live AWS Amplify production link (`https://main.d369q8sr84jlxa.amplifyapp.com/`), plus an interactive gallery of real platform views and custom high-definition showcase art.
  2. **Drone Survey Management System**: Real-time React/MUI, Node.js, PostgreSQL, and Socket.io fleet command interface (`https://github.com/AltamashAhmad/Drone-Survey-Management-System`).
  3. **Property Listing System**: High-performance TypeScript, MongoDB, JWT, and Redis REST platform with 15+ filters and 60% faster responses (`https://github.com/AltamashAhmad/Property-Listing-System`).
  - *Removed*: "Ekai Enterprise Slack AI Assistant" and other non-CV projects have been removed from the Projects section (Ekai remains in its proper place under Professional Experience).
- **Confirmed Hero Quantitative Bar**: Removed the confusing `8177+` stat from the Hero section and restored the 4 developer metrics: **Years Experience (`3+`)**, **LeetCode Solved (`300+`)**, **DSA Problems (`500+`)**, and **GitHub Repos (`20+`)**.
- **Confirmed Skills Progressive Disclosure**: The Technical Skills section displays curated **Core Skills** by default when viewing all domains, paired with a **"View All Skills" / "Show Core Skills Only"** toggle button so visitors are never overwhelmed by a wall of cards.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Altamash Ahmad's 2026 profile (*Full-Stack Software Engineer – Enterprise GenAI & Frontend*) through an interactive, high-contrast web experience featuring live GitHub/LeetCode telemetry, an interactive 3-project case study showcase with architecture modals, a progressive-disclosure capabilities matrix, an experience timeline, and an embedded 2026 CV viewer/printer.
- **Target Audience / Persona**: Technical recruiters, hiring managers, and engineering leaders in the US and UAE evaluating senior/full-stack frontend and GenAI engineering candidates.
- **Key Value**: Immediate clarity on production impact (`zylosmart.com`, `One Point Interview AI`, `Ekai`, `Quvor`) backed by verifiable live deployments, source code links, and clean visual hierarchy.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Hero & Quantitative Proof Flow**: Visitors land on a balanced split-screen hero with a refined portrait showcase, role summary (*Abu Dhabi, UAE · Open to US Relocation*), direct CTAs (*Explore Projects*, *Interactive 2026 CV*, *Contact*), and the 4-stat bar (*Years Experience*, *LeetCode 300+*, *DSA 500+*, *GitHub 20+ Repos*).
  2. **Selected GenAI & Additional Projects Flow**: **One Point Interview AI** commands a full-width flagship showcase card with direct **Code** (`github.com/AltamashAhmad/one-point-interview-ai`) and **Live Demo** (`main.d369q8sr84jlxa.amplifyapp.com`) actions, followed by a 2-column Bento showcase for **Drone Survey Management System** and **Property Listing System**. Clicking any project opens a detailed **System Architecture & Case Study Modal** with architecture diagrams and engineering highlights.
  3. **Core vs. All Skills Exploration Flow**: Visitors can switch between the 4 CV skill pillars (*Frontend*, *GenAI*, *Backend/Data*, *Cloud/Quality*) or view *All Skills*, which defaults to 10 flagship core skills and expands smoothly via the **"View All Skills (26)"** button.
  4. **Experience, Education & Interactive CV Flow**: Visitors inspect the 3 CV roles (*Zylo*, *Ekai*, *Quvor*) and *Jamia Millia Islamia* education (*8.71/10 GPA*), or click **View CV** in the top bar to open the print-ready 2026 resume modal.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: High-craft dark-first engineering portfolio inspired by modern developer platforms (Linear/Raycast precision combined with editorial typography).
  - *Color Palette & Mood*:
    - **60% Dominant Canvas**: Deep obsidian slate (`#090A0F` in dark mode, `#FAFAFC` in light mode).
    - **30% Structural Surfaces**: Elevated dark cards (`#121521`) with crisp hairline borders (`rgba(255,255,255,0.08)` in dark mode, `#E4E4E7` in light mode) and subtle indigo ambient illumination.
    - **10% Focal Accent**: Vibrant electric indigo-cobalt (`#4F46E5` / `#2563EB`) for primary CTAs, active tabs, and interactive links.
  - *Typography & Hierarchy*:
    - **Display & Headings**: `Plus Jakarta Sans` (700/800 weight, tight tracking, `text-wrap: balance`).
    - **Body Prose**: `Plus Jakarta Sans` (400/500 weight, relaxed 1.65 line height).
    - **Metrics & Architecture Specs**: `JetBrains Mono` with `tabular-nums` for all counters, dates, and latency benchmarks.
  - *Component Styling & Layout*:
    - Strict 3-zone single-row Top Bar (`Altamash Ahmad` wordmark, 5 single-line nav links, 1 primary `View CV` CTA + theme toggle).
    - Zero-pill discipline for static metadata (dates, locations, and tech stacks rendered as clean inline text with `·` separators), while interactive filter tabs and buttons use tactile segmented controls.

- **Custom High-Fidelity Visual Assets**:
  - Generate bespoke, high-resolution 16:9 visual showcases for the 3 CV projects (**One Point Interview AI**, **Drone Survey Management System**, and **Property Listing System**) plus pull the real platform screenshots from the `one-point-interview-ai` repository for the interactive case study modal.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Dark-First Default Theme with Persistent Toggle**
  - *Chosen Approach*: Default the portfolio to the new sleek dark theme on first visit while preserving user overrides in `localStorage`.
  - *Why*: Matches the user's preference for a sleek dark-first UI with vibrant indigo-blue accents and makes project imagery pop.
- **Decision 2: Curated 3-Project Showcase + Interactive Architecture Modal**
  - *Chosen Approach*: Focus the Projects section exclusively on the 3 CV projects (**One Point Interview AI**, **Drone Survey Management System**, **Property Listing System**) with custom visuals and an expandable architecture modal.
  - *Why*: Eliminates clutter and confusion from older or duplicate entries (such as Ekai appearing twice in both Experience and Projects) and aligns the portfolio 1:1 with the 2026 CV.
- **Decision 3: Progressive Disclosure in Technical Skills**
  - *Chosen Approach*: Show the 10 core CV skills initially under "All Skills" with a prominent **"View All Skills" / "Show Core Skills Only"** toggle button, while showing all skills within a specific category when a category tab (*Frontend*, *GenAI*, *Backend/Data*, *Cloud/Quality*) is clicked.
  - *Why*: Directly addresses user feedback that showing all 26+ skills at once feels overwhelming.

---

## 4. Technical Architecture & Data Strategy

### Architecture & Component Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        PORTFOLIO APPLICATION SHELL                          │
│                   (ThemeProvider: Dark-First Default)                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  TOP BAR (3-Zone Contract)                                                  │
│  [Altamash Ahmad] ── [Overview · Experience · Projects · Skills · Contact]  │
│                   ── [ThemeToggle + View 2026 CV Button]                    │
├───────────────────────────────────┬─────────────────────────────────────────┤
│  HERO & QUANTITATIVE PROOF        │  EXPERIENCE & EDUCATION LEDGER          │
│  • Split Hero + Profile Showcase  │  • Zylo (zylosmart.com & NestJS ERP)    │
│  • 4-Stat Strip (tabular-nums):   │  • Ekai (Slack-Native OpenAI Assistant) │
│    - 3+ Years Experience          │  • Quvor (React/Mantine & Redis)        │
│    - 300+ LeetCode Solved         │  • Jamia Millia Islamia (8.71/10 GPA)   │
│    - 500+ DSA Problems            │    + SOLID, Java, SQL Certifications    │
│    - 20+ GitHub Repositories      │                                         │
├───────────────────────────────────┼─────────────────────────────────────────┤
│  SELECTED & ADDITIONAL PROJECTS   │  TECHNICAL SKILLS MATRIX                │
│  • Flagship Spotlight:            │  • Category Tabs: All / Frontend /      │
│    One Point Interview AI         │    GenAI / Backend & Data / Cloud       │
│    (GitHub + Live AWS Amplify)    │  • Progressive Disclosure:              │
│  • 2-Col Bento Grid:              │    Core 10 Skills Default <->           │
│    - Drone Survey Management      │    "View All Skills" Expand Button      │
│    - Property Listing System      │                                         │
│  • Interactive Case Study Modal   │  INTERACTIVE 2026 CV MODAL              │
│    with Architecture & Previews   │  • Print / Save PDF + Direct Download   │
└───────────────────────────────────┴─────────────────────────────────────────┘
```

### Interactive Component & State Mapping

- **Hero Telemetry State**: Fetches live public repository count from GitHub (`AltamashAhmad`, defaulting to `20+`) and solved problem count from LeetCode (`altamash_96`, defaulting to `300+`), paired with `3+` Years Experience and `500+` DSA Problems.
- **Projects & Case Study Modal State**: Clicking **One Point Interview AI**, **Drone Survey Management System**, or **Property Listing System** opens the interactive modal showing the system architecture pipeline, CV bullet points, real platform screenshots, and verified `Code` / `Live Demo` links.
- **Skills Collapse/Expand State**: `showAllSkills` boolean state toggles between the 10 flagship core skills and the full 24-skill inventory when `activeCategory === 'all'`, with smooth Framer Motion layout transitions.
