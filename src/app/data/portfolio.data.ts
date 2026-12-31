import {
  EducationItem,
  ExperienceItem,
  FocusArea,
  NavItem,
  ProfileData,
  ProjectItem,
  SkillGroup,
} from '../core/models/portfolio.models';

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH — Update your personal details & links right here!
 * No HTML template changes are required when updating content.
 * ============================================================================
 */
export const PORTFOLIO_PROFILE: ProfileData = {
  name: 'Aditya Gujar Pasi',
  initials: 'AGP',
  role: 'Frontend Developer | Angular Developer',
  location: 'Jabalpur, Madhya Pradesh, India',
  availability: 'Open to Frontend Roles & Freelance Projects',
  headline: 'Building clean, responsive web interfaces with Angular.',
  summary:
    'BCA student and Frontend Developer with hands-on Angular & Bootstrap internship experience at Crimsons Systems — building clean, responsive web interfaces with a growing interest in Data Analytics and emerging AI technologies.',

  profileImageUrl: 'images/profile.jpg',

  resumeUrl: 'resume.pdf',
  hasResumeFile: true,

  email: 'adityagujar393@gmail.com',
  isEmailPlaceholder: false,

  githubUrl: 'https://github.com/Young-Mind-Sun',
  linkedinUrl: 'https://www.linkedin.com/in/aditya-gujar-pasi-2a2443322',

  // Paste your specific Formspree form endpoint here (NOT the /forms dashboard URL):
  // Inside Formspree -> click your form -> Integration -> copy https://formspree.io/f/xxxxxxxx
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    icon: 'bi-layers',
    title: 'Angular Frontend Development',
    description:
      'Building modular, component-driven web interfaces with clean routing, component integration, and maintainable structure.',
  },
  {
    icon: 'bi-phone',
    title: 'Responsive UI & Usability',
    description:
      'Crafting balanced Bootstrap 5 interfaces that adapt smoothly across mobile, tablet, and desktop screens.',
  },
  {
    icon: 'bi-stars',
    title: 'AI & Data Analytics Interest',
    description:
      'Actively interested in Data Analytics and emerging AI technologies — especially how AI integrates cleanly into modern web apps.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Core Frontend',
    icon: 'bi-code-slash',
    badge: 'Primary',
    description: 'Technologies I actively use for building web applications and UI components.',
    items: ['Angular', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Bootstrap 5', 'Bootstrap Icons'],
  },
  {
    title: 'Frontend Engineering',
    icon: 'bi-diagram-3',
    description: 'Core frontend practices applied during coursework and my internship.',
    items: [
      'UI Development',
      'Angular Components',
      'Responsive Web Design',
      'Routing & Navigation',
      'Component Integration',
      'Frontend Debugging',
    ],
  },
  {
    title: 'Tools & Productivity',
    icon: 'bi-tools',
    description: 'Everyday development workflow, hosting, and office tools.',
    items: ['Angular CLI', 'npm', 'VS Code', 'Git', 'Vercel', 'Microsoft Office'],
  },
  {
    title: 'Interests & Exploring',
    icon: 'bi-compass',
    badge: 'Learning',
    description: 'Areas I am actively exploring alongside frontend development.',
    items: ['Data Analytics', 'Artificial Intelligence', 'Emerging AI Technologies', 'Voice-First UI'],
    subtle: true,
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    role: 'Frontend Web Development Intern',
    company: 'Crimsons Systems',
    period: 'Aug 2026 – Sep 2026',
    location: 'IT Park, Jabalpur',
    projectName: 'PolyGlotAI',
    summary:
      'Contributed to the frontend of PolyGlotAI, an AI-powered multilingual language learning platform built with Angular and Bootstrap.',
    responsibilities: [
      'Developed user interfaces using HTML, CSS, and JavaScript.',
      'Built reusable frontend components using Angular and created responsive layouts with Bootstrap.',
      'Implemented frontend routing and navigation across platform views.',
      'Worked on UI functionality, component integration, and frontend debugging.',
    ],
    technologies: ['Angular', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'St. Aloysius College (Autonomous)',
    period: 'July 2024 – Present · Expected 2027',
    location: 'Jabalpur, Madhya Pradesh',
    score: 'Current Average: 77.25% (first four semesters)',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'polyglot-ai',
    title: 'PolyGlotAI',
    subtitle: 'AI-Powered Multilingual Language Learning Platform',
    status: 'Internship Project',
    featured: true,
    role: 'Frontend Web Development Intern · Crimsons Systems',
    summary:
      'An AI-powered multilingual platform designed to help learners practice languages naturally through interactive voice and text experiences.',
    details:
      'During my internship at Crimsons Systems, I worked on the frontend UI of PolyGlotAI using Angular, HTML, CSS, JavaScript, and Bootstrap — focusing on clean layouts, reusable components, responsive design, routing, component integration, and frontend functionality.',
    highlights: [
      'Responsive landing page and voice-chat workspace designed with a calm dark-mode aesthetic.',
      'Reusable Angular UI components for conversation bubbles, controls, navigation, and session views.',
      'Client-side routing connecting public pages and the interactive chat workspace.',
      'Language workspace interface featuring transcript view, subtitles toggle, and learner progress card.',
    ],
    technologies: ['Angular', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    screenshots: [
      {
        src: 'images/polyglot-landing.jpg',
        alt: 'PolyGlotAI landing page showing hero section and voice chat entry point',
        caption: 'Landing Page — Hero section, voice interaction prompt, and primary call-to-action.',
        cropBottom: true,
      },
      {
        src: 'images/polyglot-chat-active.jpg',
        alt: 'PolyGlotAI active voice chat workspace with transcript and voice orb',
        caption: 'Active Voice Workspace — AI greeting, transcript panel, subtitles toggle, and voice orb.',
      },
      {
        src: 'images/polyglot-chat-idle.jpg',
        alt: 'PolyGlotAI empty voice chat state ready for user speech',
        caption: 'Voice Chat Ready State — Clean layout guiding users to start speaking or select a prompt.',
      },
      {
        src: 'images/polyglot-snippet.jpg',
        alt: 'PolyGlotAI multilingual conversation translation bubbles',
        caption: 'Multilingual Conversation UI — Side-by-side translation snippets inside chat messages.',
      },
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'angular-voice-assistant',
    title: 'Angular Voice Assistant / Language Learning',
    subtitle: 'Ongoing Frontend Exploration',
    status: 'In Progress',
    featured: false,
    role: 'Personal Learning & Development Project',
    summary:
      'An ongoing Angular project exploring voice-assistant interface patterns, guided language learning workflows, and responsive UI architecture.',
    details:
      'Currently being iterated on as an ongoing workspace project. The focus is on practicing modular Angular architecture, reusable interactive components, and designing clean interfaces tailored for AI-assisted language learning.',
    highlights: [
      'Structuring features into modular, maintainable Angular components.',
      'Exploring voice-first interaction states (ready, listening, responding).',
      'Refining responsive layouts for mobile and desktop usability.',
    ],
    technologies: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
    screenshots: [],
    githubUrl: '',
    liveUrl: '',
  },
];
