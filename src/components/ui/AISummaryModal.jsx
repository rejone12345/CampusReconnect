import React, { useEffect } from 'react';
import { X, Sparkles, Lightbulb, BookOpen, Users } from 'lucide-react';

const AISummaryModal = ({ post, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const suggestions = [
    'Explore related work on transformer architectures for low-resource languages',
    'Consider cross-lingual transfer experiments with mBERT vs XLM-R',
    'Potential collaboration opportunity with the Linguistics department',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="card w-full max-w-lg shadow-2xl animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Sparkles size={20} />
            <span className="font-bold">AI Research Summary</span>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Post title */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-snug mb-2">
              {post.title}
            </h3>
          </div>

          {/* Summary */}
          <div className="bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800/40 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={15} className="text-violet-600 dark:text-violet-400" />
              <span className="text-xs font-semibold text-violet-700 dark:text-violet-300 uppercase tracking-wide">Summary</span>
            </div>
            <p className="text-sm text-violet-900 dark:text-violet-200 leading-relaxed">{post.aiSummary}</p>
          </div>

          {/* AI Suggestions */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={15} className="text-amber-500" />
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">AI Suggestions</span>
            </div>
            <ul className="space-y-2">
              {suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-semibold">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Collaboration hint */}
          {post.collaborationOpen && (
            <div className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/40 rounded-xl px-4 py-3">
              <Users size={18} className="text-green-600 dark:text-green-400 flex-shrink-0" />
              <p className="text-sm text-green-800 dark:text-green-300">
                The author is <strong>open to collaboration</strong> on this research.
              </p>
            </div>
          )}
        </div>

        <div className="px-5 pb-4 flex justify-end">
          <button onClick={onClose} className="btn-secondary">Close</button>
        </div>
      </div>
    </div>
  );
};

export default AISummaryModal;
