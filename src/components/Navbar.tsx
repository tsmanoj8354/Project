import React, { useState, useEffect } from 'react';
import { usePortfolio, THEME_PRESETS } from '../context/PortfolioContext';
import { Sparkles, FileText, Settings, Palette, Menu, X, Check, RefreshCw } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    profile,
    theme,
    setTheme,
    isEditMode,
    toggleEditMode,
    setIsAiAssistantOpen,
    setIsResumeModalOpen,
    setIsProfileEditorOpen,
    resetToDefaults
  } = usePortfolio();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/85 backdrop-blur-md border-b border-slate-800 shadow-xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a id="brand-link" href="#" className="flex items-center gap-2 group">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${theme.gradient} flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform`}>
            {profile.name.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-100 tracking-tight text-base sm:text-lg group-hover:text-indigo-400 transition-colors">
              {profile.name}
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline">
              {profile.title.split('&')[0]}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              id={`nav-${link.name.toLowerCase()}`}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors py-1 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Theme Switcher */}
          <div className="relative">
            <button
              id="theme-toggle-btn"
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-medium"
              title="Change Theme Palette"
            >
              <Palette className="w-4 h-4 text-indigo-400" />
              <span className="hidden xl:inline">{theme.name}</span>
            </button>

            {themeDropdownOpen && (
              <div
                id="theme-dropdown-menu"
                className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-800 border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2"
              >
                <div className="text-xs font-semibold text-slate-400 px-2 py-1 mb-1">
                  Color Themes
                </div>
                {THEME_PRESETS.map((t) => (
                  <button
                    key={t.id}
                    id={`theme-option-${t.id}`}
                    onClick={() => {
                      setTheme(t);
                      setThemeDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      theme.id === t.id
                        ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                        : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: t.primaryColor }}
                      />
                      {t.name}
                    </div>
                    {theme.id === t.id && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AI Recruiter Assistant Button */}
          <button
            id="ai-assistant-btn"
            onClick={() => setIsAiAssistantOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-4 h-4 animate-pulse text-amber-300" />
            <span>AI Recruiter Chat</span>
          </button>

          {/* View / Download Resume */}
          <button
            id="resume-btn"
            onClick={() => setIsResumeModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-medium transition-colors"
          >
            <FileText className="w-4 h-4 text-slate-400" />
            <span>Resume</span>
          </button>

          {/* Edit Profile & Portfolio Controls */}
          <button
            id="edit-profile-btn"
            onClick={() => setIsProfileEditorOpen(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
              isEditMode
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-slate-300'
            }`}
            title="Edit Portfolio Profile & Data"
          >
            <Settings className="w-4 h-4 text-amber-400" />
            <span>Edit Portfolio</span>
          </button>

          {/* Reset to defaults if modified */}
          <button
            id="reset-portfolio-btn"
            onClick={resetToDefaults}
            className="p-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-red-400 transition-colors"
            title="Reset Portfolio Data to Defaults"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            id="mobile-ai-assistant-btn"
            onClick={() => setIsAiAssistantOpen(true)}
            className="p-2 rounded-lg bg-indigo-600 text-white text-xs flex items-center gap-1"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-3">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white py-2 text-sm font-medium border-b border-slate-800/60"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setIsResumeModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => {
                setIsProfileEditorOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-medium"
            >
              <Settings className="w-4 h-4" />
              <span>Edit Info</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
