import React from 'react';

/**
 * EmptyState — consistent no-data placeholder.
 * @param {string}  title      - Primary heading
 * @param {string}  subtitle   - Supporting text
 * @param {string}  icon       - Emoji or element shown above the heading
 * @param {node}    action     - Optional CTA button/link
 * @param {string}  className  - Extra wrapper classes
 */
const EmptyState = ({
  title = 'Nothing here yet',
  subtitle,
  icon = '📭',
  action,
  className = '',
}) => (
  <div
    role="status"
    aria-label={title}
    className={`card p-14 flex flex-col items-center justify-center text-center gap-3 ${className}`}
  >
    <span className="text-4xl select-none" aria-hidden="true">{icon}</span>
    <div>
      <p className="text-base font-semibold text-gray-800 dark:text-gray-200">{title}</p>
      {subtitle && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-xs">{subtitle}</p>
      )}
    </div>
    {action && <div className="mt-1">{action}</div>}
  </div>
);

export default EmptyState;
