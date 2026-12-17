'use client';

import { useEffect, useState } from 'react';

/**
 * `prefers-reduced-motion` that is always `false` for the first client render, so it matches the
 * server-rendered markup (Framer Motion's `useReducedMotion` reads the media query during the first
 * render, which causes a hydration mismatch for visitors who have reduced motion turned on).
 */
export function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}
