import React from 'react';

/**
 * SkeletonNotification — loading placeholder for notification items.
 */
const SkeletonNotification = ({ count = 5 }) => (
  <div className="space-y-1" aria-hidden="true" aria-label="Loading notifications">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="flex items-start gap-3 p-3 animate-pulse">
        <div className="skeleton w-9 h-9 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2 pt-0.5">
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-3/4" />
          <div className="skeleton h-3 w-24" />
        </div>
      </div>
    ))}
  </div>
);

export default SkeletonNotification;
