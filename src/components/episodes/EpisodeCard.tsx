import Link from 'next/link';
import Image from 'next/image';
import { Episode } from '@/types';
import styles from './EpisodeCard.module.css';

export interface EpisodeCardProps {
  episode: Episode;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <Link href={`/episodes/${episode.slug}`} className={styles.card}>
      <article className={styles.article}>
        <div className={styles.thumbnail}>
          <Image
            src={episode.artworkUrl}
            alt={`Artwork for ${episode.title}`}
            width={240}
            height={240}
            className={styles.image}
          />
          <div className={styles.thumbnailOverlay}></div>
        </div>

        <div className={styles.content}>
          <div className={styles.header}>
            <span className={styles.episodeBadge}>Episode {episode.number}</span>
            {episode.guestName && (
              <span className={styles.guestBadge}>Guest</span>
            )}
          </div>

          <h2 className={styles.title}>{episode.title}</h2>

          {episode.guestName && (
            <p className={styles.guest}>{episode.guestName}</p>
          )}

          <p className={styles.description}>{episode.shortDescription}</p>

          <div className={styles.meta}>
            <span className={styles.duration}>{episode.duration}</span>
            <span className={styles.metaDot}>·</span>
            <time dateTime={episode.publishDate} className={styles.date}>
              {formatDate(episode.publishDate)}
            </time>
          </div>
        </div>
      </article>
    </Link>
  );
}
