import { FiArrowUpRight } from 'react-icons/fi';
import { CV_WISER_URL } from '@/app/utils/siteConfig';
import styles from './Intro.module.scss';

export default function Intro() {
  return (
    <section className={`container ${styles.intro}`}>
      <p className={styles.role}>Prince Kyei, founder and frontend engineer in Brussels</p>
      <h1 className={styles.headline}>I build <span className="whitespace-nowrap">AI-powered</span> SaaS that helps people land jobs faster.</h1>
      <div className={styles.row}>
        <p className={styles.lead}>
          Currently shipping{' '}
          <a className="text-link" href={CV_WISER_URL} target="_blank" rel="noopener noreferrer">
            CVWiser
          </a>
          : tailored CVs, cover letters, ATS scoring, and application tracking for job seekers.
        </p>
        <div className={styles.actions}>
          <a href={CV_WISER_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
            View CVWiser
            <FiArrowUpRight aria-hidden />
          </a>
          <a href="/my-resume.pdf" className="btn btn--secondary" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
