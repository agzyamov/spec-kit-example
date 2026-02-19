import styles from './AudioPlayer.module.css';

export interface AudioPlayerProps {
  episodeTitle: string;
  duration: string;
}

export default function AudioPlayer({ episodeTitle, duration }: AudioPlayerProps) {
  return (
    <div className={styles.player} role="region" aria-label={`Audio player for ${episodeTitle}`}>
      <button
        className={styles.playButton}
        aria-label={`Play ${episodeTitle}`}
        type="button"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
        </svg>
      </button>

      <div className={styles.info}>
        <span className={styles.title}>{episodeTitle}</span>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: '0%' }}></div>
        </div>
        <div className={styles.meta}>
          <span className={styles.time}>0:00</span>
          <span className={styles.duration}>{duration}</span>
        </div>
      </div>
    </div>
  );
}
