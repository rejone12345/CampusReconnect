import React from 'react';
import { Link } from 'react-router-dom';
import { Bot, Sparkles, TrendingUp, Users, ChevronRight } from 'lucide-react';
import { mockUsers, mockCommunities } from '../../utils/mockData';

const suggestions = [
  'Multimodal NLP for low-resource Bangla',
  'Quantum error correction with surface codes',
  'Climate impact on agricultural productivity in BD',
  'Neural machine translation for Bengali-English',
];

const AIResearchSidebar = () => (
  <div className="space-y-4 sticky top-20">
    {/* AI Suggestions */}
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">
          <Sparkles size={15} className="text-violet-600 dark:text-violet-400" />
        </div>
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">AI Suggestions For You</h3>
      </div>
      <ul className="space-y-2.5">
        {suggestions.map((s, i) => (
          <li key={i} className="flex items-start gap-2 group cursor-pointer">
            <span className="w-5 h-5 bg-violet-100 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 rounded-md flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
            <p className="text-xs text-gray-600 dark:text-gray-400 group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors leading-relaxed">{s}</p>
          </li>
        ))}
      </ul>
      <Link to="/ai-assistant" className="flex items-center gap-1.5 mt-4 text-xs text-violet-600 dark:text-violet-400 hover:underline font-medium">
        <Bot size={13} /> Open AI Assistant
      </Link>
    </div>

    {/* Trending */}
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={16} className="text-orange-500" />
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">Trending Topics</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {['Machine Learning', 'Bangla NLP', 'Quantum Computing', 'Microfinance', 'Climate'].map((tag) => (
          <span key={tag} className="badge-blue text-xs cursor-pointer hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors">{tag}</span>
        ))}
      </div>
    </div>

    {/* Suggested Users */}
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Users size={16} className="text-green-500" />
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">Researchers to Follow</h3>
      </div>
      <div className="space-y-3">
        {mockUsers.map((u) => (
          <div key={u.id} className="flex items-center gap-3">
            <img src={u.avatar} alt={u.name} className="avatar-sm flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">{u.name}</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{u.department}</p>
            </div>
            <button className="text-[11px] font-medium text-primary-600 dark:text-primary-400 border border-primary-300 dark:border-primary-700 rounded-md px-2 py-1 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors flex-shrink-0">
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>

    {/* Communities */}
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">Active Communities</h3>
        <Link to="/communities" className="text-xs text-primary-600 dark:text-primary-400 hover:underline flex items-center">
          All <ChevronRight size={12} />
        </Link>
      </div>
      <div className="space-y-2.5">
        {mockCommunities.slice(0, 3).map((c) => (
          <Link key={c.id} to={`/communities/${c.id}`} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group">
            <span className="text-lg">{c.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-900 dark:text-white truncate group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">{c.name}</p>
              <p className="text-[11px] text-gray-400">{c.members} members</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export default AIResearchSidebar;
