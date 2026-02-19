# Page Routes Contract

**Branch**: `001-podcast-website` | **Date**: 2026-02-19

## Overview

This document defines the route contracts for the static podcast website. Since there is no REST API (all data is embedded), contracts are defined at the page/route level — mapping URLs to the data and components they consume.

---

## Routes

### GET `/` — Landing Page

**Page**: `src/app/page.tsx`
**Data Source**: `episodes.ts` (featured episode), `navigation.ts`

| Section | Component | Data Required |
|---------|-----------|---------------|
| Hero | `Hero` | `Episode` where `isFeatured === true` |
| Podcast Intro | `PodcastIntro` | Static content (hardcoded in component) |
| CTA | `Button` | Link to `/episodes` |

**Rendered HTML Structure**:
```html
<main id="main">
  <section class="hero">
    <article> <!-- Featured episode --> </article>
  </section>
  <section class="intro">
    <!-- Podcast introduction + CTA -->
  </section>
</main>
```

**Static Generation**: No dynamic params. Single page pre-rendered at build.

---

### GET `/episodes` — Episodes Listing

**Page**: `src/app/episodes/page.tsx`
**Data Source**: `episodes.ts` (all 20 episodes)

| Section | Component | Data Required |
|---------|-----------|---------------|
| Episode Grid | `EpisodeGrid` → `EpisodeCard[]` | `Episode[]` sorted by `publishDate` descending |

**Rendered HTML Structure**:
```html
<main id="main">
  <h1>Episodes</h1>
  <section class="episode-grid">
    <article class="episode-card"> <!-- × 20 --> </article>
  </section>
</main>
```

**EpisodeCard Display Contract**:
| Field | Display | Truncation |
|-------|---------|------------|
| `number` | "Episode {number}" badge | None |
| `title` | Card heading (`<h2>`) | Ellipsis after 2 lines |
| `shortDescription` | Card body text | Ellipsis after 3 lines |
| `duration` | Metadata line | None |
| `publishDate` | Formatted date (e.g., "Jan 15, 2026") | None |
| `artworkUrl` | Card thumbnail image | Aspect ratio preserved |

**Link Contract**: Each card links to `/episodes/{slug}`.

**Static Generation**: No dynamic params. Single page pre-rendered at build.

---

### GET `/episodes/[slug]` — Episode Detail

**Page**: `src/app/episodes/[slug]/page.tsx`
**Data Source**: `episodes.ts` (single episode matched by `slug`)

| Section | Component | Data Required |
|---------|-----------|---------------|
| Episode Detail | `EpisodeDetail` | Single `Episode` matched by `slug` |
| Audio Player | `AudioPlayer` | Placeholder (no real audio source) |
| Back Link | `<a>` | Static link to `/episodes` |

**Static Params Generation**:
```typescript
export function generateStaticParams() {
  return episodes.map((ep) => ({ slug: ep.slug }));
}
```

**Rendered HTML Structure**:
```html
<main id="main">
  <a href="/episodes">← Back to Episodes</a>
  <article class="episode-detail">
    <img src="{artworkUrl}" alt="{title}" />
    <h1>{title}</h1>
    <div class="metadata">
      <span>Episode {number}</span>
      <span>{duration}</span>
      <time>{publishDate}</time>
    </div>
    <div class="audio-player"> <!-- Styled placeholder --> </div>
    <div class="description">{fullDescription}</div>
    <div class="show-notes">{showNotes}</div>
    <div class="guest" if="{guestName}">Guest: {guestName}</div>
  </article>
</main>
```

**404 Handling**: If `slug` doesn't match any episode, Next.js `notFound()` function triggers `not-found.tsx`.

**Static Generation**: 20 pages pre-rendered (one per episode slug).

---

### GET `/about` — About Page

**Page**: `src/app/about/page.tsx`
**Data Source**: `host.ts`

| Section | Component | Data Required |
|---------|-----------|---------------|
| Mission | Static content | Hardcoded in page |
| Host Bio | `HostBio` | `Host` object |
| Social Links | Part of `HostBio` | `Host.socialLinks` |

**Rendered HTML Structure**:
```html
<main id="main">
  <h1>About the Podcast</h1>
  <section class="mission">
    <!-- Origin story and mission statement -->
  </section>
  <section class="host">
    <img src="{photoUrl}" alt="{name}" />
    <h2>{name}</h2>
    <p class="role">{role}</p>
    <p class="bio">{bio}</p>
    <ul class="social-links">
      <li><a href="{url}">{platform}</a></li>
    </ul>
  </section>
</main>
```

**Static Generation**: No dynamic params. Single page pre-rendered at build.

---

### GET `/faq` — FAQ Page

**Page**: `src/app/faq/page.tsx`
**Data Source**: `faq.ts`

| Section | Component | Data Required |
|---------|-----------|---------------|
| Accordion | `Accordion` | `FAQItem[]` (6+ items) |

**Rendered HTML Structure**:
```html
<main id="main">
  <h1>Frequently Asked Questions</h1>
  <section class="faq-list">
    <details>
      <summary>{question}</summary>
      <p>{answer}</p>
    </details>
    <!-- × 6+ -->
  </section>
</main>
```

**Accordion Behavior**:
- Native `<details>/<summary>` — works without JavaScript
- Optional JS enhancement: close other items when one opens (single-open accordion)
- Smooth CSS transition on expand/collapse via `max-height` animation

**Static Generation**: No dynamic params. Single page pre-rendered at build.

---

### Layout — Root Layout (all pages)

**Layout**: `src/app/layout.tsx`
**Data Source**: `navigation.ts`, `host.ts` (for footer social links)

**Components**:
| Position | Component | Data Required |
|----------|-----------|---------------|
| Top | `Navbar` | `NavLink[]` |
| Content | `{children}` | Page content |
| Bottom | `Footer` | `NavLink[]`, `Host.socialLinks` |

**Rendered HTML Structure**:
```html
<html lang="en">
<body>
  <a href="#main" class="skip-link">Skip to content</a>
  <header>
    <nav aria-label="Main navigation">
      <a href="/" class="logo">Podcast Name</a>
      <ul> <!-- Navigation links --> </ul>
      <button aria-expanded="false" aria-label="Toggle menu" class="hamburger">
        <!-- Hamburger icon -->
      </button>
    </nav>
  </header>
  <main id="main">{children}</main>
  <footer>
    <nav aria-label="Footer navigation"> <!-- Nav links --> </nav>
    <ul class="social-links"> <!-- Social links --> </ul>
    <p>© 2026 Podcast Name. All rights reserved.</p>
  </footer>
</body>
</html>
```

---

## Component Props Contracts

### Hero
```typescript
interface HeroProps {
  episode: Episode;
}
```

### EpisodeGrid
```typescript
interface EpisodeGridProps {
  episodes: Episode[];
}
```

### EpisodeCard
```typescript
interface EpisodeCardProps {
  episode: Episode;
}
```

### EpisodeDetail
```typescript
interface EpisodeDetailProps {
  episode: Episode;
}
```

### HostBio
```typescript
interface HostBioProps {
  host: Host;
}
```

### Accordion
```typescript
interface AccordionProps {
  items: FAQItem[];
}
```

### Navbar
```typescript
interface NavbarProps {
  links: NavLink[];
}
```

### Footer
```typescript
interface FooterProps {
  links: NavLink[];
  socialLinks: SocialLink[];
}
```

### Button
```typescript
interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}
```

### AudioPlayer
```typescript
interface AudioPlayerProps {
  episodeTitle: string;
  duration: string;
}
```
