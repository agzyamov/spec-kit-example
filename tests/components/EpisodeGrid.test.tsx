import React from 'react';
import { render, screen } from '@testing-library/react';
import EpisodeGrid from '@/components/episodes/EpisodeGrid';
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

describe('EpisodeGrid', () => {
  it('renders the correct number of EpisodeCard children', () => {
    render(<EpisodeGrid episodes={episodes} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(episodes.length);
  });

  it('renders all 20 episodes', () => {
    render(<EpisodeGrid episodes={episodes} />);
    expect(screen.getAllByRole('link')).toHaveLength(20);
  });

  it('renders episode titles', () => {
    render(<EpisodeGrid episodes={episodes} />);
    episodes.forEach((ep) => {
      expect(screen.getByText(ep.title)).toBeInTheDocument();
    });
  });
});
