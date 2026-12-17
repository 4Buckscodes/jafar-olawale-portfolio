'use client';

import { motion } from 'framer-motion';
import { EASE, viewOnce } from '@/lib/motion';

/** Numbered section header: the hairline draws itself, a ghosted figure sits behind. */
export function SectionHead({ n, title, note }: { n: string; title: string; note: string }) {
  return (
    <div className="relative">
      <motion.div
        aria-hidden
        className="h-px origin-left bg-current opacity-30"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewOnce}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <div className="label flex items-baseline justify-between gap-6 pt-5">
        <span>
          <span className="text-brass-deep">{n}</span>
          <span className="mx-3 opacity-40">/</span>
          {title}
        </span>
        <span className="hidden text-right opacity-60 sm:block">{note}</span>
      </div>
    </div>
  );
}

export function GhostNumber({ n, className = '' }: { n: string; className?: string }) {
  return (
    <motion.span
      aria-hidden
      className={`ghost-num absolute select-none ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 0.08, y: 0 }}
      viewport={viewOnce}
      transition={{ duration: 1.2, ease: EASE }}
    >
      {n}
    </motion.span>
  );
}
