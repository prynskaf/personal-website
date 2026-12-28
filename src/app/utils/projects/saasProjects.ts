export interface ProjectItem {
  title: string;
  type: string;
  description: string;
  technologies: string[];
  image: string;
  webkitURL?: string;
  code?: string;
  comingSoon?: boolean;
  featured?: boolean;
  /** Keeps the entry in the data but off every page, e.g. while its site is down. */
  hidden?: boolean;
  /** Short note shown on the card in place of role and year. */
  note?: string;
  role?: string;
  status?: string;
  year?: string;
  highlights?: string[];
}

export const saasProjects: ProjectItem[] = [
  {
    title: 'CVWiser',
    type: 'SaaS · Launched',
    description:
      'AI-powered job application platform: tailored CVs, cover letters, ATS scoring, and application tracking.',
    highlights: [
      'One profile, unlimited tailored applications',
      'ATS match score with actionable feedback',
      'PDF & Word export with in-editor AI assistant',
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'OpenAI',
      'Stripe',
      'Tailwind CSS',
    ],
    image: '/cvwiser.png',
    webkitURL: 'https://cvwiser.com/',
    featured: true,
    role: 'Founder',
    status: 'Live',
    year: '2025',
  },
  {
    title: 'Code Notebook',
    type: 'SaaS · Launched',
    description:
      'A developer notebook that keeps your explanation and your code in one place, private and searchable.',
    highlights: [
      'Monaco editor with 35+ snippet languages',
      'AI explanations for any snippet',
      'Tags, fuzzy search, and a VS Code extension',
    ],
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Express.js', 'Zustand'],
    image: '/Notebook.png',
    webkitURL: 'https://codenotebook.dev/',
    note: 'Free v1, still building',
    role: 'Founder',
    status: 'Live, still building',
    year: '2025',
  },
];
