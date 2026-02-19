import React from 'react';
import { render, screen } from '@testing-library/react';
import EpisodeCard from '@/components/episodes/EpisodeCard';
import { Episode } from '@/types';

// Mock next/link
jest.mock('next/link', () => {
  const MockLink = ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  );
  MockLink.displayName = 'MockLink';
  return MockLink;
});

// Mock next/image
jest.mock('next/image', () => {
  const MockImage = ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  );
  MockImage.displayName = 'MockImage';
  return MockImage;
});

const mockEpisode: Episode = {
  id: 1,
  number: 5,
  slug: 'test-episode',
  title: 'Test Episode Title',
  shortDescription: 'A short description of the test episode for the card.',
  fullDescription: 'Full description here.',
  duration: '45:30',
  publishDate: '2026-01-15',
  artworkUrl: '/images/placeholder-artwork.webp',
  showNotes: 'Show notes here.',
  isFeatured: false,
};

describe('EpisodeCard', () => {
  it('renders episode number badge', () => {
    render(<EpisodeCard episode={mockEpisode} />);
    expect(screen.getByText('Episode 5')).toBeInTheDocument();
  });

  it('renders title', () => {
    render(<EpisodeCard episode={mockEpisode} />);
    expect(screen.getByText('Test Episode Title')).toBeInTheDocument();
  });

  it('renders short description', () => {
    render(<EpisodeCard episode={mockEpisode} />);
    expect(screen.getByText('A short description of the test episode for the card.')).toBeInTheDocument();
  });

  it('renders duration', () => {
    render(<EpisodeCard episode={mockEpisode} />);
    expect(screen.getByText('45:30')).toBeInTheDocument();
  });

  it('renders formatted publish date', () => {
    render(<EpisodeCard episode={mockEpisode} />);
    expect(screen.getByText('Jan 15, 2026')).toBeInTheDocument();
  });

  it('card links to correct episode URL', () => {
    render(<EpisodeCard episode={mockEpisode} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/episodes/test-episode');
  });
});
