const baseUrl = import.meta.env.BASE_URL;

export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface HighlightItem {
  label: string;
  value: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  status: 'Completed' | 'In progress';
  year: string;
  description: string;
  highlights: string[];
  tags: string[];
  cover: string;
  coverAlt: string;
  sourceUrl: string;
  sourceLabel: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  yearLabel: string;
  status: string;
  summary: string;
  coursework: string[];
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const SITE_META = {
  year: '2026',
  title: 'Sumit Sunil Dhaywar — AI & Machine Learning Student',
  portfolioTag: 'Portfolio / 2026',
  loaderLabel: 'Portfolio',
  copyrightNote: 'Designed & built with care',
  stackLine: 'Python / Data / Machine Learning',
  themeStorageKey: 'theme',
  themeColors: {
    dark: '#111315',
    light: '#F6F6F4',
  },
} as const;

export const PROFILE = {
  fullName: 'Sumit Sunil Dhaywar',
  firstName: 'Sumit',
  lastName: 'Dhaywar',
  initials: 'SD',
  monogram: 'SD.',
  role: 'AI & Machine Learning Student',
  location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
  shortLocation: 'Chhatrapati Sambhajinagar, IN',
  email: 'sumeetdhaywar@gmail.com',
  githubUrl: 'https://github.com/sumitdhaywar',
  githubHandle: '@sumitdhaywar',
  linkedinUrl: 'https://www.linkedin.com/in/sumit-dhaywar/',
  linkedinHandle: '@sumit-dhaywar',
  availability: 'Open to internships & learning opportunities',
  shortAvailability: 'Open to opportunities',
  institutionShort: 'CSMSS Polytechnic',
  credentialShort: 'AIML Diploma',
  resumeUrl: `${baseUrl}resume.pdf`,
  resumeFilename: 'Sumit_Dhaywar_Resume.pdf',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: PROFILE.githubHandle,
    href: PROFILE.githubUrl,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: PROFILE.linkedinHandle,
    href: PROFILE.linkedinUrl,
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    external: false,
  },
];

export const HERO_CONTENT = {
  eyebrowPrefix: 'Based in',
  greeting: "Hello, I'm",
  intro:
    'Second-year Diploma student in AI & Machine Learning at CSMSS College of Polytechnic. Building dependable foundations in Python, Pandas, NumPy, and SQL while engineering practical data tools like DATAMIND AI.',
  primaryCta: 'View my work',
  secondaryCta: 'Get in touch',
  findMeLabel: 'Find me',
  scrollLabel: 'Scroll',
} as const;

export const ABOUT_CONTENT = {
  index: '01',
  label: 'About',
  heading: 'Foundations first. Built in the open.',
  description:
    'A disciplined approach to learning computer science, relational data systems, and applied machine learning through working projects.',
  paragraphs: [
    'I am a second-year Diploma student in Artificial Intelligence & Machine Learning at CSMSS College of Polytechnic in Chhatrapati Sambhajinagar. My daily focus is mastering the fundamentals that hold up in real engineering work: clean Python, structured data analysis with Pandas and NumPy, and reliable SQL/MySQL database design.',
    'Rather than stopping at classroom theory, I turn what I learn into small, testable systems. I am currently developing DATAMIND AI — an automated business-data analysis platform designed to ingest CSV, Excel, and JSON datasets, profile columns, surface missing values, and validate behavior with Pytest.',
    'Every repository and study session is part of a longer plan to build calm, useful software grounded in clear data thinking and careful execution.',
  ],
  highlights: [
    { label: 'Based in', value: 'Chhatrapati Sambhajinagar, India' },
    { label: 'Studying', value: 'Diploma in AI & ML' },
    { label: 'College', value: 'CSMSS College of Polytechnic' },
    { label: 'Focus', value: 'Python, Data & ML' },
  ] as HighlightItem[],
  ctaLabel: 'See my GitHub',
} as const;

export const SKILLS_CONTENT = {
  index: '02',
  label: 'Skills',
  heading: 'Tools & technical discipline.',
  description:
    'Core languages, analysis libraries, relational storage, and engineering workflow tools I use every week.',
  groups: [
    {
      index: '01',
      title: 'Programming',
      description: 'Writing readable, modular scripts and structured queries.',
      skills: ['Python', 'SQL'],
    },
    {
      index: '02',
      title: 'Data & Analysis',
      description: 'Turning raw tabular files into clean, interpretable insight.',
      skills: ['Data Cleaning', 'Data Analysis', 'Pandas', 'NumPy'],
    },
    {
      index: '03',
      title: 'Databases & Backend',
      description: 'Designing relational schemas and client-server persistence.',
      skills: ['MySQL'],
    },
    {
      index: '04',
      title: 'Tools & Workflow',
      description: 'Version control, iterative notebooks, and disciplined debugging.',
      skills: ['Git & GitHub', 'VS Code', 'Jupyter Notebook'],
    },
  ] as SkillGroup[],
} as const;

export const PROJECTS_CONTENT = {
  index: '03',
  label: 'Projects',
  heading: 'Selected engineering work.',
  description:
    'Academic systems, full-stack builds, and active Python data platforms documented with clear scope and code.',
  items: [
    {
      id: 'networked-student-management-system',
      index: '01',
      title: 'Networked Student Management System',
      category: 'Client-Server Application',
      status: 'Completed',
      year: '2025',
      description:
        'A Python and MySQL client-server application engineered to manage student records, subject marks, and academic result reporting across connected terminals.',
      highlights: [
        'Structured client-server communication between operator terminals and a central database.',
        'Normalized MySQL tables supporting reliable CRUD workflows for records and marks.',
        'Automated result generation designed to reduce manual grading errors.',
      ],
      tags: ['Python', 'MySQL', 'Client-Server'],
      cover: `${baseUrl}projects/student-management.svg`,
      coverAlt: 'Architectural schematic of the Networked Student Management System showing clients, TCP server, and MySQL tables.',
      sourceUrl: 'https://github.com/sumitdhaywar/Networked-Student-Management-System',
      sourceLabel: 'View source',
    },
    {
      id: 'project-safety-hub',
      index: '02',
      title: 'ProjectSafetyHub',
      category: 'Full-Stack Web Platform',
      status: 'Completed',
      year: '2025',
      description:
        'A full-stack safety and complaint reporting web application featuring user authentication, structured submission workflows, and MongoDB persistence.',
      highlights: [
        'Authenticated reporting interface built with Next.js, React, and Tailwind CSS.',
        'Centralized complaint tracking backed by MongoDB document storage.',
        'Clear status progression so submitted incidents can be reviewed systematically.',
      ],
      tags: ['Next.js', 'React', 'Tailwind', 'MongoDB'],
      cover: `${baseUrl}projects/safety-hub.svg`,
      coverAlt: 'Editorial interface diagram for ProjectSafetyHub highlighting verified authentication and triaged safety reports.',
      sourceUrl: PROFILE.githubUrl,
      sourceLabel: 'Explore on GitHub',
    },
    {
      id: 'video-authenticity-detector',
      index: '03',
      title: 'Video Authenticity Detector',
      category: 'AI & Media Forensics',
      status: 'Completed',
      year: '2025',
      description:
        'A Python-based analysis workflow exploring video manipulation indicators through frame-by-frame inspection and reproducible Jupyter experiments.',
      highlights: [
        'Frame sequence inspection pipeline built in Python and Jupyter Notebook.',
        'Explores consistency anomalies across adjacent frames to flag suspect clips.',
        'Documented methodology keeping preprocessing and evaluation steps transparent.',
      ],
      tags: ['Python', 'AI', 'Video Analysis', 'Jupyter'],
      cover: `${baseUrl}projects/video-authenticity.svg`,
      coverAlt: 'Frame sequence and anomaly signal plot illustrating the Video Authenticity Detector workflow.',
      sourceUrl: PROFILE.githubUrl,
      sourceLabel: 'Explore on GitHub',
    },
    {
      id: 'datamind-ai',
      index: '04',
      title: 'DATAMIND AI',
      category: 'Data Analysis Platform',
      status: 'In progress',
      year: '2026',
      description:
        'An actively developed AI business-data analysis platform built to ingest CSV, Excel, and JSON files, profile dataset structure, detect missing values, and verify pipelines with Pytest.',
      highlights: [
        'Multi-format dataset ingestion supporting CSV, Excel, and JSON inputs.',
        'Automated profiling summarizing schema types, distributions, and missing values.',
        'Unit-tested data transformations using Pytest for predictable analysis outputs.',
      ],
      tags: ['Python', 'Pandas', 'NumPy', 'Pytest'],
      cover: `${baseUrl}projects/datamind-ai.svg`,
      coverAlt: 'Pipeline schematic for DATAMIND AI showing CSV, Excel, and JSON ingestion, profiling distributions, missing-value audit, and Pytest validation.',
      sourceUrl: PROFILE.githubUrl,
      sourceLabel: 'Follow on GitHub',
    },
    {
      id: 'business-sales-analytics',
      index: '05',
      title: 'Business Sales Analytics',
      category: 'Business Intelligence',
      status: 'Completed',
      year: '2026',
      description:
        'A Python, Excel, and Power BI analysis of business sales data that cleans and validates transactions, calculates revenue metrics, and presents performance through interactive dashboards.',
      highlights: [
        'Validated CSV sales data in Pandas — missing-value audit, duplicate removal, numeric type conversion, and invalid-record checks.',
        'Calculated total revenue, quantity sold, order count, and average order value by product, category, region, and salesperson.',
        'Statistical analysis with mean, median, variance, correlation, and IQR outlier detection, reported in Excel and Power BI dashboards.',
      ],
      tags: ['Python', 'Pandas', 'Excel', 'Power BI'],
      cover: `${baseUrl}projects/business-sales-analytics.svg`,
      coverAlt:
        'Dashboard schematic for Business Sales Analytics showing CSV ingestion, Pandas cleaning, revenue metrics, and Excel and Power BI reporting.',
      sourceUrl: 'https://github.com/sumitdhaywar/Business-Sales-Analytics',
      sourceLabel: 'View source',
    },
  ] as ProjectItem[],
} as const;

export const EDUCATION_CONTENT = {
  index: 'EDU',
  label: 'Education',
  heading: 'Academic foundation.',
  description:
    'Formal diploma training in Artificial Intelligence & Machine Learning paired with continuous self-directed lab work.',
  items: [
    {
      degree: 'Diploma in AI & Machine Learning',
      institution: 'CSMSS College of Polytechnic',
      location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
      period: '2024 — Present',
      yearLabel: '2nd Year',
      status: 'Currently enrolled',
      summary:
        'Building core engineering literacy across Python programming, relational databases, data preprocessing, statistical thinking, and foundational machine learning concepts.',
      coursework: [
        'Python Programming',
        'Database Management (SQL / MySQL)',
        'Data Analysis Foundations',
        'Machine Learning Basics',
        'Software Development Practices',
      ],
    },
  ] as EducationItem[],
} as const;

export const EXPERIENCE_CONTENT = {
  index: '04',
  label: 'Experience',
  heading: 'Consistent practice & momentum.',
  description:
    'Structured academic study, a dedicated 60-study-day data science roadmap, and steady hands-on project shipping.',
  timeline: [
    {
      id: 'diploma-aiml',
      period: '2024 — Present',
      title: 'Diploma in AI & ML',
      subtitle: 'CSMSS College of Polytechnic · 2nd Year',
      description:
        'Developing strong theoretical and lab foundations in Python, SQL/MySQL, computer fundamentals, and core artificial intelligence principles.',
      tag: 'Academic',
    },
    {
      id: 'data-science-practice',
      period: 'Ongoing',
      title: 'Data Science & ML Practice',
      subtitle: '60-Study-Day Structured Program',
      description:
        'Working through daily exercises in data cleaning, Pandas DataFrames, NumPy numerical computing, exploratory data analysis, and problem-solving discipline.',
      tag: 'Practice',
    },
    {
      id: 'building-real-projects',
      period: 'Ongoing',
      title: 'Building Real Projects',
      subtitle: 'Python · Databases · Full-Stack Experiments',
      description:
        'Shipping practical applications from client-server MySQL software to automated data profiling pipelines like DATAMIND AI, with public progress on GitHub.',
      tag: 'Shipping',
    },
  ] as TimelineItem[],
  stats: [
    {
      value: 5,
      suffix: '+',
      label: 'Public projects',
      detail: 'Across Python, SQL, AI & web',
    },
    {
      value: 5,
      suffix: '+',
      label: 'Technologies',
      detail: 'Python, SQL, Pandas, NumPy, MySQL',
    },
    {
      value: 60,
      suffix: '',
      label: 'Study days',
      detail: 'Focused data science program',
    },
    {
      value: 100,
      suffix: '%',
      label: 'Commitment',
      detail: 'Learning every single week',
    },
  ] as StatItem[],
} as const;

export const CONTACT_CONTENT = {
  index: '05',
  label: 'Contact',
  heading: "Let's connect.",
  description:
    'Reach out for internship roles, student collaborations, or conversations around Python and data engineering.',
  leadLine: 'Open to internships, collaborations, and learning opportunities.',
  formTitle: 'Send a direct message',
  formSubtitle:
    'This form validates your input and opens your default email client with a pre-filled message addressed to Sumit.',
  labels: {
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    submit: 'Compose email',
    copyEmail: 'Copy email address',
    copiedEmail: 'Copied to clipboard',
  },
  placeholders: {
    name: 'Your full name',
    email: 'you@example.com',
    subject: 'Internship opportunity / Collaboration',
    message: 'Share a brief note about the role, project, or question...',
  },
  messages: {
    success:
      'Your email draft is ready and your mail client has been opened. If nothing launched, email sumeetdhaywar@gmail.com directly.',
    errorSummary: 'Please fix the highlighted fields before continuing.',
    copySuccess: 'Email address copied.',
    copyError: 'Unable to copy automatically. Please copy sumeetdhaywar@gmail.com manually.',
  },
} as const;
