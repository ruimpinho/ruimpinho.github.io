// All the text of the site lives here.
// Counted from 2017, so it stays right as the years go by.
export const yearsOfExperience = new Date().getFullYear() - 2017;

export const summary =
  `Senior IT Project Manager and Scrum Master with ${yearsOfExperience} years of experience leading distributed, cross-functional teams through Agile and Waterfall delivery, from SaaS to education and medical technology. Based in Portugal and working remotely with international teams since 2019.`;

// Kept approximate on purpose, so the site never states a birth date.
const today = new Date();
const age = today.getFullYear() - 1993 + (today.getMonth() === 11 ? 1 : 0);

export const aboutMe = [
  `I'm Rui, ${age} years old and based in the north of Portugal. I have always been passionate about technology, and what I enjoy most is using it to build things that make people's lives a little better.`,
  'My path has gone from biomedical engineering and robotics to e-invoicing, cloud software and national education projects. Each change taught me to learn quickly, listen first and see problems from another angle.',
  'I love to travel and to work with people from other countries and cultures, so I am always open to new international collaborations.',
];

export const slug = (name: string) => name.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').replace(/-$/, '').toLowerCase();

export const stats = [
  { prefix: '', value: yearsOfExperience, suffix: '', label: 'years of experience' },
  { prefix: '', value: 50, suffix: '+', label: 'projects led' },
  { prefix: '€', value: 6, suffix: 'M+', label: 'combined budget of projects I have managed' },
  { prefix: '€', value: 200, suffix: 'k+', label: 'raised with funding proposals I wrote' },
];

// Only the PhysioSensing videos Rui made, as an unlisted YouTube queue.
const PHYSIOSENSING_VIDEOS = 'https://www.youtube.com/watch_videos?video_ids=7RcUp3XAz-M,-ds5tULi4QI,PJLUsWSKqPM,TMjMQRec3nQ,mAHisGCOYgw,7eeCMfxcwlI,XqyNens29ks,rB5Mb8KS5rE,FufLv_9wNtk,gswdrBT9dv8,Ode0puq6qwU,VwHmJonIZWc,kb8TqvHxkVE,KcaNlzRx14U,vbX6_doKucA,UOq3Q8va3X8';

// Public tender document, hosted by the Directorate-General for Education.
const RED_SPEC = 'https://www.dge.mec.pt/sites/default/files/Noticias_documentos/ce_clpq_01_2025_dge_red_prr.pdf';

export const experience = [
  {
    years: '2026 - Today', role: 'Senior IT Project Manager', company: 'Skill-Up Technologies', url: 'https://skillup.tech/', logo: '/company-skillup.png',
    bullets: [
      'Managing two national digital education projects for the Portuguese Ministry of Education, through its institute EduQA: Ecossistema de Aprendizagem, the learning platform, and Recursos Educativos Digitais (RED), its interactive resources.',
      'Working directly with the technical team and implementing changes on the website myself, so that it meets the public specification.',
      'Combining project management with IT and artificial intelligence to help build the future of education in Portugal.',
      'Reporting to the sales team, the software architecture team and the company\'s management.',
    ],
    media: [
      { label: 'Ecossistema de Aprendizagem', image: '/ea-resources.jpg', url: 'https://ea.eduqa.pt/' },
      { label: 'Recursos Educativos Digitais', image: '/red-resources.jpg', url: 'https://lms.gired.pt/' },
    ],
    inlineLinks: [{ label: 'Ecossistema de Aprendizagem', url: 'https://ea.eduqa.pt/' }],
  },
  {
    years: '2025 - 2026', role: 'Senior Project Manager', company: 'Sovos', url: 'https://sovos.com/', logo: '/company-sovos.svg',
    bullets: [
      'Represented Sovos in front of its clients, in an extremely client-facing role built on trust, clear communication and customer satisfaction.',
      'Managed a portfolio of clients with many subprojects active at the same time, setting priorities across clients, internal teams and external partners.',
      'Led 40+ end-to-end e-invoicing and tax compliance projects, from kick-off to closure, managing scope, timelines, budget and risks.',
      'Delivered ERP integrations and ensured compliance with local and international regulatory requirements.',
      'Mentored junior PMs and drove continuous process improvement initiatives.',
    ],
    // Logos are drawn as single-colour masks, so only their shape matters.
    // By sector, and by size within each one. The public entity goes last.
    clients: [
      { name: 'Volkswagen Group', logo: 'volkswagen.svg', width: 28, height: 28 },
      { name: 'Stellantis', logo: 'stellantis.svg', width: 95, height: 20 },
      { name: 'BMW Group', logo: 'bmw.svg', width: 30, height: 30 },
      { name: 'Faurecia', logo: 'faurecia.svg', width: 78, height: 24 },
      { name: 'Adient', logo: 'adient.png', width: 70, height: 28 },
      { name: 'TMG Group', logo: 'tmg.png', width: 52, height: 24 },
      { name: 'Santander', logo: 'santander.png', width: 97, height: 17 },
      { name: 'Millennium bcp', logo: 'millennium.png', width: 95, height: 22 },
      { name: 'Jerónimo Martins', logo: 'jeronimomartins.svg', width: 85, height: 30 },
      { name: 'Sonae', logo: 'sonae.png', width: 72, height: 20 },
      { name: 'Galp', logo: 'galp.png', width: 52, height: 24 },
      { name: 'PRIO', logo: 'prio.png', width: 57, height: 20 },
      { name: 'Science4you', logo: 'science4you.png', width: 80, height: 28 },
      { name: 'TMP - Transportes Metropolitanos do Porto', logo: 'tmp.svg', width: 63, height: 18 },
      { name: 'Lusomorango', logo: 'lusomorango.png', width: 98, height: 16 },
      { name: 'Amer Sports', logo: 'amersports.svg', width: 113, height: 13 },
      { name: 'eSPap', logo: 'espap.png', width: 69, height: 20 },
    ],
    tags: ['Salesforce', 'E-invoicing', 'Tax compliance', 'ERP integrations'],
  },
  {
    years: '2021 - 2024', role: 'IT Project Manager', company: 'Broadvoice', url: 'https://www.broadvoice.com/', logo: '/company-broadvoice.avif',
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
    inlineLinks: [{ label: 'TWIN', url: 'https://www.it.pt/Projects/Index/4750' }],
    tags: ['Node.js', 'Docker', 'Kubernetes', 'Service orchestration', 'AWS', 'Microsoft Azure', 'CI/CD', 'GitHub', 'Grafana', 'Jira', 'Confluence'],
  },
  {
    years: '2017 - 2021', role: 'Project Manager & Junior Frontend Developer', company: 'Sensing Future Technologies', url: 'http://www.sensingfuture.com/', logo: '/company-sensingfuture.svg',
    bullets: [
      'Managed and co-developed ROSE, a €1M, four-year co-funded robotics and telemedicine project, including its web interface, backend and video transmission using a medical-device SDK.',
      'Exhibited the final ROSE MVP at RSNA 2019 in Chicago, the world\'s largest radiology congress.',
      'Wrote funding proposals that raised over €200k for R&D activities (Horizon Europe, AAL, PT2020).',
      'Contributed to the company\'s official website, built project websites and developed features for PhysioSensing.',
      'Prepared medical certification documentation (ISO 13485 and ISO 9001).',
      'Made 30+ videos for the company\'s YouTube channel and managed marketing strategy, email campaigns, SEO and blog writing.',
    ],
    media: [
      { label: 'Company website', image: '/sensingfuture-website.jpg', url: 'https://sensingfuture.com/' },
      { label: 'ROSE demo', image: 'https://img.youtube.com/vi/b-PXUVOqjZY/mqdefault.jpg', url: 'https://youtu.be/b-PXUVOqjZY' },
      { label: 'RSNA 2019, Chicago', image: '/rsna-2019.jpg', url: 'https://www.facebook.com/media/set/?set=a.1417249335088935&type=3' },
      { label: 'PhysioSensing', image: 'https://img.youtube.com/vi/mAHisGCOYgw/mqdefault.jpg', url: 'http://www.physiosensing.net/' },
      { label: 'LEAVES', image: '/leaves-project.jpg', url: 'https://www.aal-europe.eu/projects/leaves/' },
      { label: 'BodyCare', image: '/bodycare-project.jpg', url: 'https://sensingfuture.com/en/innovation/' },
    ],
    links: [
      { name: 'Company video, with the team', url: 'https://sensingfuture.com/uploads/sensing-future-showcase-full-opt.mp4' },
      { name: 'Horizon Europe', url: 'https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-europe_en' },
      { name: 'AAL Europe', url: 'http://www.aal-europe.eu/' },
      { name: 'Videos I made', url: 'https://www.youtube.com/@sensingfuture/playlists' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'C#', 'WPF', 'Final Cut Pro X', 'ISO 13485', 'ISO 9001'],
  },
  {
    years: '2014 - 2015', role: 'Research Fellow', company: 'Dept. of Chemical Engineering, University of Coimbra', short: 'University of Coimbra', url: 'https://www.uc.pt/en/fctuc/deq', logo: '/company-university-coimbra.png',
    bullets: [
      'Developed and extensively tested an innovative medical device for my Master\'s thesis: soft contact lenses with improved oxygen capacity.',
      'Applied particle size analysis (DLS), electron microscopy (SEM/TEM), contact angle and transmittance analysis, bulk copolymerization and sol-gel methods.',
    ],
    media: [{ label: 'Master\'s thesis', image: '/masters-thesis.jpg', url: 'https://estudogeral.uc.pt/handle/10316/36257' }],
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
  today: 'I have carried that knowledge and experience with me to this day. I treat each iteration as a step up in value, and keep Return on Investment (ROI) among my priorities.',
};

// How the work was delivered over the years, for the roadmap.
export const methods = [
  { name: 'Waterfall', spans: ['2017 - 2023'] },
  { name: 'Agile and Scrum', spans: ['2019 - Today'] },
];

export const strengths = [
  {
    title: 'Global remote leadership',
    text: 'Led cross-functional teams in fully remote, distributed and asynchronous international environments since 2019.',
  },
  {
    title: 'Stakeholder strategy',
    text: 'Strategic planning, public speaking and management of complex stakeholder ecosystems.',
  },
  {
    title: 'Autonomy from A to Z',
    text: 'I take projects from idea to result with little supervision, within the agreed timeline.',
  },
  {
    title: 'Return on investment',
    text: 'I plan with the budget and Return on Investment (ROI) in mind, and have managed projects with a combined budget above €6M.',
  },
  {
    title: 'Oversight of results',
    text: 'I supervise what teams and suppliers deliver, compare it with what was agreed and raise the bar in each iteration.',
  },
  {
    title: 'Business development',
    text: 'Startup experience with hands-on business development and B2B sales to accelerate revenue growth.',
  },
];

// Levels go from 1 to 5.
export const phases = [
  { name: 'Initiation', text: 'Goals, stakeholders and business case' },
  { name: 'Planning', text: 'Requirements, specifications, budget and risks' },
  { name: 'Execution', text: 'Teams, suppliers and deliverables' },
  { name: 'Monitoring', text: 'Progress, quality, cost and changes' },
  { name: 'Closure', text: 'Acceptance, handover and lessons learned' },
];
export const safeNote = 'I also have exposure to the SAFe (Scaled Agile Framework) mindset, which aligns several Agile teams around shared goals.';
export const skills: [string, number][] = [
  ['Project & stakeholder management', 5],
  ['Agile, Scrum, Waterfall', 5],
  ['Risk and budget management', 4],
  ['Functional analysis, requirements and specifications', 4],
  ['Atlassian Jira, Confluence, Miro, Trello', 5],
  ['AI for productivity and automation: Claude, ChatGPT', 4],
  ['Salesforce, Odoo and other CRMs', 4],
  ['Microsoft Project, SharePoint, Power BI', 4],
  ['Git, GitHub, Xcode, macOS, Windows, Linux', 3],
  ['HTML, CSS, Sass, Bootstrap, JavaScript, TypeScript, React', 3],
  ['SQL, C#, WPF, Python, Arduino', 2],
];

// Each icon is a symbol in public/tools.svg.
export const tools = {
  text: 'Technology changes fast, and I adapt quickly. I follow the latest AI models closely, try them early in real project work and keep what improves the result. Being a fast learner allows me to lead senior-level projects with more efficiency and deliver solid, well-documented results.',
  rows: [
    [
      ['Jira', 'jira'], ['Confluence', 'confluence'], ['Claude', 'claude'], ['ChatGPT', 'openai'], ['Miro', 'miro'], ['Trello', 'trello'],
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
  ['Portuguese', 5, 'C2, Native'],
  ['English', 5, 'Fluent (C1)'],
  ['Spanish', 2, 'Basic'],
  ['French', 2, 'Basic'],
];

export const certifications = [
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
];

interface Project {
  name: string;
  short?: string;
  year: string;
  text: string;
  note?: string;
  topics: string[];
  featured?: boolean;
  linkLabel?: string;
  url?: string;
  moreLinks?: { label: string; url: string }[];
  video?: string;
  image?: string;
  imageMode?: 'cover' | 'contain';
  diagram?: boolean;
  title?: string;
  details: { facts: [string, string][]; did: string[]; result?: string };
  tour?: { title: string; text: string; image?: string; alt?: string; points: [string, string][] };
}

// Most recent first.
export const projects: Project[] = [
  {
    name: 'Ecossistema de Aprendizagem', title: 'Ecossistema de Aprendizagem (EA)', topics: ['IT', 'Education'], year: '2026', image: '/ea-resources.jpg',
    text: 'National learning platform for students, teachers and families in Portugal, designed around open standards, accessibility, adaptive learning and AI. I manage the project and implement changes on the website.',
    note: 'For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.',
    linkLabel: 'Official website', url: 'https://ea.eduqa.pt/',
    details: {
      facts: [['Role', 'Senior IT Project Manager'], ['Company', 'Skill-Up Technologies'], ['Client', 'Ministry of Education (EduQA)'], ['Period', '2026 - Today'], ['Funding', 'PRR and NextGenerationEU']],
      did: [
        'Manage the project alongside RED, its sister project with the interactive resources.',
        'Turn the public specification into delivered features with the technical team, and implement changes on the platform myself.',
        'Implement the taxonomies behind search and discovery, by subject, school year and curriculum.',
        'Manage the content lifecycle, from planning and publication to data quality and consistency.',
        'Coordinate the stakeholders who supply the resources, from delivery to publication.',
        'Turn usability, accessibility and load test reports into improvements to the platform.',
        'Report to the sales team, the software architecture team and the company\'s management.',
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
    name: 'Recursos Educativos Digitais (RED)', topics: ['IT', 'Education'], year: '2026', image: '/red-resources.jpg',
    text: 'Interactive learning resources in Portuguese, Maths and Science for grades 1 to 9, delivered through Ecossistema de Aprendizagem. The public specification calls for 2,290 learning sequences.',
    note: 'For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.',
    linkLabel: 'Browse the resources', url: 'https://lms.gired.pt/',
    moreLinks: [{ label: 'Public specification', url: RED_SPEC }],
    details: {
      facts: [['Role', 'Senior IT Project Manager'], ['Company', 'Skill-Up Technologies'], ['Client', 'Ministry of Education (EduQA)'], ['Period', '2026 - Today'], ['Scope', '2,290 learning sequences in the public specification'], ['Funding', 'PRR and NextGenerationEU']],
      did: [
        'Manage the project alongside Ecossistema de Aprendizagem, the platform that delivers the resources.',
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
    name: 'Smart Home Automations', short: 'Smart home', topics: ['IT', 'Smart home'], year: '2022 - Today', diagram: true,
    text: 'Home automation with a return for the people who live there. One simple interface runs the whole house, surplus solar power heats the water and charges the electric vehicle (EV), and local storage reduces monthly subscriptions. Planned, built and run on my own in two homes, with Home Assistant.',
    note: 'Personal project.',
    details: { facts: [], did: [] },
  },
  {
    name: 'TWIN', topics: ['IT', 'R&D'], year: '2021 - 2023', image: '/company-broadvoice.avif', imageMode: 'contain',
    text: 'Hybrid cloud platform to manage contact center services and infrastructure, designed for low-latency, real-time communication.',
    note: '€950k R&D project with Instituto de Telecomunicações, co-funded by COMPETE 2020.',
    linkLabel: 'About TWIN', url: 'https://www.it.pt/Projects/Index/4750',
    details: {
      facts: [['Role', 'IT Project Manager'], ['Company', 'Broadvoice'], ['Period', '2021 - 2023'], ['Budget', '€950k'], ['Partner', 'Instituto de Telecomunicações'], ['Funding', 'COMPETE 2020'], ['Approach', 'Waterfall']],
      did: [
        'Managed the project between the company and the research institute.',
        'Coordinated distributed IT teams across several time zones.',
      ],
    },
  },
  {
    name: 'BodyCare', topics: ['Healthcare', 'R&D'], year: '2021 - 2022', image: '/bodycare-project.jpg',
    text: 'Sensorized textile mat for hospital beds that helps prevent pressure ulcers. I wrote the funding proposal, managed the project and coordinated its stakeholders.',
    note: 'Funded by SmartX, the European Smart Textiles Accelerator.',
    linkLabel: 'About BodyCare', url: 'https://sensingfuture.com/en/innovation/',
    details: {
      facts: [['Role', 'Project Manager'], ['Company', 'Sensing Future Technologies'], ['Period', '2021 - 2022'], ['Funding', 'SmartX, the European Smart Textiles Accelerator']],
      did: [
        'Wrote the funding proposal.',
        'Managed the project.',
        'Coordinated its stakeholders.',
      ],
      result: 'The proposal I wrote was funded by SmartX.',
    },
  },
  {
    // leaves-project.eu has expired and now hosts a casino site: don't link to it.
    name: 'LEAVES', featured: true, topics: ['IT', 'Healthcare', 'R&D'], year: '2020 - 2023', image: '/leaves-project.jpg',
    text: 'Online service that helps older adults cope with prolonged grief after losing their spouse. I managed Sensing Future\'s part of the project and built its full website.',
    note: '€2.5M European AAL project with nine partners from the Netherlands, Switzerland and Portugal.',
    linkLabel: 'About LEAVES', url: 'https://www.aal-europe.eu/projects/leaves/',
    details: {
      facts: [['Role', 'Project Manager and developer'], ['Company', 'Sensing Future Technologies'], ['Period', '2020 - 2023'], ['Budget', '€2.5M'], ['Consortium', 'Nine partners from the Netherlands, Switzerland and Portugal'], ['Funding', 'AAL Programme']],
      did: [
        'Managed Sensing Future\'s part of the project.',
        'Built the project\'s full website.',
        'Worked with partners from three countries.',
      ],
    },
  },
  {
    name: 'PhysioSensing', topics: ['IT', 'Healthcare'], year: '2017 - 2021', video: 'mAHisGCOYgw',
    text: 'Medical device software to assess balance and gait. I developed new evaluation protocols in C# and WPF, and made its protocol, app and virtual reality videos.',
    linkLabel: 'Official website', url: 'http://www.physiosensing.net/',
    moreLinks: [
      { label: 'Videos I made', url: PHYSIOSENSING_VIDEOS },
      { label: 'All playlists', url: 'https://www.youtube.com/@sensingfuture/playlists' },
    ],
    details: {
      facts: [['Role', 'Junior Frontend Developer'], ['Company', 'Sensing Future Technologies'], ['Period', '2017 - 2021'], ['Technology', 'C# and WPF']],
      did: [
        'Developed new evaluation protocols in C# and WPF.',
        'Made the videos that explain its protocols, app and virtual reality exercises.',
        'Prepared medical certification documentation at the company (ISO 13485 and ISO 9001).',
      ],
    },
  },
  {
    name: 'ROSE', featured: true, topics: ['IT', 'Healthcare', 'R&D', 'Robotics'], year: '2017 - 2020', video: 'b-PXUVOqjZY',
    text: 'Robotic system for remote ultrasound exams over the internet. As project manager, I led the project and co-developed its software.',
    note: '€1M project with the University of Coimbra, Luz Saúde and Instituto Pedro Nunes, co-funded by the EU. Exhibited at RSNA 2019 in Chicago.',
    linkLabel: 'About ROSE', url: 'https://rose.las.ipn.pt/',
    moreLinks: [
      { label: 'Video', url: 'https://youtu.be/b-PXUVOqjZY' },
      { label: 'RSNA photos', url: 'https://www.facebook.com/media/set/?set=a.1417249335088935&type=3' },
    ],
    details: {
      facts: [['Role', 'Project Manager and developer'], ['Company', 'Sensing Future Technologies'], ['Period', '2017 - 2020'], ['Budget', '€1,045,440, of which €746,980 from the EU'], ['Partners', 'University of Coimbra, Luz Saúde, Instituto Pedro Nunes'], ['Approach', 'Waterfall']],
      did: [
        'Managed the project across a company, a university, a healthcare group and a research institute.',
        'Co-developed the web interface and the backend.',
        'Worked on the video transmission, using a medical-device SDK.',
      ],
      result: 'We finished a working MVP and exhibited it in Chicago at RSNA 2019, the world\'s largest radiology congress.',
    },
  },
  {
    name: 'ABB Ball Dealer', topics: ['IT', 'Robotics'], year: '2013 - 2014', video: 'tyQr7PQp8zw',
    text: 'University project: user interface in C# to control an ABB robot.',
    linkLabel: 'Watch the video', url: 'https://youtu.be/tyQr7PQp8zw',
    details: {
      facts: [['Role', 'Student developer'], ['Where', 'University of Coimbra'], ['Period', '2013 - 2014'], ['Technology', 'C#']],
      did: [
        'Built the visual interface that lets anyone control the robot, in C#.',
        'Worked with the software that moves the ABB robot.',
      ],
      result: 'A working demonstration, recorded on video.',
    },
  },
];

export const smartHome = {
  // 2026: 2,882 kWh produced and 733 kWh exported, so 75% was used at home.
  roi: 'I estimate that the automation raised the yearly Return on Investment (ROI) of the solar panels from about 5% to about 13%. They pay for themselves in about 8 years, instead of 20.',
  roiNote: 'Estimate based on the energy produced and used at home in 2026 and the current price per kWh, assuming that 30% would be used at home without the automation.',
  day: {
    before: 'The water heater and the EV ran at other times, so most of the solar production was wasted.',
    after: 'While the water is heating, the EV charges with fewer amps. It also slows down when the oven is on or a cloud passes, and speeds up again afterwards. How much depends on the day.',
    note: 'Both charts simulate the same day with the rules of my automation, in watts. On a real December morning, seven 15-minute net metering periods in a row closed between 0 and 22 Wh.',
  },
  facts: [['2', 'homes set up'], ['100+', 'devices connected'], ['30+', 'automations written']],
  returns: [
    { name: 'More from the solar investment', text: 'Surplus power heats the water and charges the EV first, so the house buys less from the grid with the same panels.' },
    { name: 'Fewer monthly subscriptions', text: 'Most of the information is stored and processed at home, in a small home lab, instead of in paid external services.' },
    { name: 'Easy and fun to use', text: 'One clear interface replaces a separate app for each brand, so everyone at home can use it.' },
    { name: 'Investment in stages', text: 'A test in a virtual machine came first, at no extra cost. Dedicated hardware came only once the idea had proved useful.' },
  ],
  steps: [
    { name: 'Prove it works', text: 'I started with Home Assistant in a virtual machine, using UTM on macOS, to test the idea at no extra cost.' },
    { name: 'Give it a home', text: 'Once it proved useful, I moved everything to a dedicated home server that runs day and night.' },
    { name: 'Connect everything', text: 'I integrated solar panels, energy meters, the electric vehicle (EV), lights, plugs, appliances, media and electricity market prices.' },
    { name: 'Design the interface', text: 'I built the dashboards room by room, with custom backgrounds, live figures and charts.' },
    { name: 'Automate and measure', text: 'I wrote the automations, with AI assistants helping me refine them, and corrected them against real energy data.' },
    { name: 'Do it again', text: 'I have set up smart homes in two houses, so this is a repeatable process and not a one-off.' },
  ],
  rooms: [
    { name: 'Home', image: '/smart-home/home.jpg', text: 'Live energy figures, weather, solar forecast and a way into every room.' },
    { name: 'Pantry', image: '/smart-home/pantry.jpg', text: 'The energy centre: water heater, net metering and market price.' },
    { name: 'Energy charts', image: '/smart-home/charts.jpg', text: 'Production, consumption and net metering through the day.' },
    { name: 'Kitchen', image: '/smart-home/kitchen.jpg', text: 'Lights, heating and music.' },
  ],
  together: [
    { name: 'Many brands, one system', text: 'Lights, plugs, appliances, speakers, TV, energy meters, solar panels and the EV all work from the same interface.' },
    { name: 'Comfort in every room', text: 'Each room has its own lights, with brightness and colour temperature, from the dashboard or a remote.' },
    { name: 'A decision every 15 seconds', text: 'The main automation compares solar production with consumption. The water heater comes first, and the EV takes the rest.' },
    { name: 'Messages that matter', text: 'My phone tells me when the water is hot, and warns me in the afternoon if it is not.' },
    { name: 'Built to be stable', text: 'Minimum on and off times stop devices from switching all the time.' },
  ],
  cameras: [
    'The cameras are connected to a home security system, with alerts customised to each situation.',
    'I built automations that send images to LLMs, to classify possible threats and recognise familiar faces.',
    'Video analysis needs a lot of memory, so I weigh each feature against what the server can handle.',
  ],
};

// Small things built to learn or to try an idea. The code is private, so they only show pictures.
export const petProjects = {
  name: 'Small pet projects', year: '2021 - 2026',
  text: 'Small things I built to learn or to try an idea: a car marketplace prototyped with AI (Next.js, Supabase and Stripe) and earlier personal websites (React, SCSS, HTML and CSS).',
  images: [
    { src: '/pets/cartuga.jpg', alt: 'Home page of Cartuga, a car marketplace prototype' },
    { src: '/pets/portfolio.jpg', alt: 'Home page of my previous portfolio' },
  ],
};
