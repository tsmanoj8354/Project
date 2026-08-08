import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowUp, Github, Linkedin, Twitter, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const { profile, theme } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${theme.gradient} flex items-center justify-center text-white font-bold text-sm shadow`}>
              {profile.name.charAt(0)}
            </div>
            <div>
              <div className="font-bold text-white text-sm">{profile.name}</div>
              <div className="text-xs text-slate-500">© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex items-center gap-6 text-xs font-medium text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Back to top button */}
          <button
            id="back-to-top-btn"
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors flex items-center gap-2 text-xs font-medium"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-indigo-400" />
          </button>

        </div>
      </div>
    </footer>
  );
};
