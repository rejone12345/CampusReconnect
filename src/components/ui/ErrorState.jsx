import React from 'react';
import { RefreshCw } from 'lucide-react';

/**
 * ErrorState — inline error card for data-fetch failures.
 * @param {string}   message  - Human-readable error message
 * @param {function} onRetry  - Optional retry callback
 * @param {node}     icon     - Optional custom icon node
 */
const ErrorState = ({
  message = 'Failed to load data. Please try again.',
  onRetry,
  icon,
  className = '',
}) => (
  <div
    role="alert"
    aria-live="assertive"
    className={`card p-10 flex flex-col items-center justify-center text-center gap-3 ${className}`}
  >
    <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
      {icon ?? (
        <span className="text-2xl" aria-hidden="true">⚠️</span>
      )}
    </div>
    <div>
      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">Oops! Something went wrong</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xs">{message}</p>
    </div>
    {onRetry && (
      <button
        onClick={onRetry}
        className="btn-secondary flex items-center gap-2 text-sm mt-1"
      >
        <RefreshCw size={13} aria-hidden="true" /> Retry
      </button>
    )}
  </div>
);

export default ErrorState;
