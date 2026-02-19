'use client';

import { useEffect, useRef } from 'react';
import { FAQItem } from '@/types';
import styles from './Accordion.module.css';

export interface AccordionProps {
  items: FAQItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const detailsElements = container.querySelectorAll('details');

    const handleToggle = (toggledEl: HTMLDetailsElement) => {
      if (toggledEl.open) {
        detailsElements.forEach((el) => {
          if (el !== toggledEl && el.open) {
            el.open = false;
          }
        });
      }
    };

    const listeners: Array<{ el: HTMLDetailsElement; fn: () => void }> = [];

    detailsElements.forEach((el) => {
      const detailsEl = el as HTMLDetailsElement;
      const fn = () => handleToggle(detailsEl);
      detailsEl.addEventListener('toggle', fn);
      listeners.push({ el: detailsEl, fn });
    });

    return () => {
      listeners.forEach(({ el, fn }) => el.removeEventListener('toggle', fn));
    };
  }, []);

  return (
    <div className={styles.accordion} ref={containerRef}>
      {items.map((item) => (
        <details key={item.id} className={styles.item}>
          <summary className={styles.summary}>
            <span className={styles.question}>{item.question}</span>
            <span className={styles.icon} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </summary>
          <div className={styles.answer}>
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
