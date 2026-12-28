import { workData } from '@/app/utils/workData/workData';
import styles from './Work.module.scss';

const jobs = [...workData].sort((a, b) => b.id - a.id);

export default function Experience() {
  return (
    <section id="Experience" className="container section">
      <h2 className="section-title">Where I&apos;ve worked</h2>
      <ol className={styles.list}>
        {jobs.map(({ id, company, location, role, period, link, achievements }) => (
          <li key={id} className={styles.job}>
            <div className={styles.meta}>
              <p>{period}</p>
              {location && <p>{location}</p>}
            </div>
            <div>
              <h3 className={styles.role}>{role}</h3>
              <p className={styles.company}>
                {link ? (
                  <a className="text-link" href={link} target="_blank" rel="noopener noreferrer">
                    {company}
                  </a>
                ) : (
                  company
                )}
              </p>
              <ul className={styles.achievements}>
                {achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
