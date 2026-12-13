import { useEffect, useState } from 'react';

export const MOTION_EASE = {
  snap: [0.2, 0.9, 0.3, 1],
  settle: [0.22, 1, 0.36, 1],
};

export const MOTION_DURATION = {
  snap: 0.22,
  settle: 0.38,
};

export const SPRING_PILL = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
};

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReduced(event.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return reduced;
}
