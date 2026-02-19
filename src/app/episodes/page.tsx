import { episodes } from '@/data/episodes';
import EpisodeGrid from '@/components/episodes/EpisodeGrid';
import styles from './page.module.css';

export default function EpisodesPage() {
  const sorted = [...episodes].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.heading}>Episodes</h1>
          <p className={styles.subheading}>
            {sorted.length} episodes — new episodes every Thursday
          </p>
        </div>

        <EpisodeGrid episodes={sorted} />
      </div>
    </div>
  );
}
