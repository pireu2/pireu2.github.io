export interface RouteStop {
  id: string;
  city: string;
  region: string;
  period: string;
  crest: string;
  crestAlt: string;
  threshold: number;
  entries: {
    role: string;
    org: string;
    dates: string;
    detail: string;
  }[];
}

export interface AwardItem {
  placement: string;
  isFirstPlace?: boolean;
  event: string;
  project?: string;
  repoUrl?: string;
  date: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export const PROFILE = {
  name: 'Sebastian Duică',
  handle: 'pireu2',
  location: 'Munich, Bavaria, Germany',
  headline: 'Sebastian Duică',
  lead: 'Software Engineer Intern on the Wireless Data Science team at Apple in Munich and M.Sc. Data Engineering & Analytics student at TUM. Previously a Full Stack Software Engineer at EY in Cluj-Napoca, building C#/.NET Core and React enterprise platforms and multi-turn LLM agent workflows.',
  availability:
    'Open to connecting around Summer 2027 Software Engineering, Data Engineering, or Quant Engineering roles in Munich and beyond.',
  links: {
    github: 'https://github.com/pireu2',
    org: 'https://github.com/OnlyChuds',
    linkedin: 'https://www.linkedin.com/in/duica-sebastian/',
    cv: '/Sebastian-Duica-CV.pdf',
  },
} as const;

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: 'targoviste',
    city: 'Târgoviște',
    region: 'Wallachia, Romania',
    period: '2018 – 2022',
    crest: '/art/crest-targoviste.webp',
    crestAlt: 'Heraldic crest of Târgoviște',
    threshold: 0.14,
    entries: [
      {
        role: 'Data Operator',
        org: 'MEGAGIS SRL',
        dates: 'Apr 2021 – Jul 2022',
        detail:
          'Managed and processed geospatial databases for land surveying projects under strict legal compliance standards for national GIS operations. Later engineered the official megagis.ro platform.',
      },
      {
        role: 'Mathematics & Informatics',
        org: 'CN “Ion Luca Caragiale” Moreni',
        dates: 'Oct 2018 – Jul 2022',
        detail: 'High school diploma (Grade 9.66) focused on C++ algorithms and mathematics.',
      },
    ],
  },
  {
    id: 'cluj',
    city: 'Cluj-Napoca',
    region: 'Transylvania, Romania',
    period: '2022 – 2026',
    crest: '/art/crest-transilvania.webp',
    crestAlt: 'Heraldic crest of Transylvania',
    threshold: 0.5,
    entries: [
      {
        role: 'Full Stack Software Engineer',
        org: 'EY',
        dates: 'Jul 2025 – Oct 2026',
        detail:
          'Built C#/.NET Core and React/TypeScript scoring platforms automating assessment workflows for 100+ enterprise client accounts; shipped multi-turn LLM assistant pipelines; and optimized SQL/EF Core views and migrations.',
      },
      {
        role: 'B.Sc. Computer Science',
        org: 'Technical University of Cluj-Napoca (UTCN)',
        dates: 'Oct 2022 – Jul 2026',
        detail:
          'Overall GPA 9.06 · Diploma Thesis 9.70 (ChronoLux DirectX 12 DXR light-dosimetry simulator).',
      },
      {
        role: 'IT Service Co-lead',
        org: 'OSUT Cluj',
        dates: 'Sep 2023 – Jun 2026',
        detail:
          'Directed IT infrastructure across 4 organizational websites, built a VM-based algorithmic grader for 30+ concurrent participants, and led web dev & Git workshops for 50+ students.',
      },
    ],
  },
  {
    id: 'munich',
    city: 'Munich',
    region: 'Bavaria, Germany',
    period: '2026 – Present',
    crest: '/art/crest-bavaria.webp',
    crestAlt: 'Heraldic crest of Bavaria',
    threshold: 0.86,
    entries: [
      {
        role: 'Software Engineer Intern',
        org: 'Apple · Wireless Technologies & Ecosystems',
        dates: 'Dec 2026 – Present',
        detail:
          'Wireless Data Science team. Building software engineering systems, data pipelines, agentic workflows, and applied ML for wireless data analytics.',
      },
      {
        role: 'M.Sc. Data Engineering & Analytics',
        org: 'Technical University of Munich (TUM)',
        dates: 'Oct 2026 – Present',
        detail:
          'Graduate studies in large-scale data engineering, machine learning, and quantitative systems, alongside 1st/2nd at HRT × muniQuant and 3rd at START Hack Munich.',
      },
    ],
  },
];

export const AWARDS: AwardItem[] = [
  {
    placement: '1st Trading · 2nd Algo',
    isFirstPlace: true,
    event: 'HRT × muniQuant (Hudson River Trading)',
    project: 'Aluminium Bot & Algo Arena',
    repoUrl: 'https://github.com/OnlyChuds/hrt-algo-arena',
    date: 'Dec 2026',
  },
  {
    placement: '3rd Place',
    event: 'START Hack Munich · revel8 Challenge',
    project: 'Agentic Social Honeypot',
    repoUrl: 'https://github.com/OnlyChuds/agentic-social-honey-pot',
    date: 'Nov 2026',
  },
  {
    placement: '1st Place (Web)',
    isFirstPlace: true,
    event: 'Polihack v.18 · OSUT Cluj',
    project: 'Spotyfire',
    repoUrl: 'https://github.com/pireu2/spotyfire',
    date: 'Dec 2025',
  },
  {
    placement: '1st Place',
    isFirstPlace: true,
    event: 'Coderun 5th Edition · BEST Cluj-Napoca',
    date: 'Dec 2024',
  },
  {
    placement: '2nd Place',
    event: 'Hackmk · Kolozsvári Műszakis Klub',
    project: 'hackmkv6',
    repoUrl: 'https://github.com/pireu2/hackmkv6',
    date: 'Apr 2024',
  },
  {
    placement: '2nd Place',
    event: 'Coderun 4th Edition · BEST Cluj-Napoca',
    date: 'Dec 2023',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "CS50's Web Programming with Python & JavaScript",
    issuer: 'Harvard CS50',
    date: 'Oct 2023',
    url: 'https://certificates.cs50.io/ef504c9c-3aa7-4bfd-a8ad-a12accbe9dab.pdf?size=A4',
  },
  {
    title: 'Microsoft DP-080: Transact-SQL Querying',
    issuer: 'Microsoft',
    date: 'Sep 2023',
    url: 'https://learn.microsoft.com/en-us/training/achievements/learn.wwl.get-started-querying-with-transact-sql.trophy?username=SebastianDuica-9630&sharingId=6F56D4A60917CD36',
  },
  {
    title: "CS50's Introduction to Artificial Intelligence with Python",
    issuer: 'Harvard CS50',
    date: 'Sep 2023',
    url: 'https://certificates.cs50.io/1264479f-7981-47aa-bad0-323dd0a43db6.pdf?size=A4',
  },
  {
    title: "CS50's Introduction to Computer Science",
    issuer: 'Harvard CS50',
    date: 'Jul 2023',
    url: 'https://certificates.cs50.io/794ce5b3-1c07-4eb0-9d68-05d25ca36a72.pdf?size=A4',
  },
  {
    title: "CS50's Introduction to Programming with Python",
    issuer: 'Harvard CS50',
    date: 'Jul 2023',
    url: 'https://cs50.harvard.edu/certificates/e2269306-3511-4aaf-8f61-02dc129a715c',
  },
];
