import React, { createContext, useContext, useState, useEffect } from 'react';
import { Profile, Project, SkillCategory, Experience, Education, Testimonial, ThemeConfig } from '../types';
import { defaultProfile, defaultProjects, defaultSkillCategories, defaultExperiences, defaultEducations, defaultTestimonials } from '../data/defaultPortfolio';

export const THEME_PRESETS: ThemeConfig[] = [
  {
    id: 'slate-indigo',
    name: 'Slate & Indigo',
    primaryColor: '#6366f1',
    accentBg: 'bg-indigo-600 dark:bg-indigo-500',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    gradient: 'from-indigo-600 via-purple-600 to-pink-500',
    mode: 'dark'
  },
  {
    id: 'emerald-tech',
    name: 'Emerald Cyber',
    primaryColor: '#10b981',
    accentBg: 'bg-emerald-600 dark:bg-emerald-500',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-500',
    mode: 'dark'
  },
  {
    id: 'amber-sunset',
    name: 'Amber Glow',
    primaryColor: '#f59e0b',
    accentBg: 'bg-amber-600 dark:bg-amber-500',
    accentText: 'text-amber-600 dark:text-amber-400',
    gradient: 'from-amber-500 via-orange-600 to-rose-500',
    mode: 'dark'
  },
  {
    id: 'obsidian-cyber',
    name: 'Obsidian Minimal',
    primaryColor: '#3b82f6',
    accentBg: 'bg-blue-600 dark:bg-blue-500',
    accentText: 'text-blue-600 dark:text-blue-400',
    gradient: 'from-blue-600 via-indigo-600 to-violet-600',
    mode: 'dark'
  }
];

interface PortfolioContextType {
  profile: Profile;
  projects: Project[];
  skillCategories: SkillCategory[];
  experiences: Experience[];
  educations: Education[];
  testimonials: Testimonial[];
  theme: ThemeConfig;
  isEditMode: boolean;
  selectedProject: Project | null;
  isAiAssistantOpen: boolean;
  isResumeModalOpen: boolean;
  isProfileEditorOpen: boolean;
  
  // Actions
  updateProfile: (updated: Partial<Profile>) => void;
  addProject: (newProject: Omit<Project, 'id'>) => void;
  updateProject: (id: string, updated: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setTheme: (theme: ThemeConfig) => void;
  toggleEditMode: () => void;
  setSelectedProject: (proj: Project | null) => void;
  setIsAiAssistantOpen: (open: boolean) => void;
  setIsResumeModalOpen: (open: boolean) => void;
  setIsProfileEditorOpen: (open: boolean) => void;
  resetToDefaults: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<Profile>(() => {
    const saved = localStorage.getItem('portfolio_profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('portfolio_projects');
    return saved ? JSON.parse(saved) : defaultProjects;
  });

  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(() => {
    const saved = localStorage.getItem('portfolio_skills');
    return saved ? JSON.parse(saved) : defaultSkillCategories;
  });

  const [experiences, setExperiences] = useState<Experience[]>(() => {
    const saved = localStorage.getItem('portfolio_experiences');
    return saved ? JSON.parse(saved) : defaultExperiences;
  });

  const [educations, setEducations] = useState<Education[]>(() => {
    const saved = localStorage.getItem('portfolio_educations');
    return saved ? JSON.parse(saved) : defaultEducations;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('portfolio_testimonials');
    return saved ? JSON.parse(saved) : defaultTestimonials;
  });

  const [theme, setThemeState] = useState<ThemeConfig>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved ? JSON.parse(saved) : THEME_PRESETS[0];
  });

  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState<boolean>(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [isProfileEditorOpen, setIsProfileEditorOpen] = useState<boolean>(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('portfolio_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('portfolio_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('portfolio_skills', JSON.stringify(skillCategories));
  }, [skillCategories]);

  useEffect(() => {
    localStorage.setItem('portfolio_experiences', JSON.stringify(experiences));
  }, [experiences]);

  useEffect(() => {
    localStorage.setItem('portfolio_theme', JSON.stringify(theme));
  }, [theme]);

  const updateProfile = (updated: Partial<Profile>) => {
    setProfile(prev => ({ ...prev, ...updated }));
  };

  const addProject = (newProjectData: Omit<Project, 'id'>) => {
    const newProj: Project = {
      ...newProjectData,
      id: `proj-${Date.now()}`
    };
    setProjects(prev => [newProj, ...prev]);
  };

  const updateProject = (id: string, updated: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const setTheme = (newTheme: ThemeConfig) => {
    setThemeState(newTheme);
  };

  const toggleEditMode = () => {
    setIsEditMode(prev => !prev);
  };

  const resetToDefaults = () => {
    if (window.confirm("Reset all portfolio data to default settings? Your custom edits will be cleared.")) {
      setProfile(defaultProfile);
      setProjects(defaultProjects);
      setSkillCategories(defaultSkillCategories);
      setExperiences(defaultExperiences);
      setEducations(defaultEducations);
      setTestimonials(defaultTestimonials);
      setThemeState(THEME_PRESETS[0]);
      localStorage.clear();
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        projects,
        skillCategories,
        experiences,
        educations,
        testimonials,
        theme,
        isEditMode,
        selectedProject,
        isAiAssistantOpen,
        isResumeModalOpen,
        isProfileEditorOpen,
        updateProfile,
        addProject,
        updateProject,
        deleteProject,
        setTheme,
        toggleEditMode,
        setSelectedProject,
        setIsAiAssistantOpen,
        setIsResumeModalOpen,
        setIsProfileEditorOpen,
        resetToDefaults,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
