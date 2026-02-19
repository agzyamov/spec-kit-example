# Quickstart: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-02-19

## Prerequisites

- **Node.js** 20+ (`node --version`)
- **npm** 10+ or **pnpm** 8+ (`npm --version`)
- **Git** (`git --version`)

## Setup

```bash
# 1. Clone and switch to feature branch
git checkout -b 001-podcast-website

# 2. Create Next.js project (from repository root)
npx create-next-app@14 . --typescript --app --src-dir --no-tailwind --eslint --import-alias "@/*"

# 3. Install dev dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom @types/jest ts-jest

# 4. Configure static export in next.config.js
# Set output: 'export' and images.unoptimized: true
```

## Configuration

### next.config.js
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
```

### jest.config.ts
```typescript
import type { Config } from 'jest';
import nextJest from 'next/jest';

const createJestConfig = nextJest({ dir: './' });

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterSetup: ['<rootDir>/tests/setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};

export default createJestConfig(config);
```

### tests/setup.ts
```typescript
import '@testing-library/jest-dom';
```

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server at http://localhost:3000 |
| `npm run build` | Build static export to `out/` directory |
| `npm run start` | Serve built site locally |
| `npm test` | Run Jest test suite |
| `npm test -- --watch` | Run tests in watch mode |
| `npx serve out` | Preview static export locally |

## Development Workflow

1. Run `npm run dev` to start the development server
2. Edit components in `src/components/` and pages in `src/app/`
3. Data lives in `src/data/` — edit episode/host/FAQ data there
4. Run `npm test` before committing
5. Run `npm run build` to verify static export works
6. Deploy the `out/` directory to any static host

## Key Files to Create (in order)

1. `src/types/index.ts` — TypeScript interfaces
2. `src/data/episodes.ts` — 20 mock episodes
3. `src/data/host.ts` — Host data
4. `src/data/faq.ts` — FAQ items
5. `src/data/navigation.ts` — Nav links
6. `src/app/globals.css` — Dark theme + CSS custom properties
7. `src/app/layout.tsx` — Root layout with Navbar + Footer
8. `src/components/layout/Navbar.tsx` — Navigation component
9. `src/components/layout/Footer.tsx` — Footer component
10. `src/app/page.tsx` — Landing page
11. `src/components/home/Hero.tsx` — Hero section
12. `src/app/episodes/page.tsx` — Episodes listing
13. `src/components/episodes/EpisodeCard.tsx` — Card component
14. `src/app/episodes/[slug]/page.tsx` — Episode detail
15. `src/app/about/page.tsx` — About page
16. `src/app/faq/page.tsx` — FAQ page with accordion
17. `src/app/not-found.tsx` — 404 page
18. Tests for all the above

## Verification

```bash
# Build succeeds with no errors
npm run build

# All tests pass
npm test

# Static output exists
ls out/
# Expected: index.html, episodes/, about/, faq/, _next/

# Preview static site
npx serve out
# Visit http://localhost:3000 and verify all pages
```
