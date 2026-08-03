import { useState, useEffect } from 'react';

/**
 * useDebounce — delays updating `value` until `delay` ms have passed
 * since the last change. Ideal for search inputs.
 *
 * @param {*}      value  - The value to debounce
 * @param {number} delay  - Delay in milliseconds (default 300 ms)
 * @returns debounced value
 */
const useDebounce = (value, delay = 300) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

export default useDebounce;
