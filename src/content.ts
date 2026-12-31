// All the text of the site lives here.
// Counted from 2017, so it stays right as the years go by. The site leads; the CV is updated from it afterwards.
export const yearsOfExperience = new Date().getFullYear() - 2017;

export const summary =
  `I lead IT, e-invoicing and co-funded projects from kick-off to go\u2011live, with distributed, cross-functional teams and both Agile and Waterfall delivery. ${yearsOfExperience} years of experience, based in Portugal and working remotely with international teams since 2019.`;

export const aboutMe = [
  "I'm Rui, based in the north of Portugal. I have always been passionate about technology, and what I enjoy most is using it to build things that make people's lives a little better.",
  'My path has gone from biomedical engineering and robotics to e-invoicing, cloud software and national education projects. Each change taught me to learn quickly, listen first and see problems from another angle.',
  'I love to travel and to work with people from other countries and cultures, so I am always open to new international collaborations.',
];

export const slug = (name: string) => name.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').replace(/-$/, '').toLowerCase();

export const stats = [
  { prefix: '', value: yearsOfExperience, suffix: '', label: 'years of experience' },
  { prefix: '', value: 50, suffix: '+', label: 'projects led' },
  { prefix: '€', value: 5, suffix: 'M+', label: 'combined budget of projects I have managed' },
  { prefix: '€', value: 200, suffix: 'k+', label: 'raised with funding proposals I wrote' },
];

// Public tender document, hosted by the Directorate-General for Education.
const RED_SPEC = 'https://www.dge.mec.pt/sites/default/files/Noticias_documentos/ce_clpq_01_2025_dge_red_prr.pdf';

interface Job {
  years: string; role: string; company: string; url: string; logo: string; bullets: string[];
  // Where the bar of the roadmap starts and ends, when it was not with the year: 2026.5 is the middle of 2026.
  begins?: number;
  ends?: number;
  facts?: [string, string][];
  clients?: { name: string; logo: string; width: number; height: number; tone?: string }[];
  media?: { label: string; image: string; url: string }[];
  inlineLinks?: { label: string; url: string }[];
  links?: { name: string; url: string }[];
  tags?: string[];
}

export const experience: Job[] = [
  {
    years: '2026 - Today', begins: 2026.5, role: 'Senior IT Project Manager', company: 'Skill-Up Technologies', url: 'https://skillup.tech/', logo: '/company-skillup.png',
    bullets: [
      'Managing two national digital education projects for the Portuguese Ministry of Education, through its institute EduQA: Ecossistema de Aprendizagem, the learning platform, and Recursos Educativos Digitais (REDs), its interactive resources.',
      'Aligning all the project\'s stakeholders with the technical team, from analysis to implementation.',
      'Running both projects with full ownership, and reporting directly to C-level management.',
      'Leveraging AI tools to increase team and stakeholder productivity.',
    ],
    media: [
      { label: 'Ecossistema de Aprendizagem', image: '/ea-resources.jpg', url: '/projects/ecossistema-de-aprendizagem' },
      { label: 'Recursos Educativos Digitais', image: '/gired.jpg', url: '/projects/recursos-educativos-digitais-reds' },
    ],
    inlineLinks: [
      { label: 'Ecossistema de Aprendizagem', url: '/projects/ecossistema-de-aprendizagem' },
      { label: 'Recursos Educativos Digitais (REDs)', url: '/projects/recursos-educativos-digitais-reds' },
    ],
  },
  {
    years: '2025 - 2026', ends: 2026.5, role: 'Senior Project Manager', company: 'Sovos', url: 'https://sovos.com/', logo: '/company-sovos.svg',
    facts: [['40+', 'projects managed in total'], ['30+', 'overlapping projects'], ['10+', 'clients in parallel']],
    bullets: [
      'Main point of contact for a portfolio of enterprise clients, with many subprojects active at the same time.',
      'Led end-to-end e-invoicing and tax compliance projects, from kick-off to closure, managing scope, timelines, budget and risks.',
      'Led steering committees and handled client escalations.',
      'Coordinated user acceptance testing (UAT), go-live and hypercare.',
      'Delivered ERP integrations in line with local and international regulatory requirements.',
      'Mentored junior project managers and drove continuous process improvement.',
    ],
    // Logos are drawn as single-colour masks, so only their shape matters.
    // The tone is the brand colour shown under the mouse, adjusted to be readable in both themes. Black or white logos use the text colour.
    // By sector, and by size within each one. The public entity goes last.
    clients: [
      { name: 'Volkswagen Group', logo: 'volkswagen.svg', width: 28, height: 28, tone: '#1F78D1' },
      { name: 'Stellantis', logo: 'stellantis.svg', width: 95, height: 20, tone: '#5A70D6' },
      { name: 'BMW Group', logo: 'bmw.svg', width: 30, height: 30, tone: '#1C7FCB' },
      { name: 'Faurecia', logo: 'faurecia.svg', width: 78, height: 24, tone: '#4F6BF5' },
      { name: 'Adient', logo: 'adient.png', width: 70, height: 28, tone: '#7A960F' },
      { name: 'TMG Group', logo: 'tmg.png', width: 52, height: 24, tone: '#C27A14' },
      { name: 'Santander', logo: 'santander.png', width: 97, height: 17, tone: '#EC1C1C' },
      { name: 'Millennium bcp', logo: 'millennium.png', width: 95, height: 22, tone: '#DB1F70' },
      { name: 'Jerónimo Martins', logo: 'jeronimomartins.svg', width: 85, height: 30 },
      { name: 'Sonae', logo: 'sonae.png', width: 72, height: 20, tone: '#3571E3' },
      { name: 'Galp', logo: 'galp.png', width: 52, height: 24, tone: '#F05A00' },
      { name: 'PRIO', logo: 'prio.png', width: 57, height: 20, tone: '#008EAA' },
      { name: 'Science4you', logo: 'science4you.png', width: 80, height: 28, tone: '#5F9A2F' },
      { name: 'TMP - Transportes Metropolitanos do Porto', logo: 'tmp.svg', width: 63, height: 18 },
      { name: 'Lusomorango', logo: 'lusomorango.png', width: 98, height: 16 },
      { name: 'Amer Sports', logo: 'amersports.svg', width: 113, height: 13 },
      { name: 'eSPap', logo: 'espap.png', width: 69, height: 20 },
    ],
    tags: ['Salesforce', 'E-invoicing', 'Tax compliance', 'ERP integrations'],
  },
  {
    years: '2021 - 2024', begins: 2021.5, role: 'IT Project Manager and Scrum Master', company: 'Broadvoice', url: 'https://www.broadvoice.com/', logo: '/company-broadvoice.avif',
    bullets: [
      'Coordinated globally distributed IT teams across multiple time zones, working on a cloud contact center platform (CCaaS).',
      'Managed TWIN, a €950k R&D project with Instituto de Telecomunicações to run contact center services on a hybrid cloud with low-latency, real-time communication.',
      'Scrum Master of the DevOps team and of the architecture sprints in a global, fully remote SaaS company, with daily stand-ups, sprint reviews, retrospectives and Agile Poker to prioritise tickets.',
      'Lead PM of a release automation project: fewer manual steps and team dependencies, automated QA tests, and deployments connected to GitHub and Jira. Customer clusters on several clouds moved to the new stable and latest releases.',
      'Managed an operational cost reduction project, with databases and pods that scale up or down to what each client needs.',
      'Coordinated external development with outsourcing partners and wrote requests for proposals (RFPs).',
      'Wrote product requirements (PRDs), development notes and other PMO documents, and helped the whole company adopt one simple Confluence structure of initiatives, epics and stories.',
      'Presented team performance to the leadership every quarter, compared with previous quarters and with other teams.',
    ],
    inlineLinks: [{ label: 'TWIN', url: '/projects/twin' }, { label: 'Scrum Master', url: '/#scrum' }],
    media: [
      { label: 'TWIN', image: '/twin.svg', url: '/projects/twin' },
      { label: 'Scrum Master', image: '/agile-scrum.svg', url: '/#scrum' },
    ],
    tags: ['Node.js', 'Docker', 'Kubernetes', 'Service orchestration', 'AWS', 'Microsoft Azure', 'CI/CD', 'GitHub', 'Grafana', 'Jira', 'Confluence'],
  },
  {
    years: '2017 - 2021', ends: 2021.5, role: 'Project Manager & Junior Frontend Developer', company: 'Sensing Future Technologies', url: 'http://www.sensingfuture.com/', logo: '/company-sensingfuture.svg',
    bullets: [
      'Managed and co-developed ROSE, a €1M, four-year co-funded robotics and telemedicine project, including its web interface, backend and video transmission using a medical-device SDK.',
      'Exhibited the final ROSE MVP at RSNA 2019 in Chicago, the world\'s largest radiology congress.',
      'Regularly searched for funding calls and wrote proposals for Horizon 2020 (H2020), AAL, PT2020 and other programmes, raising over €200k for R&D.',
      'Contributed to the company\'s official website, built project websites and developed features for PhysioSensing.',
      'Prepared medical certification documentation (ISO 13485 and ISO 9001).',
      'Made 30+ videos for the company\'s YouTube channel and managed marketing strategy, email campaigns, SEO and blog writing.',
    ],
    media: [
      { label: 'Company website', image: '/sensingfuture-website.jpg', url: 'https://sensingfuture.com/' },
      { label: 'ROSE demo', image: 'https://img.youtube.com/vi/b-PXUVOqjZY/mqdefault.jpg', url: '/projects/rose#video' },
      { label: 'RSNA 2019, Chicago', image: '/rsna-2019.jpg', url: '/projects/rose#rsna' },
      { label: 'PhysioSensing', image: 'https://img.youtube.com/vi/mAHisGCOYgw/mqdefault.jpg', url: '/projects/physiosensing' },
      { label: 'LEAVES', image: '/leaves-project.jpg', url: '/projects/leaves' },
      { label: 'BodyCare', image: '/bodycare-project.jpg', url: '/projects/bodycare' },
    ],
    inlineLinks: [
      { label: 'RSNA 2019', url: '/projects/rose#rsna' },
      { label: 'ROSE', url: '/projects/rose' },
      { label: 'PhysioSensing', url: '/projects/physiosensing' },
    ],
    links: [
      { name: 'Company video, with the team', url: 'https://sensingfuture.com/uploads/sensing-future-showcase-full-opt.mp4' },
      { name: 'Horizon 2020', url: 'https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-2020_en' },
      { name: 'AAL Europe', url: 'http://www.aal-europe.eu/' },
      { name: 'Videos I made', url: '/projects/physiosensing#videos' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'C#', 'WPF', 'Final Cut Pro X', 'ISO 13485', 'ISO 9001'],
  },
];

export const education: { years: string; title: string; place: string; url: string; logo: string; text?: string; bullets?: string[]; media?: { label: string; image: string; url: string }[] }[] = [
  {
    years: '2014 - 2015', title: 'Research Fellow', place: 'Dept. of Chemical Engineering, University of Coimbra', url: 'https://www.uc.pt/en/fctuc/deq', logo: '/company-university-coimbra.png',
    bullets: [
      'Developed and extensively tested an innovative medical device for my Master\'s thesis: soft contact lenses with improved oxygen capacity.',
      'Applied particle size analysis (DLS), electron microscopy (SEM/TEM), contact angle and transmittance analysis, bulk copolymerization and sol-gel methods.',
    ],
    media: [{ label: 'Master\'s thesis', image: '/masters-thesis.jpg', url: 'https://estudogeral.uc.pt/handle/10316/36257' }],
  },
  {
    years: '2010 - 2015', title: 'MSc in Biomedical Engineering', place: 'University of Coimbra', url: 'https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/', logo: '/company-university-coimbra.png',
    text: 'Specialization in Biomedical Instrumentation and Biomaterials.',
  },
];

export const scrum = {
  title: 'How I keep distributed teams moving',
  text: 'As Scrum Master of a DevOps team spread across several time zones, I learned to keep the routine light and useful.',
  events: [
    { name: 'Daily stand-ups', text: 'kept a distributed team aligned and blockers visible.' },
    { name: 'Sprint reviews', text: 'showed finished work to stakeholders and gathered feedback.' },
    { name: 'Retrospectives', text: 'turned what we learned into the next improvement.' },
  ],
  today: 'I have carried that knowledge and experience with me to this day. I treat each iteration as a step up in value, and keep Return on Investment (ROI) and stakeholder satisfaction as my priorities.',
};

// Only what the summary, the numbers and the skills do not say already.
export const strengths = [
  {
    title: 'Autonomy from A to Z',
    text: 'I take projects from idea to result with little supervision, within the agreed timeline.',
  },
  {
    title: 'Results and return',
    text: 'I plan with Return on Investment (ROI) in mind, compare what teams and suppliers deliver with what was agreed, and raise the bar in each iteration.',
  },
  {
    title: 'Business development',
    text: 'Startup experience, with hands-on business development, B2B sales and public speaking.',
  },
];

// Levels go from 1 to 5.
export const skills: { area: string; items: [string, number][] }[] = [
  {
    area: 'Lead',
    items: [
      ['Project & stakeholder management', 5],
      ['Agile, Scrum, Waterfall and the SAFe mindset', 5],
      ['Risk and budget management', 4],
    ],
  },
  {
    area: 'Deliver',
    items: [
      ['Functional analysis, requirements and specifications', 4],
      ['Atlassian Jira, Confluence, Miro, Trello', 5],
      ['Salesforce, Odoo and other CRMs', 4],
      ['Microsoft Project, SharePoint, Power BI', 4],
    ],
  },
  {
    area: 'Technical fluency',
    items: [
      ['AI for productivity and automation: Claude, ChatGPT', 4],
      ['Git, GitHub, Xcode, macOS, Windows, Linux', 3],
      ['HTML, CSS, Sass, Bootstrap, JavaScript, TypeScript, React', 3],
      ['SQL, C#, WPF, Python, Arduino', 2],
    ],
  },
];

// Each icon is a symbol in public/tools.svg.
export const tools = {
  text: 'Technology changes fast, and I keep up with it. I follow the latest AI models closely, test them early in real project work and keep what improves the result. I settle quickly into new teams, tools and industries, take ownership from day one, and keep management informed with clear, well-documented results.',
  rows: [
    [
      ['Jira', 'jira'], ['Confluence', 'confluence'], ['Claude', 'claude'], ['ChatGPT', 'openai'], ['Kimi', 'kimi'], ['Grok Bot', 'grok'], ['Ollama', 'ollama'], ['Miro', 'miro'], ['Trello', 'trello'],
      ['Microsoft 365', 'microsoft'], ['Power BI', 'powerbi'], ['Salesforce', 'salesforce'], ['Odoo', 'odoo'], ['Grafana', 'grafana'],
      ['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['AWS', 'amazonaws'], ['Azure', 'microsoftazure'],
    ],
    [
      ['GitHub', 'github'], ['Git', 'git'], ['React', 'react'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Node.js', 'nodedotjs'],
      ['HTML', 'html5'], ['CSS', 'css3'], ['Sass', 'sass'], ['Bootstrap', 'bootstrap'], ['Xcode', 'xcode'], ['SQL', 'sql'], ['C#', 'csharp'],
      ['Python', 'python'], ['Arduino', 'arduino'], ['Home Assistant', 'homeassistant'], ['Linux', 'linux'],
    ],
  ],
};

export const languages: [string, number, string][] = [
  ['Portuguese', 5, 'Native (C2)'],
  ['English', 5, 'Fluent (C1)'],
  ['Spanish', 2, 'Basic'],
  ['French', 2, 'Basic'],
];

export const certifications: { name: string; url?: string }[] = [
  {
    name: 'Scrum Master Accredited Certification™',
    url: 'https://www.scrum-institute.org/badges/11521747165825',
  },
  {
    name: 'Responsive Web Design (freeCodeCamp)',
    url: 'https://www.freecodecamp.org/certification/ruimpinho/responsive-web-design',
  },
  {
    name: 'Learning GDPR (LinkedIn Learning)',
    url: 'https://www.linkedin.com/learning/certificates/845a36c2b4e0da038e546bf86b2d068900118bdfada5c521ce74fd750b21ea1f/',
  },
  { name: 'Generative AI for Project Management (MoOngy, 2026)' },
  { name: 'Entrepreneurship, 50-hour course (IEFP, 2025)' },
  { name: 'Cybersecurity and Digital Platforms (IEFP, 2021)' },
];

export interface Phase { name: string; items: [string, string][] }

interface Project {
  name: string;
  short?: string;
  // How the work was delivered, for the roadmap.
  method?: 'Waterfall' | 'Agile';
  // Where the bar starts and ends, when it was not with the year.
  begins?: number;
  ends?: number;
  year: string;
  text: string;
  note?: string;
  topics: string[];
  featured?: boolean;
  linkLabel?: string;
  url?: string;
  moreLinks?: { label: string; url: string }[];
  video?: string;
  gallery?: { src: string; alt: string; fit?: 'contain' }[];
  photos?: { src: string; alt: string }[];
  videoGroups?: { title: string; text: string; videos: { id: string; title: string }[] }[];
  image?: string;
  // What the picture shows, for people who cannot see it.
  alt?: string;
  // Language of the name, so screen readers pronounce it well.
  lang?: string;
  imageMode?: 'cover' | 'contain';
  // Large picture of the project page, when it is not the one on the card.
  cover?: { src: string; alt: string };
  // Shown small above the facts. With a background it is a plain logo, otherwise a picture that already includes it.
  logo?: { image: string; background?: string };
  // Logos of the funding programmes, clients and companies, below the facts.
  seals?: { image: string; alt: string; width: number; height: number; background?: string }[];
  phases?: Phase[];
  // Shows the client logos of this company, from the experience.
  clientsOf?: string;
  diagram?: boolean;
  title?: string;
  // What the letters of the name stand for.
  meaning?: string;
  // Words in "Main responsibilities" that link to another project page.
  mention?: { words: string; project: string };
  details: { facts: [string, string][]; about?: string; did: string[]; result?: string };
  tour?: { title: string; text: string; image?: string; alt?: string; picture?: { src: string; alt: string; width: number; height: number }; article?: string; points: [string, string][] };
}

// From the company's public album of the congress.
export const rsnaPhotos = [
  'The team at the ROSE stand', 'The stand, with the doctor station', 'Trying the doctor station', 'The robot arm during a demonstration',
  'Showing the patient station', 'Visitors following a remote exam', 'Preparing a demonstration', 'ROSE on the presentation screen',
  'Presenting the first clinical results', 'McCormick Place, in Chicago', 'The main entrance hall', 'Between sessions',
  'The exhibition hall', 'The exhibition hall, with other companies',
].map((alt, i) => ({ src: `/rsna/${String(i + 1).padStart(2, '0')}.jpg`, alt }));
rsnaPhotos.unshift({ src: '/rsna/00.jpg', alt: 'Welcome to RSNA 2019' });

// From the article Rui wrote on the company's blog.
export const roseArticle = 'https://sensingfuture.com/en/blog/covid-19-and-telemedicine-the-future-of-global-healthcare/';
export const rosePicture = { src: '/rose-stations.jpg', alt: 'The medical station and the patient station, linked over the internet, with force and force feedback between them', width: 658, height: 615 };

// Most recent first.
export const projects: Project[] = [
  {
    name: 'Ecossistema de Aprendizagem', method: 'Agile', begins: 2026.5, title: 'Ecossistema de Aprendizagem (EA)', topics: ['IT', 'Education', 'R&D'], year: '2026 - Today', lang: 'pt', image: '/ea-resources.jpg', alt: 'Page of the platform with example lessons for primary school, each with a picture, its length and its subject',
    logo: { image: '/logos/ea.svg', background: '#071A4D' },
    mention: { words: 'REDs', project: 'Recursos Educativos Digitais (REDs)' },
    seals: [{ image: '/logos/eduqa.svg', alt: 'EduQA', width: 247, height: 69, background: '#071A4D' }, { image: '/company-skillup.png', alt: 'Skill-Up Technologies', width: 150, height: 87 }, { image: '/funding/prr.svg', alt: 'PRR, Portuguese Republic and NextGenerationEU', width: 285, height: 25, background: '#071A4D' }],
    text: 'National learning platform for students, teachers and families in Portugal, designed around open standards, accessibility, adaptive learning and AI. I manage the project and align its stakeholders with the technical team.',
    note: 'For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.',
    linkLabel: 'Official website', url: 'https://ea.eduqa.pt/',
    moreLinks: [{ label: 'Contract award', url: 'https://ted.europa.eu/en/notice/-/detail/244023-2025' }],
    details: {
      facts: [['Role', 'Senior IT Project Manager'], ['Company', 'Skill-Up Technologies'], ['Client', 'Ministry of Education (EduQA)'], ['Consortium', 'NTT Data and Skill-Up (Kautak)'], ['Platform', 'Open edX courses, prepared in Studio, its content management system (CMS)'], ['Technologies', 'Next.js, React, Tailwind CSS, JavaScript and HTML'], ['Period', '2026 - Today'], ['Budget', '€12,298,440 public contract'], ['Funding', 'PRR and NextGenerationEU']],
      did: [
        'Joined during execution. I manage the project alongside REDs, its sister project with the interactive resources.',
        'Align all the project\'s stakeholders with the technical team, from analysis to implementation.',
        'Turn the public specification into delivered features, working hands-on with the technical team.',
        'Implement the taxonomies behind search and discovery, by subject, school year and curriculum.',
        'Manage the content lifecycle, from planning and publication to data quality and consistency.',
        'Coordinate the stakeholders who supply the resources, from delivery to publication.',
        'Turn usability, accessibility and load test reports into improvements to the platform.',
        'Run the project with full ownership, and report directly to C-level management.',
      ],
      result: 'The platform is online and open to the public.',
    },
    tour: {
      title: 'Inside the platform',
      text: 'The home page after signing in, from top to bottom, and what the public specification asks for.',
      image: '/ea-home-full.jpg', alt: 'Home page of Ecossistema de Aprendizagem after signing in, with resources for each school level',
      points: [
        ['One place for every school level', 'Students, teachers and families sign in to the same platform, from primary to secondary education.'],
        ['Resources that are easy to find', 'Classified by subject, school year, topic and national curriculum, with search and filters.'],
        ['Open standards', 'SCORM, xAPI, cmi5 and LTI, so that content from different providers works together.'],
        ['Accessible by design', 'Usability and accessibility at the level of the Portuguese Silver Seal, tested with real users.'],
        ['Learning that adapts', 'Adaptive learning and AI adjust the activities to the level of each student.'],
        ['Ready for growth', 'Regular performance tests check response times as more people join.'],
      ],
    },
  },
  {
    name: 'Recursos Educativos Digitais (REDs)', short: 'Recursos Educativos Digitais', method: 'Agile', begins: 2026.5, topics: ['IT', 'Education', 'R&D'], year: '2026 - Today', lang: 'pt', image: '/gired.jpg', alt: 'GiRED, the learning platform, with a list of illustrated courses',
    logo: { image: '/logos/gired.png', background: '#fff' },
    mention: { words: 'Ecossistema de Aprendizagem', project: 'Ecossistema de Aprendizagem' },
    seals: [{ image: '/logos/eduqa.svg', alt: 'EduQA', width: 247, height: 69, background: '#071A4D' }, { image: '/company-skillup.png', alt: 'Skill-Up Technologies', width: 150, height: 87 }, { image: '/funding/prr.svg', alt: 'PRR, Portuguese Republic and NextGenerationEU', width: 285, height: 25, background: '#071A4D' }],
    text: 'Interactive learning resources in Portuguese, Maths and Science for grades 1 to 9, delivered through Ecossistema de Aprendizagem. The public specification calls for 2,290 learning sequences.',
    note: 'For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.',
    linkLabel: 'Browse the resources', url: 'https://lms.gired.pt/',
    moreLinks: [{ label: 'Public specification', url: RED_SPEC }, { label: 'Contract award', url: 'https://ted.europa.eu/en/notice/-/detail/104202-2026' }],
    details: {
      facts: [['Role', 'Senior IT Project Manager'], ['Company', 'Skill-Up Technologies'], ['Client', 'Ministry of Education (EduQA)'], ['Consortium', 'Indra, IPC, Kendir, Skill-Up and ISTI'], ['Platform', 'Open edX: the LMS for students and Studio, its content management system (CMS)'], ['Technologies', 'Python, Django, JavaScript, jQuery, Backbone.js, HTML and CSS'], ['Period', '2026 - Today'], ['Budget', '€9,970,000 public contract'], ['Scope', '2,290 learning sequences in the public specification'], ['Funding', 'PRR and NextGenerationEU']],
      did: [
        'Joined during execution. I manage the project alongside Ecossistema de Aprendizagem, the platform that delivers the resources.',
        'Coordinate the stakeholders and keep the work aligned with the goals of the contract.',
        'Work directly with the technical team to meet the public specification.',
        'Follow a Scrum-based approach, as the specification requires.',
      ],
      result: 'The resources can be browsed online.',
    },
    tour: {
      title: 'What it takes to deliver',
      text: 'Each resource combines teaching, design, technology and quality control. This is what the public specification asks for.',
      points: [
        ['Learning sequences', 'Connected activities and challenges, built around the national curriculum for each subject and school year.'],
        ['Adaptive learning and AI', 'Activities that adjust to each student, in line with European rules on artificial intelligence.'],
        ['Interactive by nature', 'Simulations and game elements that keep students involved and reward progress.'],
        ['Accessible to everyone', 'WCAG at level AA, plus the Portuguese Silver Seal of digital usability and accessibility.'],
        ['Independent validation', 'An external entity reviews and certifies the resources, with pilots in schools.'],
        ['Tested and connected', 'Unit, load and security tests, with xAPI and cmi5 to exchange data with the platform.'],
      ],
    },
  },
  {
    name: 'Smart Home Automations', method: 'Agile', topics: ['IT', 'Smart home'], year: '2022 - Today', diagram: true,
    text: 'Home automation with a return for the people who live there. One simple interface runs the whole house, surplus solar power heats the water and charges the electric vehicle (EV), and local storage reduces monthly subscriptions. Planned, built and run on my own in two homes, with Home Assistant.',
    note: 'Personal project.',
    details: { facts: [], did: [] },
  },
  {
    name: 'TWIN', method: 'Waterfall', begins: 2021.5, topics: ['IT', 'R&D'], year: '2021 - 2023', image: '/twin-cover.svg', alt: 'TWIN logo', logo: { image: '/twin-cover.svg' },
    seals: [{ image: '/funding/compete2020.png', alt: 'COMPETE 2020, Portugal 2020 and the European Regional Development Fund', width: 760, height: 77 }],
    text: 'Hybrid cloud platform to manage contact center services and infrastructure, designed for low-latency, real-time communication.',
    note: '€950k R&D project with Instituto de Telecomunicações, co-funded by COMPETE 2020.',
    linkLabel: 'About TWIN', url: 'https://www.it.pt/Projects/Index/4750',
    phases: [
      { name: 'Conception & Initiation', items: [['Before I joined', 'The project began before I joined the team.']] },
      { name: 'Definition & Planning', items: [['Before I joined', 'I came in during the next phase.']] },
      { name: 'Launch & Execution', items: [['I joined here', 'As IT project manager, with the work already under way.'], ['Distributed teams', 'I coordinated IT teams across several time zones.']] },
      { name: 'Performance & Control', items: [['Two partners', 'I managed the project between the company and Instituto de Telecomunicações.'], ['Service levels', 'Clear limits for latency and jitter.']] },
      { name: 'Project Close', items: [['Completed in 2023', 'Two and a half years of research and development.'], ['The aim', 'Improve an existing product and prepare a new one.']] },
    ],
    details: {
      facts: [['Role', 'IT Project Manager'], ['Company', 'Broadvoice'], ['Consortium', 'Broadvoice and Instituto de Telecomunicações'], ['Period', '2021 - 2023'], ['Budget', '€950,340, of which €565,398 from the EU'], ['Approach', 'Waterfall'], ['Funding', 'COMPETE 2020, through Portugal 2020 and the EU (ERDF)']],
      about: 'Contact centers depend on real-time communication, where every delay is noticed. TWIN researched a single way to manage services and infrastructure in a hybrid cloud, from local equipment to remote data centers, with clear limits for latency and jitter. The goal was to improve an existing product, prepare a new one and advance the research in the field.',
      did: [
        'Joined during execution and managed the project between the company and the research institute.',
        'Kept the consortium aligned with the goals of the original proposal.',
        'Coordinated the stakeholders on both sides, from research to product development.',
        'Coordinated distributed IT teams across several time zones.',
        'Wrote technical reports about the work carried out.',
      ],
      result: 'The project was completed in 2023, after two and a half years of research and development.',
    },
  },
  {
    name: 'BodyCare', method: 'Waterfall', ends: 2021.5, topics: ['Healthcare', 'R&D'], year: '2021', image: '/bodycare-project.jpg', alt: 'A bed with a sensor mat under the pillow, shown at a technology fair',
    text: 'Sensorized textile mat for hospital beds that helps prevent pressure ulcers. It detects anomalies and informs healthcare professionals through pressure map software. I wrote the funding proposal, managed the project and coordinated its stakeholders.',
    note: 'With Nanopaint. Funded by SmartX, the European Smart Textiles Accelerator.',
    seals: [{ image: '/funding/smartx.png', alt: 'SmartX, European Smart Textiles Accelerator', width: 220, height: 109 }],
    linkLabel: 'About BodyCare', url: 'https://sensingfuture.com/en/innovation/',
    moreLinks: [{ label: 'SmartX selection (in Portuguese)', url: 'https://portugaltextil.com/inovacao-lusa-distingue-se-na-europa/' }, { label: 'About SmartX', url: 'https://www.textile-platform.eu/news/smartx-the-european-smart-textiles-accelerator' }],
    details: {
      facts: [['Role', 'Project Manager'], ['Company', 'Sensing Future Technologies'], ['Consortium', 'Sensing Future Technologies and Nanopaint'], ['Period', '2021'], ['Funding', 'SmartX, the European Smart Textiles Accelerator, through Horizon 2020'], ['Selection', 'One of 6 projects chosen, from 43 eligible']],
      about: 'Patients who spend a long time in bed can develop pressure ulcers. BodyCare is a mattress cover for hospital beds with pressure sensors in the textile. It measures the critical parameters, and the software alerts the medical team when the patient needs to be moved. Sensing Future developed it with Nanopaint, a Portuguese company that makes functional inks and printed sensors.',
      did: [
        'Took part in defining the scope and wrote the funding proposal.',
        'Managed the project between the two companies.',
        'Coordinated the stakeholders and kept the work aligned with the goals of the proposal.',
        'Wrote technical reports about the work carried out.',
      ],
      result: 'The proposal I wrote was one of the six that SmartX funded in its third and last call, from 43 eligible projects across Europe.',
    },
  },
  {
    // leaves-project.eu has expired and now hosts a casino site: don't link to it.
    name: 'LEAVES', method: 'Waterfall', ends: 2021.5, topics: ['IT', 'Healthcare', 'R&D'], year: '2020 - 2021', image: '/leaves-project.jpg', alt: 'LEAVES logo over a photo of older people playing a board game together', logo: { image: '/leaves-project.jpg' },
    text: 'Online service that helps older adults cope with prolonged grief after losing their spouse. I managed Sensing Future\'s part of the project and built its full website.',
    note: 'Funded by the European AAL Programme: €2.5M, with nine partners from the Netherlands, Switzerland and Portugal.',
    seals: [{ image: '/funding/aal.png', alt: 'AAL Programme', width: 263, height: 124 }],
    linkLabel: 'About LEAVES', url: 'https://www.aal-europe.eu/projects/leaves/',
    phases: [
      { name: 'Conception & Initiation', items: [['The scope', 'I took part in defining it.'], ['The need', 'Older adults who cannot process the loss of their spouse.'], ['The consortium', 'Nine partners from three countries.']] },
      { name: 'Definition & Planning', items: [['Work packages', 'I wrote the ones for our part of the project.'], ['Service model', 'Designed with older adults and care professionals.']] },
      { name: 'Launch & Execution', items: [['The website', 'I built the full website of the project.'], ['The service', 'An online grief programme, guided by a virtual agent.']] },
      { name: 'Performance & Control', items: [['Everyone aligned', 'I handled our communication with partners and final users.']] },
      { name: 'Project Close', items: [['Trials', 'Planned in the Netherlands, Switzerland and Portugal.'], ['Route to market', 'Different for each country.']] },
    ],
    details: {
      facts: [['Role', 'Project Manager and developer'], ['Company', 'Sensing Future Technologies'], ['Consortium', 'Nine partners from the Netherlands, Switzerland and Portugal'], ['Period', '2020 - 2021'], ['Budget', '€2.5M, of which €1.5M from public funding'], ['Funding', 'AAL, the European Active Assisted Living Programme']],
      about: 'Most older adults mourn for some time and then continue their lives. Others cannot process the loss of their partner, and prolonged grief can lead to loneliness, depression and heart problems. LEAVES combines an online grief programme, guided by a virtual agent, with support from care professionals when a person is not doing well.',
      did: [
        'Managed Sensing Future\'s part of the project, in line with the goals of the proposal.',
        'Wrote its work packages and technical reports.',
        'Built the project\'s full website.',
        'Handled the company\'s communication, to keep partners, stakeholders and final users aligned in three countries.',
      ],
    },
  },
  {
    name: 'ROSE', method: 'Waterfall', featured: true, topics: ['IT', 'Healthcare', 'R&D', 'Robotics'], year: '2017 - 2020', video: 'b-PXUVOqjZY',
    gallery: [
      { src: '/rose-cover.jpg', alt: 'ROSE, Robot Sensing for Tele-Ecography' },
      { src: '/rose-video.jpg', alt: 'A doctor using the ROSE doctor station, with the ultrasound image on screen' },
      { src: '/rsna-2019.jpg', alt: 'The ROSE team at RSNA 2019 in Chicago' },
    ],
    text: 'Robotic system for remote ultrasound exams over the internet. As project manager, I led the project and co-developed its software.',
    note: '€1M project with the University of Coimbra, Luz Saúde and Instituto Pedro Nunes, funded by Centro 2020. Exhibited at RSNA 2019 in Chicago.',
    linkLabel: 'About ROSE', url: 'https://rose.las.ipn.pt/',
    tour: {
      title: 'How it works', text: 'Doctor and patient can be in different places, linked over the internet.', picture: rosePicture, article: roseArticle,
      points: [
        ['Two stations', 'One for the doctor and one for the patient, each with its own robotic equipment.'],
        ['Touch at a distance', 'The doctor feels when and how the probe touches the patient.'],
        ['Less travel', 'Hospitals and small clinics can reach a specialist without moving the patient.'],
        ['Safer in an epidemic', 'An exam without physical contact protects patients and health professionals.'],
      ],
    },
    photos: rsnaPhotos, logo: { image: '/logos/rose.png', background: '#fff' }, meaning: 'Robot Sensing for Tele-Ecography',
    seals: [{ image: '/funding/centro2020.png', alt: 'Centro 2020, Portugal 2020 and the European Regional Development Fund', width: 497, height: 40 }],
    phases: [
      { name: 'Conception & Initiation', items: [['The scope', 'I took part in defining it.'], ['The need', 'Few doctors specialise in ultrasound, and many patients live far from one.'], ['The consortium', 'A company, a university, a healthcare group and a research institute.']] },
      { name: 'Definition & Planning', items: [['Budget', '€1M over the project, funded by Centro 2020 and the EU.'], ['Approach', 'Waterfall, one phase after another.']] },
      { name: 'Launch & Execution', items: [['Two stations', 'The doctor moves a probe, and a robot arm repeats the movement on the patient.'], ['The software', 'Web interface, backend and live video.']] },
      { name: 'Performance & Control', items: [['Four partners', 'I managed the project across all of them.'], ['Patient safety', 'Force limited by the hardware, and felt by the doctor.']] },
      { name: 'Project Close', items: [['Working MVP', 'A complete remote exam, from one station to the other.'], ['RSNA 2019', 'Exhibited in Chicago, at the largest radiology congress.']] },
    ],
    details: {
      facts: [['Role', 'Project Manager and developer'], ['Company', 'Sensing Future Technologies'], ['Consortium', 'Sensing Future Technologies (lead), University of Coimbra, Luz Saúde and Instituto Pedro Nunes'], ['Period', '2017 - 2020'], ['Budget', '€1,045,440, of which €746,980 from the EU'], ['Approach', 'Waterfall'], ['Funding', 'Centro 2020, through Portugal 2020 and the EU (ERDF)']],
      about: 'Few doctors specialise in ultrasound, and many patients live far from one. With ROSE, the doctor moves a probe in one place, a robot arm repeats the movement on the patient in another, and the ultrasound image comes back live.',
      did: [
        'Managed the project across a company, a university, a healthcare group and a research institute.',
        'Kept the consortium aligned with the goals of the original proposal.',
        'Coordinated the stakeholders and wrote technical reports about the work carried out.',
        'Co-developed the web interface and the backend.',
        'Worked on the video transmission, using a medical-device SDK.',
      ],
      result: 'We finished a working MVP and exhibited it in Chicago at RSNA 2019, the world\'s largest radiology congress.',
    },
  },
  {
    name: 'PhysioSensing', method: 'Agile', ends: 2021.5, topics: ['IT', 'Healthcare'], year: '2017 - 2021', video: 'mAHisGCOYgw',
    logo: { image: '/logos/physiosensing.svg', background: '#fff' },
    text: 'Medical device software to assess balance and gait. I developed new evaluation protocols in C# and WPF.',
    linkLabel: 'Official website', url: 'http://www.physiosensing.net/',
    moreLinks: [{ label: 'Product page', url: 'https://sensingfuture.com/en/products/physiosensing/' }],
    cover: { src: '/physiosensing-software.jpg', alt: 'PhysioSensing software: the menu to evaluate, exercise and play, and its clinical reports' },
    videoGroups: [
      {
        title: 'Balance protocols', text: 'Clinical tests of balance. The patient stands on the platform, and the software shows and records the result in real time. Several include normative data and a clinical report.',
        videos: [
          { id: 'mAHisGCOYgw', title: 'Limits of Stability' },
          { id: 'FufLv_9wNtk', title: 'Fall Risk' },
          { id: '7eeCMfxcwlI', title: 'Sensory Interaction on Balance (mCTSIB)' },
          { id: 'XqyNens29ks', title: 'Romberg Test' },
          { id: 'Ode0puq6qwU', title: 'Body Sway' },
          { id: 'KcaNlzRx14U', title: 'Rhythmic Weight Shift' },
          { id: 'VwHmJonIZWc', title: 'Weight Bearing Squat' },
          { id: 'kb8TqvHxkVE', title: 'Unilateral Stance' },
          { id: 'rB5Mb8KS5rE', title: 'Balance Error Scoring System (BESS)' },
        ],
      },
      {
        title: 'Virtual reality', text: 'LibraVR takes the assessment and the exercises into virtual scenes, from a supermarket to a game.',
        videos: [
          { id: '-ds5tULi4QI', title: 'Assessment' },
          { id: '7RcUp3XAz-M', title: 'Training exercises' },
          { id: 'PJLUsWSKqPM', title: 'Rehabilitation games' },
        ],
      },
      {
        title: 'Gait and foot pressure', text: 'Pressure maps of the feet, standing still or walking, and the set-up of the software.',
        videos: [
          { id: 'TMjMQRec3nQ', title: 'Podo software' },
          { id: 'UOq3Q8va3X8', title: 'Gait assessment app' },
          { id: 'vbX6_doKucA', title: 'Installation instructions' },
        ],
      },
    ],
    details: {
      facts: [['Role', 'Junior Frontend Developer'], ['Company', 'Sensing Future Technologies'], ['Period', '2017 - 2021'], ['Technology', 'C# and WPF'], ['Measures', 'Plantar pressure, centre of pressure, sway and weight distribution'], ['Used in', 'Vestibular, neurological and orthopaedic rehabilitation, and sports medicine']],
      about: 'PhysioSensing is a balance and pressure platform with its own software. The patient stands on the platform and follows their own balance on the screen, while the professional evaluates, sets exercises or uses games for rehabilitation.',
      did: [
        'Coordinated the launch of new features with the sales team.',
        'Developed new evaluation protocols in C# and WPF.',
        'Made the videos that explain its protocols, app and virtual reality exercises.',
        'Prepared medical certification documentation at the company (ISO 13485 and ISO 9001).',
      ],
    },
  },
  {
    name: 'ABB Ball Dealer', topics: ['IT', 'Robotics'], year: '2013 - 2014', video: 'tyQr7PQp8zw',
    logo: { image: '/company-university-coimbra.png', background: '#fff' },
    text: 'University project: user interface in C# to control an ABB robot.',
    linkLabel: 'Watch the video', url: 'https://youtu.be/tyQr7PQp8zw',
    details: {
      facts: [['Role', 'Student developer'], ['Where', 'Faculty of Sciences and Technology, University of Coimbra (FCTUC)'], ['Team', 'Three students of the MSc in Biomedical Engineering'], ['Support', 'Professor Norberto Pires'], ['Period', '2013 - 2014'], ['Technology', 'C#']],
      did: [
        'Built the visual interface that lets anyone control the robot, in C#.',
        'Worked with the software that moves the ABB robot.',
      ],
      result: 'A working demonstration, recorded on video.',
    },
  },
];

export const smartHome = {
  roi: { value: '3x', text: 'Estimated improvement in the ROI of solar panels' },
  roiNote: 'Estimate for a home that buys a lot of energy from the grid and charges the EV and heats the water at night. The share of solar energy used at home goes from about 25% to about 75%.',
  day: {
    before: 'The EV charges at a fixed 5 A and the water heater starts at 10:00, whatever the sun does. Everything above the line is bought from the grid.',
    after: 'The water heater works when the sun allows it, and the EV takes what is left. It charges with fewer amps when a cloud passes, pauses while the oven is on, and speeds up again afterwards.',
    note: 'A simulation of the same day with the rules of my automation, in watts. The water needs the same energy in both cases, about 2 kWh.',
  },
  facts: [['2022', 'year I started'], ['2', 'homes set up'], ['100+', 'devices connected'], ['30+', 'automations written']],
  returns: [
    { name: 'More from the solar investment', text: 'Surplus power heats the water and charges the EV first, so the house buys less from the grid with the same panels.' },
    { name: 'Fewer monthly subscriptions', text: 'Most of the information is stored and processed at home, in a small home lab, instead of in paid external services.' },
    { name: 'Easy and fun to use', text: 'One clear interface replaces a separate app for each brand, so everyone at home can use it.' },
    { name: 'Investment in stages', text: 'A test in a virtual machine came first, at no extra cost. Dedicated hardware came only once the idea had proved useful.' },
  ],
  phases: [
    { name: 'Conception & Initiation', items: [['Prove it works', 'Home Assistant in a virtual machine (UTM on macOS), at no extra cost.'], ['Define the scope', 'Lower energy costs and one simple interface.']] },
    { name: 'Definition & Planning', items: [['Collect the specifications', 'Technical details of each device and how it connects.'], ['Plan the time', 'The order and duration of each integration.']] },
    { name: 'Launch & Execution', items: [['Give it a home', 'A dedicated server that runs day and night.'], ['Connect everything', 'One component at a time.'], ['Design the interface', 'Dashboards built room by room.']] },
    { name: 'Performance & Control', items: [['Automate and measure', 'Automations checked against real energy data.'], ['Fine-tune', 'Limits and timings adjusted until everything ran smoothly.']] },
    { name: 'Project Close', items: [['Prove the result', 'A system tested in a real home.'], ['Do it again', 'The same process in a second house.']] },
  ] as Phase[],
  // Name, logo, public page and use of each integration. A selection, not the full list.
  integrations: [
    {
      title: 'Solar and energy',
      items: [
        ['SolaX Inverter Modbus', 'solax', 'https://homeassistant-solax-modbus.readthedocs.io/', 'Live data from the solar inverter'],
        ['Helios Forecast', 'helios', 'https://github.com/ReikanYsora/Helios-Forecast', 'Solar production for the next day'],
        ['Forecast.Solar', 'forecast-solar', 'https://www.home-assistant.io/integrations/forecast_solar/', 'A second solar forecast'],
        ['Tesla Fleet', 'tesla', 'https://www.home-assistant.io/integrations/tesla_fleet/', 'EV charging'],
        ['Shelly', 'shelly', 'https://www.home-assistant.io/integrations/shelly/', 'Energy meters'],
      ],
    },
    {
      title: 'Prices and weather',
      items: [
        ['OMIE', 'omie', 'https://github.com/luuuis/hass_omie', 'Electricity market prices'],
        ['DGEG Preços Combustíveis', 'dgeg', 'https://github.com/netsoft-ruidias/ha-custom-component-precoscombustiveis', 'Fuel prices in Portugal'],
        ['IPMA', 'ipma', 'https://www.home-assistant.io/integrations/ipma/', 'Portuguese weather service'],
        ['Met.no', 'met', 'https://www.home-assistant.io/integrations/met/', 'Second weather forecast'],
      ],
    },
    {
      title: 'Devices and apps',
      items: [
        ['HomeKit Bridge', 'homekit', 'https://www.home-assistant.io/integrations/homekit/', 'Control from Apple Home'],
        ['IKEA TRÅDFRI', 'ikea', 'https://www.home-assistant.io/integrations/tradfri/', 'Lights and remotes'],
        ['Tuya', 'tuya', 'https://www.home-assistant.io/integrations/tuya/', 'Smart devices from several brands'],
        ['Apple TV', 'apple-tv', 'https://www.home-assistant.io/integrations/apple_tv/', 'TV and media'],
        ['Candy', 'candy', 'https://github.com/ofalvai/home-assistant-candy', 'Washing machine'],
        ['Mobile App', 'mobile-app', 'https://www.home-assistant.io/integrations/mobile_app/', 'Alerts on my phone'],
        ['Security and privacy', 'home-security', '', 'Designed with security in mind, with data processed locally'],
      ],
    },
  ],
  rooms: [
    { name: 'Home', image: '/smart-home/home.jpg', text: 'Live energy figures, weather, solar forecast and a way into every room.' },
    { name: 'Pantry', image: '/smart-home/pantry.jpg', text: 'The energy centre: water heater, net metering and market price.' },
    { name: 'Energy charts', image: '/smart-home/charts.jpg', text: 'Consumption follows the sun, and net metering tends to zero.' },
  ],
  together: [
    { name: 'Many brands, one system', text: 'Lights, plugs, appliances, speakers, TV, energy meters, solar panels and the EV all work from the same interface.' },
    { name: 'Comfort in every room', text: 'Each room has its own lights, with brightness and colour temperature, from the dashboard or a remote.' },
    { name: 'A decision every 15 seconds', text: 'The main automation compares solar production with consumption. The water heater comes first, and the EV takes the rest.' },
    { name: 'Messages that matter', text: 'My phone tells me when the water is hot, and warns me in the afternoon if it is not.' },
    { name: 'Built to be stable', text: 'Minimum on and off times stop devices from switching all the time.' },
  ],
};

// Small things built to learn or to try an idea. The code is private, so they only show pictures.
// Drafts: these pages open only from their address. No page, menu, search or sitemap leads to them.
// To show one, move it to the projects above.
export const unlisted: Project[] = [
  {
    name: 'E-invoicing projects at Sovos', topics: [], year: '2025 - 2026',
    title: 'E-invoicing and tax compliance for enterprise clients',
    text: 'At Sovos I led more than 40 projects for enterprise clients, with over 30 of them overlapping and more than 10 clients in parallel. I was their main point of contact.',
    clientsOf: 'Sovos', logo: { image: '/company-sovos.svg', background: '#fff' },
    details: {
      facts: [['Role', 'Senior Project Manager'], ['Company', 'Sovos'], ['Period', '2025 - 2026'], ['Projects', '40+ in total, 30+ overlapping'], ['Clients', '10+ in parallel'], ['Location', 'Remote']],
      about: 'Sovos is a US-based software company for tax compliance and e-invoicing. Its clients connect their ERP systems to the platform and have to follow local and international rules. My work was to bring those projects live, with many subprojects active at the same time.',
      did: [
        'Main point of contact for a portfolio of enterprise clients.',
        'Led most projects from kick-off to closure, managing scope, timelines, budget and risks.',
        'Led steering committees and handled client escalations.',
        'Coordinated user acceptance testing (UAT), go-live and hypercare.',
        'Delivered ERP integrations in line with local and international regulatory requirements.',
        'Mentored junior project managers and drove continuous process improvement.',
      ],
    },
  },
  {
    name: 'Release automation at Broadvoice', topics: [], year: '2021 - 2024',
    title: 'Release automation, Scrum and lower cloud costs',
    text: 'At Broadvoice I was the lead project manager of a release automation project, Scrum Master of the DevOps team and manager of a project to reduce operational costs, all for a cloud contact center platform.',
    image: '/agile-scrum.svg', alt: 'A board with three columns of tasks', logo: { image: '/company-broadvoice.avif', background: '#fff' },
    details: {
      facts: [['Role', 'IT Project Manager and Scrum Master'], ['Company', 'Broadvoice'], ['Period', '2021 - 2024'], ['Product', 'Cloud contact center platform (CCaaS)'], ['Technologies', 'Docker, Kubernetes, AWS, Microsoft Azure, CI/CD, GitHub, Grafana'], ['Location', 'Remote, across several time zones']],
      about: 'Broadvoice is a US-based cloud communications and contact center company. I worked on three fronts there: release new versions with fewer manual steps and fewer dependencies between teams, keep the DevOps team moving, and match the infrastructure to what each client needs.',
      did: [
        'Release automation: fewer manual steps and team dependencies, automated QA tests, and deployments connected to GitHub and Jira.',
        'Scrum Master of the DevOps team and of the architecture sprints: daily stand-ups, sprint reviews, retrospectives and Agile Poker to prioritise tickets.',
        'Cost reduction: databases and pods that scale up or down to what each client needs.',
        'Coordinated external development with outsourcing partners and wrote requests for proposals (RFPs).',
        'Wrote product requirements (PRDs) and helped the whole company adopt one simple Confluence structure of initiatives, epics and stories.',
        'Presented team performance to the leadership every quarter.',
      ],
      result: 'Customer clusters on several clouds moved to the new stable and latest releases.',
    },
  },
];

export const petProjects = {
  name: 'Small pet projects', year: '2021 - 2026',
  text: 'Small things I built to learn or to try an idea: a car marketplace prototyped with AI (Next.js, Supabase and Stripe), earlier personal websites (React, SCSS, HTML and CSS), minigames, and some game mods and tweaks.',
  image: { src: '/web-development.svg', alt: 'A browser window with code and a web page, connected to code, version control, a database and the cloud' },
};
