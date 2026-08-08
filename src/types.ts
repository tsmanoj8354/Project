export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
  bio: string;
  aboutLong: string;
  avatarUrl: string;
  availableForWork: boolean;
  yearsOfExperience: number;
  projectsCompleted: number;
  clientsSatisfied: number;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDetails: string;
  category: 'Fullstack' | 'AI & ML' | 'Frontend' | 'Backend' | 'Mobile';
  tags: string[];
  imageUrl: string;
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
  metrics: string[];
  architectureNotes?: string;
  keyFeatures: string[];
  date: string;
}

export interface SkillCategory {
  name: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    iconName?: string;
    years: number;
    highlight?: boolean;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  startDate: string;
  endDate: string; // or 'Present'
  type: 'Full-time' | 'Contract' | 'Co-Founder' | 'Consultant';
  highlights: string[];
  skillsUsed: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  description: string;
  honors?: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorTitle: string;
  authorCompany: string;
  authorAvatar: string;
  content: string;
  rating: number;
  relationship: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  primaryColor: string;
  accentBg: string;
  accentText: string;
  gradient: string;
  mode: 'dark' | 'light';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
