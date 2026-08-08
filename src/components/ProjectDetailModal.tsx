import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { X, ExternalLink, Github, CheckCircle2, Cpu, BarChart2, Layers } from 'lucide-react';

export const ProjectDetailModal: React.FC = () => {
  const { selectedProject, setSelectedProject } = usePortfolio();

  if (!selectedProject) return null;

  return (
    <div
      id="project-detail-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in"
      onClick={() => setSelectedProject(null)}
    >
      <div
        id="project-detail-modal-card"
        className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl my-8 relative text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="relative h-64 sm:h-72 bg-slate-800">
          <img
            src={selectedProject.imageUrl}
            alt={selectedProject.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          {/* Close Button */}
          <button
            id="modal-close-btn"
            onClick={() => setSelectedProject(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title Overlay */}
          <div className="absolute bottom-6 left-6 right-6 space-y-1">
            <span className="px-3 py-1 rounded-md bg-indigo-600/90 text-white text-xs font-semibold">
              {selectedProject.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              {selectedProject.title}
            </h2>
            <p className="text-indigo-300 text-sm font-medium">
              {selectedProject.subtitle}
            </p>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Metrics Highlights Bar */}
          {selectedProject.metrics && selectedProject.metrics.length > 0 && (
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selectedProject.metrics.map((m, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-semibold text-slate-200">{m}</span>
                </div>
              ))}
            </div>
          )}

          {/* Full Details & Overview */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Project Overview</span>
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {selectedProject.fullDetails || selectedProject.description}
            </p>
          </div>

          {/* Architecture Notes */}
          {selectedProject.architectureNotes && (
            <div className="space-y-2 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                <span>Architecture & System Design</span>
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-mono leading-relaxed">
                {selectedProject.architectureNotes}
              </p>
            </div>
          )}

          {/* Key Features List */}
          {selectedProject.keyFeatures && selectedProject.keyFeatures.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Key Features & Engineering Highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Tech Stack Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={selectedProject.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-md"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-medium transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
