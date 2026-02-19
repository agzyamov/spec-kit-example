# Research: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-02-19
**Input**: Technical Context from [plan.md](plan.md)

## Research Summary

All Technical Context fields are resolved — no NEEDS CLARIFICATION items. Research below covers best practices, patterns, and rationale for each technology decision.

---

## 1. Next.js 14 Static Export

### Decision
Use Next.js 14 with App Router and `output: 'export'` configuration for fully static site generation.

### Rationale
- Next.js static export (`output: 'export'` in `next.config.js`) generates a pure static `out/` directory with pre-rendered HTML for every route — no Node.js server needed at runtime.
- App Router provides React Server Components by default, which render to static HTML during build. This aligns with the constitution's progressive enhancement principle.
- File-based routing eliminates manual route configuration. Dynamic routes (`[slug]`) require `generateStaticParams()` to pre-render all 20 episode pages at build time.
- Built-in `<Image>` component handles responsive images, lazy loading, and WebP conversion (with static export, images are optimized at build time).

### Alternatives Considered
| Alternative | Rejected Because |
|-------------|-----------------|
| Vanilla HTML/CSS/JS | No built-in routing, bundling, or image optimization. Would require manual setup of a build pipeline, more complexity not less. |
| Astro | Strong SSG contender, but user explicitly requested Next.js. |
| Gatsby | Heavier plugin ecosystem, slower builds, declining community momentum vs. Next.js. |
| Eleventy (11ty) | Excellent for static sites but user requested Next.js specifically. |

### Key Configuration
```js
// next.config.js
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Required for static export (no server-side image API)
  },
};
```

**Note**: With `output: 'export'`, `next/image` requires `unoptimized: true` since there's no image optimization API at runtime. Images should be pre-optimized before adding to `public/`.

---

## 2. CSS Modules (Styling Approach)

### Decision
Use CSS Modules (built into Next.js) for component-scoped styling with CSS custom properties for theming.

### Rationale
- CSS Modules are zero-config in Next.js — no additional dependencies.
- Scoped class names prevent style collisions, ensuring no unused CSS leaks across components.
- CSS custom properties (variables) in `globals.css` provide a centralized dark theme that all modules reference.
- No runtime CSS-in-JS overhead — styles are extracted at build time.

### Alternatives Considered
| Alternative | Rejected Because |
|-------------|-----------------|
| Tailwind CSS | Adds a dependency and utility-class-heavy markup. Constitution favors minimal dependencies. |
| Styled Components | Runtime CSS-in-JS adds JS bundle size and hydration cost. Conflicts with static export performance goals. |
| Sass/SCSS | Adds a preprocessor dependency. CSS custom properties cover the needed variable/theming features natively. |
| Plain CSS | No scoping — risk of class name collisions across components. |

### Dark Theme Strategy
```css
/* globals.css - CSS Custom Properties */
:root {
  --color-bg-primary: #0a0a0f;
  --color-bg-secondary: #12121a;
  --color-bg-card: #1a1a2e;
  --color-text-primary: #e8e8ed;
  --color-text-secondary: #a0a0b0;
  --color-accent: #6c63ff;
  --color-accent-gradient: linear-gradient(135deg, #6c63ff, #e040fb);
  --color-border: #2a2a3e;
  --font-heading: 'Inter', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
  --max-width: 1200px;
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
}
```

---

## 3. TypeScript Data Layer (No Database)

### Decision
Embed all mock data as typed TypeScript constants in `src/data/`. No database, no CMS, no external API.

### Rationale
- User explicitly stated: no databases, data embedded in content.
- TypeScript interfaces enforce data shape consistency across all 20 episodes.
- Data files are imported at build time — zero runtime data fetching.
- Easy to extend later: swap constants for CMS API calls without changing component contracts.

### Data Organization
```
src/data/
├── episodes.ts    # Episode[] — 20 items with full metadata
├── host.ts        # Host — single host object
├── faq.ts         # FAQItem[] — 6+ items
└── navigation.ts  # NavLink[] — 4 items (Home, Episodes, About, FAQ)
```

### Episode Slug Strategy
- Each episode gets a URL-safe slug derived from its title (e.g., `the-future-of-ai`).
- `generateStaticParams()` in `src/app/episodes/[slug]/page.tsx` iterates all episodes to pre-render detail pages.
- Slugs are defined in the data file, not computed at runtime, for deterministic builds.

---

## 4. Progressive Enhancement & Accessibility

### Decision
Use native HTML5 elements for core interactivity; JavaScript enhances but is not required.

### Rationale
- Constitution mandates progressive enhancement and semantic HTML.
- `<details>/<summary>` for FAQ accordion works without JavaScript in all modern browsers.
- Navigation links are standard `<a>` tags wrapped in `<nav>` — functional without JS.
- Mobile hamburger menu: toggle a CSS class via JS, but navigation links remain in the DOM and accessible via screen readers regardless.
- Audio player is a styled placeholder (`<div>` with play button UI) — no actual audio playback, so no JS dependency for this feature.

### Key Semantic Elements
| Feature | HTML Element | Accessibility |
|---------|-------------|---------------|
| Navigation | `<nav>` with `<ul>/<li>/<a>` | `aria-label="Main navigation"`, `aria-expanded` on hamburger |
| Episode cards | `<article>` | Each card is an article with heading hierarchy |
| FAQ accordion | `<details>/<summary>` | Native keyboard support, no ARIA needed |
| Hero section | `<section>` with `<h1>` | Clear heading hierarchy |
| Footer | `<footer>` | Social links with `aria-label` |
| Skip link | `<a href="#main">` | Hidden skip-to-content link |

---

## 5. Responsive Design Strategy

### Decision
Mobile-first CSS with breakpoints at 768px (tablet) and 1024px (desktop). Max-width container at 1200px for 4K.

### Rationale
- Spec requires support from 320px to 4K+.
- Mobile-first approach means base styles target small screens; `@media (min-width: ...)` adds complexity for larger viewports.
- CSS Grid for episode listing (1 col mobile → 2 col tablet → 3 col desktop).
- Flexbox for navigation and layout components.
- `max-width: var(--max-width)` on main container prevents text stretching on ultra-wide screens.

### Breakpoint System
```css
/* Mobile-first: base styles for 320px+ */
/* Tablet */
@media (min-width: 768px) { ... }
/* Desktop */
@media (min-width: 1024px) { ... }
/* Wide */
@media (min-width: 1440px) { ... }
```

---

## 6. Testing Strategy

### Decision
Jest + React Testing Library for unit/component tests. No E2E framework for initial implementation.

### Rationale
- Constitution requires automated tests before merge.
- React Testing Library tests components from the user's perspective (DOM queries, not implementation details).
- Jest is the default test runner for Next.js projects.
- Focus on: component rendering, data display correctness, navigation link presence, accordion behavior.
- E2E tests (Playwright/Cypress) are deferred — can be added later but are not required for static content verification.

### Test Coverage Targets
| Area | What to Test |
|------|-------------|
| Navbar | Renders all 4 nav links, mobile menu toggle |
| Hero | Displays featured episode title, description, CTA |
| EpisodeCard | Renders episode metadata correctly |
| EpisodeGrid | Renders all 20 episodes |
| Accordion | Expands/collapses on interaction |
| Pages | Each page renders without errors, correct headings |

---

## 7. Font & Typography

### Decision
Use Inter (Google Fonts or self-hosted) as the primary typeface with `system-ui` fallback stack.

### Rationale
- Inter is a modern sans-serif designed for screens — excellent readability at all sizes.
- Available via `next/font/google` which automatically self-hosts and eliminates external network requests.
- Weight variations: 400 (body), 500 (labels), 600 (subheadings), 700 (headings), 800 (hero).

### Typography Scale
```css
--font-size-xs: 0.75rem;    /* 12px - metadata */
--font-size-sm: 0.875rem;   /* 14px - captions */
--font-size-base: 1rem;     /* 16px - body */
--font-size-lg: 1.125rem;   /* 18px - lead text */
--font-size-xl: 1.5rem;     /* 24px - section headings */
--font-size-2xl: 2rem;      /* 32px - page titles */
--font-size-3xl: 3rem;      /* 48px - hero title */
```
