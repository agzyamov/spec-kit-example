import React from 'react';
import { render, screen } from '@testing-library/react';
import Accordion from '@/components/faq/Accordion';
import { faqItems } from '@/data/faq';

describe('Accordion', () => {
  it('renders 6+ <details> elements', () => {
    const { container } = render(<Accordion items={faqItems} />);
    const detailsElements = container.querySelectorAll('details');
    expect(detailsElements.length).toBeGreaterThanOrEqual(6);
  });

  it('renders the correct number of items', () => {
    const { container } = render(<Accordion items={faqItems} />);
    const detailsElements = container.querySelectorAll('details');
    expect(detailsElements.length).toBe(faqItems.length);
  });

  it('each <summary> contains the question text', () => {
    render(<Accordion items={faqItems} />);
    faqItems.forEach((item) => {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    });
  });

  it('answer text is present in the DOM', () => {
    render(<Accordion items={faqItems} />);
    faqItems.forEach((item) => {
      expect(screen.getByText(item.answer)).toBeInTheDocument();
    });
  });
});
