import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { cvWiserCaseStudy } from '@/app/content/cvWiser';
import styles from './CvWiserCaseStudy.module.scss';

export default function CvWiserCaseStudy() {
  const { title, tagline, url, signupUrl, image, problem, solution, role, technologies } = cvWiserCaseStudy;
  const story = [
    { heading: 'Problem', text: problem },
    { heading: 'Solution', text: solution },
    { heading: 'My role', text: role },
  ];

  return (
    <section id="SaaS" className="container">
      <article className={styles.panel}>
        <div className={styles.feature}>
          <div>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.tagline}>{tagline}</p>
            <div className={styles.actions}>
              <a href={url} className="btn btn--light" target="_blank" rel="noopener noreferrer">
                Visit product
                <FiArrowUpRight aria-hidden />
              </a>
              <a href={signupUrl} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer">
                Start free
              </a>
            </div>
          </div>

          <Image
            className={styles.shot}
            src={image}
            alt="CVWiser home page showing a tailored CV with an estimated ATS match of 85%"
            width={1652}
            height={893}
            sizes="(max-width: 860px) 85vw, 580px"
            priority
          />
        </div>

        <div className={styles.story}>
          {story.map(({ heading, text }) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className={styles.tech}>Built with {technologies.join(', ')}</p>
      </article>
    </section>
  );
}
