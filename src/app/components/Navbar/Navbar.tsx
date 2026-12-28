'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';
import styles from './Navbar.module.scss';

const LINKS = [
  { id: 'SaaS', title: 'CVWiser' },
  { id: 'Work', title: 'Projects' },
  { id: 'Experience', title: 'Experience' },
  { id: 'About', title: 'About' },
  { id: 'Contact', title: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? '' : current));
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia('(min-width: 861px)');
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
          Prince Kyei
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
        </button>

        <nav id="site-nav" className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Main navigation">
          {LINKS.map(({ id, title }) => (
            <Link
              key={id}
              href={`/#${id}`}
              className={styles.link}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {title}
            </Link>
          ))}
          <a href="/my-resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--small">
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
