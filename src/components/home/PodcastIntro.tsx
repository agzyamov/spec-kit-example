import Button from '@/components/ui/Button';
import styles from './PodcastIntro.module.css';

export default function PodcastIntro() {
  return (
    <section className={styles.intro}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.heading}>
            Where software gets{' '}
            <span className={styles.accent}>explained.</span>
          </h2>
          <p className={styles.description}>
            The Stack is a weekly podcast for developers who care about craft. Each episode goes deep on a technology, decision, or idea shaping how software gets built — with honesty, nuance, and zero hype.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>20+</span>
              <span className={styles.statLabel}>Episodes</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50k+</span>
              <span className={styles.statLabel}>Listeners</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>Weekly</span>
              <span className={styles.statLabel}>New Episodes</span>
            </div>
          </div>
          <div className={styles.platforms}>
            <span className={styles.platformsLabel}>Available on</span>
            <div className={styles.platformBadges}>
              <span className={styles.badge}>Spotify</span>
              <span className={styles.badge}>Apple Podcasts</span>
              <span className={styles.badge}>Google Podcasts</span>
              <span className={styles.badge}>RSS</span>
            </div>
          </div>
          <Button href="/episodes">Browse All Episodes</Button>
        </div>
      </div>
    </section>
  );
}
