import { certifications, education, experience, languages, projects, roseArticle, slug, stats, summary, unlisted } from './content';
import { Page } from './pages';

const SITE = 'https://ruimpinho.github.io';
const PERSON = `${SITE}/#person`;
const plain = (text: string) => text.replace(/\u2011/g, '-').replace(/\u00a0/g, ' ');
const listed = projects.filter((project) => !project.diagram);
const thesis = education.flatMap(({ media = [] }) => media).find(({ label }) => label.includes('thesis'))!;
const degree = education[education.length - 1];

// Who the site is about, in the vocabulary that search engines read (schema.org).
const person = {
  '@type': 'Person',
  '@id': PERSON,
  name: 'Rui Pinho',
  alternateName: ['Rui Miguel Abrantes Pinho', 'Rui Abrantes Pinho'],
  givenName: 'Rui',
  additionalName: 'Miguel Abrantes',
  familyName: 'Pinho',
  jobTitle: ['Senior Technical Project Manager', 'Senior IT Project Manager', 'Scrum Master'],
  description: plain(summary),
  // There are other people with the same name.
  disambiguatingDescription: `Project manager in Portugal who has worked at ${experience.map(({ company }) => company).join(', ')}.`,
  url: `${SITE}/`,
  image: `${SITE}/rui-pinho.jpg`,
  email: 'mailto:rmapinho@gmail.com',
  address: { '@type': 'PostalAddress', addressRegion: 'Northern Portugal', addressCountry: 'PT' },
  worksFor: { '@type': 'Organization', name: experience[0].company, url: experience[0].url },
  alumniOf: { '@type': 'CollegeOrUniversity', name: degree.place, url: 'https://www.uc.pt/' },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: degree.title, credentialCategory: 'degree' },
    ...certifications.map(({ name, url }) => ({ '@type': 'EducationalOccupationalCredential', name, credentialCategory: 'certificate', url })),
  ],
  knowsAbout: ['IT project management', 'Technical project management', 'Agile', 'Scrum', 'SAFe', 'Waterfall', 'Stakeholder management', 'Risk management', 'Budget management', 'E-invoicing', 'SaaS', 'Cloud', 'Public sector projects', 'Co-funded research projects', 'Open edX', 'Jira', 'Confluence', 'Artificial intelligence'],
  knowsLanguage: ['pt', 'en', 'es', 'fr'],
  // Texts that other organisations published under his name.
  subjectOf: [
    { '@type': 'Thesis', name: 'Soft contact lenses with improved oxygen capacity', url: thesis.url, datePublished: '2015', author: { '@id': PERSON }, publisher: { '@type': 'CollegeOrUniversity', name: 'University of Coimbra' } },
    { '@type': 'Article', name: 'Covid-19 and telemedicine: the future of global healthcare', url: roseArticle, datePublished: '2020', author: { '@id': PERSON }, publisher: { '@type': 'Organization', name: 'Sensing Future Technologies' } },
  ],
  sameAs: ['https://www.linkedin.com/in/rmapinho/', 'https://github.com/ruimpinho/'],
};

const website = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Rui Pinho', inLanguage: 'en', publisher: { '@id': PERSON } };

const typeOf: Record<string, string> = { '/': 'ProfilePage', '/about': 'AboutPage', '/contact': 'ContactPage', '/projects': 'CollectionPage' };

export const structuredData = ({ path, title, description }: Page, url: string, modified: string) => {
  const project = [...projects, ...unlisted].find(({ name }) => path === `/projects/${slug(name)}`);
  const trail = [['Home', `${SITE}/`], ...(project ? [['Projects', `${SITE}/projects/`]] : []), [project ? project.title || project.name : title.split(' | ')[0], url]];
  const page = {
    '@type': typeOf[path] || 'WebPage',
    '@id': `${url}#page`,
    url,
    name: title,
    description,
    inLanguage: 'en',
    dateModified: modified,
    isPartOf: { '@id': website['@id'] },
    ...(path === '/' || path === '/about' || path === '/contact' ? { mainEntity: { '@id': PERSON } } : { author: { '@id': PERSON } }),
    ...(path === '/projects' && {
      mainEntity: { '@type': 'ItemList', itemListElement: listed.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.title || item.name, url: `${SITE}/projects/${slug(item.name)}` })) },
    }),
    ...(project && { about: { '@type': 'CreativeWork', name: project.title || project.name, description: plain(project.text), contributor: { '@id': PERSON } } }),
  };
  const breadcrumb = { '@type': 'BreadcrumbList', itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [page, person, website, ...(path === '/' ? [] : [breadcrumb])] }).replace(/</g, '\\u003c');
};

// A plain summary of the public pages for AI assistants (llmstxt.org).
export const llms = () => plain(`# Rui Pinho

> ${summary}

Senior Technical Project Manager and Scrum Master. This is the personal website, and the source of the facts below.

## Key facts

- Full name: Rui Miguel Abrantes Pinho
- Email: rmapinho@gmail.com
- LinkedIn: https://www.linkedin.com/in/rmapinho/
- GitHub: https://github.com/ruimpinho/
${stats.map(({ prefix, value, suffix, label }) => `- ${prefix}${value}${suffix} ${label}`).join('\n')}
- Location: Northern Portugal
- Languages: ${languages.map(([name, , level]) => `${name}: ${level}`).join(', ')}
- Education: ${degree.title}, ${degree.place}

## Experience

${experience.map(({ role, company, years, bullets, facts = [] }) => `### ${role}, ${company} (${years})\n\n${[...facts.map((fact) => fact.join(' ')), ...bullets].map((bullet) => `- ${bullet}`).join('\n')}`).join('\n\n')}

## Projects

${[...unlisted, ...listed].map((project) => `- [${project.title || project.name}](${SITE}/projects/${slug(project.name)}) (${project.year}): ${project.text}`).join('\n')}

## Publications

- [Soft contact lenses with improved oxygen capacity](${thesis.url}): Master's thesis, University of Coimbra, 2015
- [Covid-19 and telemedicine: the future of global healthcare](${roseArticle}): article for Sensing Future Technologies, 2020

## Certifications

${certifications.map(({ name, url }) => `- ${url ? `[${name}](${url})` : name}`).join('\n')}

## Pages

- [Home](${SITE}/): summary, career roadmap and experience
- [About](${SITE}/about): skills, tools, languages and education
- [Projects](${SITE}/projects/): all the projects
- [Contact](${SITE}/contact): contact form and email
- [CV](${SITE}/Rui-Pinho-CV.pdf): two pages, PDF
- [LinkedIn](https://www.linkedin.com/in/rmapinho/)
- [GitHub](https://github.com/ruimpinho/)
`);
