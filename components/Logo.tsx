'use client';

import { motion } from 'framer-motion';
import { EASE } from '@/lib/motion';
import { useReducedMotionSafe } from '@/lib/useReducedMotionSafe';

const PALETTE = {
  ink: { j: '#14120e', o: '#a8814a', rule: '#a8814a' },
  light: { j: '#f2efe8', o: '#d9c08a', rule: '#d9c08a' },
} as const;

/**
 * The JO mark: a heavy J, a high-contrast O, a hairline lintel over both and a brass full stop.
 * On first paint the lintel and J draw themselves, then the O and the stop settle in.
 */
export function Logo({
  tone = 'ink',
  animate = true,
  className = 'h-9 w-auto',
  title = 'Jafar Olawale',
  pulse = false,
}: {
  tone?: keyof typeof PALETTE;
  animate?: boolean;
  className?: string;
  title?: string;
  pulse?: boolean;
}) {
  const c = PALETTE[tone];
  const still = useReducedMotionSafe() || !animate;
  const t = (delay: number, duration = 0.9) => (still ? { duration: 0 } : { duration, delay, ease: EASE });

  return (
    <svg viewBox="24 4 140 114" className={className} role="img" aria-label={title} style={{ overflow: 'visible' }}>
      {pulse && !still && (
        <motion.circle
          cx="154"
          cy="102"
          fill="none"
          stroke={c.o}
          initial={{ r: 6, opacity: 0, strokeWidth: 2.4 }}
          animate={{ r: [6, 40], opacity: [0.9, 0], strokeWidth: [2.4, 0.4] }}
          transition={{ duration: 1.1, delay: 1.3, ease: EASE, repeat: Infinity, repeatDelay: 1.6 }}
        />
      )}
      <motion.path
        d="M40 12H141"
        stroke={c.rule}
        strokeWidth="2.6"
        fill="none"
        initial={still ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={t(0.1, 1.1)}
      />
      <motion.path
        d="M56 12V84C56 100 48 108 32 108"
        stroke={c.j}
        strokeWidth="13"
        strokeLinejoin="round"
        fill="none"
        initial={still ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={t(0.2, 1)}
      />
      <motion.path
        fill={c.o}
        fillRule="evenodd"
        d="M108 28a33 40 0 1 0 .01 0ZM108 35a21 34 0 1 1-.01 0Z"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={still ? false : { opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={t(0.55, 0.9)}
      />
      <motion.circle
        cx="154"
        cy="102"
        r="6"
        fill={c.o}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={still ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...(t(1.15, 0.6) as object), ...(still ? {} : { type: 'spring', stiffness: 380, damping: 14 }) }}
      />
    </svg>
  );
}
