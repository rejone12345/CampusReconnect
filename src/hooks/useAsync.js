import { useState, useCallback } from 'react';

/**
 * useAsync — generic hook for running async operations with
 * loading / error / data state management.
 *
 * @param {function} asyncFn - The async function to call
 * @returns {{ execute, data, loading, error, reset }}
 */
const useAsync = (asyncFn) => {
  const [state, setState] = useState({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args) => {
      setState({ data: null, loading: true, error: null });
      try {
        const result = await asyncFn(...args);
        setState({ data: result, loading: false, error: null });
        return result;
      } catch (err) {
        const message =
          err?.response?.data?.message ?? err?.message ?? 'Something went wrong.';
        setState({ data: null, loading: false, error: message });
        throw err;
      }
    },
    [asyncFn],
  );

  const reset = useCallback(
    () => setState({ data: null, loading: false, error: null }),
    [],
  );

  return { ...state, execute, reset };
};

export default useAsync;
