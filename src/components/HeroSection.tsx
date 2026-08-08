import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Sparkles, ArrowRight, Github, Linkedin, Twitter, Mail, MapPin, CheckCircle, Award, Code2, Briefcase } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { profile, theme, setIsAiAssistantOpen, setIsResumeModalOpen, setIsProfileEditorOpen } = usePortfolio();

  return (
    <section id="about" className="relative pt-32 pb-20 overflow-hidden bg-slate-950 text-slate-100">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy (Col 1-7) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-300 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Senior Roles & AI Consulting</span>
            </div>

            {/* Name & Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                Hi, I'm <span className={`bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent`}>{profile.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300">
                {profile.title}
              </p>
            </div>

            {/* Bio & Tagline */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {profile.tagline}
            </p>

            {/* Location & Contact Meta */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-slate-400 pt-1">
              <span className="flex items-center gap-1.5 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {profile.location}
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
                <Mail className="w-3.5 h-3.5 text-pink-400" />
                {profile.email}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
              <a
                id="hero-explore-work-btn"
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all hover:scale-105 active:scale-95"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-ai-assistant-btn"
                onClick={() => setIsAiAssistantOpen(true)}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white font-medium text-sm transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>Ask AI Recruiter</span>
              </button>

              <button
                id="hero-resume-btn"
                onClick={() => setIsResumeModalOpen(true)}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-sm font-medium transition-colors"
              >
                <span>View CV</span>
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-3 text-slate-400">
              <span className="text-xs uppercase font-semibold text-slate-500 tracking-wider">Connect:</span>
              <a
                id="social-github"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 hover:text-white border border-slate-800 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                id="social-linkedin"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 hover:text-indigo-400 border border-slate-800 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                id="social-twitter"
                href={profile.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 hover:text-sky-400 border border-slate-800 transition-colors"
                title="Twitter/X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Hero Avatar & Quick Metrics Card (Col 8-12) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            
            {/* Avatar Frame with Glowing Ring */}
            <div className="relative group cursor-pointer" onClick={() => setIsProfileEditorOpen(true)}>
              <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-tr ${theme.gradient} opacity-70 blur-xl group-hover:opacity-100 transition duration-500`} />
              
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden border-2 border-slate-700 bg-slate-900 shadow-2xl">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 right-3 p-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800 text-center text-xs text-slate-300 font-medium">
                  Click to Customize Profile
                </div>
              </div>

              {/* Floating Badge 1: Experience */}
              <div className="absolute -bottom-4 -left-6 bg-slate-900/95 border border-slate-800 shadow-xl px-4 py-2.5 rounded-2xl flex items-center gap-3 backdrop-blur-md">
                <div className="w-9 h-9 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/30">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Experience</div>
                  <div className="text-sm font-bold text-white">{profile.yearsOfExperience}+ Years</div>
                </div>
              </div>

              {/* Floating Badge 2: Projects */}
              <div className="absolute -top-4 -right-4 bg-slate-900/95 border border-slate-800 shadow-xl px-4 py-2.5 rounded-2xl flex items-center gap-3 backdrop-blur-md">
                <div className="w-9 h-9 rounded-xl bg-pink-600/20 text-pink-400 flex items-center justify-center font-bold text-sm border border-pink-500/30">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Projects Built</div>
                  <div className="text-sm font-bold text-white">{profile.projectsCompleted}+ Standard</div>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar below Avatar */}
            <div className="mt-10 grid grid-cols-3 gap-4 w-full max-w-md bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 text-center backdrop-blur-sm">
              <div>
                <div className="text-lg sm:text-xl font-bold text-indigo-400">{profile.yearsOfExperience}+</div>
                <div className="text-[11px] text-slate-400">Years Exp.</div>
              </div>
              <div className="border-x border-slate-800">
                <div className="text-lg sm:text-xl font-bold text-pink-400">{profile.projectsCompleted}+</div>
                <div className="text-[11px] text-slate-400">Projects</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-emerald-400">{profile.clientsSatisfied}+</div>
                <div className="text-[11px] text-slate-400">Happy Clients</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
