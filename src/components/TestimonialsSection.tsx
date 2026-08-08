import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Quote, Star, Plus, User, MessageSquare } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = usePortfolio();

  const [isAdding, setIsAdding] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [authorTitle, setAuthorTitle] = useState('');
  const [authorCompany, setAuthorCompany] = useState('');
  const [content, setContent] = useState('');
  const [customList, setCustomList] = useState(testimonials);

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !content) return;

    const newTestimonial = {
      id: `test-${Date.now()}`,
      authorName,
      authorTitle: authorTitle || 'Engineering Manager',
      authorCompany: authorCompany || 'Tech Corp',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      content,
      rating: 5,
      relationship: 'Colleague'
    };

    setCustomList([newTestimonial, ...customList]);
    setAuthorName('');
    setAuthorTitle('');
    setAuthorCompany('');
    setContent('');
    setIsAdding(false);
  };

  return (
    <section id="testimonials" className="py-20 bg-slate-950 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Quote className="w-3.5 h-3.5" />
              <span>Recommendations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Endorsements & Feedback
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              What leaders, founders, and engineering peers say about my work and collaboration style.
            </p>
          </div>

          <button
            id="add-endorsement-btn"
            onClick={() => setIsAdding(!isAdding)}
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all"
          >
            <Plus className="w-4 h-4 text-indigo-400" />
            <span>{isAdding ? 'Cancel' : 'Leave Recommendation'}</span>
          </button>
        </div>

        {/* Add Recommendation Form */}
        {isAdding && (
          <div id="testimonial-form-container" className="mb-10 p-6 rounded-2xl bg-slate-900 border border-slate-700 shadow-xl animate-in fade-in">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-400" />
              <span>Write Endorsement for Portfolio</span>
            </h3>

            <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Miller"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Director of Engineering"
                  value={authorTitle}
                  onChange={(e) => setAuthorTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Company</label>
                <input
                  type="text"
                  placeholder="e.g. Acme Tech"
                  value={authorCompany}
                  onChange={(e) => setAuthorCompany(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-medium text-slate-400 mb-1">Recommendation Content *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Share details about collaboration, technical delivery, leadership..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="md:col-span-3 flex justify-end gap-3">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  Post Endorsement
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {customList.map((test) => (
            <div
              key={test.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors shadow-lg"
            >
              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(test.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">
                  "{test.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <img
                  src={test.authorAvatar}
                  alt={test.authorName}
                  className="w-10 h-10 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{test.authorName}</h4>
                  <p className="text-xs text-indigo-400">
                    {test.authorTitle} at <span className="text-slate-300">{test.authorCompany}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
