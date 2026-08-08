import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { X, Printer, Download, Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const ResumeViewModal: React.FC = () => {
  const { isResumeModalOpen, setIsResumeModalOpen, profile, projects, skillCategories, experiences, educations } = usePortfolio();

  if (!isResumeModalOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in"
      onClick={() => setIsResumeModalOpen(false)}
    >
      <div
        id="resume-modal-card"
        className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative text-slate-100 my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-white text-base">Executive Curriculum Vitae</h3>
            <span className="text-xs text-slate-400">({profile.name})</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Download PDF</span>
            </button>

            <button
              onClick={() => setIsResumeModalOpen(false)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet (Styled for clean display & print) */}
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-slate-950 text-slate-200 space-y-6 font-sans print-sheet">
          
          {/* Header */}
          <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">{profile.name}</h1>
              <p className="text-base font-semibold text-indigo-400 mt-0.5">{profile.title}</p>
              <p className="text-xs text-slate-400 mt-2 max-w-xl">{profile.tagline}</p>
            </div>

            <div className="text-xs text-slate-400 space-y-1 sm:text-right font-mono">
              <div>{profile.location}</div>
              <div>{profile.email}</div>
              <div>{profile.phone}</div>
              <div>{profile.website}</div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
              Executive Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {profile.bio}
            </p>
          </div>

          {/* Skills Overview */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
              Core Skills & Tech Stack
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.name} className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <span className="font-bold text-slate-200 block mb-1">{cat.name}:</span>
                  <span className="text-slate-400">
                    {cat.skills.map((s) => s.name).join(' • ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Work History */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
              Work Experience
            </h2>
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>{exp.role} — <span className="text-indigo-300">{exp.company}</span></span>
                  <span className="text-slate-400 font-mono text-xs">{exp.startDate} - {exp.endDate}</span>
                </div>
                <div className="text-slate-400 text-xs italic">{exp.location}</div>
                <ul className="list-disc list-inside space-y-1 text-slate-300 text-xs pl-1">
                  {exp.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Key Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {projects.slice(0, 4).map((p) => (
                <div key={p.id} className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                  <div className="font-bold text-white">{p.title}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{p.description}</div>
                  <div className="text-[10px] text-indigo-300 font-mono mt-1">{p.tags.join(', ')}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
              Education
            </h2>
            {educations.map((edu) => (
              <div key={edu.id} className="text-xs flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">{edu.degree}</span>
                  <span className="text-slate-400"> — {edu.institution}</span>
                </div>
                <span className="text-slate-400 font-mono">{edu.year}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};
