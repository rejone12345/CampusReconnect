import React from 'react';

/**
 * Skeleton card for feed loading states
 */
const SkeletonCard = () => (
  <div
    className="card p-5 animate-fade-in"
    aria-hidden="true"
    aria-label="Loading post"
    role="status"
  >
    <span className="sr-only">Loading…</span>
    <div className="flex items-center gap-3 mb-4">
      <div className="skeleton w-10 h-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3.5 w-40" />
        <div className="skeleton h-3 w-28" />
      </div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-5/6" />
      <div className="skeleton h-4 w-2/3" />
    </div>
    <div className="skeleton h-12 rounded-lg mb-4" />
    <div className="flex gap-2 mb-4">
      {[80, 60, 70, 50].map((w, i) => (
        <div key={i} className={`skeleton h-5 rounded-full`} style={{ width: `${w}px` }} />
      ))}
    </div>
    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
      <div className="flex gap-3">
        <div className="skeleton h-8 w-16 rounded-lg" />
        <div className="skeleton h-8 w-12 rounded-lg" />
        <div className="skeleton h-8 w-12 rounded-lg" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton h-8 w-8 rounded-lg" />
        <div className="skeleton h-8 w-8 rounded-lg" />
      </div>
    </div>
  </div>
);

export default SkeletonCard;
