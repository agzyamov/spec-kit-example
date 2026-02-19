# Implementation Plan: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-02-19 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-podcast-website/spec.md`

## Summary

Build a modern, dark-themed podcast website with 4 pages: Landing (featured episode hero), Episodes (20 mocked episodes grid), About (host bio & mission), and FAQ (accordion). Built with Next.js 14 using static export (`output: 'export'`), all episode data embedded as TypeScript constants — no database, no runtime server. The site is fully responsive (320px–4K+), uses semantic HTML5, and delivers a premium editorial aesthetic with gradient accents and smooth CSS transitions.

## Technical Context

**Language/Version**: TypeScript 5.x / Node.js 20+
**Primary Dependencies**: Next.js 14 (App Router, static export), React 18, CSS Modules
**Storage**: N/A — all data embedded as TypeScript constants in `src/data/`
**Testing**: Jest + React Testing Library
**Target Platform**: Web — static hosting / CDN (Vercel, Netlify, or any static host)
**Project Type**: web (single Next.js project with static export)
**Performance Goals**: Page load < 2s on 3G, Lighthouse accessibility 90+, no layout shift
**Constraints**: No database, no runtime server, static export only, no heavy JS frameworks beyond React/Next
**Scale/Scope**: 4 pages + 20 episode detail pages, responsive across mobile (320px+), tablet (768px+), desktop (1024px+), 4K+

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| **I. Simplicity First** | PASS (justified) | Constitution allows "minimal framework." Next.js with static export is used solely for static site generation — no server runtime, no API routes, no middleware. Justified by user request and built-in image optimization, file-based routing, and zero-config SSG. |
| **II. Performance** | PASS | Static export produces pre-rendered HTML/CSS/JS. No server round-trips. CSS Modules eliminate unused CSS. Images use Next.js `<Image>` with WebP optimization. Target: <2s on 3G. |
| **III. Semantic HTML** | PASS | All pages use semantic HTML5 elements (`<nav>`, `<main>`, `<article>`, `<section>`, `<header>`, `<footer>`, `<details>/<summary>` for FAQ accordion). |
| **IV. Progressive Enhancement** | PASS | Core content renders as static HTML. Navigation works without JS. FAQ accordion uses `<details>/<summary>` (native, no-JS). JS enhances hamburger menu and transitions only. |
| **Tech Stack — Build** | PASS | `next build` with `output: 'export'` generates static files. No runtime server required. |
| **Tech Stack — Deployment** | PASS | Output is a static `out/` directory deployable to any CDN/static host. No database/backend. |
| **Governance — Testing** | PASS | Jest + React Testing Library for component tests. Tests required before merge. |
| **Governance — CSS** | PASS | CSS Modules scope styles per component; no global unused rules. |

## Project Structure

### Documentation (this feature)

```text
specs/001-podcast-website/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (page routes & component contracts)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── app/                     # Next.js App Router pages
│   ├── layout.tsx           # Root layout (navigation + footer)
│   ├── page.tsx             # Landing page (/)
│   ├── episodes/
│   │   ├── page.tsx         # Episodes listing (/episodes)
│   │   └── [slug]/
│   │       └── page.tsx     # Episode detail (/episodes/[slug])
│   ├── about/
│   │   └── page.tsx         # About page (/about)
│   ├── faq/
│   │   └── page.tsx         # FAQ page (/faq)
│   ├── not-found.tsx        # Custom 404 page
│   └── globals.css          # Global styles, CSS custom properties, dark theme
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Navigation bar with hamburger menu
│   │   ├── Navbar.module.css
│   │   ├── Footer.tsx       # Site footer with social links
│   │   └── Footer.module.css
│   ├── home/
│   │   ├── Hero.tsx         # Hero section with featured episode
│   │   ├── Hero.module.css
│   │   ├── PodcastIntro.tsx # Podcast introduction section
│   │   └── PodcastIntro.module.css
│   ├── episodes/
│   │   ├── EpisodeCard.tsx  # Episode card for grid listing
│   │   ├── EpisodeCard.module.css
│   │   ├── EpisodeGrid.tsx  # Grid container for episode cards
│   │   ├── EpisodeGrid.module.css
│   │   ├── EpisodeDetail.tsx   # Full episode detail view
│   │   └── EpisodeDetail.module.css
│   ├── about/
│   │   ├── HostBio.tsx      # Host biography section
│   │   └── HostBio.module.css
│   ├── faq/
│   │   ├── Accordion.tsx    # FAQ accordion using <details>/<summary>
│   │   └── Accordion.module.css
│   └── ui/
│       ├── Button.tsx       # Reusable CTA button
│       ├── Button.module.css
│       ├── AudioPlayer.tsx  # Audio player placeholder
│       └── AudioPlayer.module.css
├── data/
│   ├── episodes.ts          # 20 mocked episodes with full metadata
│   ├── host.ts              # Host bio, photo, social links
│   ├── faq.ts               # FAQ items (6+)
│   └── navigation.ts        # Navigation link definitions
└── types/
    └── index.ts             # TypeScript interfaces (Episode, Host, FAQItem, NavLink)

tests/
├── components/
│   ├── Navbar.test.tsx
│   ├── EpisodeCard.test.tsx
│   ├── EpisodeGrid.test.tsx
│   ├── Accordion.test.tsx
│   └── Hero.test.tsx
└── pages/
    ├── Home.test.tsx
    ├── Episodes.test.tsx
    ├── About.test.tsx
    └── FAQ.test.tsx

public/
├── images/
│   └── placeholder-artwork.webp   # Placeholder episode artwork
└── fonts/                          # Custom web fonts (if any)
```

**Structure Decision**: Single Next.js project (App Router) with static export. No backend — all data is embedded in `src/data/` as TypeScript constants. Components are organized by feature domain (home, episodes, about, faq, layout, ui). CSS Modules co-located with components for scoped styling.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Next.js framework (vs. vanilla HTML/CSS/JS) | User explicitly requested Next.js. Provides file-based routing, static export, image optimization, and TypeScript support out of the box. | Vanilla HTML would require manual routing, build tooling setup, and a custom static site generator — more complexity, not less. |
