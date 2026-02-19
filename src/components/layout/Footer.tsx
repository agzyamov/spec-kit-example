import Link from 'next/link';
import { NavLink, SocialLink } from '@/types';
import styles from './Footer.module.css';

export interface FooterProps {
  links: NavLink[];
  socialLinks: SocialLink[];
}

export default function Footer({ links, socialLinks }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logoText}>The Stack</span>
            <p className={styles.tagline}>A podcast about the technologies and ideas that shape how software gets built.</p>
          </div>

          <nav aria-label="Footer navigation" className={styles.nav}>
            <ul className={styles.navLinks}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.social}>
            <p className={styles.socialLabel}>Listen &amp; Follow</p>
            <ul className={styles.socialLinks}>
              {socialLinks.map((sl) => (
                <li key={sl.platform}>
                  <a
                    href={sl.url}
                    className={styles.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow on ${sl.platform}`}
                  >
                    {sl.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2026 Podcast Name. All rights reserved.
          </p>
          <p className={styles.madeWith}>Built with passion for technology.</p>
        </div>
      </div>
    </footer>
  );
}
