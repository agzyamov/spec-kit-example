import React from 'react';
import { render, screen } from '@testing-library/react';
import FAQPage from '@/app/faq/page';
import { faqItems } from '@/data/faq';

describe('FAQ page', () => {
  it('renders at least 6 FAQ questions', () => {
    render(<FAQPage />);
    faqItems.forEach((item) => {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    });
    expect(faqItems.length).toBeGreaterThanOrEqual(6);
  });

  it('renders the FAQ heading', () => {
    render(<FAQPage />);
    expect(screen.getByRole('heading', { level: 1, name: /frequently asked questions/i })).toBeInTheDocument();
  });

  it('renders all questions', () => {
    render(<FAQPage />);
    const summaries = screen.getAllByText(/\?/);
    expect(summaries.length).toBeGreaterThanOrEqual(6);
  });
});
