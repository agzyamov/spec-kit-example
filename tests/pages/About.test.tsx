import React from 'react';
import { render, screen } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import { host } from '@/data/host';

// Mock next/image
jest.mock('next/image', () => {
  const MockImage = ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  );
  MockImage.displayName = 'MockImage';
  return MockImage;
});

describe('About page', () => {
  it('renders the host name', () => {
    render(<AboutPage />);
    expect(screen.getByText(host.name)).toBeInTheDocument();
  });

  it('renders the host bio text', () => {
    render(<AboutPage />);
    // Bio is split into paragraphs — check at least part of it exists
    const firstParagraph = host.bio.split('\n\n')[0];
    expect(screen.getByText(firstParagraph)).toBeInTheDocument();
  });

  it('renders at least 2 social links', () => {
    render(<AboutPage />);
    const socialLinks = screen.getAllByRole('link').filter((l) => {
      const href = l.getAttribute('href') || '';
      return href.startsWith('http') || href.startsWith('/feed');
    });
    expect(socialLinks.length).toBeGreaterThanOrEqual(2);
  });

  it('renders the host role', () => {
    render(<AboutPage />);
    expect(screen.getByText(host.role)).toBeInTheDocument();
  });
});
