import Image from 'next/image';
import { Episode } from '@/types';
import Button from '@/components/ui/Button';
import styles from './Hero.module.css';

export interface HeroProps {
  episode: Episode;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Hero({ episode }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.badge}>Featured Episode</div>
        <article className={styles.article}>
          <div className={styles.artwork}>
            <Image
              src={episode.artworkUrl}
              alt={`Artwork for ${episode.title}`}
              width={480}
              height={480}
              className={styles.image}
              priority
            />
            <div className={styles.artworkOverlay}></div>
          </div>

          <div className={styles.content}>
            <div className={styles.meta}>
              <span className={styles.episodeNumber}>Episode {episode.number}</span>
              <span className={styles.metaDivider}>·</span>
              <span className={styles.duration}>{episode.duration}</span>
              <span className={styles.metaDivider}>·</span>
              <time dateTime={episode.publishDate} className={styles.date}>
                {formatDate(episode.publishDate)}
              </time>
            </div>

            <h1 className={styles.title}>{episode.title}</h1>

            {episode.guestName && (
              <p className={styles.guest}>with {episode.guestName}</p>
            )}

            <p className={styles.description}>{episode.shortDescription}</p>

            <div className={styles.actions}>
              <Button href={`/episodes/${episode.slug}`}>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
                Listen Now
              </Button>
              <Button href="/episodes" variant="secondary">
                All Episodes
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
