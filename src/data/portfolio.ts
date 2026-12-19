import medicineReminderImg from '../assets/images/project_medicine_reminder_1797694955413.jpg';
import motorMaintenanceImg from '../assets/images/project_motor_maintenance_1797694955248.jpg';
import portfolioWebsiteImg from '../assets/images/project_portfolio_website_1797694954902.jpg';

export type SkillCategory = 'Programming' | 'Hardware & PCB' | 'Simulation & Tools';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: number;
  detail: string;
  iconKey:
    | 'terminal'
    | 'cpu'
    | 'coffee'
    | 'braces'
    | 'layers'
    | 'circuit'
    | 'activity'
    | 'git'
    | 'wrench';
}

export type ProjectVisualKey = 'medicine-reminder' | 'motor-maintenance' | 'portfolio-website';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Embedded & IoT' | 'EV & AI' | 'Web';
  year: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  visualKey: ProjectVisualKey;
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface TimelineItem {
  id: string;
  type: 'Education' | 'Experience' | 'Internship' | 'Certification';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  iconKey: 'mail' | 'github' | 'linkedin';
}

/**
 * Edit this single file to customize every name, bio paragraph,
 * skill, project, timeline milestone, and social link across the site.
 */
export const PORTFOLIO_PROFILE = {
  fullName: 'Goutham Krishnan K',
  shortName: 'Goutham',
  monogram: 'GK',
  institution: 'TKM College of Engineering',
  degree: 'B.Tech in Electrical and Computer Engineering',
  location: 'Kollam, Kerala, India',
  email: 'gouthamkrishnan2006@gmail.com',
  githubUrl: 'https://github.com/gouthamkrishnank',
  tagline:
    'Building intelligent systems where electric mobility, hardware, and software meet.',
  heroHeadingPrefix: "Hi, I'm",
  heroSubtitle:
    "I'm an electrical and computer engineering student at TKM College of Engineering passionate about building amazing digital experiences.",
  heroIntro:
    'Focused on electric vehicle engineering, artificial intelligence, embedded systems, and clean digital products. I enjoy turning complex engineering problems into practical, reliable solutions.',
  availabilityNote: 'Open to internships, research collaborations, and engineering conversations',
  aboutParagraphs: [
    'I am an Electrical and Computer Engineering undergraduate at TKM College of Engineering who enjoys working at the intersection of circuits, embedded hardware, and software. As a quick learner with strong problem-solving instincts and clear communication skills, I like moving smoothly from theoretical concepts to working prototypes.',
    'My core technical focus spans Python, Embedded C, Java, C++, semiconductor fundamentals, PCB design, MATLAB (Simulink), Git & GitHub, and hands-on embedded debugging tools.',
    'Looking ahead, my main areas of interest are Electric Vehicles (EV) and Artificial Intelligence (AI) — combining power and hardware intuition with data-driven software engineering.',
  ],
  heroDisciplines: [
    { label: 'Focus Area', value: 'Electric Vehicles & AI' },
    { label: 'Programming', value: 'Python · Embedded C · Java · C++' },
    { label: 'Hardware', value: 'Semiconductors & PCB Design' },
    { label: 'Simulation', value: 'MATLAB & Embedded Tools' },
  ],
  coreStrengths: [
    {
      title: 'Problem Solving',
      description: 'Breaking ambiguous technical challenges into testable, first-principles steps.',
    },
    {
      title: 'Clear Communication',
      description: 'Translating circuit models, code decisions, and project outcomes across teams.',
    },
    {
      title: 'Quick Learner',
      description: 'Picking up new frameworks, simulation toolboxes, and hardware concepts rapidly.',
    },
    {
      title: 'Systems Thinking',
      description: 'Connecting semiconductor physics, embedded control, and software into one product.',
    },
  ],
  aboutHighlights: [
    { label: 'Degree', value: 'B.Tech — ELC, TKMCE' },
    { label: 'Primary Interests', value: 'EV Systems & Applied AI' },
    { label: 'Languages', value: 'English · Malayalam' },
    { label: 'Location', value: 'Kollam, Kerala' },
  ],
  cvSummary: {
    objective:
      'Electrical and Computer Engineering student at TKM College of Engineering focused on Electric Vehicles (EV), Artificial Intelligence, Python, Embedded C, Java, C++, semiconductors, PCB design, and MATLAB/Simulink.',
    educationLine: 'B.Tech in Electrical and Computer Engineering — TKM College of Engineering, Kollam',
    educationPeriod: '2024 – 2028 (Expected)',
    skillsSummary: [
      'Programming: Python, Embedded C, Java, C++',
      'Hardware & Electronics: Semiconductor Fundamentals, PCB Design, Embedded Tools',
      'Simulation & Workflow: MATLAB (Simulink), Git & GitHub',
      'Strengths: Problem Solving, Communication, Rapid Learning, Team Collaboration',
    ],
  },
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming',
  'Hardware & PCB',
  'Simulation & Tools',
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Programming',
    level: 88,
    detail: 'Data analysis, scripting, machine learning prototyping, and automation.',
    iconKey: 'terminal',
  },
  {
    name: 'Embedded C',
    category: 'Programming',
    level: 82,
    detail: 'Microcontroller firmware, sensor interfacing, timers, and hardware control.',
    iconKey: 'cpu',
  },
  {
    name: 'Java',
    category: 'Programming',
    level: 78,
    detail: 'Object-oriented programming, clean data structures, and algorithmic problem solving.',
    iconKey: 'coffee',
  },
  {
    name: 'C++',
    category: 'Programming',
    level: 80,
    detail: 'Performance-focused logic, STL workflows, and structured engineering code.',
    iconKey: 'braces',
  },
  {
    name: 'Semiconductor',
    category: 'Hardware & PCB',
    level: 80,
    detail: 'Diodes, BJTs, MOSFETs, switching characteristics, and device fundamentals.',
    iconKey: 'layers',
  },
  {
    name: 'PCB Design',
    category: 'Hardware & PCB',
    level: 78,
    detail: 'Schematic capture, board layout routing, footprint selection, and prototyping.',
    iconKey: 'circuit',
  },
  {
    name: 'MATLAB',
    category: 'Simulation & Tools',
    level: 84,
    detail: 'Numerical computing, signal analysis, and Simulink dynamic system modeling.',
    iconKey: 'activity',
  },
  {
    name: 'Git & GitHub',
    category: 'Simulation & Tools',
    level: 83,
    detail: 'Version control, branching workflows, collaboration, and project documentation.',
    iconKey: 'git',
  },
  {
    name: 'Embedded Tools',
    category: 'Simulation & Tools',
    level: 79,
    detail: 'Oscilloscopes, multimeters, serial monitors, programmers, and lab debugging.',
    iconKey: 'wrench',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'medicine-reminder',
    title: 'Medicine Reminder',
    category: 'Embedded & IoT',
    year: '2025',
    summary:
      'A reliable embedded medicine reminder system designed to alert users on schedule and help prevent missed doses through timed audio and visual notifications.',
    description:
      'Built to support daily medication adherence with simple, dependable hardware timing logic. The system schedules multiple daily dose intervals, triggers clear buzzer/LED alerts at the right time, and provides a straightforward reset/acknowledge flow.',
    highlights: [
      'Accurate real-time scheduling logic for multiple daily medication reminders.',
      'Clear audio buzzer and visual indicator alerts with simple button acknowledgement.',
      'Designed around low-power embedded components suitable for compact enclosure builds.',
    ],
    technologies: ['Embedded C', 'Microcontroller', 'PCB Design', 'Embedded Tools'],
    visualKey: 'medicine-reminder',
    image: medicineReminderImg,
    imageAlt: 'Sleek matte-black smart embedded medicine reminder box with glowing blue edge on dark slate',
    githubUrl: 'https://github.com/gouthamkrishnank',
    liveDemoUrl: '#contact',
  },
  {
    id: 'predictive-maintenance-motor',
    title: 'Predictive Maintenance in Electric Motor',
    category: 'EV & AI',
    year: '2026',
    summary:
      'Data-driven condition monitoring project analyzing electric motor signals to detect early fault patterns before unexpected breakdowns occur.',
    description:
      'An engineering project combining electrical motor fundamentals with Python and MATLAB/Simulink analysis. Tracks operating trends such as vibration, current, and temperature signatures to flag abnormal behavior early and reduce downtime.',
    highlights: [
      'Feature extraction and trend analysis across motor vibration and electrical signals.',
      'Anomaly detection pipeline in Python paired with MATLAB simulation validation.',
      'Focused on improving electric motor reliability and extending EV drivetrain health.',
    ],
    technologies: ['Python', 'MATLAB', 'Simulink', 'Semiconductor', 'Embedded Tools'],
    visualKey: 'motor-maintenance',
    image: motorMaintenanceImg,
    imageAlt: 'Electric motor stator and rotor assembly with gleaming copper windings under violet rim light',
    githubUrl: 'https://github.com/gouthamkrishnank',
    liveDemoUrl: '#contact',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    category: 'Web',
    year: '2026',
    summary:
      'A modern, dark-themed personal engineering portfolio featuring an iconic GK intro animation, responsive layouts, downloadable PDF CV, and clean direct links.',
    description:
      'Designed and built to showcase my electrical and computer engineering journey, core hardware/software skills, and projects in a clean, minimal, accessible interface with bold motion choreography.',
    highlights: [
      'Iconic animated GK monogram intro preloader and typewriter hero entrance respecting reduced motion.',
      'Interactive skill and project filtering, accessible detail modals, and live PDF CV download.',
      'Constellation ambient backdrop, modern cursor halo, and smooth scroll-linked animations.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Git & GitHub'],
    visualKey: 'portfolio-website',
    image: portfolioWebsiteImg,
    imageAlt: 'Matte-black aluminum laptop glowing with royal-blue and violet abstract web layout on dark desk',
    githubUrl: 'https://github.com/gouthamkrishnank',
    liveDemoUrl: '#home',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'tkmce-btech',
    type: 'Education',
    title: 'B.Tech in Electrical and Computer Engineering',
    organization: 'TKM College of Engineering',
    location: 'Kollam, Kerala',
    period: '2024 – 2028 (Expected)',
    description:
      'Pursuing interdisciplinary coursework combining electrical machines, semiconductor devices, digital electronics, programming, and intelligent systems.',
    highlights: [
      'Active focus on Electric Vehicle architecture, embedded computation, and applied AI.',
      'Hands-on lab work spanning PCB prototyping, MATLAB/Simulink, Embedded C, Java, and C++.',
    ],
  },
  {
    id: 'ev-ai-club',
    type: 'Experience',
    title: 'Student Engineer & Technical Contributor (Editable)',
    organization: 'Campus Technical Societies & Project Teams',
    location: 'TKMCE, Kollam',
    period: '2025 – Present',
    description:
      'Collaborating with peers on student engineering initiatives, peer study sessions, and hardware-software prototypes.',
    highlights: [
      'Contributed Python scripts, embedded firmware, and circuit debugging for team builds.',
      'Supported documentation, technical presentations, and troubleshooting across lab sessions.',
    ],
  },
  {
    id: 'internship-placeholder',
    type: 'Internship',
    title: 'EV Systems / Embedded Software Intern (Customize)',
    organization: 'Target Role — Open for Opportunities',
    location: 'Hybrid / On-site',
    period: 'Summer 2026',
    description:
      'Sample slot ready for your internship experience. Currently seeking hands-on summer roles in Electric Vehicle powertrains, PCB/embedded engineering, or applied AI.',
    highlights: [
      'Replace this entry in src/data/portfolio.ts as soon as you complete an internship.',
      'Prepared to contribute Python tooling, Embedded C/C++ firmware, Java, and MATLAB modeling.',
    ],
  },
  {
    id: 'certifications',
    type: 'Certification',
    title: 'MATLAB, Python & Semiconductor Milestones (Editable)',
    organization: 'Self-Directed Learning & Coursework',
    location: 'Online & Campus Workshops',
    period: '2024 – 2026',
    description:
      'Continuous skill-building across engineering simulation tools, embedded programming, and foundational electronics.',
    highlights: [
      'MATLAB & Simulink Onramp — dynamic system modeling and simulation workflows.',
      'Python, Java & C++ Programming — problem solving, algorithms, and applied AI foundations.',
      'Semiconductor Devices & PCB Design — MOSFET fundamentals and schematic-to-board flow.',
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Email',
    href: 'mailto:gouthamkrishnan2006@gmail.com',
    handle: 'gouthamkrishnan2006@gmail.com',
    iconKey: 'mail',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/gouthamkrishnank',
    handle: 'github.com/gouthamkrishnank',
    iconKey: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/goutham-krishnan-k-68b41a373/',
    handle: 'linkedin.com/in/goutham-krishnan-k-68b41a373',
    iconKey: 'linkedin',
  },
];
