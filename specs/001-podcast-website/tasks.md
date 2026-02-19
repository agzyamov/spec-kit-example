# Tasks: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-02-19 | **Plan**: [plan.md](plan.md)

> Derived from [spec.md](spec.md), [plan.md](plan.md), [data-model.md](data-model.md), [quickstart.md](quickstart.md), and [contracts/routes.md](contracts/routes.md).  
> Work through phases in order — each phase depends on the previous.

---

## Phase 0 — Project Bootstrap

- [ ] **T-001** Checkout feature branch: `git checkout -b 001-podcast-website`
- [ ] **T-002** Scaffold Next.js 14 project at repo root:
  ```bash
  npx create-next-app@14 . --typescript --app --src-dir --no-tailwind --eslint --import-alias "@/*"
  ```
- [ ] **T-003** Configure `next.config.js` for static export:
  - Set `output: 'export'`
  - Set `images.unoptimized: true`
- [ ] **T-004** Install test dependencies:
  ```bash
  npm install --save-dev jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom @types/jest ts-jest
  ```
- [ ] **T-005** Create `jest.config.ts` with `testEnvironment: 'jsdom'`, `moduleNameMapper` for `@/*`, and `setupFilesAfterSetup` pointing to `tests/setup.ts`
- [ ] **T-006** Create `tests/setup.ts` importing `@testing-library/jest-dom`
- [ ] **T-007** Add placeholder artwork: `public/images/placeholder-artwork.webp`
- [ ] **T-008** Verify `npm run dev` starts without errors and `npm run build` exits cleanly

---

## Phase 1 — TypeScript Types & Data Layer

- [ ] **T-010** Create `src/types/index.ts` with interfaces: `Episode`, `Host`, `SocialLink`, `FAQItem`, `NavLink` — match data-model.md exactly
- [ ] **T-011** Create `src/data/episodes.ts` with 20 mock `Episode` constants:
  - Unique `id` (1–20), unique `slug`, valid `publishDate` (ISO 8601), ordered newest-first
  - `shortDescription` ≤ 150 chars each
  - Exactly one episode with `isFeatured: true`
  - `artworkUrl` pointing to `/images/placeholder-artwork.webp`
  - Include `guestName` on at least 5 episodes
- [ ] **T-012** Create `src/data/host.ts` with one `Host` constant:
  - `name`, `bio` (2–3 paragraphs), `photoUrl` (`/images/placeholder-artwork.webp`), `role`
  - `socialLinks` with at least 4 entries: Twitter/X, LinkedIn, Spotify, Apple Podcasts
- [ ] **T-013** Create `src/data/faq.ts` with 6+ `FAQItem` constants covering: topic submissions, release schedule, how to support the show, contact info, listening platforms, and episode archive
- [ ] **T-014** Create `src/data/navigation.ts` with exactly 4 `NavLink` constants: Home (`/`), Episodes (`/episodes`), About (`/about`), FAQ (`/faq`)

---

## Phase 2 — Global Styles & Dark Theme

_Ref: spec User Story 6 (P1) — Sleek Visual Design & Dark Theme_

- [ ] **T-020** Create `src/app/globals.css`:
  - CSS custom properties for dark theme: `--color-bg` (#0a0a0a or similar), `--color-surface`, `--color-text-primary`, `--color-text-secondary`, `--color-accent` (gradient-friendly), `--color-border`
  - Base `font-family`, `font-size`, `line-height` reset
  - Gradient accent utility (e.g., `var(--gradient-accent)`)
  - Smooth transitions: `transition: all 0.2s ease` on interactive elements
  - Skip-link styles (`.skip-link` — visually hidden, visible on focus)
  - Dark-themed scrollbar (optional, WebKit)

---

## Phase 3 — Layout Components

- [ ] **T-030** Create `src/components/layout/Navbar.tsx` + `Navbar.module.css`:
  - Props: `NavbarProps { links: NavLink[] }` (see contracts/routes.md)
  - Logo link to `/`, navigation links list, hamburger button for mobile
  - `aria-expanded` on hamburger, `aria-label="Main navigation"` on `<nav>`
  - Mobile: hamburger toggles `isMenuOpen` via `useState`; links hidden below 768 px
  - Sticky positioning, dark background, gradient accent on active link
- [ ] **T-031** Create `src/components/layout/Footer.tsx` + `Footer.module.css`:
  - Props: `FooterProps { links: NavLink[]; socialLinks: SocialLink[] }`
  - Footer nav links, social links list, copyright line "© 2026 Podcast Name. All rights reserved."
  - `aria-label="Footer navigation"` on nav
- [ ] **T-032** Create `src/app/layout.tsx` (Root layout):
  - Import `globals.css`
  - Render skip-to-content link `<a href="#main">`, `<Navbar>`, `<main id="main">{children}</main>`, `<Footer>`
  - Pass `navLinks` from `navigation.ts` and `host.socialLinks` from `host.ts`
  - Set `<html lang="en">` and appropriate `<meta>` viewport/charset

---

## Phase 4 — UI Primitives

- [ ] **T-040** Create `src/components/ui/Button.tsx` + `Button.module.css`:
  - Props: `ButtonProps { href: string; children: React.ReactNode; variant?: 'primary' | 'secondary' }`
  - Renders as `<a>` (Next.js `<Link>`)
  - Primary variant: gradient accent background, bold text
  - Secondary variant: outlined
- [ ] **T-041** Create `src/components/ui/AudioPlayer.tsx` + `AudioPlayer.module.css`:
  - Props: `AudioPlayerProps { episodeTitle: string; duration: string }`
  - Styled placeholder only (no real audio). Show play button icon, episode title, duration bar
  - `aria-label` on play button

---

## Phase 5 — Landing Page (P1)

_Ref: spec User Story 1_

- [ ] **T-050** Create `src/components/home/Hero.tsx` + `Hero.module.css`:
  - Props: `HeroProps { episode: Episode }`
  - Displays: episode artwork, title, shortDescription, duration, publishDate, play/listen Button
  - Large, visually dominant layout; gradient accent overlay on artwork
  - Semantic `<section class="hero"><article>…</article></section>`
- [ ] **T-051** Create `src/components/home/PodcastIntro.tsx` + `PodcastIntro.module.css`:
  - Static content: podcast name, one-liner pitch, listener count badge or platform badges, CTA `<Button href="/episodes">Browse All Episodes</Button>`
- [ ] **T-052** Create `src/app/page.tsx` (Landing page `/`):
  - Fetch featured episode: `episodes.find(ep => ep.isFeatured)`
  - Render `<Hero episode={featured} />` then `<PodcastIntro />`
  - Wrapped in `<main id="main">` (root layout provides the tag — use `<>` fragments or place sections directly)

---

## Phase 6 — Episodes Pages (P1)

_Ref: spec User Story 2 & 3; contracts/routes.md `/episodes` and `/episodes/[slug]`_

- [ ] **T-060** Create `src/components/episodes/EpisodeCard.tsx` + `EpisodeCard.module.css`:
  - Props: `EpisodeCardProps { episode: Episode }`
  - Displays: artwork thumbnail, "Episode {number}" badge, title (ellipsis 2 lines), shortDescription (ellipsis 3 lines), duration, formatted publishDate
  - Entire card is a `<Link href="/episodes/{slug}">` wrapped `<article>`
- [ ] **T-061** Create `src/components/episodes/EpisodeGrid.tsx` + `EpisodeGrid.module.css`:
  - Props: `EpisodeGridProps { episodes: Episode[] }`
  - CSS grid: 3 columns desktop, 2 tablet, 1 mobile
  - Renders `<EpisodeCard>` for each episode
- [ ] **T-062** Create `src/app/episodes/page.tsx` (Episodes listing `/episodes`):
  - Import all episodes, sort by `publishDate` descending
  - Render `<h1>Episodes</h1>` and `<EpisodeGrid episodes={sorted} />`
- [ ] **T-063** Create `src/components/episodes/EpisodeDetail.tsx` + `EpisodeDetail.module.css`:
  - Props: `EpisodeDetailProps { episode: Episode }`
  - Displays: artwork, title (`<h1>`), episode number badge, duration, formatted publishDate, `<AudioPlayer>`, fullDescription, showNotes, guestName (conditional)
  - Back link: `<Link href="/episodes">← Back to Episodes</Link>`
- [ ] **T-064** Create `src/app/episodes/[slug]/page.tsx` (Episode detail `/episodes/[slug]`):
  - Implement `generateStaticParams()` mapping all episode slugs
  - Look up episode by `slug`; call `notFound()` if not found
  - Render `<EpisodeDetail episode={ep} />`

---

## Phase 7 — About Page (P2)

_Ref: spec User Story 4; contracts/routes.md `/about`_

- [ ] **T-070** Create `src/components/about/HostBio.tsx` + `HostBio.module.css`:
  - Props: `HostBioProps { host: Host }`
  - Displays: photo (`<img>` with alt), name (`<h2>`), role, bio paragraphs, social links list with platform labels
- [ ] **T-071** Create `src/app/about/page.tsx` (About page `/about`):
  - Static mission/origin-story section (`<section class="mission">`)
  - Import `host` from `data/host.ts`; render `<HostBio host={host} />`

---

## Phase 8 — FAQ Page (P3)

_Ref: spec User Story 5; contracts/routes.md `/faq`_

- [ ] **T-080** Create `src/components/faq/Accordion.tsx` + `Accordion.module.css`:
  - Props: `AccordionProps { items: FAQItem[] }`
  - Render a `<details>/<summary>` pair per item (native accordion, works without JS)
  - Optional JS enhancement: close sibling `<details>` elements on open
  - CSS `max-height` transition for smooth expand/collapse
  - Touch targets ≥ 44 px height on mobile
- [ ] **T-081** Create `src/app/faq/page.tsx` (FAQ page `/faq`):
  - Import `faqItems` from `data/faq.ts`
  - Render `<h1>Frequently Asked Questions</h1>` and `<Accordion items={faqItems} />`

---

## Phase 9 — 404 Page

- [ ] **T-090** Create `src/app/not-found.tsx`:
  - Friendly dark-themed 404 message
  - Link back to home and to `/episodes`

---

## Phase 10 — Tests

_Ref: plan.md Testing; spec acceptance scenarios_

- [ ] **T-100** `tests/components/Navbar.test.tsx`:
  - Renders all 4 nav links
  - Hamburger button toggles mobile menu aria-expanded attribute
- [ ] **T-101** `tests/components/EpisodeCard.test.tsx`:
  - Renders episode number, title, shortDescription, duration, publishDate
  - Card links to correct `/episodes/{slug}` URL
- [ ] **T-102** `tests/components/EpisodeGrid.test.tsx`:
  - Renders the correct number of `EpisodeCard` children
- [ ] **T-103** `tests/components/Accordion.test.tsx`:
  - Renders 6+ `<details>` elements
  - Each `<summary>` contains the question text
- [ ] **T-104** `tests/components/Hero.test.tsx`:
  - Renders featured episode title, description, and a link/button to listen
- [ ] **T-105** `tests/pages/Home.test.tsx`:
  - Featured episode hero section is present
  - CTA button links to `/episodes`
- [ ] **T-106** `tests/pages/Episodes.test.tsx`:
  - All 20 episode cards render on the episodes page
  - Episodes are sorted newest-first (first card matches expected episode)
- [ ] **T-107** `tests/pages/About.test.tsx`:
  - Host name and bio text are displayed
  - At least 2 social links render
- [ ] **T-108** `tests/pages/FAQ.test.tsx`:
  - At least 6 FAQ questions render

---

## Phase 11 — Build & Verification

- [ ] **T-110** Run `npm test` — all tests pass with no failures
- [ ] **T-111** Run `npm run build` — exits 0, produces `out/` directory
- [ ] **T-112** Verify `out/` contains: `index.html`, `episodes/index.html`, `about/index.html`, `faq/index.html`, and 20 episode detail HTML files under `out/episodes/`
- [ ] **T-113** Run `npx serve out` and manually verify:
  - Landing page hero shows featured episode
  - Episodes page shows 20 cards, newest-first
  - Clicking an episode card opens correct detail page
  - About page shows host bio and social links
  - FAQ accordion expands/collapses on click
  - Navbar hamburger works on mobile viewport
  - No console errors, no layout shift on page load
- [ ] **T-114** Run Lighthouse (or `npx lighthouse http://localhost:3000 --view`) — accessibility score ≥ 90

---

## Task Summary

| Phase | Tasks | Priority |
|-------|-------|----------|
| 0 — Bootstrap | T-001–T-008 | Required first |
| 1 — Types & Data | T-010–T-014 | Required before any component |
| 2 — Global Styles | T-020 | P1 (visual identity) |
| 3 — Layout | T-030–T-032 | P1 (all pages depend on this) |
| 4 — UI Primitives | T-040–T-041 | P1 (used by multiple pages) |
| 5 — Landing | T-050–T-052 | P1 |
| 6 — Episodes | T-060–T-064 | P1 (listing) / P2 (detail) |
| 7 — About | T-070–T-071 | P2 |
| 8 — FAQ | T-080–T-081 | P3 |
| 9 — 404 | T-090 | Required for static export |
| 10 — Tests | T-100–T-108 | Required before merge |
| 11 — Verification | T-110–T-114 | Required before merge |
