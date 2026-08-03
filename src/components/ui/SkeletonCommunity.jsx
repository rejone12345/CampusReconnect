import React from 'react';

/**
 * SkeletonCommunity — loading placeholder for a CommunityCard.
 */
const SkeletonCommunity = () => (
  <div className="card overflow-hidden animate-fade-in" aria-hidden="true" aria-label="Loading community">
    {/* Cover */}
    <div className="skeleton h-24 w-full rounded-none" />
    {/* Body */}
    <div className="p-4">
      <div className="skeleton h-4 w-3/4 mb-2" />
      <div className="skeleton h-3 w-full mb-1" />
      <div className="skeleton h-3 w-5/6 mb-3" />
      <div className="flex items-center gap-4 mb-3">
        <div className="skeleton h-3 w-20" />
        <div className="skeleton h-3 w-16" />
      </div>
      <div className="skeleton h-9 w-full rounded-lg" />
    </div>
  </div>
);

export default SkeletonCommunity;
