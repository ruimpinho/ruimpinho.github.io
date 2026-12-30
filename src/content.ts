// All the text of the site lives here.
export const summary =
  'I help product, engineering and operations teams turn complex goals into clear plans, dependable delivery and real outcomes.';

export const experience = [
  {
    years: '2026 - Today', role: 'Senior IT Project Manager', company: 'Skill-Up Technologies', url: 'https://skillup.tech/', logo: '/company-skillup.png',
    bullets: [
      'Leading the development of EA (Ecossistema de Aprendizagem), an e-learning initiative designed to transform digital education in Portugal.',
    ],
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
  },
  {
    years: '2021 - 2024', role: 'IT Project Manager', company: 'Broadvoice', url: 'https://www.broadvoice.com/', logo: '/company-broadvoice.avif',
    bullets: [
      'Coordinated globally distributed IT teams across multiple time zones for GoContact (CCaaS).',
      'Scrum Master in the DevOps team, driving Agile delivery through daily stand-ups, sprint reviews and retrospectives.',
      'Led development initiatives, external collaborations and R&D projects with significant business and productivity impact.',
    ],
    links: [{ name: 'GoContact', url: 'https://www.gocontact.com/' }],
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
    links: [
      { name: 'PhysioSensing', url: 'http://www.physiosensing.net/' },
      { name: 'Horizon Europe', url: 'https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-europe_en' },
      { name: 'AAL Europe', url: 'http://www.aal-europe.eu/' },
      { name: 'Sensing Future videos', url: 'https://www.youtube.com/c/SensingfuturePtCoimbra/videos' },
    ],
  },
  {
    years: '2014 - 2015', role: 'Research Fellow', company: 'Dept. of Chemical Engineering, University of Coimbra', url: 'https://www.uc.pt/en/fctuc/deq', logo: '/company-university-coimbra.png',
    bullets: [
      'Developed and extensively tested an innovative medical device for my Master\'s thesis: soft contact lenses with improved oxygen capacity.',
      'Applied particle size analysis (DLS), electron microscopy (SEM/TEM), contact angle and transmittance analysis, bulk copolymerization and sol-gel methods.',
    ],
    links: [{ name: 'Read the thesis', url: 'https://estudogeral.uc.pt/handle/10316/36257' }],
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
  year?: string;
  text: string;
  linkLabel: string;
  url: string;
  video?: string;
  image?: string;
  imageMode?: 'cover' | 'contain';
  details?: string[];
  funding?: string;
  caseStudy?: boolean;
}

export const projects: Project[] = [
  { name: 'EA | Ecossistema de Aprendizagem', year: '2026', image: '/ea-project-preview.png', text: 'Digital learning initiative by Skill-Up Technologies, bringing curriculum-aligned resources and interactive activities together for students, teachers and families in Portugal.', linkLabel: 'Open EA', url: 'https://ea.eduqa.pt/' },
  {
    name: 'GoContact Twin', year: '2021 - 2023', image: '/company-broadvoice.avif', imageMode: 'contain',
    text: 'Hybrid provisioning of services and orchestrated communications for stateful applications with latency and jitter requirements.',
    funding: 'A €950k R&D project with Instituto de Telecomunicações, co-funded by COMPETE 2020.',
    linkLabel: 'Official TWIN project details', url: 'https://www.it.pt/Projects/Index/4750',
    details: [
      'Funding programme: Portugal 2020 / COMPETE 2020.',
      'Eligible costs: €950,340.16 total; €195,024.89 for Instituto de Telecomunicações.',
      'FEDER / COMPETE 2020 funding: €565,397.97 total; €146,268.67 for Instituto de Telecomunicações.',
      'Reference: POCI-01-0247-FEDER-069557. Partners: GOTELECOM, LDA (lead) and Instituto de Telecomunicações.',
    ],
  },
  {
    caseStudy: true,
    name: 'ROSE | Robot Sensing for Tele-Ecography', year: '2017 - 2020', video: 'b-PXUVOqjZY',
    text: 'Robotic tele-ecography enabling remote ultrasound exams through robotic tele-manipulation, with lightweight patient-side robotics and haptic feedback.',
    linkLabel: 'Official ROSE project site', url: 'https://rose.las.ipn.pt/',
    details: [
      'Final MVP exhibited at RSNA 2019 in Chicago, the world\'s largest radiology congress.',
      'Eligible cost: €1,045,439.94. EU FEDER funding: €746,979.55.',
      'Reference: CENTRO-01-0247-FEDER-017958. Beneficiary: Sensing Future Technologies.',
      'Consortium: Sensing Future Technologies, University of Coimbra, Luz Saúde and Instituto Pedro Nunes.',
    ],
  },
  { name: 'PhysioSensing', video: 'mAHisGCOYgw', text: 'New features for medical device software used to assess balance and gait (WPF, SQL).', linkLabel: 'PhysioSensing website', url: 'http://www.physiosensing.net/' },
  { name: 'ABB Ball Dealer', video: 'tyQr7PQp8zw', text: 'University side project: user interface in C# to control an ABB robot.', linkLabel: 'Watch ABB Ball Dealer video', url: 'https://youtu.be/tyQr7PQp8zw' },
];
