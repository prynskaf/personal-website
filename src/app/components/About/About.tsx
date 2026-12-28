import Image from 'next/image';
import { CV_WISER_URL } from '@/app/utils/siteConfig';
import styles from './About.module.scss';

const techCategories = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { title: 'Backend and data', items: ['Node.js', 'PostgreSQL', 'Supabase', 'MongoDB'] },
  { title: 'SaaS and tools', items: ['Stripe', 'OpenAI', 'Figma', 'Firebase'] },
];

export default function About() {
  return (
    <section id="About" className="container section">
      <h2 className="section-title">About me</h2>
      <div className={styles.grid}>
        <Image
          className={styles.photo}
          src="/prince-kyei.jpg"
          alt="Portrait of Prince Kyei"
          width={1200}
          height={1200}
          sizes="(max-width: 760px) 320px, 420px"
        />
        <div>
          <div className={styles.copy}>
            <p>
              I&apos;m a frontend-focused developer specializing in React, Next.js, and TypeScript, with experience
              building real-world web applications from idea to deployment.
            </p>
            <p>
              I&apos;ve worked on platforms including a{' '}
              <a className="text-link" href="https://www.afitpilot.com/" target="_blank" rel="noopener noreferrer">
                fitness coaching platform
              </a>{' '}
              and AI-powered tools, focusing on performance, usability, and scalable UI architecture.
            </p>
            <p>
              Currently, I&apos;m building{' '}
              <a className="text-link" href={CV_WISER_URL} target="_blank" rel="noopener noreferrer">
                CVWiser
              </a>
              , my own SaaS product, while continuing to improve my skills.
            </p>
          </div>
          <dl className={styles.tech}>
            {techCategories.map(({ title, items }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
