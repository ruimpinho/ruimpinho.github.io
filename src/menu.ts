export interface MenuEntry { name: string; path: string; sections: [string, string][] }

// The pages in the top menu, each with shortcuts to its sections.
export const menu: MenuEntry[] = [
  { name: 'Home', path: '/', sections: [['Career roadmap', 'roadmap'], ['Experience', 'experience'], ['Agile & Scrum', 'scrum']] },
  { name: 'Projects', path: '/projects', sections: [['All projects', 'projects'], ['Small pet projects', 'pet-projects']] },
  {
    name: 'About', path: '/about',
    sections: [['Who I am', 'me'], ['Tools and technologies', 'tools'], ['Skills', 'skills'], ['Languages and certifications', 'languages'], ['Leadership & Business', 'leadership'], ['Education', 'education']],
  },
  { name: 'Contact', path: '/contact', sections: [] },
];
