// All the text of the site lives here.
export const summary =
  'Senior IT Project Manager and Scrum Master with around 9 years of experience leading distributed, cross-functional teams through Agile and Waterfall delivery, from SaaS to medical technology.';

export const slug = (name: string) => name.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();

export const stats = [
  { prefix: '', value: 9, suffix: '', label: 'years of experience' },
  { prefix: '', value: 40, suffix: '+', label: 'compliance projects led at Sovos' },
  { prefix: '€', value: 200, suffix: 'k+', label: 'raised through R&D proposals' },
  { prefix: '€', value: 1, suffix: 'M', label: 'robotics R&D project led' },
];

export const experience = [
  {
    years: '2026 - Today', role: 'Senior IT Project Manager', company: 'Skill-Up Technologies', url: 'https://skillup.tech/', logo: '/company-skillup.png',
    bullets: [
      'Leading the development of Ecossistema de Aprendizagem, an e-learning initiative designed to transform digital education in Portugal.',
    ],
    media: [{ label: 'Ecossistema de Aprendizagem', image: '/ea-project-preview.jpg', url: 'https://ea.eduqa.pt/' }],
    inlineLinks: [{ label: 'Ecossistema de Aprendizagem', url: 'https://ea.eduqa.pt/' }],
  },
  {
    years: '2025 - 2026', role: 'Senior Project Manager', company: 'Sovos', url: 'https://sovos.com/', logo: '/company-sovos.svg',
    bullets: [
      'Led 40+ end-to-end e-invoicing and tax compliance projects, managing scope, timelines, budget and risks across clients, internal teams and external partners.',
      'Managed the project lifecycle from kick-off to closure, focusing on quality, predictability and customer satisfaction.',
      'Delivered ERP integrations and ensured compliance with local and international regulatory requirements.',
      'Mentored junior PMs and drove continuous process improvement initiatives.',
    ],
    // Logos are drawn as single-colour masks, so only their shape matters.
    clients: [
      { name: 'Galp', logo: 'galp.png', width: 52, height: 24 },
      { name: 'Volkswagen Group', logo: 'volkswagen.svg', width: 28, height: 28 },
      { name: 'BMW Group', logo: 'bmw.svg', width: 30, height: 30 },
      { name: 'Santander', logo: 'santander.png', width: 97, height: 17 },
      { name: 'Millennium bcp', logo: 'millennium.png', width: 95, height: 22 },
      { name: 'PRIO', logo: 'prio.png', width: 57, height: 20 },
      { name: 'Sonae Financial Services' },
      { name: 'Amer Sports', logo: 'amersports.svg', width: 113, height: 13 },
      { name: 'eSPap', logo: 'espap.png', width: 69, height: 20 },
      { name: 'TMP - Transportes Metropolitanos do Porto', logo: 'tmp.svg', width: 63, height: 18 },
      { name: 'TMG Group', logo: 'tmg.png', width: 52, height: 24 },
      { name: 'Science4you', logo: 'science4you.png', width: 80, height: 28 },
      { name: 'Lusomorango', logo: 'lusomorango.png', width: 98, height: 16 },
      { name: 'Outro Chão' },
    ],
  },
  {
    years: '2021 - 2024', role: 'IT Project Manager', company: 'Broadvoice', url: 'https://www.broadvoice.com/', logo: '/company-broadvoice.avif',
    bullets: [
      'Coordinated globally distributed IT teams across multiple time zones, working on a cloud contact center platform (CCaaS).',
      'Managed TWIN, a €950k R&D project with Instituto de Telecomunicações to run contact center services on a hybrid cloud with low-latency, real-time communication.',
      'Scrum Master in the DevOps team, driving Agile delivery through daily stand-ups, sprint reviews and retrospectives.',
      'Led internal development initiatives and external collaborations with significant business and productivity impact.',
    ],
    inlineLinks: [{ label: 'TWIN', url: 'https://www.it.pt/Projects/Index/4750' }],
    tags: ['Kubernetes', 'AWS', 'Microsoft Azure', 'Grafana', 'GitHub', 'Jira', 'Confluence'],
  },
  {
    years: '2017 - 2021', role: 'Project Manager & Junior Frontend Developer', company: 'Sensing Future Technologies', url: 'http://www.sensingfuture.com/', logo: '/company-sensingfuture.svg',
    bullets: [
      'Managed and co-developed ROSE, a €1M, four-year co-funded robotics and telemedicine project, including its web interface, backend and video transmission using a medical-device SDK.',
      'Exhibited the final ROSE MVP at RSNA 2019 in Chicago, the world\'s largest radiology congress.',
      'Wrote funding proposals that raised over €200k for R&D activities (Horizon Europe, AAL, PT2020).',
      'Developed corporate and project websites and features for PhysioSensing (HTML, CSS, JavaScript, React, C#, WPF).',
      'Prepared medical certification documentation (ISO 13485 and ISO 9001).',
      'Managed marketing strategy, email campaigns, SEO, video editing (Final Cut Pro X) and blog writing.',
    ],
    media: [
      { label: 'ROSE demo', image: 'https://img.youtube.com/vi/b-PXUVOqjZY/mqdefault.jpg', url: 'https://youtu.be/b-PXUVOqjZY' },
      { label: 'RSNA 2019, Chicago', image: '/rsna-2019.jpg', url: 'https://www.facebook.com/media/set/?set=a.1417249335088935&type=3' },
      { label: 'PhysioSensing', image: 'https://img.youtube.com/vi/mAHisGCOYgw/mqdefault.jpg', url: 'http://www.physiosensing.net/' },
      { label: 'LEAVES', image: '/leaves-project.jpg', url: 'https://www.aal-europe.eu/projects/leaves/' },
      { label: 'BodyCare', image: '/bodycare-project.jpg', url: 'https://sensingfuture.com/en/innovation/' },
    ],
    links: [
      { name: 'Horizon Europe', url: 'https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-europe_en' },
      { name: 'AAL Europe', url: 'http://www.aal-europe.eu/' },
      { name: 'Sensing Future videos', url: 'https://www.youtube.com/c/SensingfuturePtCoimbra/videos' },
    ],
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
    title: 'Business development',
    text: 'Startup experience with hands-on business development and B2B sales to accelerate revenue growth.',
  },
];

// Levels go from 1 to 5.
export const skills: [string, number][] = [
  ['Project & stakeholder management', 5],
  ['Agile, Scrum, SAFe, Waterfall', 5],
  ['Atlassian Jira, Confluence, Miro, Trello', 5],
  ['Microsoft Project, SharePoint, Power BI, Salesforce', 4],
  ['Git, GitHub, macOS, Windows, Linux', 3],
  ['HTML, CSS, Sass, Bootstrap, JavaScript, TypeScript, React', 3],
  ['SQL, C#, WPF, Python, Arduino', 2],
];

export const languages: [string, number, string][] = [
  ['Portuguese', 5, 'C2, Native'],
  ['English', 4, 'Fluent (C1)'],
  ['Spanish', 2, 'Basic'],
  ['French', 2, 'Basic'],
];

export const certifications = [
  {
    name: 'Scrum Master Accredited Certification™',
    url: 'https://www.scrum-institute.org/badges/11521747165825',
  },
  {
    name: 'Learning GDPR (LinkedIn Learning)',
    url: 'https://www.linkedin.com/learning/certificates/845a36c2b4e0da038e546bf86b2d068900118bdfada5c521ce74fd750b21ea1f/',
  },
];

interface Project {
  name: string;
  year: string;
  text: string;
  note?: string;
  topics: string[];
  linkLabel: string;
  url: string;
  moreLinks?: { label: string; url: string }[];
  video?: string;
  image?: string;
  imageMode?: 'cover' | 'contain';
}

// Most recent first.
export const projects: Project[] = [
  {
    name: 'Ecossistema de Aprendizagem', topics: ['Education'], year: '2026', image: '/ea-project-preview.jpg',
    text: 'Digital learning platform with curriculum-aligned resources and interactive activities for students, teachers and families in Portugal.',
    note: 'Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.',
    linkLabel: 'Official website', url: 'https://ea.eduqa.pt/',
  },
  {
    name: 'TWIN', topics: ['R&D', 'Cloud'], year: '2021 - 2023', image: '/company-broadvoice.avif', imageMode: 'contain',
    text: 'Hybrid cloud platform to manage contact center services and infrastructure, designed for low-latency, real-time communication.',
    note: '€950k R&D project with Instituto de Telecomunicações, co-funded by COMPETE 2020.',
    linkLabel: 'About TWIN', url: 'https://www.it.pt/Projects/Index/4750',
  },
  {
    name: 'BodyCare', topics: ['Healthcare', 'R&D'], year: '2021 - 2022', image: '/bodycare-project.jpg',
    text: 'Sensorized textile mat for hospital beds that helps prevent pressure ulcers. I wrote the funding proposal, managed the project and coordinated its stakeholders.',
    note: 'Funded by SmartX, the European Smart Textiles Accelerator.',
    linkLabel: 'About BodyCare', url: 'https://sensingfuture.com/en/innovation/',
  },
  {
    // leaves-project.eu has expired and now hosts a casino site: don't link to it.
    name: 'LEAVES', topics: ['Healthcare', 'R&D'], year: '2020 - 2023', image: '/leaves-project.jpg',
    text: 'Online service that helps older adults cope with prolonged grief after losing their spouse. I managed Sensing Future\'s part of the project and built its full website.',
    note: '€2.5M European AAL project with nine partners from the Netherlands, Switzerland and Portugal.',
    linkLabel: 'About LEAVES', url: 'https://www.aal-europe.eu/projects/leaves/',
  },
  {
    name: 'PhysioSensing', topics: ['Healthcare'], year: '2017 - 2021', video: 'mAHisGCOYgw',
    text: 'Medical device software to assess balance and gait. I developed new evaluation protocols in C# and WPF.',
    linkLabel: 'Official website', url: 'http://www.physiosensing.net/',
  },
  {
    name: 'ROSE', topics: ['Healthcare', 'R&D', 'Robotics'], year: '2017 - 2020', video: 'b-PXUVOqjZY',
    text: 'Robotic system for remote ultrasound exams over the internet. As project manager, I led the project and co-developed its software.',
    note: '€1M project with the University of Coimbra, Luz Saúde and Instituto Pedro Nunes, co-funded by the EU. Exhibited at RSNA 2019 in Chicago.',
    linkLabel: 'About ROSE', url: 'https://rose.las.ipn.pt/',
    moreLinks: [
      { label: 'Video', url: 'https://youtu.be/b-PXUVOqjZY' },
      { label: 'RSNA photos', url: 'https://www.facebook.com/media/set/?set=a.1417249335088935&type=3' },
    ],
  },
  {
    name: 'ABB Ball Dealer', topics: ['Robotics'], year: '2013 - 2014', video: 'tyQr7PQp8zw',
    text: 'University project: user interface in C# to control an ABB robot.',
    linkLabel: 'Watch the video', url: 'https://youtu.be/tyQr7PQp8zw',
  },
];
