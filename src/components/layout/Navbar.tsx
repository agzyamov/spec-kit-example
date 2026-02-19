'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavLink } from '@/types';
import styles from './Navbar.module.css';

export interface NavbarProps {
  links: NavLink[];
}

export default function Navbar({ links }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <nav
        className={styles.nav}
        aria-label="Main navigation"
      >
        <div className={styles.container}>
          <Link href="/" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoText}>The Stack</span>
            <span className={styles.logoDot}></span>
          </Link>

          <ul className={`${styles.links} ${isMenuOpen ? styles.open : ''}`}>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${styles.link} ${pathname === link.href ? styles.active : ''}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            className={styles.hamburger}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`${styles.bar} ${isMenuOpen ? styles.barOpen : ''}`}></span>
            <span className={`${styles.bar} ${isMenuOpen ? styles.barOpen : ''}`}></span>
            <span className={`${styles.bar} ${isMenuOpen ? styles.barOpen : ''}`}></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
