import { useRef, useEffect, useState } from 'react';

/**
 * useIntersection — thin wrapper around IntersectionObserver.
 * Returns a [ref, isIntersecting] tuple.
 *
 * @param {IntersectionObserverInit} options - Passed directly to IntersectionObserver
 * @returns {[React.RefObject, boolean]}
 */
const useIntersection = (options = {}) => {
  const ref = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1, ...options },
    );

    observer.observe(el);
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, isIntersecting];
};

export default useIntersection;
