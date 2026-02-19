import { Episode } from '@/types';
import EpisodeCard from './EpisodeCard';
import styles from './EpisodeGrid.module.css';

export interface EpisodeGridProps {
  episodes: Episode[];
}

export default function EpisodeGrid({ episodes }: EpisodeGridProps) {
  return (
    <section className={styles.section} aria-label="Episode list">
      <ul className={styles.grid}>
        {episodes.map((episode) => (
          <li key={episode.id}>
            <EpisodeCard episode={episode} />
          </li>
        ))}
      </ul>
    </section>
  );
}
