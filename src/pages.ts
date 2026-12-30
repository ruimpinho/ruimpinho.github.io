import { experience, projects, slug } from './content';

export interface Page { path: string; title: string; description: string; hidden?: boolean }

const name = 'Rui Pinho, Senior Technical Project Manager';

// Search results show about 155 characters, so longer texts stop at the last full word.
const short = (text: string) => (text.length <= 155 ? text : `${text.slice(0, 152).replace(/[\s,.;:]+\S*$/, '')}...`);

// The title and description of every page, for search engines, link previews and the browser tab.
// Hidden pages stay on the site, but are kept out of search engines.
export const pages: Page[] = [
  {
    path: '/',
    title: 'Rui Pinho | Remote Senior Technical Project Manager, Portugal',
    description: 'Senior Technical Project Manager and Scrum Master in Portugal, leading remote international teams in SaaS, cloud, e-invoicing and public sector projects.',
  },
  {
    path: '/about',
    title: `Skills, tools and education | ${name}`,
    description: 'Project, stakeholder and budget management skills, AI tools, certifications and technical background of Rui Pinho, Senior Technical Project Manager.',
  },
  {
    path: '/contact',
    title: `Contact | ${name}, remote from Portugal`,
    description: 'Contact Rui Pinho, Senior Technical Project Manager in Portugal, for remote full-time roles or B2B contracts with companies worldwide.',
  },
  { path: '/projects', title: `Projects | ${name}`, description: 'Projects led by Rui Pinho in education, cloud, healthcare, research and robotics.' },
  ...experience.map((job) => ({ path: `/experience/${slug(job.company)}`, title: `${job.role} at ${job.company} | Rui Pinho`, description: short(job.bullets.join(' ')) })),
  ...projects.map((project) => ({
    path: `/projects/${slug(project.name)}`,
    title: `${project.title || project.name} | ${name}`,
    description: short(project.text),
    hidden: project.diagram,
  })),
];
