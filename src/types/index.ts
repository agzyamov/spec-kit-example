export interface Episode {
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

export interface SocialLink {
  /** Platform name (e.g., "Twitter", "LinkedIn", "Spotify") */
  platform: string;

  /** Full URL to profile */
  url: string;

  /** Optional icon identifier */
  icon?: string;
}

export interface Host {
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

export interface FAQItem {
  /** Unique identifier */
  id: number;

  /** The question text */
  question: string;

  /** The answer text */
  answer: string;
}

export interface NavLink {
  /** Display label */
  label: string;

  /** Target URL */
  href: string;
}
