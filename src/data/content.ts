// Assets in public/ must be prefixed with BASE_URL ('./' here) so they
// resolve under the GitHub Pages subpath (/SD/) instead of the domain root.
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: 'Sumit Sunil Dhaywar',
  firstName: 'Sumit',
  lastName: 'Dhaywar',
  initials: 'SD',
  title: 'AI & Machine Learning Student',
  tagline: 'Turning data into meaningful insight.',
  location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
  email: 'sumeetdhaywar@gmail.com',
  github: 'https://github.com/sumitdhaywar',
  linkedin: 'https://www.linkedin.com/in/sumit-dhaywar/',
  socials: [
    { label: 'GitHub', href: 'https://github.com/sumitdhaywar', key: 'github' as const },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sumit-dhaywar/', key: 'linkedin' as const },
  ],
  resumeUrl: asset('resume.pdf'),
  resumeFileName: 'Sumit_Dhaywar_Resume.pdf',
  availability: 'Open to internships & learning opportunities',
};

export const about = {
  intro:
    "I'm Sumit Sunil Dhaywar, a second-year diploma student in Artificial Intelligence & Machine Learning at CSMSS College of Polytechnic, Chhatrapati Sambhajinagar.",
  paragraphs: [
    "I'm building my foundation in Python, data analysis, and database management while exploring how intelligent systems can solve real problems. My focus is on writing clear, practical code and understanding the fundamentals behind data-driven applications.",
    "Right now I'm working with tools like Pandas, NumPy, and SQL to clean, analyse, and make sense of data. I'm also developing DATAMIND AI, an in-progress business data analysis platform, as a way to apply what I learn to something useful.",
    "I believe good work comes from curiosity and consistency. Every project I take on is a chance to learn something new, sharpen my thinking, and grow into a capable AI/ML and data professional.",
  ],
  highlights: [
    { label: 'Based in', value: 'Chhatrapati Sambhajinagar, IN' },
    { label: 'Studying', value: 'Diploma in AI & ML' },
    { label: 'College', value: 'CSMSS College of Polytechnic' },
    { label: 'Focus', value: 'Python, Data & ML' },
  ],
};

export type SkillGroup = {
  category: string;
  note?: string;
  items: { name: string; icon: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    note: 'Core languages',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    category: 'Data & Analysis',
    note: 'Working with data',
    items: [
      { name: 'Data Cleaning', icon: 'data' },
      { name: 'Data Analysis', icon: 'analysis' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'NumPy', icon: 'numpy' },
    ],
  },
  {
    category: 'Databases & Backend',
    note: 'Storing & managing data',
    items: [
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    category: 'Tools & Workflow',
    note: 'Daily toolkit',
    items: [
      { name: 'Git & GitHub', icon: 'git' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Jupyter Notebook', icon: 'jupyter' },
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  tags: string[];
  category: string;
  image: string;
  liveUrl: string;
  sourceUrl: string;
  featured: boolean;
  status?: string;
};

export const projects: Project[] = [
  {
    id: 'student-management-system',
    name: 'Networked Student Management System',
    description:
      'A Python and MySQL-based client-server application for managing student records, course allocation, marks, and academic result processing.',
    tags: ['Python', 'MySQL', 'Client-Server', 'Database'],
    category: 'Software / Python',
    image: asset('projects/student-management.svg'),
    liveUrl: '',
    sourceUrl: 'https://github.com/sumitdhaywar/Networked-Student-Management-System',
    featured: true,
    status: 'Completed',
  },
  {
    id: 'projectsafetyhub',
    name: 'ProjectSafetyHub',
    description:
      'A full-stack student safety and complaint management application with authentication, built to handle real-world reporting workflows.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'MongoDB'],
    category: 'Full-Stack Web',
    image: asset('projects/safety-hub.svg'),
    liveUrl: '',
    sourceUrl: 'https://github.com/sumitdhaywar/ProjectSafetyHub',
    featured: true,
    status: 'Completed',
  },
  {
    id: 'video-authenticity-detector',
    name: 'Video Authenticity Detector',
    description:
      'A Python-based system for analysing video authenticity using visual, temporal, metadata, and AI-assisted techniques to flag manipulated content.',
    tags: ['Python', 'AI', 'Video Analysis', 'Jupyter'],
    category: 'AI / Python',
    image: asset('projects/video-authenticity.svg'),
    liveUrl: '',
    sourceUrl: 'https://github.com/sumitdhaywar/Video-Authenticity-Detector',
    featured: false,
    status: 'Completed',
  },
  {
    id: 'datamind-ai',
    name: 'DATAMIND AI',
    description:
      'An in-progress AI-powered business data analysis platform. Currently supports CSV/Excel/JSON loading, dataset profiling, missing-value analysis, and automated tests with Pytest.',
    tags: ['Python', 'Pandas', 'NumPy', 'Pytest'],
    category: 'Data Science / ML',
    image: asset('projects/datamind-ai.svg'),
    liveUrl: '',
    sourceUrl: 'https://github.com/sumitdhaywar/Data-Science-Machine-Learning',
    featured: false,
    status: 'In progress',
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  organisation: string;
  location?: string;
  description: string;
  type: 'education' | 'experience' | 'milestone';
};

export const timeline: TimelineItem[] = [
  {
    period: '2024 Ã¢â‚¬â€ Present',
    title: 'Diploma in Artificial Intelligence & Machine Learning',
    organisation: 'CSMSS College of Polytechnic',
    location: 'Chhatrapati Sambhajinagar, Maharashtra',
    description:
      'Pursuing a diploma focused on AI and ML fundamentals, building skills in Python, data analysis, databases, and the foundations of intelligent systems.',
    type: 'education',
  },
  {
    period: 'Ongoing',
    title: 'Data Science & Machine Learning Practice',
    organisation: 'Self-directed learning',
    description:
      'Following a structured 60-study-day program covering data science, statistics, machine learning concepts, and hands-on, industry-oriented exercises.',
    type: 'milestone',
  },
  {
    period: 'Ongoing',
    title: 'Building Real Projects',
    organisation: 'Personal & academic work',
    description:
      'Applying concepts through projects like a networked student management system, a data analysis platform, and a video authenticity detector - learning by building.',
    type: 'milestone',
  },
];

export const stats = [
  { value: 4, suffix: '+', label: 'Public projects', note: 'on GitHub' },
  { value: 5, suffix: '+', label: 'Technologies', note: 'in my toolkit' },
  { value: 60, suffix: '', label: 'Study days', note: 'DS & ML program' },
  { value: 100, suffix: '%', label: 'Commitment', note: 'to keep learning' },
];

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#experience' },
  { label: 'Experience', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

