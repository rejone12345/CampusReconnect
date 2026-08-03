import React from 'react';

/**
 * SkeletonProfile — loading placeholder for the MyProfile / PublicProfile pages.
 */
const SkeletonProfile = () => (
  <div className="max-w-4xl mx-auto animate-fade-in" aria-hidden="true" aria-label="Loading profile">
    {/* Cover + avatar */}
    <div className="card overflow-hidden mb-5">
      <div className="skeleton h-36 sm:h-48 w-full rounded-none" />
      <div className="px-5 pb-5">
        <div className="flex items-end justify-between -mt-12 sm:-mt-16 mb-4">
          <div className="skeleton w-24 h-24 sm:w-32 sm:h-32 rounded-2xl ring-4 ring-white dark:ring-gray-900" />
          <div className="skeleton h-9 w-28 rounded-lg mb-2" />
        </div>
        <div className="skeleton h-6 w-48 mb-2" />
        <div className="skeleton h-4 w-64 mb-2" />
        <div className="skeleton h-4 w-full max-w-lg mb-1" />
        <div className="skeleton h-4 w-4/5 max-w-md mb-4" />
        <div className="flex gap-6 mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
          {[80, 70, 70, 60, 70].map((w, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="skeleton h-6 rounded" style={{ width: `${w}px` }} />
              <div className="skeleton h-3 w-12 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Skills row */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
      {[0, 1].map((i) => (
        <div key={i} className="card p-5">
          <div className="skeleton h-4 w-36 mb-3" />
          <div className="flex flex-wrap gap-2">
            {[65, 80, 55, 70, 60].map((w, j) => (
              <div key={j} className="skeleton h-5 rounded-full" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Tabs */}
    <div className="card overflow-hidden">
      <div className="flex border-b border-gray-100 dark:border-gray-800 px-2 gap-1 pt-1">
        {[80, 70, 65].map((w, i) => (
          <div key={i} className="skeleton h-10 rounded-t-lg mx-1" style={{ width: `${w}px` }} />
        ))}
      </div>
      <div className="p-4 space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="skeleton w-10 h-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3.5 w-40" />
                <div className="skeleton h-3 w-28" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-5/6" />
              <div className="skeleton h-4 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default SkeletonProfile;
