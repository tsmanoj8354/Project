import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ChatMessage } from '../types';
import { Sparkles, X, Send, Copy, Check, FileText, MessageSquare, Bot, User, RefreshCw } from 'lucide-react';

export const AiAssistantModal: React.FC = () => {
  const {
    isAiAssistantOpen,
    setIsAiAssistantOpen,
    profile,
    projects,
    skillCategories,
    experiences
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<'chat' | 'pitch'>('chat');
  
  // Chat mode state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Hello! I am ${profile.name}'s AI Recruiter Concierge. I can answer questions about ${profile.name}'s technical background, architecture experience, project metrics, or availability. What would you like to know?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Pitch mode state
  const [jobDescription, setJobDescription] = useState('');
  const [generatedPitch, setGeneratedPitch] = useState('');
  const [isPitchLoading, setIsPitchLoading] = useState(false);

  if (!isAiAssistantOpen) return null;

  const samplePrompts = [
    `What are ${profile.name.split(' ')[0]}'s top 3 technical strengths?`,
    `Summarize experience for a Lead Frontend / Fullstack role.`,
    `Tell me about the Synthflow AI Studio architecture.`,
    `Has ${profile.name.split(' ')[0]} worked with distributed databases & real-time sync?`
  ];

  const handleSendChatMessage = async (promptToSend?: string) => {
    const text = promptToSend || chatInput;
    if (!text.trim() || isChatLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptToSend) setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          portfolioContext: {
            profile,
            projects,
            skills: skillCategories,
            experiences
          },
          mode: 'chat'
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to receive AI response');
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error: unknown) {
      console.error('AI chat error:', error);
      const errMsg = error instanceof Error ? error.message : 'Error communicating with AI Assistant';
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ ${errMsg}. (If GEMINI_API_KEY is not configured in Secrets, please add it in AI Studio settings).`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleGeneratePitch = async () => {
    if (!jobDescription.trim() || isPitchLoading) return;
    setIsPitchLoading(true);
    setGeneratedPitch('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription,
          portfolioContext: {
            profile,
            projects,
            skills: skillCategories,
            experiences
          },
          mode: 'pitch_generator'
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate pitch');
      }

      setGeneratedPitch(data.reply);
    } catch (error: unknown) {
      console.error('Pitch generation error:', error);
      const errMsg = error instanceof Error ? error.message : 'Error generating pitch';
      setGeneratedPitch(`⚠️ ${errMsg}. Please ensure GEMINI_API_KEY is set in AI Studio Secrets.`);
    } finally {
      setIsPitchLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div
      id="ai-assistant-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in"
      onClick={() => setIsAiAssistantOpen(false)}
    >
      <div
        id="ai-assistant-modal-card"
        className="bg-slate-900 border border-indigo-500/40 rounded-3xl max-w-2xl w-full h-[620px] flex flex-col overflow-hidden shadow-2xl relative text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <span>AI Recruiter Assistant</span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-mono uppercase">
                  Gemini 3.6
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Interactive Q&A & Custom Pitch Generator for {profile.name}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAiAssistantOpen(false)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="bg-slate-950/60 px-4 py-2 border-b border-slate-800 flex items-center gap-2">
          <button
            id="ai-tab-chat"
            onClick={() => setActiveTab('chat')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'chat'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Interactive Chat</span>
          </button>

          <button
            id="ai-tab-pitch"
            onClick={() => setActiveTab('pitch')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'pitch'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4 text-amber-300" />
            <span>Tailored Pitch Generator</span>
          </button>
        </div>

        {/* TAB 1: Chat Mode */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-900/60">
            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm space-y-2 relative group ${
                      m.role === 'user'
                        ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                        : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    <div className="whitespace-pre-wrap leading-relaxed">{m.content}</div>

                    <div className="flex items-center justify-between text-[10px] opacity-60 pt-1">
                      <span>{m.timestamp}</span>
                      {m.role === 'assistant' && (
                        <button
                          onClick={() => handleCopy(m.content, m.id)}
                          className="hover:opacity-100 p-1 rounded"
                          title="Copy message"
                        >
                          {copiedId === m.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {m.role === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {isChatLoading && (
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Bot className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-slate-950 border border-slate-800 p-3 rounded-2xl text-xs text-slate-400 flex items-center gap-2">
                    <span className="animate-pulse">Thinking & analyzing portfolio context...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Sample Chips */}
            <div className="p-2 px-4 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider shrink-0">Prompts:</span>
              {samplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendChatMessage(prompt)}
                  className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-[11px] whitespace-nowrap shrink-0 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Chat Input Bar */}
            <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder={`Ask anything about ${profile.name}'s skills or projects...`}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => handleSendChatMessage()}
                disabled={isChatLoading || !chatInput.trim()}
                className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: Tailored Pitch Generator */}
        {activeTab === 'pitch' && (
          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-900/60">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Paste Job Description or Recruiter Notes:
              </label>
              <textarea
                rows={4}
                placeholder="e.g. Seeking a Senior Fullstack Engineer skilled in React, Node.js, and AI workflows for a high-growth SaaS platform..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              onClick={handleGeneratePitch}
              disabled={isPitchLoading || !jobDescription.trim()}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isPitchLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Synthesizing Tailored Pitch...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate Customized Cover Letter Pitch</span>
                </>
              )}
            </button>

            {/* Generated Pitch Result */}
            {generatedPitch && (
              <div className="space-y-2 pt-2 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                    Generated Custom Pitch:
                  </span>
                  <button
                    onClick={() => handleCopy(generatedPitch, 'pitch')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs hover:text-white"
                  >
                    {copiedId === 'pitch' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Pitch</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                  {generatedPitch}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
