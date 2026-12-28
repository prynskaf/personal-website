import Link from 'next/link';
import { SITE_EMAIL, GITHUB_URL, LINKEDIN_URL, INSTAGRAM_URL } from '@/app/utils/siteConfig';
import styles from './Footer.module.scss';

const socialLinks = [
  { href: GITHUB_URL, label: 'GitHub' },
  { href: LINKEDIN_URL, label: 'LinkedIn' },
  { href: INSTAGRAM_URL, label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
        <nav className={styles.links} aria-label="Footer">
          {socialLinks.map(({ href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
          <Link href="/archive">All projects</Link>
        </nav>
      </div>
    </footer>
  );
}
