import Image from 'next/image';
import { Host } from '@/types';
import styles from './HostBio.module.css';

export interface HostBioProps {
  host: Host;
}

export default function HostBio({ host }: HostBioProps) {
  return (
    <div className={styles.hostBio}>
      <div className={styles.photo}>
        <Image
          src={host.photoUrl}
          alt={`Photo of ${host.name}`}
          width={320}
          height={320}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.name}>{host.name}</h2>
          <span className={styles.role}>{host.role}</span>
        </div>

        <div className={styles.bio}>
          {host.bio.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.social}>
          <p className={styles.socialLabel}>Find me online</p>
          <ul className={styles.socialLinks} aria-label="Social media links">
            {host.socialLinks.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={link.platform}
                >
                  {link.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
