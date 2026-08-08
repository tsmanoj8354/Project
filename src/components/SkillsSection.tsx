import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Cpu, Code, Database, Terminal, ShieldCheck, Sparkles, Star } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { skillCategories } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const getCategoryIcon = (categoryName: string) => {
    if (categoryName.toLowerCase().includes('frontend')) return <Code className="w-5 h-5 text-indigo-400" />;
    if (categoryName.toLowerCase().includes('backend')) return <Database className="w-5 h-5 text-emerald-400" />;
    if (categoryName.toLowerCase().includes('ai')) return <Cpu className="w-5 h-5 text-pink-400" />;
    return <Terminal className="w-5 h-5 text-amber-400" />;
  };

  const filteredCategories = selectedCategory === 'All'
    ? skillCategories
    : skillCategories.filter((cat) => cat.name === selectedCategory);

  return (
    <section id="skills" className="py-20 bg-slate-950 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Core Competencies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Engineered with modern frameworks, type-safe architectures, distributed data stores, and server-side AI integrations.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === 'All'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              All Skills
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat.name
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((cat) => (
            <div
              key={cat.name}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 hover:border-slate-700 transition-colors"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700">
                  {getCategoryIcon(cat.name)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {cat.skills.length} Specialized Technologies
                  </p>
                </div>
              </div>

              {/* Skill Bars */}
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-slate-200 flex items-center gap-1.5">
                        {skill.highlight && (
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        )}
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 font-mono text-[11px]">
                          {skill.years} yrs
                        </span>
                        <span className="text-indigo-400 font-bold font-mono">
                          {skill.level}%
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden relative">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
