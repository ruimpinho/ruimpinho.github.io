import { projects, slug } from './content';

export interface MenuEntry { name: string; path: string; sections: [string, string][]; pages?: { name: string; path: string; lang?: string }[] }

// The pages in the top menu, each with shortcuts to its sections or to the pages below it.
export const menu: MenuEntry[] = [
  { name: 'Home', path: '/', sections: [['Career roadmap', 'roadmap'], ['Experience', 'experience'], ['Agile & Scrum', 'scrum']] },
  {
    name: 'About', path: '/about',
    sections: [['Who am I?', 'me'], ['Tools and technologies', 'tools'], ['Skills, languages and certifications', 'skills'], ['Leadership & Business', 'leadership'], ['Education', 'education']],
  },
  {
    name: 'Projects', path: '/projects', sections: [],
    pages: projects.map(({ name, title, lang }) => ({ name: title || name, lang, path: `/projects/${slug(name)}` })),
  },
  { name: 'Contact', path: '/contact', sections: [] },
];
