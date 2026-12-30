export interface MenuEntry { name: string; path: string; sections: [string, string][] }

// The pages in the top menu, each with shortcuts to its sections.
export const menu: MenuEntry[] = [
  { name: 'Home', path: '/', sections: [['Career roadmap', 'roadmap'], ['Experience', 'experience'], ['Agile & Scrum', 'scrum']] },
  {
    name: 'About', path: '/about',
    sections: [['Who am I?', 'me'], ['Tools and technologies', 'tools'], ['Skills', 'skills'], ['Languages and certifications', 'languages'], ['Leadership & Business', 'leadership'], ['Education', 'education']],
  },
  { name: 'Projects', path: '/projects', sections: [] },
  { name: 'Contact', path: '/contact', sections: [] },
];
