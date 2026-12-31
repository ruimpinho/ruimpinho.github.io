import { projects, slug, unlisted } from './content';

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
    description: 'Rui Pinho, Senior Technical Project Manager and Scrum Master in Portugal. Leads remote international teams in e-invoicing, SaaS and public sector projects.',
  },
  {
    path: '/about',
    title: `Skills, tools and education | ${name}`,
    description: 'How Rui Pinho leads and delivers software projects: stakeholder, risk and budget management, Agile and Waterfall, AI tools and a technical background.',
  },
  {
    path: '/contact',
    title: `Contact | ${name}, remote from Portugal`,
    description: 'Contact Rui Pinho, Senior Technical Project Manager in Portugal, about international projects, remotely and with companies worldwide.',
  },
  { path: '/projects', title: `Projects and experience | ${name}`, description: 'National education platforms, hybrid cloud, robotics and medical technology: the projects Rui Pinho led, with his role, budget, partners and results.' },
  ...[...projects, ...unlisted].map((project) => ({
    path: `/projects/${slug(project.name)}`,
    title: `${project.title || project.name} | ${name}`,
    description: short(project.text),
    hidden: project.diagram || unlisted.includes(project),
  })),
];
