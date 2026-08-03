import React from 'react';
import { GraduationCap } from 'lucide-react';

/**
 * Full-page loading spinner used for Suspense fallbacks
 */
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="w-14 h-14 rounded-2xl bg-du-navy flex items-center justify-center animate-pulse-slow">
          <GraduationCap size={28} className="text-white" />
        </div>
        <div className="absolute inset-0 rounded-2xl border-2 border-primary-400 animate-ping opacity-30" />
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 bg-primary-600 dark:bg-primary-400 rounded-full inline-block animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">Loading CampusReConnect…</p>
    </div>
  </div>
);

export default PageLoader;
