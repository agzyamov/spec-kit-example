# Data Model: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-02-19
**Source**: [spec.md](spec.md) Key Entities section + Functional Requirements

## Overview

All entities are TypeScript interfaces defined in `src/types/index.ts` and instantiated as typed constants in `src/data/`. There is no database — all data is embedded at build time.

---

## Entities

### Episode

Represents a single podcast episode. Source: spec FR-002, FR-003, FR-009.

```typescript
interface Episode {
  /** Unique identifier (1-20) */
  id: number;

  /** Episode number for display (e.g., 1, 2, ..., 20) */
  number: number;

  /** URL-safe slug derived from title (e.g., "the-future-of-ai") */
  slug: string;

  /** Episode title */
  title: string;

  /** Short description for episode cards (≤150 chars) */
  shortDescription: string;

  /** Full description / show notes (Markdown-compatible plain text) */
  fullDescription: string;

  /** Episode duration in format "MM:SS" or "H:MM:SS" */
  duration: string;

  /** Publish date in ISO 8601 format (YYYY-MM-DD) */
  publishDate: string;

  /** Path to episode artwork image (relative to /public) */
  artworkUrl: string;

  /** Optional guest name */
  guestName?: string;

  /** Show notes (additional links, references, timestamps) */
  showNotes: string;

  /** Whether this episode is the featured episode on the landing page */
  isFeatured: boolean;
}
```

**Validation Rules**:
- `id` must be unique across all episodes (1–20)
- `slug` must be unique, lowercase, hyphen-separated, no special characters
- `shortDescription` should not exceed 150 characters
- `publishDate` must be a valid ISO 8601 date string
- `duration` must match pattern `\d{1,2}:\d{2}` or `\d:\d{2}:\d{2}`
- Exactly one episode should have `isFeatured: true`

**Relationships**:
- Used by: Landing page (featured), Episodes listing, Episode detail page
- No foreign keys — self-contained entity

---

### Host

Represents the podcast host. Source: spec FR-004.

```typescript
interface Host {
  /** Host display name */
  name: string;

  /** Host biography text (1-3 paragraphs) */
  bio: string;

  /** Path to host photo (relative to /public) */
  photoUrl: string;

  /** Role/title (e.g., "Host & Creator") */
  role: string;

  /** Social media and platform links */
  socialLinks: SocialLink[];
}

interface SocialLink {
  /** Platform name (e.g., "Twitter", "LinkedIn", "Spotify") */
  platform: string;

  /** Full URL to profile */
  url: string;

  /** Icon identifier for rendering (e.g., "twitter", "spotify") */
  icon: string;
}
```

**Validation Rules**:
- `name` must be non-empty
- `socialLinks` should contain at least 2 entries
- `url` must be a valid URL

**Relationships**:
- Used by: About page (host bio section), Footer (social links)

---

### FAQItem

Represents a frequently asked question. Source: spec FR-005.

```typescript
interface FAQItem {
  /** Unique identifier */
  id: number;

  /** The question text */
  question: string;

  /** The answer text (plain text, may contain basic formatting) */
  answer: string;
}
```

**Validation Rules**:
- `id` must be unique across all FAQ items
- Minimum 6 FAQ items required (per spec acceptance scenario)
- `question` and `answer` must be non-empty strings

**Relationships**:
- Used by: FAQ page (accordion component)

---

### NavLink

Represents a navigation menu item. Source: spec FR-006.

```typescript
interface NavLink {
  /** Display label (e.g., "Home", "Episodes") */
  label: string;

  /** Route path (e.g., "/", "/episodes") */
  href: string;
}
```

**Validation Rules**:
- Must contain exactly 4 items: Home (`/`), Episodes (`/episodes`), About (`/about`), FAQ (`/faq`)
- `href` must start with `/`

**Relationships**:
- Used by: Navbar component, Footer component

---

## Entity Relationship Diagram

```
┌──────────────┐
│   NavLink    │──── Used by ──→ Navbar, Footer
│ (4 items)    │
└──────────────┘

┌──────────────┐
│   Episode    │──── Used by ──→ Landing (1 featured), Episodes listing (all 20),
│ (20 items)   │                 Episode detail (individual)
└──────────────┘

┌──────────────┐
│    Host      │──── Used by ──→ About page, Footer (social links)
│ (1 item)     │
└──────────────┘

┌──────────────┐
│   FAQItem    │──── Used by ──→ FAQ page (accordion)
│ (6+ items)   │
└──────────────┘
```

No relationships between entities — all are independent data collections used by specific page components.

## State Transitions

No state transitions apply. This is a fully static site with no user-mutable state. The only client-side state is:

| Component | State | Trigger | Values |
|-----------|-------|---------|--------|
| Navbar (mobile) | `isMenuOpen` | Hamburger button click | `true` / `false` |
| FAQ Accordion | Native `<details>` open state | Click on `<summary>` | `open` / `closed` |

Both are UI-only states managed by the browser (no React state management needed for `<details>`) or a minimal `useState` for the mobile menu toggle.
