import { host } from '@/data/host';
import HostBio from '@/components/about/HostBio';
import styles from './page.module.css';

export const metadata = {
  title: 'About — The Stack',
  description: 'Learn about The Stack podcast, its mission, and its host.',
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1 className={styles.heading}>About The Stack</h1>
          <p className={styles.subheading}>
            A podcast for developers who care about craft
          </p>
        </div>

        <section className={`${styles.section} mission`} aria-labelledby="mission-heading">
          <h2 id="mission-heading" className={styles.sectionHeading}>Our Mission</h2>
          <div className={styles.missionContent}>
            <p>
              The Stack exists because the most important conversations about technology do not happen on stages or in press releases — they happen between engineers trying to solve real problems, debating trade-offs, and arguing about the right way to build things.
            </p>
            <p>
              Every episode is a focused, honest exploration of a technology, decision, or idea that shapes how software gets built. No hype. No marketing speak. Just the kind of conversation you would have with a brilliant colleague over coffee.
            </p>
            <p>
              Whether you are early in your career or a seasoned engineer, we aim to give you something to think about, argue with, or use in your work — every single week.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="host-heading">
          <h2 id="host-heading" className={styles.sectionHeading}>Your Host</h2>
          <HostBio host={host} />
        </section>
      </div>
    </div>
  );
}
