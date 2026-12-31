export type ThemeMode = 'dark' | 'light';

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  location: string;
  availability: string;
  headline: string;
  summary: string;
  profileImageUrl: string;
  resumeUrl: string;
  hasResumeFile: boolean;
  email: string;
  isEmailPlaceholder: boolean;
  githubUrl: string;
  linkedinUrl: string;
  formspreeEndpoint: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface FocusArea {
  icon: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  badge?: string;
  description: string;
  items: string[];
  subtle?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  projectName: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  score: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  cropBottom?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'Internship Project' | 'In Progress';
  featured: boolean;
  role: string;
  summary: string;
  details: string;
  highlights: string[];
  technologies: string[];
  screenshots: ProjectScreenshot[];
  githubUrl: string;
  liveUrl: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactSubmitResult =
  | { status: 'sent' }
  | { status: 'unconfigured' }
  | { status: 'error'; message: string };
