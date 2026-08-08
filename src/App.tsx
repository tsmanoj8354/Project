import React from 'react';
import { PortfolioProvider } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { ResumeViewModal } from './components/ResumeViewModal';
import { ProfileEditorModal } from './components/ProfileEditorModal';

export default function App() {
  return (
    <PortfolioProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
        {/* Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          <HeroSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceTimeline />
          <TestimonialsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Modals & Overlay Drawers */}
        <ProjectDetailModal />
        <AiAssistantModal />
        <ResumeViewModal />
        <ProfileEditorModal />
      </div>
    </PortfolioProvider>
  );
}
