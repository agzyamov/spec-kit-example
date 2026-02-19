import React from 'react';
import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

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

describe('Home page', () => {
  it('renders the featured episode hero section', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('has a CTA button linking to /episodes', () => {
    render(<HomePage />);
    const episodesLink = screen.getByRole('link', { name: /browse all episodes/i });
    expect(episodesLink).toHaveAttribute('href', '/episodes');
  });

  it('renders the "Featured Episode" badge', () => {
    render(<HomePage />);
    expect(screen.getByText('Featured Episode')).toBeInTheDocument();
  });

  it('renders a listen link', () => {
    render(<HomePage />);
    expect(screen.getByRole('link', { name: /listen now/i })).toBeInTheDocument();
  });
});
