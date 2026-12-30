// All the text of the site lives here.
export const summary =
  'Senior IT Project Manager and Scrum Master with around 9 years of experience leading distributed, cross-functional teams through Agile and Waterfall delivery, from SaaS to medical technology.';

export const experience = [
  {
    years: '2025 - 2026', role: 'Senior Project Manager', company: 'Sovos', url: 'https://sovos.com/',
    bullets: [
      'Led 40+ end-to-end e-invoicing and tax compliance projects, managing scope, timelines, budget, risks and stakeholder alignment.',
      'Managed the project lifecycle from kick-off to closure, focusing on quality, predictability and customer satisfaction.',
      'Delivered ERP integrations and ensured compliance with local and international regulatory requirements.',
      'Mentored junior PMs and drove continuous process improvement initiatives.',
    ],
  },
  {
    years: '2021 - 2024', role: 'IT Project Manager', company: 'Broadvoice', url: 'https://www.broadvoice.com/',
    bullets: [
      'Coordinated globally distributed IT teams across multiple time zones for GoContact (CCaaS).',
      'Scrum Master in the DevOps team, driving Agile delivery through daily stand-ups, sprint reviews and retrospectives.',
      'Led development initiatives, external collaborations and R&D projects with significant business and productivity impact.',
    ],
  },
  {
    years: '2017 - 2021', role: 'Project Manager & Junior Frontend Developer', company: 'Sensing Future Technologies', url: 'http://www.sensingfuture.com/',
    bullets: [
      'Managed and co-developed ROSE, a €1M, 4-year co-funded robotics and telemedicine project.',
      'Wrote funding proposals that raised over €200k for R&D activities (Horizon Europe, AAL, PT2020).',
      'Developed corporate and project websites and features for PhysioSensing (HTML, CSS, JavaScript, React, C#, WPF).',
      'Prepared medical certification documentation (ISO 13485 and ISO 9001).',
      'Ran marketing: strategy, email campaigns, SEO, video editing and blog writing.',
    ],
  },
  {
    years: '2014 - 2015', role: 'Research Fellow', company: 'University of Coimbra, Dept. of Chemical Engineering', url: 'https://estudogeral.uc.pt/handle/10316/36257',
    bullets: [
      'Built and extensively tested an innovative medical device.',
      'Applied particle size analysis (DLS), electron microscopy (SEM/TEM), contact angle and transmittance analysis, bulk copolymerization and sol-gel methods.',
    ],
  },
];

// Levels go from 1 to 5.
export const skills: [string, number][] = [
  ['Project & stakeholder management', 5],
  ['Agile, Scrum, SAFe, Waterfall', 5],
  ['Jira, Confluence, Miro, Trello', 5],
  ['Microsoft Project, SharePoint, Power BI, Salesforce', 4],
  ['Git, GitHub', 3],
  ['HTML, CSS, JavaScript, TypeScript, React', 3],
  ['SQL, C#, WPF, Python, Arduino', 2],
];

export const languages: [string, number, string][] = [
  ['Portuguese', 5, 'Native'],
  ['English', 4, 'Fluent (C1)'],
  ['Spanish', 2, 'Basic'],
];

export const certifications = ['Scrum Master Accredited Certification™'];

export const projects = [
  { name: 'ROSE', video: 'b-PXUVOqjZY', text: 'Robotics and telemedicine project. Project management, web interface and video transmission using an ultrasound probe SDK (HTML, CSS, JavaScript, C#).' },
  { name: 'PhysioSensing', video: 'mAHisGCOYgw', text: 'New features for medical device software used to assess balance and gait (WPF, SQL).' },
  { name: 'ABB Ball Dealer', video: 'tyQr7PQp8zw', text: 'University side project: user interface in C# to control an ABB robot.' },
];
