import React from 'react';
import { render, screen } from '@testing-library/react';
import EpisodesPage from '@/app/episodes/page';
import { episodes } from '@/data/episodes';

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

describe('Episodes page', () => {
  it('renders all 20 episode cards', () => {
    render(<EpisodesPage />);
    const links = screen.getAllByRole('link');
    // Filter only episode links (exclude any nav links that might be present)
    const episodeLinks = links.filter((l) => l.getAttribute('href')?.startsWith('/episodes/'));
    expect(episodeLinks).toHaveLength(20);
  });

  it('renders the Episodes heading', () => {
    render(<EpisodesPage />);
    expect(screen.getByRole('heading', { level: 1, name: /episodes/i })).toBeInTheDocument();
  });

  it('episodes are sorted newest-first', () => {
    render(<EpisodesPage />);
    const sorted = [...episodes].sort(
      (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    );
    // The first episode title rendered should be the newest one
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings[0]).toHaveTextContent(sorted[0].title);
  });
});
