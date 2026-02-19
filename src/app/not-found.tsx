import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.code}>404</div>
        <h1 className={styles.heading}>Page Not Found</h1>
        <p className={styles.description}>
          We couldn&apos;t find the page you were looking for. The episode might have been moved, or the URL might be incorrect.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primaryLink}>
            Go Home
          </Link>
          <Link href="/episodes" className={styles.secondaryLink}>
            Browse Episodes
          </Link>
        </div>
      </div>
    </div>
  );
}
