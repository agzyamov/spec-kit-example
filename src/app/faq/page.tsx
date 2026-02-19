import { faqItems } from '@/data/faq';
import Accordion from '@/components/faq/Accordion';
import styles from './page.module.css';

export const metadata = {
  title: 'FAQ — The Stack',
  description: 'Frequently asked questions about The Stack podcast.',
};

export default function FAQPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.heading}>Frequently Asked Questions</h1>
          <p className={styles.subheading}>
            Everything you need to know about The Stack.
          </p>
        </div>

        <Accordion items={faqItems} />
      </div>
    </div>
  );
}
