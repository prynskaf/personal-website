import { SITE_EMAIL, LINKEDIN_URL } from '@/app/utils/siteConfig';
import styles from './Contact.module.scss';

export default function Contact() {
  return (
    <section id="Contact" className={`container section ${styles.contact}`}>
      <h2 className={styles.title}>Get in touch</h2>
      <p className={styles.text}>
        I&apos;m open to opportunities where I can contribute to meaningful products and collaborate with strong
        teams. Whether you have a question or just want to say hi, my inbox is always open.
      </p>
      <div className={styles.actions}>
        <a href={`mailto:${SITE_EMAIL}`} className="btn btn--primary">
          Email me
        </a>
        <a href={LINKEDIN_URL} className="btn btn--secondary" target="_blank" rel="noopener noreferrer">
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}
