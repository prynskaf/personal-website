import Image from 'next/image';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '@/app/utils/projects/projects';
import { ProjectItem, saasProjects } from '@/app/utils/projects/saasProjects';
import styles from './Project.module.scss';

const allProjects = [...saasProjects, ...projects].filter(
  (project) => !project.featured && !project.hidden
);

function ProjectCard({ project }: { project: ProjectItem }) {
  const { title, description, highlights, technologies, image, webkitURL, code, comingSoon, note, role, year } = project;
  const live = !comingSoon && webkitURL;
  const shot = (
    <Image src={image} alt={`${title} interface`} width={1200} height={600} sizes="(max-width: 760px) 92vw, 570px" />
  );

  return (
    <article className={styles.card}>
      {live ? (
        <a className={styles.shot} href={webkitURL} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title}`}>
          {shot}
        </a>
      ) : (
        <div className={styles.shot}>{shot}</div>
      )}

      <div className={styles.heading}>
        <h3>{title}</h3>
        <p>{comingSoon ? 'In development' : note ?? [role, year].filter(Boolean).join(', ')}</p>
      </div>
      <p className={styles.description}>{description}</p>
      {highlights && (
        <ul className={styles.highlights}>
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <p className={styles.tech}>{technologies.join(', ')}</p>

      {(live || code) && (
        <div className={styles.links}>
          {live && (
            <a className="text-link" href={webkitURL} target="_blank" rel="noopener noreferrer">
              Live site <FiArrowUpRight aria-hidden />
            </a>
          )}
          {code && (
            <a className="text-link" href={code} target="_blank" rel="noopener noreferrer">
              Source code <FiGithub aria-hidden />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Project() {
  return (
    <section id="Work" className="container section">
      <h2 className="section-title">Other things I&apos;ve built</h2>
      <div className={styles.grid}>
        {allProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
