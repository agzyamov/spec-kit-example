import Image from 'next/image';
import Link from 'next/link';
import { Episode } from '@/types';
import AudioPlayer from '@/components/ui/AudioPlayer';
import styles from './EpisodeDetail.module.css';

export interface EpisodeDetailProps {
  episode: Episode;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function EpisodeDetail({ episode }: EpisodeDetailProps) {
  return (
    <article className={styles.detail}>
      <div className={styles.container}>
        <Link href="/episodes" className={styles.backLink}>
          ← Back to Episodes
        </Link>

        <div className={styles.layout}>
          <div className={styles.sidebar}>
            <div className={styles.artwork}>
              <Image
                src={episode.artworkUrl}
                alt={`Artwork for ${episode.title}`}
                width={400}
                height={400}
                className={styles.image}
                priority
              />
            </div>

            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Episode</span>
                <span className={styles.metaValue}>{episode.number}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Duration</span>
                <span className={styles.metaValue}>{episode.duration}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Published</span>
                <time dateTime={episode.publishDate} className={styles.metaValue}>
                  {formatDate(episode.publishDate)}
                </time>
              </div>
              {episode.guestName && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Guest</span>
                  <span className={styles.metaValue}>{episode.guestName}</span>
                </div>
              )}
            </div>
          </div>

          <div className={styles.main}>
            <div className={styles.badges}>
              <span className={styles.episodeBadge}>Episode {episode.number}</span>
              {episode.guestName && (
                <span className={styles.guestBadge}>with {episode.guestName}</span>
              )}
            </div>

            <h1 className={styles.title}>{episode.title}</h1>

            <AudioPlayer
              episodeTitle={episode.title}
              duration={episode.duration}
            />

            <section className={styles.section}>
              <h2 className={styles.sectionHeading}>About This Episode</h2>
              <div className={styles.description}>
                {episode.fullDescription.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {episode.showNotes && (
              <section className={styles.section}>
                <h2 className={styles.sectionHeading}>Show Notes</h2>
                <div className={styles.showNotes}>
                  {episode.showNotes.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
