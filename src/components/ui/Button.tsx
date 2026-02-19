import Link from 'next/link';
import styles from './Button.module.css';

export interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export default function Button({ href, children, variant = 'primary' }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`${styles.button} ${variant === 'secondary' ? styles.secondary : styles.primary}`}
    >
      {children}
    </Link>
  );
}
