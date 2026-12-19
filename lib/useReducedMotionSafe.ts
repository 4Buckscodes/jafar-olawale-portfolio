'use client';

import { useSyncExternalStore } from 'react';

let cached: MediaQueryList | null = null;

function getQuery(): MediaQueryList | null {
  if (typeof window === 'undefined') return null;
  if (!cached) cached = window.matchMedia('(prefers-reduced-motion: reduce)');
  return cached;
}

function subscribe(callback: () => void) {
  const query = getQuery();
  if (!query) return () => {};
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

function getSnapshot() {
  return getQuery()?.matches ?? false;
}

/** Server snapshot must match the server render, which never knows the media query. */
function getServerSnapshot() {
  return false;
}

/**
 * `prefers-reduced-motion` read without a hydration mismatch and without a
 * first-paint flash. `useSyncExternalStore` returns the server snapshot during
 * hydration, then the real value, so a reduced-motion visitor never sees the
 * animated intro paint before it is skipped.
 */
export function useReducedMotionSafe() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
