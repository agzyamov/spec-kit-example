import React from 'react';
import { render, screen } from '@testing-library/react';
import Hero from '@/components/home/Hero';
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

const featuredEpisode = episodes.find((ep) => ep.isFeatured)!;

describe('Hero', () => {
  it('renders the featured episode title', () => {
    render(<Hero episode={featuredEpisode} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(featuredEpisode.title);
  });

  it('renders the featured episode description', () => {
    render(<Hero episode={featuredEpisode} />);
    expect(screen.getByText(featuredEpisode.shortDescription)).toBeInTheDocument();
  });

  it('renders a listen link/button', () => {
    render(<Hero episode={featuredEpisode} />);
    const listenLink = screen.getByRole('link', { name: /listen now/i });
    expect(listenLink).toBeInTheDocument();
    expect(listenLink).toHaveAttribute('href', `/episodes/${featuredEpisode.slug}`);
  });

  it('renders episode artwork', () => {
    render(<Hero episode={featuredEpisode} />);
    const artwork = screen.getByAltText(`Artwork for ${featuredEpisode.title}`);
    expect(artwork).toBeInTheDocument();
  });
});
