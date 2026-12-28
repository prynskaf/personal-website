import { projects } from '@/app/utils/projects/projects';
import { saasProjects } from '@/app/utils/projects/saasProjects';
import styles from './Archive.module.scss';

const allProjects = [...saasProjects, ...projects].filter((project) => !project.hidden);

export default function Archive() {
  return (
    <section className={`container ${styles.archive}`}>
      <h1 className={styles.title}>All projects</h1>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col" className={styles.wide}>Built with</th>
            <th scope="col" className={styles.wide}>Status</th>
            <th scope="col">Links</th>
          </tr>
        </thead>
        <tbody>
          {allProjects.map(({ title, technologies, status, webkitURL, code, comingSoon }) => (
            <tr key={title}>
              <th scope="row">{title}</th>
              <td className={styles.wide}>{technologies.join(', ')}</td>
              <td className={styles.wide}>{status}</td>
              <td>
                <div className={styles.links}>
                  {!comingSoon && webkitURL && (
                    <a className="text-link" href={webkitURL} target="_blank" rel="noopener noreferrer">
                      Live site<span className="sr-only"> for {title}</span>
                    </a>
                  )}
                  {code && (
                    <a className="text-link" href={code} target="_blank" rel="noopener noreferrer">
                      Source<span className="sr-only"> for {title}</span>
                    </a>
                  )}
                  {comingSoon && 'Coming soon'}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
